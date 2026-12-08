import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, lstat, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSandboxRoot, resolveContained, atomicWriteWithRollback, cleanupSandbox, sha256 } from "./disposable-harness.mjs";

async function withSandbox(fn) {
  const sandbox=await createSandboxRoot();
  try { await fn(sandbox); }
  finally {
    try { await cleanupSandbox(sandbox); } catch(error) { if(error.code!=="ENOENT") throw error; }
  }
}

test("H5-01 — injected pre-commit failure leaves the original output unchanged", async () => {
  await withSandbox(async sandbox=>{
    const target=await resolveContained(sandbox.root,"out/result.json");
    await mkdir(join(sandbox.root,"out"),{recursive:true});
    await writeFile(target,'{"state":"before"}');
    const before=sha256(await readFile(target));
    await assert.rejects(()=>atomicWriteWithRollback(sandbox,"out/result.json",'{"state":"after"}',{failAt:"before-commit"}),/INJECTED_FAILURE_BEFORE_COMMIT/);
    assert.equal(sha256(await readFile(target)),before);
    assert.deepEqual((await (await import("node:fs/promises")).readdir(join(sandbox.root,"out"))).sort(),["result.json"]);
  });
});

test("H5-02 — injected post-commit failure restores the previous output atomically", async () => {
  await withSandbox(async sandbox=>{
    const target=await resolveContained(sandbox.root,"out/result.json");
    await mkdir(join(sandbox.root,"out"),{recursive:true});
    await writeFile(target,'{"state":"before"}');
    const before=sha256(await readFile(target));
    await assert.rejects(()=>atomicWriteWithRollback(sandbox,"out/result.json",'{"state":"after"}',{failAt:"after-commit"}),/INJECTED_FAILURE_AFTER_COMMIT/);
    assert.equal(sha256(await readFile(target)),before);
    assert.equal(await readFile(target,"utf8"),'{"state":"before"}');
  });
});

test("H5-03 — successful staged replacement commits deterministic bytes", async () => {
  await withSandbox(async sandbox=>{
    const result=await atomicWriteWithRollback(sandbox,"nested/out/result.json",'{"ok":true}');
    assert.equal(result.committed,true);
    assert.equal(result.sha256,sha256(Buffer.from('{"ok":true}')));
    assert.equal(await readFile(result.target,"utf8"),'{"ok":true}');
  });
});

test("H6-01 — traversal and absolute paths are rejected before any write", async () => {
  await withSandbox(async sandbox=>{
    await assert.rejects(()=>resolveContained(sandbox.root,"../outside.txt"),/UNSAFE_RELATIVE_PATH|PATH_OUTSIDE_SANDBOX/);
    await assert.rejects(()=>resolveContained(sandbox.root,join(tmpdir(),"outside.txt")),/UNSAFE_RELATIVE_PATH/);
  });
});

test("H6-02 — symlink traversal is rejected and cannot write outside the sandbox", async () => {
  const sandbox=await createSandboxRoot();
  const outside=await mkdtemp(join(tmpdir(),"apexia-b2g73-outside-"));
  try {
    await mkdir(join(sandbox.root,"links"));
    await (await import("node:fs/promises")).symlink(outside,join(sandbox.root,"links","escape"),"dir");
    await assert.rejects(()=>atomicWriteWithRollback(sandbox,"links/escape/pwned.txt","no"),/SYMLINK_PATH_REJECTED/);
    await assert.rejects(()=>lstat(join(outside,"pwned.txt")),{code:"ENOENT"});
  } finally {
    await cleanupSandbox(sandbox);
    await rm(outside,{recursive:true,force:true});
  }
});

test("H6-03 — input/output SHA-256 attestation is stable and sentinel cleanup is verified", async () => {
  const sandbox=await createSandboxRoot();
  const input=Buffer.from("synthetic-input");
  try {
    await writeFile(join(sandbox.root,"attestation-input.bin"),input);
    const inputBytes=await readFile(join(sandbox.root,"attestation-input.bin"));
    const result=await atomicWriteWithRollback(sandbox,"attestation/output.json",'{"synthetic":true}');
    const attestation={inputSha256:sha256(inputBytes),outputSha256:result.sha256,outputPath:"attestation/output.json",sandboxSentinel:sandbox.token};
    assert.match(attestation.inputSha256,/^[a-f0-9]{64}$/);
    assert.match(attestation.outputSha256,/^[a-f0-9]{64}$/);
    await writeFile(join(sandbox.root,"attestation.json"),JSON.stringify(attestation));
    assert.deepEqual(JSON.parse(await readFile(join(sandbox.root,"attestation.json"),"utf8")),attestation);
    const cleaned=await cleanupSandbox(sandbox);
    assert.equal(cleaned.cleaned,true);
    await assert.rejects(()=>lstat(sandbox.root),{code:"ENOENT"});
  } catch(error) {
    try { await cleanupSandbox(sandbox); } catch {}
    throw error;
  }
});


test("H6-04 — sentinel mismatch prevents sandbox cleanup", async () => {
  const sandbox=await createSandboxRoot();
  const original=sandbox.token;
  sandbox.token="incorrect-token";
  await assert.rejects(()=>cleanupSandbox(sandbox),/SANDBOX_SENTINEL_MISMATCH/);
  await lstat(sandbox.root);
  sandbox.token=original;
  const result=await cleanupSandbox(sandbox);
  assert.equal(result.cleaned,true);
});
