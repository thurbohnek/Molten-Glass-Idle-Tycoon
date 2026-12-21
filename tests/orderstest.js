// Order book, pot wear, melt dial and cullet gauge (5za_orders.js + 4c_contracts.js): 2–3 open orders from the first second,
// taking one, deliveries counting, extra pay and stars, the deadline, old and broken saves, save/reload, a cracked pot that is
// set by the player or by itself, and no NaN over a long run.
// usage: node tests/orderstest.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const KEY='glass.save6';
const fresh=()=>{H.store.clear();document.hidden=false;return H.boot()};
const run=(W,s,f)=>{for(let i=0;i<s/DT;i++){if(f)f(i);W.update(DT);if(W.G.modal)W.closeModal()}};
/* a small works that runs by itself: hands for every carrying job of the first era, one level of what they need */
const staff=W=>{W.S.heats=20;for(const k in W.HIRE)if(W.stOn(k))W.hire(k,W.HIRE[k].costs.length);for(const id of['kran','malmkran','operator','osekran','ladle'])W.setLv(id,1);W.setLv('ladle',2)};
const open=W=>W.S.ob.o.filter(q=>q.k);
const sane=o=>o.n>0&&isFinite(o.n)&&o.cash>0&&isFinite(o.cash)&&o.dur>0&&o.st>=1&&o.ttl>0;

/* 1: open orders from the first second of a new game, and always at least two after that */
{const W=fresh();W.update(DT);const o=open(W);ok(o.length===3&&o.every(sane),'a new game starts with '+o.length+' open orders: '+o.map(q=>W.ct.obBuyerName(q.b)+' '+q.n+' t '+q.k+' +'+q.cash).join(', '));
 ok(o.every(q=>q.k==='ingot'),'before any sale the orders are for bottles, what the pot furnace makes');
 ok(new Set(o.map(q=>q.b)).size===o.length,'every open order has its own buyer');ok(o[0].n<o[1].n&&o[1].n<o[2].n&&o[0].cash<o[2].cash,'small, standard and large');
 ok(!W.S.ct,'nothing runs before the player takes one');let lo=9;const ids=new Set();run(W,900,i=>{if(i%30===0){lo=Math.min(lo,open(W).length);for(const q of open(W))ids.add(q.b+q.n+':'+q.cash)}});
 ok(lo>=2,'never fewer than two open orders in 15 min (least '+lo+')');ok(ids.size>3,'old ones are replaced by new ones ('+ids.size+' seen)');ok(W.S.money===0,'open orders cost nothing')}

/* 2: take, count, reward */
{const W=fresh(),A=W.ct;W.update(DT);const o=Object.assign({},open(W)[0]);ok(A.obTake(0)&&W.S.ct&&W.S.ct.n===o.n&&W.S.ct.b===o.b&&W.S.ct.cash===o.cash,'taking an order starts it');
 ok(!A.obTake(1),'one at a time');W.update(DT);ok(open(W).length>=2,'at least two others stay open');run(W,25);ok(open(W).length===3,'the taken place is filled again');
 const sell=(k,t)=>{const m=W.S.money;W.sell(W.P,{k,t,q:1},W.TGm.bil1);return W.S.money-m};
 const p1=sell('pig',3);ok(W.S.ct.got===0&&p1>0,'other goods do not count, but are paid as always (+'+p1.toFixed(1)+')');
 const with0=sell('ingot',1);ok(W.S.ct.got===1&&with0>0,'bottles count: '+W.S.ct.got+'/'+W.S.ct.n+' t');
 const c=W.S.ct;W.S.ct=null;const without=sell('ingot',1);W.S.ct=c;ok(Math.abs(with0-without)<1e-6,'the ordinary price is the same with and without an order');
 const m0=W.S.money,cash=c.cash;let paid=0;while(W.S.ct&&W.S.ct.got<W.S.ct.n)paid+=sell('ingot',2);W.update(DT);
 ok(!W.S.ct&&Math.abs(W.S.money-m0-paid-cash)<1.5,'filled: goods '+paid.toFixed(0)+' + extra pay '+cash);ok(W.S.st.ctStar===1&&(W.S.rep|0)===0&&W.S.st.ctDone===1,'one star, not yet a reputation point');
 for(const st of[1,1]){W.S.ct={kind:'std',k:'ingot',b:'brew',n:2,got:0,dur:60,left:60,cash:5,st};sell('ingot',2);W.update(DT)}
 ok(W.S.rep===1&&W.S.st.ctStar===0&&W.BASEP()>1.0199,'three stars = +1 reputation, sale prices ×'+W.BASEP().toFixed(3));
 W.S.st.ctStar=2;W.S.ct={kind:'std',k:'ingot',b:'brew',n:2,got:0,dur:60,left:60,cash:5,st:2};sell('ingot',2);W.update(DT);ok(W.S.rep===2&&W.S.st.ctStar===1,'stars left over are kept')}

