/* ======================= 5s_reputation – what a good name is worth (prefix rp) =======================
   Reputation (S.rep) is one number for the whole works. It comes from the great projects (a stage +1, a whole building +2 more) and from
   the order book (four stars = +1), raises all prices a little (repK in 4c_contracts) and lives through a cold repair. It is used here:
   1 a new furnace asks for a reputation (rep in BUILDS, 1_core.js). With it the backers lend money and the furnace costs RP.off less.
     Without it the full price holds, so nobody is ever stopped and orders alone lead there too, only later
   2 grand orders open in the book at RP.grand
   3 orders from the builders of the running site: when filled, some glass for the site comes free on top
   4 orders with a handmade piece: once taken the wish stays in the book (S.rpk) until the piece is made at the bench. No clock, no loss
   Saved: S.rpk {s shape, c colour, p pay, b buyer}; on open orders and S.ct: gp site, gt tonnes; h shape, hc colour, hp pay. */
var RP={off:.3,stage:1,whole:2,grand:6,site:.12,pSite:.4,pHand:.4,heats:8,minQ:.45,seen:-1,t:0,S:null};

/* ===== 1. furnaces ===== */
const rpHave=()=>S.rep|0,rpHas=b=>!b.rep||rpHave()>=b.rep;
/* the price factor of a build: called by the cost getter in 1_core.js, also while the files still load */
function rpK(b){try{return b.rep&&RP&&(S.rep|0)>=b.rep?1-RP.off:1}catch(e){return 1}}
const rpPct=()=>Math.round(RP.off*100)+'\u00a0%';
/* the next furnace that asks for a name, as [build, has it] */
const rpNext=()=>{const b=nextBuild();return b&&b.rep?b:null};
const rpGain=whole=>RP.stage+(whole?RP.whole:0);
function rpAdd(n){S.rep=(S.rep|0)+n}
{const R0=gpRaise;gpRaise=function(id,q){const r=R0(id,q);if(r){r.rep=rpGain(r.whole);rpAdd(r.rep);try{save()}catch(e){}}return r};CTAPI.gp.gpRaise=gpRaise}
{const P0=padSub;padSub=function(d){const b=d.kind==='build'&&rpNext();if(!b)return P0(d);return rpHas(b)?'Your good name: '+rpPct()+' off':rpPct()+' off at '+b.rep+' reputation (now '+rpHave()+')'}}
{const I0=infoFor;infoFor=function(h){const r=I0(h),b=r&&h&&h.type==='pad'&&h.d&&h.d.kind==='build'&&rpNext();if(b)r.d+=rpHas(b)?' Your reputation takes '+rpPct()+' off the price.':' At '+b.rep+' reputation it costs '+rpPct()+' less. You have '+rpHave()+'. Stages in Projects and filled orders earn it. Or pay the full price now.';return r}}
/* the job ticket says it too, while the player is still saving up */
{const G0_=phaseGoal;phaseGoal=function(){const g=G0_(),b=g&&g.b&&g.b.rep&&!rpHas(g.b)?g.b:null;if(b&&S.money<b.cost-(S.paid['b:'+b.id]||0))g.m+='<small>'+rpPct()+' off at '+b.rep+' reputation. You have '+rpHave()+'</small>';return g}}
function rpTick(dt){if(RP.S!==S){RP.S=S;RP.seen=S.rep|0;rpLoad()}RP.t-=dt;if(RP.t>0)return;RP.t=.5;const r=S.rep|0,b=rpNext();
 /* the price fell while part of it was paid: what is too much goes back */
 if(b&&rpHas(b)){const k='b:'+b.id,over=(S.paid[k]||0)-b.cost;if(over>0){S.paid[k]=b.cost;S.money+=over}}
 if(r>RP.seen){if(b&&RP.seen<b.rep&&r>=b.rep)toast('Reputation '+r+': '+t_(b.sn)+' now costs '+rpPct()+' less',true);if(RP.seen<RP.grand&&r>=RP.grand)toast('Grand orders are open in the order book',true)}RP.seen=r}

