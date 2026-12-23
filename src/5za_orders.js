/* ---------- Molten Glass: order book, melt cycle, pot wear, cullet gauge ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   1. Order book: 2–3 open orders are always waiting. The player takes one at a time; what is sold at any despatch point counts
      toward it (ctSold in 4c_contracts.js), and a filled order pays a share of the goods' value on top plus stars.
      Goods with no order are sold as always, so nothing here can stall the works.
   2. Melt dial (era 0): the pot furnace's own states drawn as a clock: filling, fining, working. Draws only, no timing.
   3. Pot wear (era 0): every melt wears the pots; a cracked pot slows the melt a little until a new one is set.
   4. Cullet gauge (eras 0–2, where batch and cullet are charged separately): more cullet melts a little easier.
   Saved: S.ob (open orders, measured sales), S.pw (pot wear), S.st.ctStar (stars, kept through a cold repair like S.rep). */

/* ===== 1. order book: data ===== */
const OA={
 sizes:[/* m: order size as a share of what the works sells in the time; p: extra pay as a share of the goods' value */
  {n:'Small order',dur:180,m:[.45,.65],p:.18,st:1},
  {n:'Standard order',dur:300,m:[.8,1.05],p:.26,st:2},
  {n:'Large order',dur:480,m:[1.2,1.45],p:.36,st:5}],
 ttl:[200,360],      /* an open order is replaced by a new one after this many seconds of play */
 floor:[15,45,120],   /* the least extra pay, in seconds of the works' whole income */
 refill:20,          /* the place of a taken order is filled again after this many seconds */
 start:.35,          /* before any sale is measured: tonnes a minute per tonne of furnace size */
 stand:1.2,again:120,/* standing still at despatch with empty hands opens the book: after s seconds, at most every s seconds */
 wear:.12,firstWear:6,/* pot wear per melt; no crack before this many melts in all */
 slow:.88,heal:60,set:3.2,near:165,/* a cracked pot: melting speed, seconds until the hands fix it alone, seconds to set a pot, how close the player must be */
 cull:.275,cullMax:.08/* melting speed per unit of cullet share above the least the furnace takes (+10 points = +2.75 %), capped */
};
/* buyers: generic trades only. k: the goods they order, e: first furnace era they come in, i: icon */
const OBUY=[
 {id:'brew',n:'Brewery',k:['ingot'],i:'bottle'},{id:'chem',n:'Chemist',k:['ingot'],i:'jar'},{id:'wine',n:'Wine merchant',k:['ingot'],i:'bottle'},
 {id:'hosp',n:'Hospital',k:['ingot','tcore'],i:'cross'},{id:'dairy',n:'Dairy',k:['ingot'],i:'bottle'},{id:'groc',n:'Grocer',k:['ingot'],i:'jar'},
 {id:'build',n:'Builder’s merchant',k:['pig','billet','rebar','bent','mesh'],i:'house'},{id:'found',n:'Foundry',k:['pig'],i:'sand'},
 {id:'glaz',n:'Window maker',k:['billet','rebar','bent'],i:'pane'},{id:'shop',n:'Shopfitter',k:['rebar','tcore','billet'],i:'pane'},{id:'mirr',n:'Mirror maker',k:['rebar','billet'],i:'pane'},
 {id:'bus',n:'Coach builder',k:['tcore'],i:'pane'},{id:'house',n:'Housing project',k:['bent','tcore'],i:'house'},
 {id:'weav',n:'Weaving mill',k:['coil'],i:'fibre'},{id:'boat',n:'Boat yard',k:['coil','mesh'],i:'fibre'},{id:'insu',n:'Roofing firm',k:['mesh'],i:'house'},
 {id:'disp',n:'Display maker',k:['ebar','cage','scoil'],i:'pane'},{id:'phone',n:'Phone maker',k:['cage','scoil'],i:'pane'},
 {id:'lab',n:'Research laboratory',k:['scoil','lsteel','feni'],i:'jar'},{id:'stat',n:'Space station',k:['lsteel'],i:'house'},{id:'net',n:'Fibre network builder',k:['feni','scoil'],i:'fibre'}];
