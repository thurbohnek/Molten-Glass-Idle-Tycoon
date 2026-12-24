/* ======================= 5g_new_eras – Phase 6 (2060 → 2070): two eras after cold electrolysis =======================

   DESIGN
   The 2050 works (cold electrolysis → plate wagons → induction furnace → ladles → caster → rolling) keeps running untouched.
   Each new era adds a line or an outlet BESIDE it, grounded in real research directions:

   era 11 · 2060 · STRIP CASTING (builds 'strip', 'eroll')
     Near-net-shape belt casting: plates from the tank house's stacker are melted in an induction tundish and cast between two
     water-cooled steel belts into a thin strip; in-line stands roll it endlessly to gauge, laminar cooling, down-coilers.
     Liquid steel to coil in minutes (real belt casters are ~8–10× smaller and cast far faster; endless cast–roll lines go
     from liquid steel to coil in ~4.5 min). The line's plate robot takes plates straight off the cathodes (S.p5.cath) BEFORE
     the harvest robots fill the stacker for the plate wagons (neUpd runs before updRJ), so the tank house is the shared supply. Product: steel coil 'scoil' (PR, price 34/t,
     ×1.3 with endless rolling, +5 %/level Thinner gauge). Rate = min(belt caster, induction tundish, down-coilers, plates).
   era 12 · 2070 · MAGLEV FREIGHT (build 'mag')
     Magnetic-levitation cargo pods in a low-pressure tube (real: hyperloop/maglev port-cargo concepts, ~2,800 containers/day).
     A new outlet SELLM.mag = ship price ×1.2 (Pod speed +5 %, Tube vacuum +4 % per level). feedTo() returns 'mag', so the
     sales truck at SALE (bil1) and every line product sell at the maglev price. Pods streak east through a glass tube over the sea.

   MAP / WORLD
   · Earth band: y 1560–2400 under the whole works (x −744 … the sea at 3560) opens for walking once strip casting is the next
     build (bandOn, P6_PH): one row of tall plots y 1572–2376: STRIP CASTING (−728…1044), MAGLEV TERMINAL (2916…3520). blockedPt: the band is walkable,
     nothing below y 2374 (WHMAX−26) ever is. The L-shaped edge of the Phase 5 column is dropped once the band is open.
   · The band's edge y 2376–2400: a glazed railing; the coil track (era 11) / maglev feeder tube (era 12+) runs along it, past the
     sea to the east edge; the export tube leaves the terminal at y 2170 over the sea.
   · Camera limits (WXL…WW, 0…WH), the MAP schematic (new node strip, maglev in the sale node) keep working.

   Shared-file hooks: 1_core (data: ZONES, ERA, BUILDS, UP, UPROW, PR, SELLM.mag, era(), S.ne, bandOn, upSub→neSub),
   3_sim (setWorldH, blockedPt, collide, rebuildSolids→neSolids, feedTo, status→neStatus, urgentIds→neUrgent, onBuild→neOnBuild),
   4_game (update→neUpd, p5Run), 5_draw (neDrawUnder/neDraw/neGlow,
   drawFeeder guard), 5b_info (texts, neHit), 6_main (toEra 11–12, test hook).
   Functions here that the shared files call during start-up are guarded by NE_ON (set at the end of this file). */
