// Fail closed rather than silently overwrite source-level lesson changes with
// frozen production render artifacts. This is a temporary migration safeguard.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=process.cwd(),manifest=JSON.parse(fs.readFileSync(path.join(root,'preserved-production/source-lock.json'),'utf8'));
const result={};function visit(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isSymbolicLink())throw Error(`Symlink refused: ${p}`);if(entry.isDirectory())visit(p);else if(entry.isFile()&&manifest.extensions.includes(path.extname(entry.name))){const rel=path.relative(root,p).split(path.sep).join('/');result[rel]=crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')}}}
for(const dir of manifest.roots)visit(path.join(root,dir));for(const rel of manifest.explicit)result[rel]=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,rel))).digest('hex');
const keys=new Set([...Object.keys(result),...Object.keys(manifest.files)]);const changed=[...keys].filter(k=>result[k]!==manifest.files[k]).sort();
if(changed.length)throw Error('Frozen lesson overlay would conceal changed source; migrate preserved lessons to editable source before updating this lock. Changed paths: '+changed.slice(0,20).join(', '));
console.log(`Preserved-lesson source lock verified (${keys.size} files); source changes will fail the build instead of being silently overwritten.`);