const OBUYm=Object.fromEntries(OBUY.map(b=>[b.id,b])),OANY={id:'any',n:'Trading house',k:[],i:'house'};
function obBuyerName(id){const b=id&&(OBUYm[id]||id==='any'&&OANY);return b?b.n:''}
/* a buyer for a product, one that has no other open order if possible */
function obBuyer(k,used){const a=OBUY.filter(b=>b.k.indexOf(k)>=0),f=a.filter(b=>(used||[]).indexOf(b.id)<0);return a.length?ctPick(f.length?f:a).id:'any'}
/* runtime state (not saved) */
const OB={open:false,auto:false,S:null,stand:0,cool:0,went:0,want:null,ui:null,uiT:0,h:'',top:0};
const oaNum=(v,lo,hi,d)=>typeof v==='number'&&isFinite(v)?clamp(v,lo,hi):d;
/* make the saved fields safe (old saves have none of them) */
function obLoad(){const o=S.ob&&typeof S.ob==='object'?S.ob:{},r={};if(o.r&&typeof o.r==='object')for(const k in o.r)if(PR[k]&&k!=='slag'&&isFinite(o.r[k])&&o.r[k]>0)r[k]=+o.r[k];
 S.ob={r,o:OA.sizes.map((z,i)=>{const q=Array.isArray(o.o)?o.o[i]:null;
  if(!q||typeof q!=='object'||!(oaNum(q.ttl,0,1e4,-1)>=0))return{ttl:0};if(!q.k)return{ttl:min(+q.ttl,OA.refill)};
  return PR[q.k]&&isFinite(q.n)&&q.n>0&&isFinite(q.dur)&&q.dur>0&&isFinite(q.cash)&&q.cash>=0?{k:q.k,b:obBuyerName(q.b)?q.b:'any',n:+q.n,dur:+q.dur,cash:+q.cash,st:clamp(q.st|0,1,5),ttl:min(+q.ttl,OA.ttl[1])}:{ttl:0}})};
 S.st.ctStar=clamp(S.st.ctStar|0,0,CT_CFG.stars-1);const p=S.pw&&typeof S.pw==='object'?S.pw:{};S.pw={w:oaNum(p.w,0,1,0),c:p.c===1?1:0,t:oaNum(p.t,0,OA.heal,OA.heal),n:oaNum(p.n,0,1e9,0)|0,s:0};OB.S=S}
/* what the works sells now: tonnes a second per product. Measured sales first, then the last measured ones, then a guess from the furnace */
function obRates(){if(CT.seen>=CT_CFG.warm){const p=ctProducts();if(p.length){S.ob.r=Object.fromEntries(p.map(q=>[q.k,q.r]));return S.ob.r}}
 const r={};for(const k in S.ob.r)if(isProd(k)?pileOn(k):era()>=11)r[k]=S.ob.r[k];if(Object.keys(r).length)return r;
 const k=['ingot','billet',...PRK].find(q=>q!=='pig'&&pileOn(q))||'ingot';return{[k]:fcap()*OA.start/60}}
/* the ordinary price of a tonne at despatch, without the 2× boost (the extra pay is a lump, like the money earned while away) */
function obUnit(k){const p=['scoil','lsteel','feni'].indexOf(k)>=0?neVal(k,1):sellVal({k,t:1,q:1},TGm.bil1);return isFinite(p)&&p>0?p/adMul():0}
function obMake(i){const z=OA.sizes[i],r=obRates(),ks=Object.keys(r),oth=S.ob.o.filter((q,j)=>j!==i&&q.k),used=oth.map(q=>q.b).concat(S.ct&&S.ct.b||[]);
 /* a product no other open order asks for, if the works makes more than one */
 const free=ks.filter(k=>!oth.some(q=>q.k===k)),k=ctPick(free.length?free:ks),n=ctRound(r[k]*z.dur*rnd(z.m[0],z.m[1]));
 return{k,b:obBuyer(k,used),n,dur:z.dur,cash:max(1,Math.round(n*obUnit(k)*z.p),Math.round((+S.rate||0)*OA.floor[i]))/* a works that sells many things: never less than a few seconds of its income */,st:z.st,ttl:rnd(OA.ttl[0],OA.ttl[1])}}
const obOpenN=()=>S.ob.o.filter(q=>q.k).length;
function obTake(i){const o=S.ob.o[i];if(!o||!o.k||S.ct)return false;S.ob.o[i]={ttl:OA.refill};if(CT.offer){CT.offer=null;if(CT.card==='offer')CT.card=null}
 S.ct={kind:'std',k:o.k,b:o.b,n:o.n,got:0,dur:o.dur,left:o.dur,cash:o.cash,st:o.st};S.st.ctN=(S.st.ctN||0)+1;sfx('buy');buzz(10);
 toast(obBuyerName(o.b)+': '+fmt(o.n)+' t of '+t_(PR[o.k].n).toLowerCase()+'. Sell as usual, it counts by itself');ctUI(1);obUI(1);try{save()}catch(e){}return true}
function obDrop(){if(!S.ct)return false;const bk=S.ct.st;S.ct=null;bk?ctBookGap():ctNextGap();obUI(1);try{save()}catch(e){}return true}

/* ===== order book: every frame ===== */
{const C0=ctTick;ctTick=function(dt){if(OB.S!==S)obLoad();C0(dt);if(OB.S!==S)obLoad();oaTick(dt)}}
function oaTick(dt){
 if(G.mode==='play'&&ctVisible()&&!END.on){
  for(let i=0;i<S.ob.o.length;i++){const q=S.ob.o[i];q.ttl-=dt;/* two are open at the very least */if(q.ttl<=0||!q.k&&obOpenN()<2)S.ob.o[i]=obMake(i)}
  potTick(dt)}
 const z=TGm.bil1,at=!G.mars&&near(P,z.x,z.y,z.r),still=at&&!P.moving&&!P.stack.length&&!J.on;OB.cool-=dt;
 if(OB.open){if(G.mode!=='play'||G.mars||G.modal||G.mapOn||ctMenuOn()||END.on||OB.auto&&!near(P,z.x,z.y,130))obOpen(false)}
 else if(still&&!G.modal&&!G.mapOn&&!ctMenuOn()&&G.mode==='play'){OB.stand+=dt;
  if(OB.want||!OB.went&&!S.ct&&OB.cool<=0&&OB.stand>OA.stand){OB.want=null;OB.went=1;OB.cool=OA.again;obOpen(true,true)}}
 if(!at){OB.stand=0;if(!near(P,z.x,z.y,130))OB.went=0;if(!G.go)OB.want=null}
 OB.uiT-=dt;if(OB.uiT<=0)obUI()}