var NE_ON=0;
/* English texts (the Norwegian source texts are the keys, as everywhere in the game) */
Object.assign(EN,{
 'BÅNDSTØPING':'STRIP CASTING','MAGLEV-TERMINAL':'MAGLEV TERMINAL','MAGLEV':'MAGLEV',
 'Båndstøping':'Strip casting','Maglev-frakt':'Maglev freight',
 'Båndstøpeanlegg':'Strip caster','Endeløs valsing':'Endless rolling','Endeløs valselinje':'Endless rolling line','Maglev':'Maglev','Maglev-terminal':'Maglev terminal',
 'fase§Båndstøping':'Strip casting','fase§Endeløs valsing':'Endless rolling',
 'Jernplater smeltes i en induksjonsfordeler og støpes mellom to kjølte stålbånd til et tynt bånd – rett til kveil på minutter.':'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.',
 'Valseverk i linja valser båndet endeløst ned til ferdig tykkelse. Tynnere kveiler gir bedre pris.':'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.',
 'Magnetsvevende godskapsler i et lavtrykksrør tar over eksporten. Alt som selges får maglev-pris.':'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.',
 'Stålkveil':'Steel coil',
 'Båndfart':'Belt speed','Induksjonsfordeler':'Induction tundish','Ekstra haspel':'Extra down-coiler','Tynnere bånd':'Thinner gauge','Kapselfart':'Pod speed','Rørvakuum':'Tube vacuum',
 'Venter på plater fra karhallen':'Waiting for plates from the tank house','Flaskehals: båndstøperen':'Bottleneck: belt caster','Flaskehals: induksjonsfordeleren':'Bottleneck: induction tundish','Flaskehals: haspler':'Bottleneck: down-coilers',
 '{0} t/min stålkveil · {1} m/min':'{0} t/min steel coil · {1} m/min',
 'Maglev-pris: lastebil ×{0}':'Maglev price: truck ×{0}',
 'haspler':'coilers','Plater {0}/{1} t':'Plates {0}/{1} t','{0} valseverk':'{0} rolling stands','{0} valseverk – endeløs valsing kommer':'{0} rolling stands – endless rolling is next',
 'bil · tog · kai · maglev':'truck · train · quay · maglev',
 'Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.':'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.',
 'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.':'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.',
 'Den nye linja står i et nytt område under verket. Trykk for å lukke.':'The new line stands in a new area below the works. Tap to close.',
 'Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.':'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.',
 'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.':'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.',
 'Lastebilen kjører nå varene til terminalen. Trykk for å lukke.':'The sales truck now takes the goods to the terminal. Tap to close.'});
/* ---------- geometry (world units) ---------- */
const NEG={y0:1572,y1:2376,edge:2388,
 L:{y:2160,mag0:-706,mag1:-626,mel:{x:-562,r:40},tun0:-514,tun1:-474,cas0:-462,cas1:-150,st0:-104,st1:300,cool0:330,cool1:650,coil0:700,cdx:50,chute:946},
 ctl:{x0:430,y0:1640,x1:770,y1:1780},
 hall:{x0:2952,y0:2032,x1:3488,y1:2296},etube:2170};
/* ---------- rates (t per game second) ---------- */
const neRates={
 belt:l=>6*(1+.12*(l==null?lv('bspd'):l))*(B_('eroll')?1.2:1),tund:l=>6.5*(1+.12*(l==null?lv('tund'):l)),coil:l=>8*(1+.5*(l==null?lv('coiler'):l)),
 strip:()=>min(neRates.belt(),neRates.tund(),neRates.coil())};
const COIL_T=25,MAGCAP=160;
const neCoilP=()=>PR.scoil.p*(B_('eroll')?1.3:1)*(1+.05*lv('gauge'));
const neP=k=>k==='scoil'?neCoilP():PR[k].p;
/* the best export outlet: maglev from era 12, before that the sales truck's feeder price (ship / train) */
const neOut=()=>B_('mag')?'mag':feedTo()||'dock';
const neVal=(k,t)=>t*neP(k)*p3K()*SELLM[neOut()]()*gm();
/* ---------- state ---------- */
const NE={strip:{r:0,lim:'',L:{belt:0,tund:0,coil:0,plates:0},heat:0,pos:0,coils:[]},pods:[],magLoad:0};
VEH.mag={load:0,off:0,drive:0,cap:30};
function neSell(k,t,src,x,y){const pr=neVal(k,t);S.money+=pr;earn(pr);S.st.sold++;S.st.soldK[k]=(S.st.soldK[k]||0)+1;S.st.prod[k]=(S.st.prod[k]||0)+1;
 rec('f:'+src+'>salg',t);rec('v:'+src,pr);rec('v:salg',pr);
 /* contracts (4c) see these sales too: coils can be offered, and count towards a running contract */
 if(typeof ctSold==='function')ctSold({k,t},{sell:neOut()});if(x!=null){const[sx,sy]=ws(x,y);if(sx>-40&&sx<cssW+40&&sy>-40&&sy<cssH+40){ftext('+'+kr(pr),x,y,C.uidim);bumpMoney()}}return pr}