/* 3: the extra pay is a bonus: a share of the goods' value */
{const W=fresh(),A=W.ct;let off=0;W.update(DT);for(let i=0;i<60;i++)for(let k=0;k<3;k++){const o=A.obMake(k),v=o.n*A.obUnit(o.k),s=o.cash/v;if(Math.abs(s-A.OA.sizes[k].p)>.05)off++}
 ok(!off,'extra pay is 18 / 26 / 36 % of the ordinary value')}

/* 4: the deadline, giving up */
{const W=fresh(),A=W.ct;W.update(DT);A.obTake(0);W.S.money=500;W.S.rep=3;W.S.ct.left=1;run(W,2);ok(!W.S.ct&&W.S.money===500&&W.S.rep===3,'out of time: closed, nothing lost');
 W.update(DT);A.obTake(1);ok(A.obDrop()&&!W.S.ct&&W.S.money===500,'giving up costs nothing');
 W.update(DT);A.obTake(2);document.hidden=true;const l=W.S.ct.left;run(W,20);ok(W.S.ct.left===l,'the clock stands still while the app is hidden');document.hidden=false}

/* 5: save and reload, old saves, broken saves, a cold repair */
{const W=fresh(),A=W.ct;W.update(DT);A.obTake(1);W.S.ct.got=3;W.S.st.ctStar=2;W.S.pw.w=.4;W.S.heats=5;const o=open(W)[0];W.save();
 const V=H.boot();ok(V.S.ct&&V.S.ct.got===3&&V.S.ct.b===W.S.ct.b&&V.S.ct.st===1,'the running order comes back');ok(V.S.ob.o.some(q=>q.k===o.k&&q.n===o.n&&q.cash===o.cash&&q.b===o.b),'the open orders come back');
 ok(V.S.st.ctStar===2&&V.S.pw.w===.4,'stars and pot wear come back');
 const raw=JSON.parse(H.store.get(KEY));delete raw.ob;delete raw.pw;delete raw.st.ctStar;raw.ct={kind:'std',k:'ingot',n:50,got:10,dur:300,left:100,cash:77};H.store.set(KEY,JSON.stringify(raw));
 const O=H.boot();run(O,1);ok(open(O).length===3&&open(O).every(sane)&&O.S.pw.w===0&&!O.S.pw.c,'an old save without the new fields gets a full book and sound pots');ok(O.S.ct&&O.S.ct.got===10&&O.S.ct.cash===77,'a contract from an old save goes on');
 O.S.ct.got=50;O.update(DT);ok(!O.S.ct&&O.S.rep===1,'and pays one reputation as before');
 raw.ob={o:[{k:'nope',n:NaN},7,{k:'ingot',n:-4,ttl:5}],r:{ingot:'x',zzz:4}};raw.pw={w:'a',c:7,t:null};raw.st.ctStar=99;H.store.set(KEY,JSON.stringify(raw));
 const B=H.boot();run(B,1);ok(open(B).length>=2&&open(B).every(sane)&&B.S.pw.w===0&&B.S.pw.c===0&&B.S.st.ctStar<=2,'broken fields are repaired');
 B.S.earned=B.S.life=B.S.lvE=1e14;B.S.rep=4;B.S.st.ctStar=2;B.ct.obTake(0);B.doPrestige();run(B,1);ok(B.S.rep===4&&B.S.st.ctStar===2&&!B.S.ct&&open(B).length===3&&open(B).every(sane),'a cold repair keeps reputation and stars and opens a new book')}

/* 6: pots crack, slow the melt a little, and are set again by the player or by themselves */
{const W=fresh();W.S.heats=50;W.P.x=100;W.P.y=1200;run(W,1);
 const crack=()=>{W.S.pw.w=1;W.S.pw.c=0;W.F.state='tapping';W.F.tapT=99;W.F.L=null;W.update(DT)};
 crack();ok(W.S.pw.c===1,'a worn pot cracks when a melt has been worked out');
 const cap=()=>W.S.pw.c;W.P.x=100;W.P.y=1200;run(W,30);ok(cap()===1,'still cracked after 30 s when nobody comes');run(W,35);ok(cap()===0&&W.S.pw.w===0,'the hands have set a new pot by themselves within 65 s');
 crack();W.P.x=W.F.x-40;W.P.y=W.F.y+112;run(W,4);ok(W.S.pw.c===0&&W.S.pw.n===2,'the player at the furnace: new pot after about 3 s');
 W.S.heats=3;W.S.pw.w=1;W.F.state='tapping';W.F.tapT=99;W.F.L=null;W.update(DT);ok(W.S.pw.c===0,'no crack in the very first melts');
 /* what a crack costs: the melting rate */
 const melt=c=>{const V=fresh();V.S.heats=50;V.P.x=100;V.P.y=1200;V.update(DT);V.F.ch=null;V.F.state='melt';V.F.solid=8;V.F.bath=0;V.F.scIn=0;V.F.hmIn=10;V.S.pw.c=c?1:0;V.S.pw.t=60;V.update(DT);return V.F.rate};
 const a=melt(0),b=melt(1);ok(Math.abs(b/a-.88)<.01,'a cracked pot melts at '+Math.round(b/a*100)+' % of the speed, never a stop');
 /* the next era has a tank, no pots */
 W.S.pw.c=1;W.toEra(1);run(W,1);ok(W.S.pw.c===0,'no pots in the tank furnace')}

