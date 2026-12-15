import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch();
try{
 for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000});
  const errors=[],external=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url());});
  await p.goto(pathToFileURL(resolve('index.html')).href);
  const n=await p.evaluate(()=>{
   let count=0;
   for(const stage of [0,1,2,3,4,'shot'])for(const diff of [0,1,2])for(const q of E.makeDeck(stage,diff,24)){
    const expected=x=>q.l.a.n*x/q.l.a.d+q.l.b.n/q.l.b.d;
    for(const x of [-2,0,2])if(Math.abs(num(val(q.l,Q(x)))-expected(x))>1e-8)throw Error('equation and graph disagree');
    const pts=guide(q.l), [a,b]=pts;if(!E.on(q.l,a)||!E.on(q.l,b)||eq(a.x,b.x))throw Error('invalid points');
    if(!same(E.fromPoints(a,b),q.l))throw Error('two-point equation changed');count++;
   }
   return count;
  });
  assert.ok(n>200);
  await p.evaluate(()=>{start(3);while(run.deck[run.i].kind!=='equation'&&run.i+1<run.deck.length)next()});
  if(width<500){
   assert.equal(await p.locator('.bottom').evaluate(e=>getComputedStyle(e).position),'static');
   const keys=await p.locator('[data-choose]').evaluateAll(els=>els.map(e=>e.getAttribute('data-choose')));
   assert.ok(keys.length>0);
   for(const key of keys)await p.locator('[data-choose="'+key+'"]').tap();
  }
  await p.evaluate(()=>{freeFlight();document.querySelector('#fas').dispatchEvent(new Event('input'));if(practice)throw Error('free exploration scored');start(1)});
  const statuses=await p.evaluate(()=>{
   const fill=q=>{
    Object.assign(run.state,{a:q.l.a,b:q.l.b,points:q.kind==='coord'?q.targets.slice(0,1):q.kind==='intercept-axis'?[point(Q(0),q.l.b)]:guide(q.l),graph:q.l});
    renderGame();
   };
   const question=()=>run.deck[run.i];
   fill(question());
   if(practice.snapshot().problems)throw Error('preview counted');
   commit();commit();next();
   $('hint').click();fill(question());commit();next();
   $('hint').click();$('hint').click();fill(question());commit();next();
   fill(question());Object.assign(run.state,{a:Q(73),b:Q(56),graph:line(Q(73),Q(56)),points:[point(Q(0),Q(56)),point(Q(1),Q(20))]});
   if(question().kind==='sign')run.state.a=Q(Math.sign(question().l.a.n)===1?-1:1);
   renderGame();commit();fill(question());commit();
   const s=practice.snapshot();return [s.problems,s.selfCorrect,s.hintCorrect,s.answersViewed,s.retryCorrect,s.bestCombo,s.rate,s.selfRate];
  });
  assert.deepEqual(statuses,[4,1,1,1,1,1,.75,.25]);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await p.evaluate(()=>finish());
  assert.match(await p.locator('#practiceSummary').textContent(),/75%.*25%/);
  await p.locator('#langBtn').click();
  await p.locator('#modeBtn').click();
  await p.evaluate(()=>{start('time');if(practice)throw Error('time shared');home();});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('LINE PILOT PASS',width,height,n);
  await p.close();
 }
}finally{await browser.close();}