/* L-smoothing of "what holds the line back" (like the plasma reactor's) */
const neLimSet=(o,lim,dt)=>{const a=min(1,dt*.25);for(const k in o.L)o.L[k]+=((k===lim?1:0)-o.L[k])*a;let b='',bv=.5;for(const k in o.L)if(o.L[k]>bv){bv=o.L[k];b=k}o.lim=b};
const neArgMin=o=>{let b=null,bv=1e99;for(const k in o)if(o[k]<bv){bv=o[k];b=k}return b};
/* ---------- simulation (called from update() before updRJ) ---------- */
function neUpd(dt){if(!NE_ON||!(dt>0))return;const N=S.ne;
 /* era 11+: the strip line's plate robot takes plates straight off the cathodes in the tank house (before the harvest robots fill
    the stacker for the plate wagons) into its magazine; the line casts and coils */
 const SL=NE.strip;if(B_('strip')){
  const cap=neRates.strip(),want=cap*dt,r=max(0,min(want,N.mag));N.mag-=r;N.cacc+=r;SL.r=r/dt;if(r>0){rec('o:strip',r);rec('strip',r);S.st.steelT=(S.st.steelT||0)+r}
  const c={belt:neRates.belt(),tund:neRates.tund(),coil:neRates.coil()};neLimSet(SL,r>=want*.98?neArgMin(c):'plates',dt);
  SL.heat=lerp(SL.heat,r>0?1:.25,min(1,dt*.6));SL.pos+=SL.r*dt;
  while(N.cacc>=COIL_T){N.cacc-=COIL_T;neSell('scoil',COIL_T,'strip',NEG.L.chute,NEG.L.y-60);if(SL.coils.length<40)SL.coils.push({t:0,x:NEG.L.coil0+NEG.L.cdx*floor(Math.random()*(1+lv('coiler'))),y:NEG.L.y})}}
 else{SL.r=0;SL.heat=0;SL.coils.length=0}
 /* era 12+: the maglev terminal – the feeder truck's loads fill pods (VEH.mag); a full pod leaves through the export tube */
 if(!B_('mag'))NE.pods.length=0;else{updVeh(VEH.mag,dt,2600);if(VEH.mag.drive>0&&VEH.mag.drive<=dt*1.5)nePod(0)}
 /* the pictures move on */
 for(let i=SL.coils.length-1;i>=0;i--){const c=SL.coils[i];c.t+=dt;const p=nePath(c);if(p.done){SL.coils.splice(i,1);if(B_('mag'))nePod(1)}}
 for(let i=NE.pods.length-1;i>=0;i--){const p=NE.pods[i];p.x+=p.v*dt;if(p.x>WW+200)NE.pods.splice(i,1)}}
/* called from updEW right after the plates grow: the strip line's plate robot takes its share first */
function neFeed(dt){if(!NE_ON||!B_('strip'))return;const N=S.ne,f=min(S.p5.cath,40*dt,max(0,MAGCAP-N.mag));if(f>0){S.p5.cath-=f;N.mag+=f;rec('f:ew>strip',f)}}
/* a coil's way: coiler → chute → (rail car / feeder tube) along Earth's edge → the sea (era 11) or the terminal (era 12+) */
function nePath(c){const L=NEG.L,ch=L.chute,e=NEG.edge,t=c.t,mg=B_('mag');
 if(t<.8){const k=ease(t/.8);return{x:lerp(c.x,ch,k),y:L.y}}if(t<1.6){const k=ease((t-.8)/.8);return{x:ch,y:lerp(L.y,e,k)}}
 const v=mg?1100:320,x=ch+(t-1.6)*v,end=mg?NEG.hall.x0+30:WW+120;return{x:min(x,end),y:e,done:x>=end,tube:mg}}
