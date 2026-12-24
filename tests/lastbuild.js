// After the last build (node): the game goes on, nothing takes over the screen. With the projects (gpOpen) in the build the goal
// line points to the project 'city' until it is finished; without them it shows the ordinary goals. New Mill and reset still work.
// usage: node tests/lastbuild.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const fresh=()=>{H.store.clear();const W=H.boot();W.S.heats=99;W.S.st.slagT=999;W.S.money=1e14;W.G.mode='play';return W};
const run=(W,s)=>{for(let i=0;i<s/DT;i++){if(W.G.modal)W.closeModal();W.update(DT)}};
const goal=W=>{W.hud();const g=W.phaseGoal();return g&&g.m||''};
delete global.gpOpen;
{const W=fresh();W.toEra(12);ok(W.S.ph===W.BUILDS.length&&!W.nextBuild(),'era 12: every build is done');let ex=0;try{run(W,90);W.draw();W.hud();W.syncMenu()}catch(e){ex++;console.log(e.stack)}
 ok(!ex&&W.S.st.steelT>0,'the works run on ('+Math.round(W.S.st.steelT)+' t cast)');ok(!/city/i.test(goal(W)),'without the projects: no city goal ("'+goal(W)+'")');
 let n=0;global.gpOpen=()=>n++;ok(/city under glass/i.test(goal(W))&&W.phaseGoal().gp==='city'&&W.phaseGoal().p===0,'with the projects: the goal is the city');
 W.S.gp={city:{s:2}};ok(W.phaseGoal().p===.4,'its progress follows the steps');W.S.gp.city.s=5;ok(!/city/i.test(goal(W)),'gone when the city is finished');
 W.S.gp={};W.S.gp.city=null;ok(/city/i.test(goal(W)),'a damaged field counts as not started');delete W.S.gp;delete global.gpOpen}
{global.gpOpen=()=>{};const W=fresh();W.toEra(11);ok(!/city/i.test(goal(W))&&W.nextBuild(),'era 11: the next build is the goal, not the city');delete global.gpOpen}
/* New Mill keeps what was seen once; reset starts over */
{const W=fresh();W.toEra(12);W.S.wn='x';W.S.bxTip=1;W.S.earned=W.S.lvE=1e30;W.doPrestige();ok(W.S.wn==='x'&&W.S.bxTip===1&&W.S.ph===0&&W.S.pres.pts>0,"What's new and the 2x tip stay seen after a New Mill (+"+W.S.pres.pts+')');run(W,5);W.doReset();run(W,1);ok(W.S.ph===0&&!W.S.pres.pts,'reset starts a new game')}
ok(H.errorsRef()===0,'no console errors');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
