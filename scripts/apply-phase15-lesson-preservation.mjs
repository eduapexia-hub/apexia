#!/usr/bin/env node
// Retains exact previously deployed lesson HTML, RSC sidecars and static chunks.
// This is a temporary versioned artifact overlay, NOT editable lesson source.
// Apply only after a static build; fail closed on corrupt files or static collisions.
import './assert-preserved-lesson-source.mjs';
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=process.cwd(),source=path.join(root,'preserved-production'),out=path.resolve(root,'out');
const m=JSON.parse(fs.readFileSync(path.join(source,'manifest.json'),'utf8'));
if(m.sourceDeployment!=='031dd75c-e4d4-4bc6-971f-f6989935cc4a'||m.lessonHtmlCount!==88)throw Error('Unexpected preservation manifest');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');const plan=[];
for(const [url,info] of Object.entries(m.files)){
 if(!/^\/(?:learn\/reasoning(?:\/|\.)|_next\/static\/)/.test(url)||url.includes('..')||url.includes('\\'))throw Error(`Unsafe preservation path ${url}`);
 const relative=url.slice(1),src=path.resolve(source,'site',relative),dst=path.resolve(out,relative);
 if(!src.startsWith(path.join(source,'site')+path.sep)||!dst.startsWith(out+path.sep))throw Error('Path escape');
 const data=fs.readFileSync(src);if(data.length!==info.bytes||digest(data)!==info.sha256)throw Error(`Corrupt preserved file ${url}`);
 if(url.startsWith('/_next/static/')&&fs.existsSync(dst)&&digest(fs.readFileSync(dst))!==info.sha256)throw Error(`Static asset collision ${url}`);
 plan.push({url,dst,data,expected:info.sha256});
}
// Fix the pre-existing narrow-screen header overflow without changing lesson text,
// RSC payloads, immutable source artifacts, or hashed JS/CSS assets.
const narrowFix='<style data-apexia-preserved-header>@media(max-width:480px){header > div.mx-auto.flex.h-16.max-w-6xl{height:auto;min-height:4rem;flex-wrap:wrap;row-gap:.25rem;padding-top:.375rem;padding-bottom:.375rem}}</style>';
for(const x of plan){let data=x.data;if(x.url.endsWith('.html')){const html=data.toString('utf8');if(html.split('</head>').length!==2)throw Error(`Unexpected head in ${x.url}`);data=Buffer.from(html.replace('</head>',narrowFix+'</head>'),'utf8')}fs.mkdirSync(path.dirname(x.dst),{recursive:true});fs.writeFileSync(x.dst,data);if(digest(fs.readFileSync(x.dst))!==digest(data))throw Error(`Output verification failed ${x.url}`)}
console.log(`Preserved ${m.lessonHtmlCount} deployed lesson HTML files and ${plan.length} verified total artifacts; source deployment ${m.sourceDeployment}. Not a source-level lesson migration.`);