function nePod(k){if(NE.pods.length<24)NE.pods.push({x:NEG.hall.x1-40,v:900+60*lv('magp'),k})}
/* ---------- status, urgent upgrades, upgrade subtitles ---------- */
const NEUP={strip:{belt:['bspd'],tund:['tund'],coil:['coiler']}};
const neMaxed=ids=>ids.every(id=>lv(id)>=UPm[id].max);
function neStatus(id){if(!NE_ON)return{lv:0,t:''};
 switch(id){
 case'strip':{const o=NE.strip;if(o.lim==='plates')return{lv:1,t:t_('Venter på plater fra karhallen')};const ids=NEUP.strip[o.lim];
  if(ids&&!neMaxed(ids))return{lv:2,t:t_({belt:'Flaskehals: båndstøperen',tund:'Flaskehals: induksjonsfordeleren',coil:'Flaskehals: haspler'}[o.lim])};
  return{lv:0,t:t_('{0} t/min stålkveil · {1} m/min',tf(rate('strip')),Math.round(6+o.r*1.6))}}
 case'mag':return{lv:0,t:t_('Maglev-pris: lastebil ×{0}',dsep(RELP('mag').toFixed(2)))}}
 return{lv:0,t:''}}
function neUrgent(st){if(!NE_ON)return[];const o=NE[st];if(!o||!NEUP[st])return[];const ids=NEUP[st][o.lim];return ids&&!neMaxed(ids)?ids:[]}
function neSub(u){if(!NE_ON||!UPROW[u.st]||!ZN[u.st]||!ZN[u.st].ne)return null;const l=lv(u.id),nx=l+1,tm=v=>tf(v*60),ar=(a,b,un)=>a+' → '+b+(un?' '+un:''),R=neRates,pm=t_('t/min');
 switch(u.id){case'bspd':return ar(tm(R.belt()),tm(R.belt(nx)),pm);case'tund':return ar(tm(R.tund()),tm(R.tund(nx)),pm);case'coiler':return ar(1+l,2+l,t_('haspler'));
  case'gauge':case'magp':return t_('+{0} % pris',5);case'vac':return t_('+{0} % pris',4)}
 return null}
/* ---------- solids (the player walks round the machines) ---------- */
function neSolids(){if(!NE_ON)return[];const o=[],L=NEG.L;
 if(B_('strip')){const c=NEG.ctl;o.push({x:L.mag0-6,y:L.y-56,w:L.coil0+NEG.L.cdx*3+30-(L.mag0-6),h:112},{x:c.x0,y:c.y0,w:c.x1-c.x0,h:c.y1-c.y0})}
 if(B_('mag')){const h=NEG.hall;o.push({x:h.x0,y:h.y0,w:h.x1-h.x0,h:h.y1-h.y0},{x:h.x1,y:NEG.etube-20,w:QX-h.x1,h:40})}
 return o}
/* ---------- a build: the era card for the new eras, the world grows ---------- */
function neOnBuild(b){if(!NE_ON)return;if(['strip','mag'].indexOf(b.id)>=0){const E=E_();toast(E.yr+' · '+t_(E.n)+'!',true);eraCard();G.chFx=2;sfx('mile')}
 if(b.id==='strip')S.ne.mag=max(S.ne.mag,40)}
/* ---------- era cards, carried upgrade levels, map nodes ---------- */
Object.assign(ECARD,{
 11:['Båndstøping','Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.',
  'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.','Den nye linja står i et nytt område under verket. Trykk for å lukke.'],
 12:['Maglev-frakt','Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.',
  'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.','Lastebilen kjører nå varene til terminalen. Trykk for å lukke.']});
