// Phase 6 regression (node): eras 11–12 after cold electrolysis – strip casting (2060) and maglev freight (2070), the last build.
// The builds come in order on their plots in the band under the works (which opens for walking). Each line produces and earns;
// bottlenecks name the right upgrade; save/load keeps the state; a save from a later era of an older version is clamped to the last one.
// usage: node tests/era12test.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const fresh=()=>{H.store.clear();const W=H.boot();W.S.heats=99;W.S.st.slagT=999;W.S.money=1e14;return W};
/* a card that opens by itself (the route choice comes ~15 s after a new era) is closed like a player would */
const run=(W,s)=>{for(let i=0;i<s/DT;i++){if(W.G.modal)W.closeModal();W.update(DT)}};
const maxAll=W=>{for(let k=0;k<2;k++)for(const u of W.UP)if(W.upOpen(u))W.setLv(u.id,u.max);for(const st in W.HIRE)W.hire(st,W.HIRE[st].costs.length)};
const stand=(W,d,s)=>{const P=W.P,x=d.x,y=d.y;W.G.padsArmed=true;d.lock=false;W.G.go=null;for(let i=0;i<s/DT;i++){P.x=x;P.y=y;P.vx=P.vy=0;W.update(DT)}};
const reach=(W,x,y)=>{W.rebuildNav();const f=W.field(W.START.x,W.START.y),NC=20,GW=Math.ceil((W.WW-W.WX0)/NC);for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const i=Math.floor((x-W.WX0)/NC)+di,j=Math.floor(y/NC)+dj;if(i>=0&&j>=0&&i<GW&&f[j*GW+i]>=0)return true}return false};
let ex=0;const drawOK=W=>{try{W.draw()}catch(e){ex++;if(ex<3)console.log(e.stack)}};
/* 1. the builds unlock in order, each on its own plot in the Earth band, bought by standing on the pad */
{const W=fresh();W.toEra(10);maxAll(W);run(W,5);
 ok(W.bandOn()&&!W.blockedPt(200,1900,14)&&W.blockedPt(200,2390,0),'after the induction furnace the Earth band is walkable; Earth\'s edge is not');
 const want=[['strip',11],['eroll',11],['mag',12]];
 for(const[id,e]of want){const b=W.nextBuild();ok(b&&b.id===id,'next build: '+id+(b?' ('+b.id+')':''));if(!b||b.id!==id)break;
  const z=W.ZN[b.z];ok(W.vis(W.PAD.build)&&W.inZone(z,W.PAD.build.x,W.PAD.build.y,26)&&reach(W,W.PAD.build.x,W.PAD.build.y),'  its pad stands on its plot '+z.id+' and can be walked to');
  stand(W,W.PAD.build,12);ok(W.B_(id)&&W.era()===e&&W.ET()==='ind','  built → era '+W.era()+' (want '+e+'), the melt shop keeps its induction furnace');drawOK(W);}
 ok(W.S.ph===W.BUILDS.length&&!W.nextBuild()&&W.era()===W.ERA.length-1,'every build done: the works are complete')}
/* 2. toEra 11…12 and each line's production and income */
for(const e of[11,12]){const W=fresh();W.toEra(e);ok(W.era()===e,'toEra('+e+') → era '+W.era());maxAll(W);
 const m0=W.S.money,e0=W.S.earned;run(W,150);drawOK(W);
 ok(W.rate('strip')>0&&W.rate('v:strip')>0&&W.rate('f:ew>strip')>0,'  strip line: plates → coils ('+W.fmt(W.rate('strip'))+' t/min, '+W.kr(W.rate('v:strip'),'/min')+')');
 if(e>=12)ok(W.neOut()==='mag'&&W.SELLM.mag()>W.SELLM.kai()&&W.TGm.bil1.sell==='mag','  maglev is the best outlet (×'+(W.SELLM.mag()/W.SELLM.kai()).toFixed(2)+' of the ship)');
 ok(W.S.earned>e0&&W.rate('v:salg')>0&&isFinite(W.S.money),'  earns: '+W.kr(W.rate('v:salg'),'/min'));
 const st=['strip','mag'].filter(z=>W.stOn(z)).map(z=>z+': '+W.status(z).t);ok(st.every(t=>!/undefined|NaN/.test(t)),'  status chips: '+st.join(' | '))}
/* 3. bottlenecks name their upgrade */
for(const[tag,lvs,zone,want,ids]of[['belt caster',{bspd:0},'strip','Flaskehals: båndstøperen',['bspd']],['induction tundish',{tund:0},'strip','Flaskehals: induksjonsfordeleren',['tund']]]){
 const W=fresh();W.toEra(12);maxAll(W);for(const k in lvs)W.setLv(k,lvs[k]);run(W,150);const st=W.status(zone);
 ok(st&&st.lv===2&&st.t===W.t_(want)&&ids.every(i=>W.urgentIds(zone).indexOf(i)>=0),tag+' held back → '+zone+' says "'+(st&&st.t)+'", urgent '+W.urgentIds(zone).join(','))}
