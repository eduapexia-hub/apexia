#!/usr/bin/env node
// Reproducible owner-directed editorial build. Writes only a hash-guarded
// candidate; it never uploads, changes official evidence, or deploys the web app.
// Source evidence and current exam applicability remain separate release gates.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const base=path.join(root,'phase15/baseline-blueprint.json');
if(sha(fs.readFileSync(base))!=='853a8f3b611e975c7c5effb4ffec0f18340aea9f0eb14b39dc6dce51325f205e')throw Error('Phase 1 baseline hash mismatch; refuse build');
const dir=fs.mkdtempSync(path.join(root,'phase15-build-'));fs.mkdirSync(path.join(dir,'scripts'),{recursive:true});fs.cpSync(path.join(root,'lib'),path.join(dir,'lib'),{recursive:true});fs.cpSync(path.join(root,'phase15'),path.join(dir,'phase15'),{recursive:true});
for(const f of ['build-owner-expansion.py','build-wave2.py','staged-workflow.mjs','verify-full-syllabus-engine.mjs'])fs.copyFileSync(path.join(root,'scripts',f),path.join(dir,'scripts',f));
function run(cmd,args){const p=spawnSync(cmd,args,{cwd:dir,encoding:'utf8'});process.stdout.write(p.stdout||'');process.stderr.write(p.stderr||'');if(p.status!==0)throw Error(`${cmd} ${args.join(' ')} failed: ${p.status}`)}
run('python3',['scripts/build-owner-expansion.py','lib/syllabus-intelligence']);run('python3',['scripts/build-wave2.py','lib/syllabus-intelligence/canonical-curriculum-blueprint.json','wave2-output']);fs.copyFileSync(path.join(dir,'wave2-output/canonical-curriculum-blueprint.json'),path.join(dir,'lib/syllabus-intelligence/canonical-curriculum-blueprint.json'));run(process.execPath,['scripts/staged-workflow.mjs','export-blueprint']);
const newBlueprint=fs.readFileSync(path.join(dir,'lib/syllabus-intelligence/canonical-curriculum-blueprint.json'));
const newBundle=fs.readFileSync(path.join(dir,'exports/syllabus-intelligence-blueprint-v1.json'));
const expectedBlueprint='2eaaeec75070f3968ac96dab1545af744251b21937ae94f05bba10f8dc76f639';
const expectedBundle='f775555964f99c23424d185edf8857d8656f229b8be5fa7746de4331a7fe4e85';
if(sha(newBlueprint)!==expectedBlueprint||sha(newBundle)!==expectedBundle)throw Error('Unexpected output hash; inspect inputs before updating approved hashes');
const destinations=[['lib/syllabus-intelligence/canonical-curriculum-blueprint.json',newBlueprint,new Set([expectedBlueprint,'4956736b5b3ce791db1127c9548eba947e995c21757089d47ea3a00105395499','853a8f3b611e975c7c5effb4ffec0f18340aea9f0eb14b39dc6dce51325f205e'])],['exports/syllabus-intelligence-blueprint-v1.json',newBundle,new Set([expectedBundle,'ce2b5ad09f49f844ab42cb064381c4c205b0b4aaf2efaf454355da4519e63f6f','f2b796a33f1da5e73b315966d71f4465b3c0e233ff9b190262567bbf452b6b9f'])]];
for(const [p,,allow] of destinations){const target=path.join(root,p);if(fs.existsSync(target)&&!allow.has(sha(fs.readFileSync(target))))throw Error(`Existing ${p} differs from known baselines; refuse overwrite`)}
if(!process.argv.includes('--apply')){console.log(JSON.stringify({status:'DRY_RUN_PASS',buildDirectory:dir,blueprintSha256:expectedBlueprint,bundleSha256:expectedBundle,note:'No canonical files changed; pass --apply to update known baseline files.'},null,2));process.exit(0)}
// Each file is replaced atomically; the two-file transaction is not crash-atomic.
// Keep both prior versions before writing so an interrupted update is recoverable.
for(const [p] of destinations){const target=path.join(root,p),backup=path.join(dir,'prior',p),tmp=target+'.phase15-new';if(fs.existsSync(tmp))throw Error(`Temporary file already exists: ${tmp}`);if(fs.existsSync(target)){fs.mkdirSync(path.dirname(backup),{recursive:true});fs.copyFileSync(target,backup)}}
for(const [p,data] of destinations){const target=path.join(root,p),tmp=target+'.phase15-new';fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(tmp,data);fs.renameSync(tmp,target)}
console.log(JSON.stringify({status:'APPLIED_LOCALLY',buildDirectory:dir,blueprintSha256:expectedBlueprint,bundleSha256:expectedBundle,note:'Not deployed; backups retained in build directory.'},null,2));