/* a tap on the DESPATCH ring: open the book there, or walk there first (only with empty hands: with goods it is a delivery) */
{const D0=deskTap;deskTap=function(wx,wy){const z=TGm.bil1;
  if(oaTap(wx,wy))return true;
  if(!P.stack.length&&!G.crane&&hyp(wx-z.x,wy-z.y)<z.r){if(near(P,z.x,z.y,z.r)){OB.went=1;obOpen(true,true);return true}goTo(wx,wy);OB.want=1;return true}
  return D0(wx,wy)}}
function obOpen(on,auto){if(OB.open===!!on)return;OB.open=!!on;OB.auto=!!on&&!!auto;if(on){hideInfo();if(ctMenuOn())openMenu(false);if(!auto&&G.mapOn)openMap(false)}sfx('tick',on?300:200);ctUI(1);obUI(1)}

/* ===== order book: the button and the panel ===== */
const OICO={bottle:'<path d="M10 3h4v5l2 4v8a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-8l2-4z"/><path d="M8 14h8"/>',jar:'<path d="M9 3h6v3H9zM8 6h8l1 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z"/><path d="M7 12h10v5H7z"/>',
 cross:'<path d="M4 9h16v11H4zM8 9V5h8v4"/><path d="M12 11.500v6M9 14.500h6"/>',house:'<path d="M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6"/>',pane:'<path d="M5 3h14v18H5zM12 3v18M5 12h14"/>',
 fibre:'<ellipse cx="12" cy="12" rx="8" ry="8"/><ellipse cx="12" cy="12" rx="3" ry="3"/><path d="M20 12c0 5 0 8 2 9"/>',sand:'<path d="M3 19c4-1 5-11 9-11s5 10 9 11z"/>',
 book:'<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11.500h6"/>'};
