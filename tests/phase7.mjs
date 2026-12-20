import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch();
try{
 for(const [width,height] of [[320,568],[375,667],[390,844],[844,390],[1366,768]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});
  p.setDefaultTimeout(2600);
  const errors=[];
  p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(pathToFileURL(resolve(process.argv[2]||'index.html')).href);
  const c=s=>p.locator(s).click();
  const signature=()=>p.evaluate(()=>JSON.stringify([data.records,data.resume]));
  const before=await signature();
  await c('#routeStart');
  const check=async()=>{
   const result=await p.evaluate(()=>[document.documentElement.scrollWidth,Math.ceil(document.querySelector('.routeNav').getBoundingClientRect().bottom+scrollY),route.step]);
   assert.ok(result[0]<=width&&result[1]<=height,JSON.stringify({width,height,result}));
  };
  if(width===320)await p.evaluate(()=>{
   for(let d=0;d<=2;d++)for(let j=0;j<100;j++){
    const {A,B,choices,l,answers}=routeQuestion(d);
    const x=B.x.n-A.x.n,y=B.y.n-A.y.n;
    const expected=[x,y,y/x,A.y.n-A.x.n*y/x];
    if(x<=0||y===0||!A.x.n||!B.x.n||!E.on(l,A)||!E.on(l,B))throw Error('bad points');
    choices.forEach((opts,k)=>{
     if(opts.length!==4||new Set(opts.map(E.key)).size!==4||opts.filter(v=>eq(v,answers[k])).length!==1||
      Math.abs(num(answers[k])-expected[k])>1e-9)throw Error('bad options');
    });
   }
  });
  await c('#settingsBtn');await c('#night');await c('#closeSettings');
  await c('#modeBtn');await c('#langBtn');
  assert.equal(await p.evaluate(()=>data.night&&data.simple&&data.lang==='en'&&!practice),true);
  const pick=async good=>{
   const index=await p.evaluate(good=>route.choices[route.step].findIndex(v=>eq(v,route.answers[route.step])===good),good);
   await c('[data-route-answer="'+index+'"]');
  };
  for(let j=0;j<4;j++){
   await check();await pick(false);await check();
   assert.equal(await p.evaluate(()=>route.step),j);
   await pick(true);
  }
  await check();await c('#routePrev');await c('#routeHint');await c('#langBtn');assert.equal(await p.getAttribute('html','lang'),'zh-CN');await check();await c('#langBtn');await check();await pick(true);
  const old=await p.evaluate(()=>E.lineKey(route.l));
  await c('#routeNext');assert.notEqual(await p.evaluate(()=>E.lineKey(route.l)),old);
  await c('#routeHome');await c('#free');await c('#pinLine');
  await p.selectOption('#fb',{index:0});
  assert.match(await p.innerText('#freeNote'),/平行移動/);
  await p.selectOption('#fa',{index:0});
  assert.match(await p.innerText('#freeNote'),/交点/);
  assert.equal(await p.locator('.graphwrap line[stroke-dasharray]').count(),1);
  assert.equal(await signature(),before);
  await c('#returnFree');
  if(process.argv[2]){
   await c('#lineGate');await p.frameLocator('iframe').locator('#back').click();await p.waitForSelector('iframe',{state:'detached'});
  }
  await p.reload();assert.ok(await p.evaluate(()=>document.body.classList.contains('night')));
  await p.evaluate(()=>home());
  for(const lang of ['ja','en','zh-CN']){
   const failures=await p.evaluate(lang=>{
    data.lang=lang;start(0);
    const problems=[...run.deck,...[1,2,3,4,'shot'].flatMap(stage=>E.makeDeck(stage,2,8))];
    const failures=[];
    for(const item of problems){
     run.i=0;run.deck[0]=item;run.state=stateFor(item);prepare();renderGame();
     const bottom=Math.ceil(document.querySelector('.bottom').getBoundingClientRect().bottom+scrollY);
     if(document.documentElement.scrollWidth>innerWidth+1||bottom>innerHeight+1)failures.push([item.kind,bottom]);
    }
    return failures;
   },lang);
   assert.deepEqual(failures,[]);
  }
  assert.deepEqual(errors,[]);await p.close();console.log('Phase 7 PASS',width);
 }
}finally{await browser.close()}