Object.assign(CARRY,{11:[[['bspd','tund'],['ewcur']]],12:[[['magp'],['kaip']]]});
Object.assign(MN,{strip:{x:575,y:420,n:'Båndstøping'}});
MEDG.push(['ew','strip','plate'],['strip','salg','scoil']);
Object.assign(PCOL,{scoil:'#8fe3ff'});Object.assign(PNAME,{scoil:'Stålkveil'});

/* ======================= drawing: hyper-modern – bright white / teal, glass modules, light strips, holograms, no dust ======================= */
const NC_={teal:'#3fe0d0',tealD:'#1b9e94',white:'#f4f8fb',shell:'#e3eaef',steel:'#9aa7b2',dark:'#26303a',glass:'rgba(214,244,250,.42)',floor:'#c2ccd3'};
let NE_PAT=null;
/* the band floor is the same light tile as the works above it (5e FK.tiles: 48 px tiles on the 24 px offset, an LED line every
   sixth tile), as one 288 px pattern anchored at the world origin, so the seams line up across the old floor's edge */
function nePat(){if(NE_PAT)return NE_PAT;const c=document.createElement('canvas');c.width=c.height=288;const q=c.getContext('2d');if(!q)return NC_.floor;
 if(typeof FK!=='undefined')FK.tiles(q,0,0,288,288);else{q.fillStyle=NC_.floor;q.fillRect(0,0,288,288)}
 NE_PAT=ctx.createPattern(c,'repeat')||NC_.floor;return NE_PAT}
/* a line of light with a soft edge */
function neLight(x0,y0,x1,y1,a,w){ctx.lineCap='round';ctx.strokeStyle=rgba(NC_.teal,.22*a);ctx.lineWidth=(w||3)*3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=rgba('#c8fff8',.9*a);ctx.lineWidth=w||3;ctx.stroke();ctx.lineCap='butt'}

/* ---------- under the world: the band floor, the sea beside it; the band's edge ---------- */
function neDrawUnder(){if(LOOK&&LK.neDrawUnder&&!LKX.neDrawUnder)return LK.neDrawUnder();if(!NE_ON||!bandOn())return;const g=ctx;
 /* the band floor (a light, clean tile) and the sea east of it */
 {const x0=max(VX0,OUTX),x1=min(VX1,QX),y0=max(VY0,WHM),y1=min(VY1,WHMAX);if(x1>x0&&y1>y0){g.fillStyle=nePat();g.fillRect(x0,y0,x1-x0,y1-y0)}
  const sx0=max(VX0,QX),sx1=min(VX1,WW);if(sx1>sx0&&y1>y0){const wg=g.createLinearGradient(0,WHM,0,WHMAX);wg.addColorStop(0,C.water);wg.addColorStop(1,C.water2);g.fillStyle=wg;g.fillRect(sx0,y0,sx1-sx0,y1-y0);
   g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=2;for(let i=0;i<14;i++){const x=QX+30+hsh(i*3.1)*(WW-QX-80),y=WHM+30+hsh(i*7.7)*(WHMAX-WHM-60);if(!inView(x,y,40))continue;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+12,y-4,x+24,y);g.stroke()}}}
 /* a light seam where the old floor meets the band, light strips along the walkway */
 if(inView(1400,WHM,2400)){g.fillStyle='rgba(255,255,255,.5)';g.fillRect(OUTX,WHM,QX-OUTX,2);neLight(OUTX+20,WHM+6,QX-20,WHM+6,.55,2)}
 flowBand(g);/* (5h) the flow line in the band, under the plots' plates */
 /* plots: tinted floor, a lit border (dashed while it is only the next build), the name plate */
 for(const z of ZONES){if(!z.ne||!zoneShown(z)||!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,(z.x1-z.x0)/2+(z.y1-z.y0)/2))continue;const built=zoneBuilt(z),w=z.x1-z.x0,h=z.y1-z.y0;
  /* the same white glazed wall with a glowing inner line as every plot of the works above (5e futZoneBake) */
  if(!(typeof futZoneBake==='function'&&futZoneBake(g,z))){g.fillStyle=built?rgba(z.col,.07):'rgba(40,55,70,.05)';SK.rr(g,z.x0,z.y0,w,h,16);g.fill()}
  const p=zonePlate0(z),pw=plateW(p);hwSign(g,p,pw)/* glass hook (h) */}
 /* the band's edge: a glazed railing */
 if(inView(1400,NEG.edge,3200)){const ex0=max(VX0,WX0),ex1=min(VX1,WW);g.fillStyle='#d9e2e8';g.fillRect(ex0,WHMAX-24,ex1-ex0,24);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(ex0,WHMAX-24,ex1-ex0,2);
  g.fillStyle='#9fb0bb';g.fillRect(ex0,WHMAX-2,ex1-ex0,2);for(let x=ceil48(ex0);x<ex1;x+=96){g.fillStyle=NC_.teal;g.fillRect(x,WHMAX-21,6,2)}}}