const obIco=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(OICO[k]||OICO.house)+'</svg>';
const obStars=(n,m)=>'<i class="os" aria-label="'+n+(n===1?' star':' stars')+'">'+'★'.repeat(n)+(m>n?'<u>'+'★'.repeat(m-n)+'</u>':'')+'</i>';
function obBuild(){if(OB.ui!==null)return OB.ui;OB.ui=false;try{const st=document.createElement('style');
 st.textContent='#obBtn,#obk,#ctCard{--ui:#1f3236;--uidim:#53686a;--good:#2f8a5f;--danger:#b8402c;--coin:#9a5f0c;--line:rgba(31,50,54,.16);--serif:Georgia,"Iowan Old Style","Palatino Linotype","Noto Serif",serif;color:var(--ui)}'+
  '#obBtn{position:absolute;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 50px);height:40px;min-width:44px;box-sizing:border-box;padding:0 10px 0 8px;border-radius:14px;border:1px solid rgba(255,255,255,.85);background:linear-gradient(170deg,rgba(255,255,252,.97),rgba(233,238,226,.93));box-shadow:0 4px 14px rgba(8,14,14,.38),inset 0 1px 0 #fff;font:inherit;font-size:12.5px;font-weight:800;display:none;align-items:center;gap:6px;cursor:pointer;z-index:3;font-variant-numeric:tabular-nums;overflow:hidden}'+
  '#obBtn.on{display:flex}#obBtn svg{width:22px;height:22px;color:#1b6a63;flex:none}#obBtn em{font-style:normal;background:#1f7a72;color:#fff;border-radius:9px;min-width:18px;height:18px;line-height:18px;font-size:11px;text-align:center;padding:0 4px;box-sizing:border-box}'+
  '#obBtn small{display:block;font-size:10.5px;color:var(--uidim);font-weight:700;line-height:1.15;text-align:left}#obBtn span{line-height:1.15;text-align:left;white-space:nowrap}#obBtn .pb{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(31,50,54,.14)}#obBtn .pb b{display:block;height:100%;background:linear-gradient(90deg,#d9701c,#f3b54a)}#obBtn.late small{color:var(--danger)}'+
  '#obk{position:absolute;left:50%;transform:translateX(-50%);width:min(400px,calc(100% - 24px));box-sizing:border-box;background:linear-gradient(#fbf8ee,#ece4d0);border:1px solid #fff;border-top:5px solid #1f7a72;border-radius:14px;box-shadow:0 14px 44px rgba(0,0,0,.5);z-index:5;display:none;overflow-y:auto;overscroll-behavior:contain;padding:9px 12px 11px;font-size:12.5px;font-weight:600;line-height:1.35;font-variant-numeric:tabular-nums}'+
  '#obk.on{display:block}#obk .oh{display:flex;align-items:center;gap:8px}#obk h2{flex:1;margin:0;white-space:nowrap;font-family:var(--serif);font-size:18px;font-weight:700}#obk .ox{width:44px;height:40px;margin:-4px -6px -4px 0;border:0;background:none;color:var(--uidim);font:inherit;font-size:22px;cursor:pointer}'+
  '#obk .or0{color:var(--uidim);font-size:11.5px;margin:1px 0 8px}#obk .or0 b{color:var(--ui)}'+
  '#obk .oc{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:2px 9px;align-items:center;background:rgba(255,255,255,.7);border:1px solid var(--line);border-radius:12px;padding:8px 9px;margin-top:7px}'+
  '#obk .oc>svg{width:30px;height:30px;color:#1b6a63}#obk .ob1{min-width:0}#obk .ob1 b{display:block;font-size:13.5px;font-weight:800}#obk .ob1 span{display:block}#obk .ob1 .op{color:var(--coin);font-weight:800}#obk .ob1 small{color:var(--uidim);font-size:11px}'+
  '#obk .os{font-style:normal;color:#c98612;letter-spacing:1px;white-space:nowrap}#obk .os u{text-decoration:none;color:rgba(31,50,54,.2)}#obk .mbtn{min-height:40px;min-width:64px}#obk .mbtn[disabled]{opacity:.45}'+
  '#obk .oc.run{border-color:#e3a33c;background:#fdf3dc}#obk .oc.urg{border-color:#d9701c}#obk .opb{grid-column:1/-1;height:7px;border-radius:4px;background:rgba(31,50,54,.14);overflow:hidden;margin-top:4px}#obk .opb i{display:block;height:100%;background:linear-gradient(90deg,#d9701c,#f3b54a)}#obk .on{color:var(--uidim);font-size:11px;margin:8px 0 0}'+
  '#stage.obon #toast{bottom:calc(env(safe-area-inset-bottom,0px) + max(118px,var(--obt,118px)))}'+
  '#stage.intro #obBtn,#stage.cine #obBtn,#stage.intro #obk,#stage.cine #obk{opacity:0!important;pointer-events:none!important}'+
  '@media (max-height:520px) and (min-width:600px){#obk{width:min(780px,calc(100% - 24px));padding:6px 12px 8px;font-size:12px}#obk h2{font-size:16px}#obk .or0{position:absolute;left:118px;top:10px;margin:0}#obk .ol.busy .mbtn{display:none}#obk .ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px}#obk .ol .oc{grid-template-columns:26px minmax(0,1fr);align-content:space-between;padding:6px 8px;margin-top:6px}#obk .ol .oc>svg{width:24px;height:24px}#obk .ol .oc .mbtn{grid-column:1/-1;min-height:36px;margin-top:3px}#obk .on{display:none}}';
 document.head.appendChild(st);const b=document.createElement('button'),p=document.createElement('div');b.id='obBtn';b.type='button';b.setAttribute('aria-label','Order book');p.id='obk';p.setAttribute('role','dialog');p.setAttribute('aria-label','Order book');stage.appendChild(b);stage.appendChild(p);
 b.addEventListener('click',()=>{initAudio();if(G.mode==='play')obOpen(!OB.open)});
 p.addEventListener('pointerdown',e=>{CT.inp=1;e.stopPropagation()});
 p.addEventListener('click',e=>{const a=e.target&&e.target.closest?e.target.closest('button'):null;if(!a||a.disabled)return;const k=a.dataset.a;initAudio();if(k==='x')obOpen(false);else if(k==='take'){if(obTake(+a.dataset.n))obOpen(false)}else if(k==='urg'){if(ctAccept())obOpen(false)}else if(k==='drop')obDrop()});
 /* a touch on the works closes the book, like the menu */cv.addEventListener('pointerdown',()=>{if(OB.open)obOpen(false)},true);
 OB.ui={b,p}}catch(e){OB.ui=false}return OB.ui}
const obGoods=o=>o.kind==='sea'?'<span>'+fmt(o.n)+' t shipped by sea</span>':'<span>'+fmt(o.n)+' t of '+t_(PR[o.k].n).toLowerCase()+'</span>',obB=id=>OBUYm[id]||OANY;
function obHtml(){const c=S.ct,o=CT.offer;let h='<div class="oh"><h2>Order book</h2>'+'<button class="ox" type="button" data-a="x" aria-label="Close">×</button></div><div class="or0">Reputation <b>'+(S.rep|0)+'</b> (+'+repPct()+' % sale prices) · '+obStars(S.st.ctStar|0,CT_CFG.stars)+'</div>';
 if(c)h+='<div class="oc run">'+obIco(obB(c.b).i)+'<div class="ob1"><b>'+(obBuyerName(c.b)||'Your order')+'</b>'+obGoods(c)+'<small data-t="run"></small></div><button class="mbtn" type="button" data-a="drop">Give up</button><div class="opb"><i data-t="bar"></i></div></div>';
 else if(o)h+='<div class="oc urg">'+obIco(obB(o.b).i)+'<div class="ob1"><b>Urgent · '+(obBuyerName(o.b)||'Buyer')+'</b>'+obGoods(o)+'<span class="op">Extra pay +'+kr(o.cash)+'</span><small>Within '+Math.round(o.dur/60)+' min · +1 reputation</small></div><button class="mbtn go" type="button" data-a="urg">Take</button></div>';
 h+='<div class="ol'+(c?' busy':'')+'">';S.ob.o.forEach((q,i)=>{if(!q.k)return;const z=OA.sizes[i];h+='<div class="oc">'+obIco(obB(q.b).i)+'<div class="ob1"><b>'+obBuyerName(q.b)+' '+obStars(q.st)+'</b>'+obGoods(q)+'<span class="op">Extra pay +'+kr(q.cash)+'</span><small>'+z.n+' · within '+Math.round(q.dur/60)+' min</small></div><button class="mbtn go" type="button" data-a="take" data-n="'+i+'"'+(c?' disabled':'')+'>Take</button></div>'});
 h+='</div>';if(S.ord&&ordOn()&&!S.ord.done)h+='<p class="on">A building site has its own order running as well. It counts by itself.</p>';
 return h+'<p class="on">'+(c?'One order at a time. Everything sold of these goods counts, also what the hands deliver.':'Take one order at a time. Goods without an order are sold as always, at the ordinary price. '+CT_CFG.stars+' stars give +1 reputation. A late order costs nothing.')+'</p>'}
