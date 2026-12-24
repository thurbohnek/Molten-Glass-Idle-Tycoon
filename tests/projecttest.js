// Giga projects (5u_projects.js): the 13 sites and their stages, deliveries from the counter, the keystone step, rewards and the works
// bonus, sites carried on in later eras, save/reload, broken saves, cold repair and reset, the words of the texts.
// usage: node tests/projecttest.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const fresh=()=>{H.store.clear();document.hidden=false;return H.boot()};
const run=(W,s)=>{for(let i=0;i<s/DT;i++)W.update(DT)};
const ready=()=>{const W=fresh();W.S.heats=20;run(W,1);return[W,W.ct.gp]};
const sell=(W,k,t)=>{const m=W.S.money;W.sell(W.P,{k,t,q:1},W.TGm.bil1);return W.S.money-m};

/* 1: the data */
{const[W,g]=ready();const ids='palm,lens,station,mirror,tower,hall,cable,pyramid,solar,valley,archive,scope,city';ok(g.GPL.map(p=>p.id).join()===ids,'13 projects in order');
 ok(g.GPL.every((p,i)=>p.era===i),'one for each era');{const c=g.GPM.cable,a=c.d+c.stages.map(s=>s.x).join(' ');ok(!/1977/.test(c.yr+a)&&/1988/.test(a)&&/1970s/.test(a),'the ocean cable is not dated 1977')}ok(g.GPL.every(p=>p.stages.length===5&&p.stages.every(s=>s.n&&s.x&&s.kn&&s.t>0&&s.shape)),'five full stages each');
 ok(g.GPL.every(p=>p.stages.every((s,i)=>!i||s.t>p.stages[i-1].t)),'every stage is larger than the one before');
 const all=g.GPL.flatMap(p=>[p.n,p.d,...p.stages.flatMap(s=>[s.n,s.x,s.kn])]),re=/\bsteel|\bingot|\bbillet|\bscrap\b|\bladles?\b|\bslag|\brebar|\bconverter|\bhelpers?\b|\bphases?\b|\bskips?\b|\bores?\b|\bstrands?\b|\bmills?\b|\bspark|\bplasma\b|\basteroid|\bpellet|\bcasters?\b|Norw|[æøåÆØÅ]/i;
 ok(!all.some(s=>re.test(s)),'no words of a steelworks '+(all.find(s=>re.test(s))||''));ok(g.GPL.filter(p=>p.era>=9).every(p=>/^Imagined/.test(p.d)),'the future ones say they are imagined');
 const len=Math.max(...g.GPL.flatMap(p=>p.stages.map(s=>s.x.length)));ok(len<=190,'texts stay short (longest '+len+')');ok(g.GPL.every(p=>g.GPMOD[p.id]&&g.GPMOD[p.id].length===5),'a model in five parts for each')}