/* 7: cullet share */
{const W=fresh();W.S.heats=50;W.update(DT);const F=W.F;F.ch=null;F.state='melt';F.solid=8;F.scIn=0;F.hmIn=10;ok(W.ct.oaCullet()===0&&W.ct.oaCullK()===1,'no cullet: no change');F.scIn=1;F.hmIn=9;
 ok(Math.abs(W.ct.oaCullet()-.1)<1e-9&&Math.abs(W.ct.oaCullK()-1.0275)<1e-9,'10 % cullet: melts ×'+W.ct.oaCullK().toFixed(4));
 W.toEra(1);let m=0;for(const s of[0,.4,.65,1]){W.F.scIn=16*s;W.F.hmIn=16*(1-s);m=Math.max(m,W.ct.oaCullK())}ok(m<=1.08,'capped at +8 % (highest ×'+m.toFixed(3)+')');
 ok(/2\.5 to 3 %/.test(W.ct.oaInfo('cullet').d),'the gauge explains itself')}
{const W=fresh();W.update(DT);const G=W.GAUGE,h=W.hitInfo(G.x-31,G.y+9);ok(h&&h.key==='oa:dial'&&W.infoFor(h).t==='The melt','hold or tap on the dial explains the melt');ok(W.hitInfo(G.x+20,G.y+12).id==='pots'&&W.hitInfo(G.x+20,G.y+32).id==='cullet','the two gauges have their own texts');
 const seen=new Set();let out=0;staff(W);run(W,120,()=>{const m=W.ct.oaMelt();if(!(m[1]>=0&&m[1]<=1))out++;seen.add(m[0])});ok(seen.size===3&&!out,'the dial goes through filling, fining and working')}

/* 8: the book opens at despatch with empty hands, closes when walking away */
{const W=fresh(),z=W.TGm.bil1;W.S.introSeen=1;W.P.x=z.x;W.P.y=z.y;W.P.stack.length=0;run(W,2.5);ok(W.ct.OB.open,'standing still at despatch opens the book');W.P.y=z.y+400;W.update(DT);ok(!W.ct.OB.open,'walking away closes it');
 ok(W.ct.oaTap(z.x,z.y)===false,'the despatch ring is not a gauge');ok(W.deskTap(z.x,z.y)&&W.G.go,'a tap on the ring from afar walks there');
 const h=W.ct.obHtml();ok(/Order book/.test(h)&&(h.match(/data-a="take"/g)||[]).length===3&&!/undefined|NaN/.test(h),'three orders to pick from in the book')}

/* 9: a long run, taking every order: no NaN, the works never stalls, the bonus stays a bonus */
{const go=take=>{const W=fresh();staff(W);let nan=0,cracks=0,was=0,done=0;run(W,1500,i=>{if(i%30)return;if(take&&!W.S.ct){const o=W.S.ob.o.findIndex(q=>q.k);if(o>=0)W.ct.obTake(o)}
   if(W.S.pw.c&&!was)cracks++;was=W.S.pw.c;for(const v of[W.S.money,W.S.rate,W.S.rep,W.S.pw.w,W.S.pw.t,W.F.bath,W.F.solid,W.F.rate,...W.S.ob.o.map(q=>q.ttl),...W.S.ob.o.filter(q=>q.k).flatMap(q=>[q.n,q.cash])])if(!isFinite(v))nan++;if(i%900===0)W.draw()});
  return{W,nan,cracks,life:W.S.life,sold:W.S.st.sold,done:W.S.st.ctDone||0}};
 const a=go(false),b=go(true);ok(!a.nan&&!b.nan,'no NaN in 2 × 25 min');ok(a.sold>50&&!a.done,'without orders the works sells as always ('+a.sold+' loads, '+Math.round(a.life)+')');
 ok(a.cracks>=1&&a.cracks<=6&&(!a.W.S.pw.c||a.W.S.pw.t>0),'pots cracked '+a.cracks+' times in 25 min and were set again without the player');
 ok(b.done>=3,'orders filled while the hands deliver: '+b.done+', reputation '+b.W.S.rep);const k=b.life/a.life;ok(k>1.02&&k<1.7,'taking every order earns ×'+k.toFixed(2)+' – a bonus, not a new economy')}
ok(H.errorsRef()===0,'no console errors');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