function obUI(now){OB.uiT=.25;const u=obBuild();if(!u)return;const play=G.mode==='play'&&!END.on&&!G.mars/* the book stays at the works */,c=S.ct;
 try{const seen=S.earned>0||!!c;/* from the first sale on */u.b.classList.toggle('on',play&&seen);stage.classList.toggle('obon',play&&seen);if(play&&seen&&!S.obTip){S.obTip=1;if(S.heats<6)toast('Buyers leave orders in the order book. Fill one for extra pay')}
  /* the button: how many orders are open, or how the running one goes */
  const f=c?clamp(c.got/c.n,0,1):0,bh=c?obIco('book')+'<span>'+fmt(c.got)+' / '+fmt(c.n)+' t<small>'+ctMmss(c.left)+' left</small></span><i class="pb"><b style="width:'+Math.round(f*100)+'%"></b></i>':obIco('book')+'<span>Orders</span><em>'+obOpenN()+'</em>';
  if(u.bh!==bh){u.bh=bh;u.b.innerHTML=bh;u.b.classList.toggle('late',!!c&&c.left<30)}
  /* above the building-site card when that one is shown (automated eras) */
  const oc=$('ord'),lift=oc.classList.contains('on')&&oc.offsetHeight>1?oc.offsetHeight+6:0;if(u.lift!==lift){u.lift=lift;u.b.style.marginBottom=lift+'px';stage.style.setProperty('--obt',100+lift+'px')/* the toast stays above the button */}
  u.p.classList.toggle('on',OB.open&&play);if(!OB.open){u.h='';return}
  /* between the goal bar and the bottom row (status line, 2× button), whatever the screen */
  const s=stage.getBoundingClientRect(),g=$('goal').getBoundingClientRect(),q=$('stat').getBoundingClientRect(),x=$('bxBtn').getBoundingClientRect();
  const top=Math.round((g.height>0?g.bottom-s.top:100)+8),bot=Math.round(min(q.height>0?q.top:1e9,x.height>0?x.top:1e9,s.bottom-50)-s.top-8);u.p.style.top=top+'px';u.p.style.maxHeight=max(120,bot-top)+'px';
  const h=obHtml();if(u.h!==h){u.h=h;const y=u.p.scrollTop;u.p.innerHTML=h;u.p.scrollTop=y}
  if(c){const a=u.p.querySelector('[data-t=run]'),b=u.p.querySelector('[data-t=bar]');if(a)a.textContent=fmt(c.got)+' of '+fmt(c.n)+' t sold · '+ctMmss(c.left)+' left · +'+kr(c.cash);if(b)b.style.width=Math.round(f*100)+'%'}}catch(e){}}
/* tell what the despatch ring does */
{const I0=infoFor;infoFor=function(h){if(h&&h.type==='oa')return oaInfo(h.id);const r=I0(h);if(r&&h.key==='ring:bil1')r.n=(r.n?r.n+' · ':'')+'Tap here with empty hands to open the order book';return r}}

/* ===== 3. pot wear ===== */
const oaPots=()=>era()===0&&!rjEra();
function potTick(dt){const p=S.pw;if(!oaPots()){p.c=0;p.s=0;return}if(!p.c)return;
 /* somebody at the furnace: the new pot is wheeled in, and the hands finish the job even if the player walks on */
 if(!p.s&&(near(P,F.x,F.y,OA.near)||p.t<=OA.set)){p.s=1e-6;sfx('clank')}
 p.t-=dt;if(p.s){p.s+=dt;if(p.s>=OA.set){p.c=0;p.s=0;p.w=0;p.n++;sfx('level');buzz(15);toast('New pot set. The furnace is back to full speed')}}}
/* a melt has been worked out: the pots are a little more worn */
{const T0=finishTap;finishTap=function(){const mine=oaPots()&&F.state==='tapping';T0();if(!mine||!S.pw)return;const p=S.pw;if(p.c)return;p.w=min(1,p.w+OA.wear*(.8+.4*hsh(S.heats)));
 if(p.w>=1&&S.heats>=OA.firstWear){p.c=1;p.s=0;p.t=OA.heal;if(near(P,F.x,F.y,900))sfx('clank');toast('A pot has cracked! Walk to the furnace and help set a new one')}}}