/* 2: opening, choosing, delivering */
{const W=fresh(),g=W.ct.gp;run(W,1);ok(!g.gpIsOpen('palm')&&g.gpBadge()===0,'a brand new game is left in peace');W.S.heats=20;ok(g.gpIsOpen('palm')&&!g.gpIsOpen('lens'),'the first site opens after the first sales, the next with its era');
 ok(g.gpBadge()===1,'the badge asks for a site to be chosen');const p0=sell(W,'ingot',2);ok(g.gpPick('palm')&&W.S.gps.sh===.25&&g.gpBadge()===0,'choosing a site starts deliveries at 25 %');ok(!g.gpPick('lens'),'a closed site cannot be chosen');
 const p1=sell(W,'ingot',2);ok(Math.abs(p1-p0*.75)<1e-6&&Math.abs(W.S.gp.palm.t-.5)<1e-9,'a quarter of the load goes to the site and is not paid for ('+p0.toFixed(2)+' → '+p1.toFixed(2)+')');ok(Math.abs(W.S.gp.palm.v-p0*.25)<1e-6,'its value is remembered');
 g.gpShare(.5);const p2=sell(W,'ingot',2);ok(Math.abs(p2-p0*.5)<1e-6,'half');const p3=sell(W,'slag',2);ok(W.S.gp.palm.t===1.5&&p3>=0,'waste glass is not building glass');g.gpShare(0);ok(Math.abs(sell(W,'ingot',2)-p0)<1e-6,'nothing: paid in full');g.gpShare(.7);ok(W.S.gps.sh===0,'only the three shares');
 /* full */g.gpShare(.5);const n=W.S.gp.palm.n;let i=0;while(!g.gpFull('palm')&&i++<900)sell(W,'ingot',2);ok(g.gpFull('palm')&&Math.abs(W.S.gp.palm.t-n)<1e-6,'the stage fills to '+n+' t and no further');ok(Math.abs(sell(W,'ingot',2)-p0)<1e-6,'after that the glass is paid for in full again');ok(g.gpBadge()===1&&W.S.gp.palm.s===0,'it waits for its keystone, the badge says so');
 /* raise */const v=W.S.gp.palm.v,m=W.S.money,r=g.gpRaise('palm',1);ok(W.S.gp.palm.s===1&&W.S.gp.palm.t===0&&W.S.money-m>=v*1.14,'the stage stands, the builders pay more than the glass was worth');ok(r.b1>r.b0&&Math.abs(g.gpBonus()-1.01)<1e-9,'works bonus ×'+g.gpBonus());
 const p4=sell(W,'slag',2);ok(Math.abs(p4/p3-1.01*1.005)<1e-6,'the bonus counts on sales, and so does the reputation');for(let k=0;k<4;k++){g.gpDeliver(1e6,'ingot',1);g.gpRaise('palm',.6)}ok(W.S.gp.palm.s===5&&Math.abs(g.gpBonus()-1.07)<1e-9,'a whole project: +7 %');ok(W.S.gps.a===null&&g.gpRaise('palm',1)===null,'and it is finished');ok(g.gpDeliver(5,'ingot',1)===0,'nothing is sent to a finished site')}

/* 3: later eras, amounts */
{const[W,g]=ready();g.gpPick('palm');W.toEra(3);run(W,1);ok(g.gpIsOpen('palm')&&g.gpIsOpen('mirror')&&!g.gpIsOpen('tower'),'older sites stay open in later eras');
 for(const r of[0,.01,.2,5,500]){W.S.ob.r=r?{ingot:r}:{};let bad2=0;for(const p of g.GPL)for(let s=0;s<5;s++){const n=g.gpNeed(p.id,s),t=p.stages[s].t,L=1+p.era*g.GPC.len;if(!(n>=t*.22&&n<=t*3.2*L))bad2++}ok(!bad2,'amounts stay near the table when the works sells '+r*60+' t/min')}
 for(const p of g.GPL)g.gpSet(p.id,5);ok(Math.abs(g.gpBonus()-(1+13*.07))<1e-9,'all of it: ×'+g.gpBonus().toFixed(2))}

/* the pace: with half of a normal era's sales the first project takes 20-40 minutes, the last ones up to about three times that */
{const[W,g]=ready();const R=[8,20,120,470,1000,1700,1950,2000,2100,2200,2400,3100,3400];const m=g.GPL.map((p,i)=>{W.S.ob.r={ingot:R[i]/60};let t=0;for(let s=0;s<5;s++)t+=g.gpNeed(p.id,s);return t/(R[i]*.5)});ok(m.every((x,i)=>x>=20*(1+g.GPL[i].era*g.GPC.len)&&x<=40*(1+g.GPL[i].era*g.GPC.len)),'minutes of delivery for each project at half share: '+m.map(x=>x.toFixed(0)).join(' '))}