const ceil48=x=>Math.ceil(x/48)*48;

/* ---------- the machines ---------- */
function neDraw(){if(!NE_ON||!bandOn())return;neDrawStrip();neDrawMag();neDrawTrack()}
/* the machines are drawn in 5zf_future */
let neDrawStrip,neCoil,neDrawTrack,neDrawMag,neGlow;
/* ---------- tap-to-explain: things on the new lines ---------- */
function neHit(wx,wy){if(!NE_ON||!bandOn())return null;const o=(id,x,y)=>({type:'ne',key:'ne:'+id,id,x,y}),L=NEG.L;
 if(B_('strip')&&Math.abs(wy-L.y)<60&&wx>L.mag0-10&&wx<L.coil0+4*L.cdx){const id=wx<L.mag1?'magazine':wx<L.tun1?'tundish':wx<L.cas1?'caster':wx<L.st1+20?'stands':wx<L.cool1?'cooling':'coilers';return o(id,wx,L.y)}
 if(B_('strip')&&Math.abs(wy-NEG.edge)<16&&wx>L.chute)return o(B_('mag')?'tube':'rail',wx,NEG.edge);
 if(B_('mag')&&(inR(wx,wy,NEG.hall.x0,NEG.hall.y0,NEG.hall.x1-NEG.hall.x0,NEG.hall.y1-NEG.hall.y0)||wx>NEG.hall.x1&&Math.abs(wy-NEG.etube)<18))return o('terminal',wx,wy);
 return null}
function neNums(id){const tm=v=>tf(v)+' t/min',R=neRates;switch(id){
 case'magazine':return t_('Plater {0}/{1} t',tf(S.ne.mag),MAGCAP);case'tundish':return tm(R.tund()*60)+' · '+upNums(UPm.tund);case'caster':return tm(R.belt()*60)+' · '+upNums(UPm.bspd);
 case'stands':return t_(B_('eroll')?'{0} valseverk':'{0} valseverk – endeløs valsing kommer',2+(B_('eroll')?4:0));case'cooling':case'coilers':return tm(R.coil()*60)+' · '+upNums(UPm.coiler);
 case'rail':case'tube':case'terminal':return t_('Pris: lastebil ×{0}',dsep(RELP(neOut()).toFixed(2)));default:return''}}
NE_ON=1;
/* the band may already be open in a loaded save: size the world, rebuild the solids and the floor once */
try{for(const k in S.ne)if(k!=='mag'&&k!=='cacc')delete S.ne[k];for(const k of['mag','cacc'])S.ne[k]=num(S.ne[k]);S.ne.mag=min(S.ne.mag,MAGCAP);S.ne.cacc=min(S.ne.cacc,COIL_T);rebuildSolids();if(bandOn())bakeFloor()}catch(e){}