/* ===== 4. cullet share ===== */
const oaCullOn=()=>!FUT()&&era()<=2&&usesHM();
/* share of cullet in the melt in the pots now; between two melts the last one is kept, so the gauge does not jump */
const OCU={v:0,k:0};
function oaCullet(){const t=F.scIn+F.hmIn+(F.ch&&F.ch.hm!=null?F.ch.s+F.ch.hm:0),s=F.scIn+(F.ch&&F.ch.hm!=null?F.ch.s:0);if(t>=fcap()*.3)OCU.v=clamp(s/t,0,1);return OCU.v}
const oaCullMin=()=>1-E_().hm[1],oaCullMax=()=>1-E_().hm[0];
const oaCullK=()=>oaCullOn()?1+clamp((oaCullet()-oaCullMin())*OA.cull,0,OA.cullMax):1;
{const R0=furnRate;furnRate=function(){let r=R0();const k=oaCullK()*(S.pw&&S.pw.c&&oaPots()?OA.slow:1);if(k!==1){r*=k;F.rp*=k}return r}}

/* ===== 2. the melt dial with the pot and cullet gauges (in the place of the temperature box) ===== */
/* the engine's furnace states as the three parts of the melt: [part 0–2, how far 0–1, word] */
function oaMelt(){if(F.state==='tapping')return[2,.15+.85*clamp(F.tapT/tapDur(),0,1),'Working'];if(F.state==='ready')return[2,.08,'Ready'];
 if(F.state==='refine')return[1,.85+.15*(1-clamp(F.refT/refineT(),0,1)),'Fining'];
 if(F.ch)return[0,clamp(F.ch.t/F.ch.dur,0,1),'Filling'];if(F.solid>0)return[1,.85*clamp(F.bath/fcap(),0,1),'Fining'];return[0,0,F.waitHM>1.5?'Batch?':'Filling']}
const OD={x:-31,y:9,r:23,a:[0,.24,.72,1],col:['#c9b48a','#3aa097','#e8792a'],w:124,y0:-34,h:82};/* parts of the dial: filling, fining (the longest), working */
const oaCol=k=>k<.6?'#2f8a5f':k<.85?'#c98612':'#b8402c';
function oaBar(x,y,w,f,col,mark){ctx.fillStyle='rgba(31,50,54,.18)';rr(x,y,w,6,3);ctx.fill();if(f>.02){ctx.fillStyle=col;rr(x,y,max(4,w*f),6,3);ctx.fill()}if(mark!=null){ctx.fillStyle=INK;ctx.fillRect(x+w*mark-.6,y-1.5,1.2,9)}}
function oaPanel(x,y,w,h){ctx.fillStyle='rgba(8,14,14,.35)';rr(x+1.5,y+3,w,h,9);ctx.fill();ctx.fillStyle='#8a6a34';rr(x,y,w,h,9);ctx.fill();ctx.fillStyle='#f3ecd9';rr(x+2,y+2,w-4,h-4,7.5);ctx.fill();LOBS.push({x,y,w,h})}
function oaDial(){const gx=GAUGE.x,gy=GAUGE.y,x=gx+OD.x,y=gy+OD.y-2,r=OD.r,[p,f,word]=oaMelt(),A=k=>-PI/2+k*TAU;
 oaPanel(gx-OD.w/2,gy+OD.y0,OD.w,OD.h);
 /* the ring: three parts, the done share of each in full colour */
 ctx.lineCap='butt';for(let i=0;i<3;i++){const a=OD.a[i]+.012,b=OD.a[i+1]-.012;ctx.lineWidth=7;ctx.strokeStyle=rgba(OD.col[i],.25);ctx.beginPath();ctx.arc(x,y,r,A(a),A(b));ctx.stroke();
  const k=i<p?1:i===p?f:0;if(k>0){ctx.strokeStyle=OD.col[i];ctx.beginPath();ctx.arc(x,y,r,A(a),A(lerp(a,b,k)));ctx.stroke()}}
 /* the pot in the middle: batch heaps up, bubbles rise while it fines, clear and bright when it is worked */
 const lvl=clamp((F.bath-(F.state==='tapping'?F.tapAmt*clamp(F.tapT/tapDur(),0,1):0)+F.solid)/fcap(),0,1),px=x,py=y+1;ctx.save();ctx.beginPath();ctx.moveTo(px-9,py-9);ctx.lineTo(px+9,py-9);ctx.lineTo(px+7,py+9);ctx.lineTo(px-7,py+9);ctx.closePath();ctx.fillStyle='#d8c7a4';ctx.fill();ctx.clip();
 const L=p===0&&F.ch?f:lvl;ctx.fillStyle=p===0?'#efe6cf':mix('#ff8a2a','#ffd37a',p===2?1:f);ctx.fillRect(px-9,py+9-17*L,18,18);
 if(p===1)for(let i=0;i<5;i++){const u=RM?.2*i+.1:(T*(.35+.07*i)+i*.23)%1;ctx.fillStyle='rgba(255,248,220,.9)';circ(px-6+i*3,py+8-15*u,1.1+.5*(i%2));ctx.fill()}
 ctx.restore();ctx.strokeStyle='#7a5a38';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px-9.5,py-9);ctx.lineTo(px-7,py+9);ctx.lineTo(px+7,py+9);ctx.lineTo(px+9.5,py-9);ctx.stroke();
 /* the hand */
 {const a=A(lerp(OD.a[p],OD.a[p+1],clamp(f,.02,.98))),c=Math.cos(a),s=Math.sin(a);ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x+c*(r-6),y+s*(r-6));ctx.lineTo(x+c*(r+6),y+s*(r+6));ctx.stroke()}
 const tx=gx+3;txt(word,tx,gy-20,12.5,INK,800,'left');txt(Math.round(gT(F.temp)/5)*5+' °C',tx,gy-6,10.5,F.state==='ready'?'#b8660c':INKD,800,'left');
 /* pot wear and cullet share */
 const q=S.pw;txt(q.c?'Pot cracked':'Pot wear',tx,gy+8,9.5,q.c?'#b8402c':INKD,800,'left');oaBar(tx,gy+13,52,q.c?1:q.w,q.c?'#b8402c':oaCol(q.w));
 oaCullRow(tx,gy+27,52)}