/* 4: save, reload, broken saves */
{const[W,g]=ready();g.gpPick('palm');g.gpShare(.5);sell(W,'ingot',4);g.gpRaise('palm',.8);sell(W,'ingot',4);const t=W.S.gp.palm.t,n=W.S.gp.palm.n;W.save();const W2=H.boot(),g2=W2.ct.gp;ok(Math.abs(g2.gpBonus()-1.01)<1e-9,'the bonus is there before the first frame');run(W2,.2);
 ok(W2.S.gp.palm.s===1&&W2.S.gp.palm.t===t&&W2.S.gp.palm.n===n&&W2.S.gps.a==='palm'&&W2.S.gps.sh===.5,'a reload keeps the site, tonnes and share');
 for(const v of[null,5,'x',[],{palm:null},{palm:{s:'a',t:NaN,k:7,v:-4}},{palm:{s:99,t:1e99}},{moon:{s:3}}]){W2.S.gp=v;W2.S.gps=v;W2.save();const W3=H.boot(),g3=W3.ct.gp;run(W3,.2);sell(W3,'ingot',2);const b=g3.gpBonus();ok(isFinite(b)&&b>=1&&b<1.4&&isFinite(W3.S.money)&&W3.S.gp&&!Array.isArray(W3.S.gp),'broken save '+JSON.stringify(v)+' is mended (×'+b.toFixed(2)+')')}}

/* 5: cold repair keeps them, a reset does not; the time away */
{const[W,g]=ready();g.gpSet('palm',5);g.gpSet('lens',2,.5);W.S.lvE=1e12;if(typeof W.doPrestige==='function'){W.doPrestige();run(W,.2);ok(W.S.gp.palm.s===5&&W.S.gp.lens.s===2&&g.gpIsOpen('lens'),'the sites live through a cold repair')}
 if(typeof W.doReset==='function'){W.doReset();run(W,.2);ok(!Object.keys(W.S.gp).length&&g.gpBonus()===1,'a reset starts from an empty field')}}
{const[W,g]=ready();g.gpPick('palm');W.S.ob.r={ingot:.05};g.gpShare(.5);g.gpAway(300);const t=W.S.gp.palm.t;ok(Math.abs(t-.05*300*.3*.5)<1e-6,'five minutes away sent '+t.toFixed(2)+' t');g.gpAway(1e9);ok(W.S.gp.palm.t<=g.gpNeed('palm')+1e-9,'never more than the stage takes')}

/* 6: the bench, and a long run */
{const[W,g]=ready();g.gpSet('palm',0,1);const job=g.gpJob('palm');ok(job&&job.shape==='rondel'&&typeof job.done==='function','the bench gets the job: '+(job&&job.title));job.done(.9);ok(W.S.gp.palm.s===1,'a delivered keystone raises the stage');job.done(.9);ok(W.S.gp.palm.s===1,'only once');delete global.bnOpen;
 for(const k in W.HIRE)if(W.stOn(k))W.hire(k,W.HIRE[k].costs.length);for(const id of['kran','malmkran','operator','osekran','ladle'])W.setLv(id,1);g.gpPick('palm');g.gpShare(.5);const a=W.S.gp.palm.w;run(W,600);ok(W.S.gp.palm.w>a&&isFinite(W.S.money)&&W.S.gp.palm.t<=W.S.gp.palm.n,'the hands deliver by themselves: '+(W.S.gp.palm.w-a).toFixed(1)+' t in ten minutes');ok(H.errorsRef()===0,'no errors')}
/* 7: the film's last card (it once failed on a missing function, and the film never ended) */
{const[W,g]=ready();g.gpSet('all',5);let e='';try{const U=g.GPU,el=()=>({innerHTML:'',classList:{add(){},remove(){}},querySelector:()=>null});U.film={sh:['palm','city'],t0:0,d:4,end:8,rd:0,L:{}};U.fin=el();U.ov=el();U.ui=el();g.gpFilmEnd()}catch(x){e=x.message}ok(!e&&/Time at the works/.test(g.GPU.fin.innerHTML),'the film ends with its card '+e)}
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