/* few tanks: the strip line's plate robot comes first, so the induction furnace waits for plates and the tank house is flagged */
{const W=fresh();W.toEra(11);maxAll(W);W.setLv('tanks',0);W.setLv('ewcur',0);run(W,150);const st=W.status('strip'),e=W.status('ew'),o=W.status('ovn');
 ok(st.lv===0&&e.lv===2&&e.t===W.t_('Flaskehals: elektrolysekar')&&o.lv===1&&W.urgentIds('ew').indexOf('tanks')>=0,'few electrolysis tanks: the strip line runs, the furnace waits ("'+o.t+'"), the tank house is flagged ("'+e.t+'")')}
/* fully upgraded: the tank house also makes the strip line's share – the induction furnace is not starved (it is the limit) */
{const W=fresh();W.toEra(11);maxAll(W);run(W,150);const o=W.status0('ovn'),e=W.status0('ew');
 ok(o.t===W.t_('Flaskehals: ovnen')&&e.lv<2&&Math.abs(W.ewTot()-W.ewRate()-W.neRates.strip())<1e-6,'fully upgraded: the tank house covers the strip line, the furnace is the limit ("'+o.t+'", tanks "'+e.t+'")')}
/* 4. upgrades: every new one has a pad on its control plot, and a subtitle */
{const W=fresh();W.toEra(12);W.layoutPads();for(const id of['bspd','tund','coiler','gauge','magp','vac']){const u=W.UPm[id],d=W.PAD['u_'+id];
  ok(W.upAvail(u)&&W.vis(d)&&W.inZone(W.ZN[u.st],d.x,d.y,26)&&reach(W,d.x,d.y)&&!W.blockedPt(d.x,d.y,4)&&W.upSub(u)&&!/undefined|NaN/.test(W.upSub(u)),'pad '+id+' on '+u.st+': '+W.padName(d)+' · '+W.upSub(u))}}
/* 5. save / load keeps the eras and the buffers; a pre-Phase 6 save loads with defaults */
{const W=fresh();W.toEra(12);maxAll(W);run(W,60);W.S.ne.mag=77;W.save();const W2=H.boot();
 ok(W2.era()===12&&W2.WH===2400&&W2.S.ne.mag>70&&W2.B_('mag'),'save/load keeps era 12 and the strip magazine');const h=W2.S.st.soldK.scoil||0;run(W2,60);drawOK(W2);ok((W2.S.st.soldK.scoil||0)>h,'runs on after the reload')}
/* a save of an older version, two eras further on, with the fields and builds that are gone */
{const W=fresh();W.toEra(12);maxAll(W);W.save();const raw=JSON.parse(H.store.get('glass.save6'));raw.ph=W.BUILDS.length+4;for(const b of['lpad','moon','ast','smir'])raw.b[b]=1;for(const u of['lcad','mpow','atug'])raw.lv[u]=5;
 raw.paid['b:smir']=7;raw.endSeen=1;raw.mars={b:11,ark:{sec:12,fly:{k:3}},P:{x:1,y:2}};Object.assign(raw.ne,{reg:5,iron:9,ship:{t:2}});raw.st.soldK.lsteel=4;raw.st.soldK.feni=4;H.store.set('glass.save6',JSON.stringify(raw));
 const W2=H.boot(),S=W2.S;ok(W2.era()===12&&S.ph===W2.BUILDS.length&&!W2.nextBuild(),'an older save from era 14 opens in the last era');
 ok(!('mars' in S)&&!('endSeen' in S)&&!S.b.lpad&&!S.b.smir&&!('lcad' in S.lv)&&!S.paid['b:smir']&&!('reg' in S.ne)&&!('ship' in S.ne),'its old fields, builds and upgrades are dropped');
 const e0=S.earned;run(W2,60);drawOK(W2);W2.syncMenu();W2.hud();ok(S.earned>e0&&isFinite(S.money),'it runs and earns')}
{H.store.clear();const W=H.boot();W.S.heats=99;W.toEra(10);const raw=JSON.parse(JSON.stringify(W.S));delete raw.ne;H.store.set('glass.save6',JSON.stringify(raw));const W2=H.boot();
 ok(W2.era()===10&&W2.S.ne&&W2.S.ne.mag===0&&W2.nextBuild().id==='strip'&&W2.WH===2400,'a 2050 save without Phase 6 state loads; next build: strip casting')}
/* 6. late-game money past $1T gets its own suffixes (it used to read "$1000000T") */
{const W=H.boot(),k=[[5.5e14,'$550T'],[1e15,'$1Qa'],[2.5e18,'$2.5Qi'],[1e21,'$1Sx'],[1.5e40,'$1.5e40'],[Infinity,'$∞']].filter(([v,s])=>W.kr(v)!==s);ok(!k.length,'money format past $1T: '+(k.length?k.map(([v,s])=>v+' → '+W.kr(v)+' (want '+s+')').join(', '):'T, Qa, Qi, Sx … then e-notation'))}
ok(ex===0,'drawing every era without errors');
ok(H.errorsRef()===0,'no console errors');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