function oaCullRow(tx,y,w){const m=oaCullMax(),v=oaCullet();txt('Cullet '+Math.round(v*100)+' %',tx,y,9.5,INKD,800,'left');oaBar(tx,y+5,w,clamp(v/max(.01,m),0,1),'#3aa097')}
let oaGauge0=drawGauge;/* the plain furnace card: 5zh_words.js puts its own here */
{drawGauge=function(){const on=inView(GAUGE.x,GAUGE.y,90);
  if(oaPots()&&!FUT()){if(on)oaDial();oaPotTag();return}
  oaGauge0();/* the tank furnaces of 1895 and 1905: only the cullet gauge, under the engine's box */
  if(oaCullOn()&&on){const x=GAUGE.x,y=GAUGE.y;oaPanel(x-60,y+27,120,25);oaCullRow(x-52,y+34,104)}}}
/* where the gauges are, for tap and hold */
function oaHit(wx,wy){const x=wx-GAUGE.x,y=wy-GAUGE.y,o=id=>({type:'oa',key:'oa:'+id,id,x:GAUGE.x,y:GAUGE.y});if(G.mode!=='play')return null;
 if(oaPots()){if(Math.abs(x)<OD.w/2&&y>OD.y0&&y<OD.y0+OD.h)return o(x<-2||y<2?'dial':y<21?'pots':'cullet');if(S.pw.c&&hyp(wx-F.x,wy-F.y)<92)return Object.assign(o('pots'),{x:F.x,y:F.y});return null}
 return oaCullOn()&&Math.abs(x)<60&&y>25&&y<53?o('cullet'):null}
{const H0=hitInfo;hitInfo=function(wx,wy){return!G.mars&&oaHit(wx,wy)||H0(wx,wy)}}
/* a tap: a gauge explains itself, a cracked pot calls the player to the furnace */
function oaTap(wx,wy){if(G.crane)return false;const h=oaHit(wx,wy);if(!h)return false;if(h.x===F.x){goTo(F.x-40,F.y+112);return true}return showInfo(h)}
function oaInfo(id){if(id==='dial'){if(!oaPots())return null;const w=oaMelt();return{t:'The melt',d:'First the pots are filled with batch and cullet. Then comes fining: the glass stays hot until the bubbles have risen out. Then it is clear and ready to work into bottles. In real pot furnaces the filling took 12 to 15 hours and the fining 30 to 40.',n:'Now: '+w[2].toLowerCase().replace('?','')+' · '+Math.round(gT(F.temp))+' °C'}}
 if(id==='pots'){if(!oaPots())return null;const p=S.pw;return{t:p.c?'Cracked pot':'Pot wear',d:'Every melt wears the clay pots. A pot lasted about two months. When one cracks the furnace melts a little slower until a new, white-hot pot is wheeled in on an iron trolley. All hands had to help with that. Walk to the furnace to help. If you are busy, the hands do it alone after a while.',n:p.c?'Melting '+Math.round((1-OA.slow)*100)+' % slower · fixed by itself in '+ctMmss(p.t):Math.round(p.w*100)+' % worn · '+p.n+(p.n===1?' pot':' pots')+' set'}}
 if(!oaCullOn())return null;const k=(oaCullK()-1)*100;return{t:'Cullet in the melt',d:'Cullet is broken glass. It has already been melted once, so it melts more easily than new batch: about 2.5 to 3 % less energy for every 10 % more cullet. Bring cullet to the furnace to melt a little faster.',n:'Now '+Math.round(oaCullet()*100)+' % cullet (this furnace takes '+Math.round(oaCullMin()*100)+' to '+Math.round(oaCullMax()*100)+' %) · melts '+dsep(k.toFixed(1))+' % faster'}}

/* ===== pot setting: drawn on the furnace's front, west of the middle ===== */
const oaSpot=()=>{const h=potHole(convR(),3);/* the working hole south-west (5z_glass.js) */return[F.x+h[0],F.y+h[1]+1,F.y+gkPF+POTZ(convR()).rad*gkPK*h[2]+8]};
function oaClayPot(g,x,y,s,hot){g.save();g.translate(x,y);g.scale(s,s);if(hot){const q=g.createRadialGradient(0,-8,2,0,-8,30);q.addColorStop(0,'rgba(255,225,160,.55)');q.addColorStop(1,'rgba(255,150,50,0)');g.fillStyle=q;SK.circ(g,0,-8,30);g.fill()}
 g.beginPath();g.moveTo(-11,-18);g.quadraticCurveTo(-12,-2,-8.5,0);g.lineTo(8.5,0);g.quadraticCurveTo(12,-2,11,-18);g.closePath();g.fillStyle=hot?'#ffe6ae':'#b99a72';g.fill();g.strokeStyle=hot?'#ffb45a':'#7a5a38';g.lineWidth=1.4;g.stroke();g.beginPath();g.ellipse(0,-18,11,3.6,0,0,TAU);g.fillStyle=hot?'#fff6da':'#8a6a48';g.fill();g.stroke();g.restore()}
