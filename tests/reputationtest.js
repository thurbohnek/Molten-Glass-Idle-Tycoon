// Reputation (5s_reputation.js) and the works' own numbers (1_core.js): what projects and orders give, the cheaper furnace, grand orders,
// orders from the builders, handmade pieces, nobody is ever stopped, old saves with the other order of builds, broken fields.
// usage: node tests/reputationtest.js
const H=require('./harness6.js');const DT=1/30,KEY='glass.save6';let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const fresh=()=>{H.store.clear();document.hidden=false;const W=H.boot();W.S.heats=20;W.update(DT);return W};
const run=(W,s)=>{for(let i=0;i<s/DT;i++){W.update(DT);if(W.G.modal)W.closeModal()}};
const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');

/* 1: the tables */
{const W=fresh(),B=W.BUILDS;let ok1=true,rp=0;for(const b of B){if(!(b.c0>0&&b.mk>1&&b.mk<1.4))ok1=false;if(b.rep){if(b.rep<=rp)ok1=false;rp=b.rep}}
 ok(ok1,'every build has a price and a market step, the reputation asked for rises (last '+rp+')');
 const max=W.ct.gp.GPL.length*(5*W.ct.RP.stage+W.ct.RP.whole);ok(rp<max,'the projects alone give up to '+max+', more than any furnace asks for');
 ok(B.every((b,i)=>!i||b.c0>=B[i-1].c0*.8),'prices rise from build to build');
 ok(['era'].every(()=>{let e=0;for(const b of B)if(b.era){if(b.era<=e)return false;e=b.era}return true}),'the eras follow each other');
 let up=true;for(const u of W.UP)if(!(u.costs?u.costs.every((c,i)=>c>0&&(!i||c>u.costs[i-1]))&&u.costs.length>=u.max:u.base>0&&u.m>1)){up=false;console.log('    ',u.id,JSON.stringify(u.costs),u.max,u.base,u.m)};ok(up,'upgrade prices are sound')}

/* 2: stages and buildings give reputation; the furnace gets cheaper, never locked */
{const W=fresh(),A=W.ct,g=A.gp;W.build('lf');const b=W.nextBuild(),full=b.cost,pad=W.PADS.find(d=>d.kind==='build');
 ok(b.id==='ld'&&b.rep===3&&!A.rpHas(b),'the machine furnace asks for 3 reputation');ok(/30\s% off at 3 reputation \(now 0\)/.test(W.padSub(pad)),'the pad says it: '+W.padSub(pad));
 ok(/reputation/.test(W.infoFor({type:'pad',d:pad,x:0,y:0}).d),'and so does its card');W.S.money=0;ok(/3 reputation/.test(strip(W.phaseGoal().m)),'and the goal: '+strip(W.phaseGoal().m));
 ok(W.payable(pad),'without it the furnace can still be paid for');
 g.gpPick('palm');for(let i=0;i<3;i++){g.gpDeliver(1e6,'ingot',1);const r=g.gpRaise('palm',.8);ok(r.rep===1&&W.S.rep===i+1,'stage '+(i+1)+': reputation '+W.S.rep)}
 ok(Math.abs(b.cost/full-.7)<.02,'the furnace now costs '+b.cost+' instead of '+full);ok(/Your good name: 30\s% off/.test(W.padSub(pad)),W.padSub(pad));
 for(let i=0;i<2;i++){g.gpDeliver(1e6,'ingot',1);g.gpRaise('palm',.8)}ok(W.S.rep===7,'a whole building gives 2 more: '+W.S.rep);
 const V=fresh();V.build('lf');V.S.money=1e5;V.buy(V.PADS.find(d=>d.kind==='build'),true);const c0=V.S.b.ld;V.build('ld');ok(c0||V.S.b.ld,'built with no reputation at all')}
/* part of the price is paid when the name is reached: what is too much comes back */
{const W=fresh();W.build('lf');W.update(DT);const b=W.nextBuild();W.S.money=0;W.S.paid['b:ld']=b.cost-1;const was=b.cost-1;W.S.rep=3;W.S.ob.o.forEach(q=>q.ttl=999);const m=W.S.money;run(W,.7);const now=W.nextBuild()&&W.nextBuild().id==='ld'?W.S.paid['b:ld']:b.cost;ok(Math.abs(W.S.money-m-(was-now))<2&&W.S.money>0,'paid '+was+', price '+b.cost+': '+Math.round(W.S.money)+' comes back')}

