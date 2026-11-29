// Run with Node.js: node tests/learning-core.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const scripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(code=>new vm.Script(code));
const box={module:{exports:{}}};vm.runInNewContext(scripts[0],box);const E=box.module.exports;
const code=scripts[1],core=code.slice(code.indexOf('const LF='),code.indexOf('let lab=null;'));
const LF=new Function('E',core+';return LF;')(E);
let seed=20261130;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let generated=0,areaChecks=0,reverse=0;
for(let d=0;d<3;d++)for(const k of ['slope','decode','points','rate','parallel','cross','cut','transform'])for(let i=0;i<8;i++)for(let n=0;n<10;n++){
 const q=LF.make(k,i,d,rng);generated++;
 if(k==='cut'){
  assert(LF.cutCorrect(q,q.sol));assert(!LF.cutCorrect(q,E.line(q.initialA,q.initialB)));
  for(const a of q.as){const b=q.pivot?E.sub(q.pivot.y,E.mul(a,q.pivot.x)):q.bs[Math.floor(rng()*q.bs.length)];const z=LF.split(q.poly,E.line(a,b));assert(E.eq(E.add(z.u,z.d),LF.polygonArea(q.poly)));areaChecks++;}
 }else if(['slope','points','rate'].includes(k)){const [p,r]=q.ps;assert(E.eq(E.div(LF.dy(p,r),LF.dx(p,r)),q.l.a));}
 else if(k==='parallel'){assert(E.eq(q.l.a,q.ref.a));assert(!E.eq(q.l.b,q.ref.b));assert(E.on(q.l,q.ps[0]));}
 else if(k==='cross'){assert(!E.eq(q.l.a,q.ref.a));assert(E.on(q.l,q.ps[0])&&E.on(q.ref,q.ps[0]));}
 else if(k==='transform'){assert(E.eq(LF.polygonArea(q.poly),LF.polygonArea([...q.poly.slice(0,2),q.target])));}
}
for(let d=0;d<3;d++)for(const l of E.pools[d]){const [p,r]=E.guide(l);assert(E.assess(E.question('plot',l,d),{points:[r,p]}));reverse++;if(d===0)assert(E.coefficientOptions(l,E.slopeSets[0],'a',4).every(q=>q.d===1));}
assert(E.eq(LF.parse('6/9'),E.Q(2,3)));assert(E.eq(LF.parse('−3/2'),E.Q(-3,2)));assert.equal(LF.parse('1/0'),null);
console.log({generated,areaChecks,reverse});