function oaPotScene(){const p=S.pw;if(!p||!p.c||!oaPots()||!inView(F.x,F.y,200))return;const[x,y,fl]=oaSpot(),u=p.s?clamp(p.s/OA.set,0,1):0,t=RM?0:T;
 /* the dark working hole with the crack, and glass that has run out and gone stiff on the floor */
 g.fillStyle='rgba(255,150,60,'+(.5-.35*u)+')';g.beginPath();g.ellipse(x-6,fl+16,17,6,0,0,TAU);g.fill();g.fillStyle='rgba(255,214,140,'+(.7-.5*u)+')';g.beginPath();g.ellipse(x-8,fl+15,9,3,0,0,TAU);g.fill();
 g.fillStyle='#1a0e0a';g.beginPath();g.arc(x,y-1,8,PI,TAU);g.lineTo(x+8,y+7);g.lineTo(x-8,y+7);g.closePath();g.fill();
 g.strokeStyle='#ffb45a';g.lineWidth=1.8;g.beginPath();g.moveTo(x-1,y+7);g.lineTo(x-5,y+15);g.lineTo(x,y+21);g.lineTo(x-4,y+31);g.moveTo(x-5,y+15);g.lineTo(x-12,y+19);g.stroke();
 if(!p.s)return;
 /* the trolley comes in from the west, then the pot goes up into the hole; four hands help */
 const a=ease(clamp(u/.6,0,1)),b=ease(clamp((u-.6)/.35,0,1)),cx=lerp(x-150,x-14,a),cy=fl+44,mv=u<.6&&!RM,bob=mv?Math.abs(Math.sin(t*8)):0;
 for(const[k,dx,dy,f]of[['potA',-46,-8,'r'],['potB',-20,-22,'d']])drawPerson(gPer(k,f,0),cx+dx,cy+dy,bob,mv?Math.sin(t*8+dx)*3:0,'#5a4a3a',false);
 SK.shadow(g,cx+2,cy+6,26,8,.35);g.strokeStyle='#4a4e55';g.lineWidth=3;g.beginPath();g.moveTo(cx-44,cy-10);g.lineTo(cx-18,cy);g.lineTo(cx+18,cy);g.stroke();for(const w of[-11,11]){g.fillStyle='#23262b';SK.circ(g,cx+w,cy+4,5);g.fill();g.fillStyle='#8a9098';SK.circ(g,cx+w,cy+4,1.8);g.fill()}
 oaClayPot(g,lerp(cx,x,b),lerp(cy-2,y+9,b),lerp(1.15,.6,b),true);
 for(const[k,dx,dy,f]of[['potC',-24,26,'u'],['potD',36,14,'l']])drawPerson(gPer(k,f,0),cx+dx,cy+dy,bob,mv?Math.sin(t*8+dx)*3:0,'#4a5a6a',false);
 for(const[dx,dy]of[[-24,26],[36,14]])SK.line(g,cx+dx,cy+dy-16,cx+(dx<0?-6:10),cy-2,'#8a9098',2)}
{const C2=SK2.converter;SK2.converter=function(g2,cx,cy,R,t,o){C2(g2,cx,cy,R,t,o);if(cx===F.x&&cy===F.y&&G0()&&!(o&&o.ld))lkTall(F.y+gkPF+6,null,oaPotScene)}}
/* the note over the furnace while a pot is cracked */
function oaPotTag(){const p=S.pw;if(!p.c||!inView(F.x,F.y,160))return;const s=p.s?'Setting a new pot …':'Cracked pot · come and help',x=F.x,y=F.y-128,w=p.s?138:184,k=RM||p.s?1:.75+.25*Math.sin(T*5);
 ctx.fillStyle='rgba(8,14,14,.35)';rr(x-w/2+1,y-11,w,26,9);ctx.fill();ctx.fillStyle='#fbf8ee';rr(x-w/2,y-13,w,26,9);ctx.fill();ctx.strokeStyle=rgba('#d9701c',k);ctx.lineWidth=2;rr(x-w/2,y-13,w,26,9);ctx.stroke();txt(s,x,y+.5,11.5,'#1f3236',800);LOBS.push({x:x-w/2,y:y-13,w,h:26})}

/* ===== words ===== */
{const E=ERATXT[0]||(ERATXT[0]={en:{},ix:{}});E.en=E.en||{};Object.assign(E.en,{'blåser {0} %':'melt {0}%','Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The melt is fining in the pots … <span>{0} °C</span>'})}
Object.assign(CTAPI,{OA,OB,OBUY,obMake,obTake,obDrop,obOpen,obUI,obHtml,obLoad,obRates,obUnit,obOpenN,obBuyerName,potTick,oaCullet,oaCullK,oaMelt,oaInfo,oaHit,oaTap,oaPots});
obLoad();
