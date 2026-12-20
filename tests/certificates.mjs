import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch();
try{
 const p=await browser.newPage({viewport:{width:375,height:667},hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 const url=process.argv[2]?pathToFileURL(resolve(process.argv[2])).href:'http://127.0.0.1:8791/';
 p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:8791/'))errors.push(r.url())});
 p.setDefaultTimeout(4500);
 await p.goto(url);
 const c=s=>p.locator(s).first().click();
 const records=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('manaty.line-pilot.certificates.v1')||'[]'));
 const runCourse=async(stage,help)=>{
  const n=await p.evaluate(([stage,help])=>{
   start(stage);
   if(help==='resume'){home();resume()}
   const n=run.deck.length;
   for(let i=0;i<n;i++){
    if(i===0){
     if(help==='hint'||help==='reveal')$('hint').click();
     if(help==='reveal')$('hint').click();
     if(help==='retry'){run.state.a=Q(38);run.state.b=Q(15);renderGame();commit()}
    }
    const q=run.deck[i],pts=guide(q.l).sort((a,b)=>Math.abs(num(a.x))-Math.abs(num(b.x)));
    Object.assign(run.state,{a:q.l.a,b:q.l.b,points:q.kind==='coord'?q.targets.slice(0,1):q.kind==='intercept-axis'?[point(Q(0),q.l.b)]:pts,graph:q.l});
    renderGame();commit();commit();
    if(!run.state.correct)throw Error('bad '+q.kind);
    if(i<n-1)next();
   }
   return n;
  },[stage,help]);
  assert.equal(n,stage===0?11:8);
  await c('#commit');
  if(help==='resume'){
   assert.equal(await p.locator('#openCert').count(),0);return;
  }
  await p.waitForSelector('#openCert');
  const [r]=await records();
  assert.equal(r.tier,help?'SILVER':'GOLD');
  assert.equal(r.scores.problems,n);
  assert.equal(r.scores.answersViewed,Number(help==='reveal'));
  assert.equal(r.scores.retryCorrect,Number(help==='retry'));
  assert.equal(r.scores.hintsUsed,Number(help==='hint'||help==='reveal'));
  assert.equal(r.scores.selfCorrect,n-Number(!!help));
  assert.equal(r.mode,stage==='shot'?'shot':'stage-'+stage);
  return r;
 };
 const preview=async()=>{
  await p.fill('#certName','Test Learner');await c('#certMake');
  await p.waitForFunction(()=>$('certImage').naturalWidth===2400||$('certStatus').textContent.length>18);
  assert.equal(await p.innerText('#certStatus'),'');
  assert.equal(await p.evaluate(()=>$('certImage').naturalHeight),1600);
  const [download]=await Promise.all([p.waitForEvent('download'),c('#certSave')]);
  assert.ok(!download.suggestedFilename().includes('Learner'));
  assert.ok(!await p.evaluate(()=>JSON.stringify(localStorage).includes('Test Learner')));
  await c('#certClose');await p.waitForFunction(()=>$('certName').value==='');
 };
 await c('#settingsBtn');await p.selectOption('#language','zh-CN');await c('#night');await c('#closeSettings');
 assert.equal(await p.getAttribute('html','lang'),'zh-CN');
 await p.evaluate(()=>{start(3);$('hint').click();$('hint').click()});
 assert.match(await p.innerText('.feedback'),/横向变化量/);
 await c('#langBtn');assert.match(await p.innerText('.feedback'),/傾き/);
 await c('#homeBtn');
 for(const stage of [0,1,2,3,4,'shot']){
  for(const help of [null,'hint']){
   const r=await runCourse(stage,help);
   assert.ok(r.elapsedMs>=0);
   if(stage===0){await c('#openCert');await preview()}
  }
 }
 await runCourse(3,'retry');await runCourse(3,'reveal');
 const original=await records();
 assert.equal(original.length,14);
 assert.equal(new Set(original.map(x=>x.number)).size,14);
 for(const lang of ['ja','en','zh-CN']){
  await p.evaluate(lang=>switchLanguage(lang),lang);
  const pixels=await p.evaluate(async()=>{
   const list=await archive.list(),out=[];
   for(const r of list.slice(-2)){
    const draw=name=>painter.render(r,name,certOptions(r));
    const first=await draw('Sample'),other=await draw('学'.repeat(64));
    const a=first.getContext('2d').getImageData(0,0,2400,1600).data;
    const b=other.getContext('2d').getImageData(0,0,2400,1600).data;
    let changed=false,outside=false;
    for(let i=0;i<a.length;i++)if(a[i]!==b[i]){
     const y=Math.floor(i/9600);if(y>=520&&y<=675)changed=true;else outside=true;
    }
    out.push([changed,outside,(await painter.png(other)).size>0]);
   }
   return out;
  });
  assert.deepEqual(pixels,[[true,false,true],[true,false,true]]);
 }
 assert.deepEqual(await records(),original);
 await runCourse(1,'resume');
 await p.evaluate(()=>{start(2);finish();start('time');finish();freeFlight();home()});
 assert.deepEqual(await records(),original);
 await p.reload();await c('#settingsBtn');await c('#history');await c('#certRecords button');await preview();
 assert.deepEqual(await records(),original);
 await c('#closeSettings');
 await p.evaluate(()=>{const key='manaty.line-pilot.certificates.v1',list=JSON.parse(localStorage[key]);list[0].code='INVALID';localStorage[key]=JSON.stringify(list)});
 await c('#settingsBtn');await c('#history');await p.waitForSelector('#certRecords button');
 assert.equal(await p.locator('#certRecords button').count(),14);
 p.once('dialog',d=>d.accept());await p.locator('#certRecords button').last().click();
 assert.equal((await records()).length,0);
 assert.deepEqual(errors,[]);
 console.log('LINE PILOT certificate checks passed',url);
}finally{await browser.close()}
