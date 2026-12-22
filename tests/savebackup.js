/* the second copy of the save (Molten 7.16.6): a damaged save must not start a new game; a missing save must */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
let fails=0;const ok=(v,m)=>{console.log((v?'ok   ':'FAIL ')+m);if(!v)fails++};
const url='file://'+path.resolve(__dirname,'../index.html');
/* the page saves when it is left, so the storage is set up before the game's own code runs on the next load */
const load=async setup=>{await p.goto('about:blank');const c=p.context();const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));
 await q.addInitScript(setup);await q.goto(url);await q.waitForFunction(()=>window.__smelt);const m=await q.evaluate(()=>({m:window.__smelt.S.money,bak:!!localStorage.getItem('glass.save6b')}));await q.close();return m};
const good=JSON.stringify({v:6,money:4321,ph:0,moved:true,heats:3});
const set=(k,v)=>`${v==null?`localStorage.removeItem('${k}')`:`localStorage.setItem('${k}',${JSON.stringify(v)})`};`;
let r=await load(set('glass.save6',good)+set('glass.save6b',null));ok(r.m>=4321&&r.bak,'a good save loads and is copied ('+Math.round(r.m)+')');
r=await load(set('glass.save6',good.slice(0,30))+set('glass.save6b',good));ok(r.m>=4321,'a cut-off save: the copy is used ('+Math.round(r.m)+')');
r=await load(set('glass.save6',null)+set('glass.save6b',good));ok(r.m<4321,'no save at all: a new game ('+Math.round(r.m)+')');
r=await load(set('glass.save6','[]')+set('glass.save6b','{'));ok(r.m<4321,'both damaged: a new game, no crash ('+Math.round(r.m)+')');
ok(!errs.length,'no page errors '+errs.join(' | '));await b.close();console.log(fails?'FAIL '+fails:'PASS');process.exitCode=fails?1:0})();
