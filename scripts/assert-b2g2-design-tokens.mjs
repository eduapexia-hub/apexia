// B2G-2.2 — focused, dependency-free Jobs design-token contract check.
// Run: node scripts/assert-b2g2-design-tokens.mjs
// Reads only tracked CSS sources; no network, database, generated output or writes.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(p, "utf8");
const tokens = read("app/jobs/_shared/tokens.css");
const primitives = read("app/jobs/_shared/primitives.css");
const pages = read("app/jobs/pages/jobs.css");
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");
const cleanTokens = stripComments(tokens);
const rootBlock = cleanTokens.match(/:root\s*\{([\s\S]*?)\}/);
assert.ok(rootBlock, "base :root token block");
const declarations = [...rootBlock[1].matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi)];
const vars = new Map();
for (const [, name, value] of declarations) {
  assert.equal(vars.has(name), false, \`duplicate token --\${name}\`);
  vars.set(name, value.trim());
}
const token = (name, expected) => assert.equal(vars.get(name), expected, \`--\${name}\`);
const required = [
  "gold","cream","ink","amber800","paper","surface-input","paper-2","paper-3",
  "rule","rule-strong","ink-2","ink-3","ink-on-gold","ink-inverse",
  "font-en","font-bn","font-ui","font-body","font-mono",
  "fw-regular","fw-medium","fw-semibold","fw-demibold","fw-bold",
  "t-xs","t-sm","t-md","t-lg","t-xl","t-2xl","t-3xl","lh-tight","lh-body",
  "s-0","s-1","s-2","s-3","s-4","s-5","s-6","s-7","s-8",
  "r-none","r-sm","r-md","r-lg","r-xl","r-pill",
  "shadow-1","shadow-2","shadow-3","shadow-sheet",
  "d-fast","d-base","d-slow","ease-out","ease-in",
  "focus-w","focus-style","focus-offset","tap","measure","gutter","maxw","header-h"
];
for (const name of required) assert.ok(vars.has(name), \`missing token --\${name}\`);
token("gold","#FFC400"); token("cream","#FFFDF5"); token("ink","#451A03"); token("amber800","#92400E");
token("surface-input","#FFFFFF");
token("ink-on-gold","var(--ink)"); token("ink-inverse","var(--cream)");
token("fw-regular","400"); token("fw-medium","500"); token("fw-semibold","600");
token("fw-demibold","650"); token("fw-bold","700");
token("tap","44px"); token("measure","68ch"); token("maxw","1120px"); token("header-h","56px");

function rgb(hex) {
  const raw = hex.replace(/^#/,"");
  assert.ok(raw.length === 3 || raw.length === 6, \`invalid hex \${hex}\`);
  const s = raw.length === 3 ? [...raw].map(x=>x+x).join("") : raw;
  return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255)
    .map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
}
function luminance(hex) { const [r,g,b]=rgb(hex); return 0.2126*r+0.7152*g+0.0722*b; }
function contrast(a,b) {
  const [hi,lo]=[luminance(a),luminance(b)].sort((x,y)=>y-x);
  return (hi+0.05)/(lo+0.05);
}
const cream=vars.get("cream");
const status=[
  ["open","14532D","ECFDF3"],["closing","7C2D12","FFF1E7"],
  ["awaited","4B3A12","FDF6DC"],["closed","3F3F46","F2F2F0"],
  ["cancelled","7F1D1D","FDEDED"],["panel","134E4A","E9F7F5"],
  ["reported","4C1D95","F3EEFE"],["extended","0C4A6E","E8F4FA"],
  ["corrigendum","701A75","FBEFFC"],["postponed","5C3A00","FBF3DF"]
];
let minStatus=Infinity;
for (const [name,fg,bg] of status) {
  token("st-"+name,"#"+fg); token("st-"+name+"-bg","#"+bg);
  const own=contrast("#"+fg,"#"+bg), onCream=contrast("#"+fg,cream);
  minStatus=Math.min(minStatus,own,onCream);
  assert.ok(own>=4.5,\`status \${name} contrast on own background: \${own.toFixed(2)}\`);
  assert.ok(onCream>=4.5,\`status \${name} contrast on cream: \${onCream.toFixed(2)}\`);
}
assert.ok(contrast(vars.get("ink"),vars.get("gold"))>=4.5,"ink text on gold");
assert.ok(contrast(vars.get("amber800"),cream)>=4.5,"amber text on cream");
assert.ok(contrast(vars.get("ink-2"),cream)>=4.5,"secondary ink on cream");
assert.ok(contrast(vars.get("ink-3"),cream)>=4.5,"tertiary ink on cream");
assert.ok(contrast(vars.get("ink"),vars.get("surface-input"))>=4.5,"input text contrast");
assert.ok(contrast(vars.get("ink-3"),vars.get("surface-input"))>=4.5,"input metadata contrast");

const componentCss=stripComments(primitives+"\n"+pages);
// Exclude the CSS property keyword white-space while still catching actual white/black colour values.
const literalColor=/(?:#[0-9a-f]{3,8}\b|\b(?:white|black)(?![\w-]))/i;
for (const [i,line] of componentCss.split("\n").entries()) {
  if (/\b(?:color|background(?:-color)?|border(?:-[a-z-]+)?)\s*:/.test(line))
    assert.equal(literalColor.test(line),false,\`raw colour literal in component CSS line \${i+1}: \${line.trim()}\`);
}
assert.equal(/font-weight\s*:\s*\d{3}\b|font\s*:\s*\d{3}\s+/.test(componentCss),false,"numeric font weight bypasses weight tokens");
assert.ok(tokens.includes("@media (prefers-reduced-motion: reduce)"),"reduced-motion support");
assert.ok(tokens.includes("@media print"),"print support");
assert.ok(primitives.includes(":focus-visible") && pages.includes(":focus-visible"),"visible keyboard focus");
assert.ok(pages.includes("@media (min-width: 560px)") && pages.includes("@media (min-width: 768px)"),"documented responsive breakpoints");

console.log(\`B2G-2.2 token contract PASS — \${required.length} required tokens, \${status.length} status pairs, minimum status contrast \${minStatus.toFixed(2)}:1; source CSS uses semantic colour and font-weight tokens.\`);