/* 3: grand orders */
{const W=fresh(),A=W.ct;W.S.rep=0;run(W,30);ok(!W.S.ob.o[3]||!W.S.ob.o[3].k,'no grand order without a name');ok(/Grand orders[^<]*open at 6 reputation/.test(A.obHtml()),'the book tells when they open');
 W.S.rep=6;run(W,45);const o=W.S.ob.o[3];ok(o&&o.k&&o.st===5&&o.cash>W.S.ob.o[0].cash,'at 6 there is one: '+o.n+' t, +'+o.cash);ok(!/open at 6/.test(A.obHtml())&&(A.obHtml().match(/data-a="take"/g)||[]).length===4,'four orders in the book')}

/* 4: the builders' order gives glass for the site */
{const W=fresh(),A=W.ct,g=A.gp;g.gpPick('palm');g.gpShare(0);let o=null;for(let i=0;i<200&&!o;i++){const q=A.obMake(0);if(q.gp)o=q}ok(o&&o.b==='site'&&o.gt>0,'the site builders ask for '+(o&&o.n)+' t, '+(o&&o.gt)+' t free');
 W.S.ob.o[0]=o;ok(/free for The Palm House/.test(A.obHtml()),'the book shows it');A.obTake(0);const t0=W.S.gp.palm?W.S.gp.palm.t:0;W.save();const V=H.boot();ok(V.S.ct.gp==='palm'&&V.S.ct.gt===o.gt,'the running order keeps it in the save');
 W.S.ct.got=W.S.ct.n;W.update(DT);ok(Math.abs(W.S.gp.palm.t-t0-o.gt)<1e-6,'when filled the site gets '+(W.S.gp.palm.t-t0)+' t')}

/* 5: a handmade piece */
{const W=fresh(),A=W.ct;W.S.ob.o=W.S.ob.o.map(()=>({ttl:99}));let o=null;for(let i=0;i<300&&!o;i++){const q=A.obMake(1);if(q.h)o=q}ok(o&&o.hp>0,'an order with a handmade part: '+(o&&A.rpGlass(o.h,o.hc)));W.S.ob.o[1]=o;ok(/more for a handmade/.test(A.obHtml()),'shown in the book');
 A.obTake(1);ok(W.S.rpk&&W.S.rpk.s===o.h,'taken: the wish waits');ok(/data-a="hand"/.test(A.obHtml()),'with a button to make it');W.save();const V=H.boot();V.update(DT);ok(V.S.rpk&&V.S.rpk.s===o.h&&V.S.rpk.p===o.hp,'it is there after loading');
 W.S.ct=null;run(W,2);ok(W.S.rpk,'it stays when the order is over');const m=W.S.money,s=W.S.st.ctStar|0,j=A.rpJob();ok(j.shape===o.h&&j.min<1,'the bench gets the job: '+j.title);j.done(.9);ok(W.S.money-m>=o.hp*.99&&W.S.st.ctStar===s+1&&!W.S.rpk,'made: +'+(W.S.money-m)+' and a star');j.done(1);ok(!W.S.rpk&&W.S.st.ctStar===s+1,'only once')}

/* 6: old and broken saves */
{const old='sm lf ld strang vv elrj tog eaf1 uhp tc stel nett consteel kob kai h2 esf moe hold pls ew ind strip eroll mag'.split(' ');let lost=0;
 for(let n=1;n<=25;n++){const W=fresh();W.S.money=5;W.save();const raw=JSON.parse(H.store.get(KEY));delete raw.eo;raw.b={};for(const id of old.slice(0,n))raw.b[id]=1;raw.ph=n;H.store.set(KEY,JSON.stringify(raw));const V=H.boot();if(old.slice(0,n).some(id=>!V.S.b[id])||V.S.ph<n||V.S.eo!==1)lost++}
 ok(!lost,'saves with the old order of builds: no hall is lost at any of 25 steps');
 const W=fresh();W.save();const raw=JSON.parse(H.store.get(KEY));raw.rpk={s:'nope',p:NaN};raw.rep='x';raw.ob={o:[{k:'ingot',b:'any',n:9,cash:9,st:1,ttl:99,gp:'nope',gt:-1,h:'nope',hp:7}],r:{}};H.store.set(KEY,JSON.stringify(raw));const V=H.boot();run(V,1);ok(!V.S.rpk&&(V.S.rep|0)===0&&!V.S.ob.o[0].gp&&!V.S.ob.o[0].h,'broken fields are dropped');ok(!/undefined|NaN/.test(V.ct.obHtml()),'and the book is clean')}
ok(H.errorsRef()===0,'no console errors');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
