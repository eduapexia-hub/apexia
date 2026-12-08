import { mkdtemp, mkdir, writeFile, readFile, rename, copyFile, rm, lstat, realpath, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve, relative, isAbsolute, sep } from "node:path";
import { randomUUID, createHash } from "node:crypto";

const SENTINEL=".apexia-b2g73-sandbox-sentinel";
export const sha256 = value => createHash("sha256").update(value).digest("hex");

export async function createSandboxRoot(base=tmpdir()) {
  const basePath=await realpath(base);
  const root=await mkdtemp(join(basePath,"apexia-b2g73-"));
  const realRoot=await realpath(root);
  const token=randomUUID();
  await writeFile(join(realRoot,SENTINEL),token,{flag:"wx"});
  return {root:realRoot,base:basePath,token};
}

export async function resolveContained(root, relativePath) {
  if(typeof relativePath!=="string"||!relativePath||isAbsolute(relativePath)||relativePath.includes("\0")) throw new Error("UNSAFE_RELATIVE_PATH");
  const rootReal=await realpath(root);
  const target=resolve(rootReal,relativePath);
  const rel=relative(rootReal,target);
  if(!rel||rel===".."||rel.startsWith(".."+sep)||isAbsolute(rel)) throw new Error("PATH_OUTSIDE_SANDBOX");
  let cursor=rootReal;
  for(const part of rel.split(sep)){
    cursor=join(cursor,part);
    try {
      const stat=await lstat(cursor);
      if(stat.isSymbolicLink()) throw new Error("SYMLINK_PATH_REJECTED");
    } catch(error) {
      if(error.code==="ENOENT") break;
      throw error;
    }
  }
  return target;
}

export async function atomicWriteWithRollback(sandbox,relativePath,contents,{failAt=null}={}) {
  const target=await resolveContained(sandbox.root,relativePath);
  await mkdir(dirname(target),{recursive:true});
  await resolveContained(sandbox.root,relativePath);
  const suffix=randomUUID();
  const stage=join(dirname(target),".stage-"+suffix);
  const backup=join(dirname(target),".backup-"+suffix);
  let existed=false, committed=false, backedUp=false;
  try {
    try {
      const stat=await lstat(target);
      if(stat.isSymbolicLink()||!stat.isFile()) throw new Error("TARGET_NOT_REGULAR_FILE");
      existed=true;
      await copyFile(target,backup);
      backedUp=true;
    } catch(error) {
      if(error.code!=="ENOENT") throw error;
    }
    await writeFile(stage,contents,{flag:"wx"});
    if(failAt==="before-commit") throw new Error("INJECTED_FAILURE_BEFORE_COMMIT");
    await rename(stage,target);
    committed=true;
    if(failAt==="after-commit") throw new Error("INJECTED_FAILURE_AFTER_COMMIT");
    if(backedUp) await rm(backup,{force:true});
    return {target,sha256:sha256(await readFile(target)),committed:true};
  } catch(error) {
    if(committed) {
      if(backedUp) await rename(backup,target);
      else await rm(target,{force:true});
      backedUp=false;
    } else if(backedUp) {
      await rm(backup,{force:true});
      backedUp=false;
    }
    throw error;
  } finally {
    await rm(stage,{force:true});
    if(backedUp) await rm(backup,{force:true});
  }
}

export async function cleanupSandbox(sandbox) {
  const rootReal=await realpath(sandbox.root);
  const rel=relative(sandbox.base,rootReal);
  if(!rel||rel===".."||rel.startsWith(".."+sep)||isAbsolute(rel)) throw new Error("SANDBOX_ROOT_OUTSIDE_TEMP_BASE");
  const token=await readFile(join(rootReal,SENTINEL),"utf8");
  if(token!==sandbox.token) throw new Error("SANDBOX_SENTINEL_MISMATCH");
  await rm(rootReal,{recursive:true,force:false});
  try { await access(rootReal); throw new Error("SANDBOX_CLEANUP_FAILED"); }
  catch(error) { if(error.code!=="ENOENT") throw error; }
  return {cleaned:true,root:rootReal};
}
