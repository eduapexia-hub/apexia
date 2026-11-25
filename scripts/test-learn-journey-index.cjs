// Run after the static export: check lookup identity and every target route.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const index=JSON.parse(fs.readFileSync('out/learn-journey-index.json','utf8'));
assert(Array.isArray(index) && index.length>0);
const keys=new Set();
for(const item of index){
 assert.equal(typeof item.key,'string'); assert(!keys.has(item.key),`duplicate key ${item.key}`);keys.add(item.key);
 assert(/^\/learn\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(item.href),`unsafe or invalid route ${item.href}`);
 assert(fs.existsSync(path.join('out',item.href+'.html')),`missing route ${item.href}`);
 assert.notEqual(item.href.split('/').pop(),'coming-soon');
}
console.log(`PASS: ${index.length} distinct lookup keys, all target static lesson routes exist`);