/* ===== 2–4. the order book ===== */
OBUYm.site={id:'site',n:'Site builders',k:[],i:'house'};
const rpGlass=(s,c)=>{const o=bnShape(s),k=bnCol(c);return k.id==='clear'?o.n:o.n+' in '+k.n.toLowerCase()};
/* what the book adds to an order; the book is loaded before this file, so the fields are only checked in rpLoad */
function rpKeep(q){const o={};for(const k of['gp','gt','h','hc','hp'])if(q[k]!=null)o[k]=q[k];return o}
function rpClean(q){if(!q)return;if(!(GPM[q.gp]&&q.gt>0&&isFinite(q.gt))){delete q.gp;delete q.gt}if(!(BN_SHAPES.some(s=>s.id===q.h)&&q.hp>0&&isFinite(q.hp))){delete q.h;delete q.hc;delete q.hp}else q.hc=bnCol(q.hc).id}
function rpLoad(){const k=S.rpk;S.rpk=k&&typeof k==='object'&&BN_SHAPES.some(s=>s.id===k.s)&&k.p>0&&isFinite(k.p)?{s:k.s,c:bnCol(k.c).id,p:+k.p,b:obBuyerName(k.b)?k.b:'any'}:null;for(const q of S.ob&&S.ob.o||[])rpClean(q);rpClean(S.ct)}
{const M0=obMake;obMake=function(i){if(i===3&&rpHave()<RP.grand)return{ttl:20};const o=M0(i),id=gpAct(),oth=S.ob.o.filter((q,j)=>j!==i&&q.k);
  if(i<3&&id&&!gpFull(id)&&gpGlass(o.k)&&!oth.some(q=>q.gp)&&Math.random()<RP.pSite){o.b='site';o.gp=id;o.gt=max(1,Math.round(gpNeed(id)*RP.site*(1+i*.5)))}
  else if(i>0&&S.heats>=RP.heats&&!S.rpk&&!oth.some(q=>q.h)&&Math.random()<RP.pHand){const L=BN_SHAPES.filter(s=>s.era<=era()),C=BN_COLS.filter(c=>c.era<=era());o.h=ctPick(L).id;o.hc=Math.random()<.4?'clear':ctPick(C).id;o.hp=Math.round(o.cash*.8)}
  return o};CTAPI.obMake=obMake}
{const T0=obTake;obTake=function(i){const o=S.ob.o[i],r=T0(i);if(r&&o){if(o.gp){S.ct.gp=o.gp;S.ct.gt=o.gt}if(o.h)S.rpk={s:o.h,c:o.hc,p:o.hp,b:o.b};if(o.gp||o.h)try{save()}catch(e){}obUI(1)}return r};CTAPI.obTake=obTake}
{const D0=ctDone;ctDone=function(){const c=S.ct;D0();if(c&&c.gp&&gpAct()===c.gp&&!gpFull(c.gp)&&c.gt>0){const t=gpDeliver(c.gt,c.k,0);if(t>0)toast('+'+gpTon(t)+' free of charge for '+GPM[c.gp].n)}}}
/* the extra lines on an order in the book */
const rpLine=q=>(q.gp&&GPM[q.gp]?'<span>+ '+gpTon(q.gt)+' free for '+GPM[q.gp].n+'</span>':'')+(q.h?'<span class="op">+'+kr(q.hp)+' more for a handmade '+rpGlass(q.h,q.hc).toLowerCase()+'</span>':'');
/* the wish that waits for the bench */
const rpHand=()=>{const k=S.rpk;return k?'<div class="oc run">'+obIco(obB(k.b).i)+'<div class="ob1"><b>Handmade for the '+obBuyerName(k.b).toLowerCase()+'</b><span>'+rpGlass(k.s,k.c)+'</span><span class="op">+'+kr(k.p)+' · '+obStars(1)+'</span></div><button class="mbtn go" type="button" data-a="hand">Make it</button></div>':''};
const rpMore=()=>rpHave()<RP.grand?'<p class="on">Grand orders, the best paid of all, open at '+RP.grand+' reputation.</p>':'';
/* a job for the bench. A fine piece pays in full */
function rpJob(){const k=S.rpk;return k?{id:'or:'+k.s+k.c+Math.round(k.p),shape:k.s,color:k.c,min:RP.minQ,title:bnShape(k.s).n+' for the '+obBuyerName(k.b).toLowerCase(),done:q=>rpDone(k,q)}:null}
function rpDone(k,q){if(S.rpk!==k)return false;S.rpk=null;const m=Math.round(k.p*clamp(.5+.6*q,.5,1));S.money+=m;earnAway(m);const n=(S.st.ctStar|0)+1;rpAdd(floor(n/CT_CFG.stars));S.st.ctStar=n%CT_CFG.stars;toast('Handmade piece delivered: +'+kr(m)+' and a star',true);sfx('coin');obUI(1);try{save()}catch(e){}return true}
function rpMake(){const j=rpJob();if(!j)return false;obOpen(false);return bnOpen(j)}
{const C0=ctTick;ctTick=function(dt){C0(dt);rpTick(dt)};CTAPI.ctTick=ctTick}
Object.assign(CTAPI,{RP,rpK,rpHas,rpNext,rpJob,rpDone,rpMake,rpHand,rpLine,rpTick,rpLoad,rpGlass});
