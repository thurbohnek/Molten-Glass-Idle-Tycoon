/* ======================= 5g_new_eras – Phase 6 (2060 → 2100): four eras after cold electrolysis =======================

   DESIGN
   The 2050 works (cold electrolysis → plate wagons → induction furnace → ladles → caster → rolling) keeps running untouched.
   Each new era adds a line or an outlet BESIDE it, grounded in real research directions, until the iron comes from space:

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
   era 13 · 2085 · MOON BASE (builds 'lpad' spaceport, 'moon')
     Molten regolith electrolysis (real: 2024–25 demos melting regolith simulant and electrolysing it; iron and silicon collect
     at the cathode, oxygen at the anode). Regolith excavators → reactors (solar power) → cargo landers → the spaceport.
     Product: space-grade steel 'lsteel' (120/t) + oxygen sold as propellant in lunar orbit. Rate = min(solar/reactors,
     excavators × 0.2 t Fe per t regolith, landers × launch cadence).
   era 14 · 2100 · ASTEROID REFINERY (builds 'ast', 'smir')
     An iron-nickel asteroid cut by lasers, metal separated by magnets, melted by induction, solar powered (real concepts).
     Product: asteroid nickel steel 'feni' (160/t). Rate = min(lasers, magnetic separators, induction melters (+50 % with the
     solar mirror array), return tugs × launch cadence). The solar mirror array is the last build: the ending plays after it.

   MAP / WORLD
   · Earth band: y 1560–2400 under the whole works (x −744 … the sea at 3560) opens for walking once strip casting is the next
     build (bandOn, P6_PH): one row of tall plots y 1572–2376: STRIP CASTING (−728…1044), SPACEPORT (1060…1780), LUNAR OPS
     (1796…2290), ASTEROID OPS (2306…2900), MAGLEV TERMINAL (2916…3520). The Moon base and the asteroid refinery are built and
     upgraded from their control plots on Earth (pads there; hologram tables show the plants). blockedPt: the band is walkable,
     nothing below y 2374 (WHMAX−26) ever is. The L-shaped edge of the Phase 5 column is dropped once the band is open.
   · Earth's edge y 2376–2400: a glazed railing; the coil track (era 11) / maglev feeder tube (era 12+) runs along it, past the
     sea to the east edge; the export tube leaves the terminal at y 2170 over the sea.
   · Space area: y 2440–WHS (3400) across the whole width, below Earth's edge, drawn as a separate vista (atmosphere glow at the
     edge, a starfield): WH grows to WHS once the spaceport stands (spaceOn), so the camera can look there; it is never walkable
     (outside the walkable rows, clearly empty space – no invisible walls). Left: the lunar surface with Earth rising over the
     horizon and the Moon base (habitat, regolith reactors glowing through glass, solar fields, excavators, landing pad).
     Right: the Fe-Ni asteroid with laser cutter drones, the refinery (magnetic separator ring, induction module, solar wings,
     the solar mirror array). Shuttles, landers and tugs fly dashed transfer arcs between the spaceport and both plants.
   · Camera limits (WXL…WW, 0…WH), the MAP schematic (new nodes strip / moon / ast, maglev in the sale node) and the player
     pin keep working: the pin only follows the player, who stays on Earth.

   Shared-file hooks: 1_core (data: ZONES, ERA, BUILDS, UP, UPROW, PR, SELLM.mag, era(), S.ne, bandOn/spaceOn, upSub→neSub),
   3_sim (setWorldH, blockedPt, collide, rebuildSolids→neSolids, feedTo, status→neStatus, urgentIds→neUrgent, onBuild→neOnBuild),
   4_game (update→neUpd, endDone at the last era, END camera path/texts, p5Run), 5_draw (neDrawUnder/neDraw/neGlow/neDrawOver,
   drawFeeder guard), 5b_info (texts, neHit), 6_main (toEra 11–14, test hook).
   Functions here that the shared files call during start-up are guarded by NE_ON (set at the end of this file). */
var NE_ON=0;
/* English texts (the Norwegian source texts are the keys, as everywhere in the game) */
Object.assign(EN,{
 'BÅNDSTØPING':'STRIP CASTING','ROMHAVN':'SPACEPORT','MÅNEDRIFT':'LUNAR OPS','ASTEROIDEDRIFT':'ASTEROID OPS','MAGLEV-TERMINAL':'MAGLEV TERMINAL','MÅNEBASE':'MOON BASE','ASTEROIDERAFFINERI':'ASTEROID REFINERY','MAGLEV':'MAGLEV',
 'Båndstøping':'Strip casting','Maglev-frakt':'Maglev freight','Månebase':'Moon base','Asteroideraffineri':'Asteroid refinery',
 'Båndstøpeanlegg':'Strip caster','Endeløs valsing':'Endless rolling','Endeløs valselinje':'Endless rolling line','Maglev':'Maglev','Maglev-terminal':'Maglev terminal','Romhavn':'Spaceport','Solspeil':'Solar mirrors','Solspeilfelt':'Solar mirror array',
 'fase§Båndstøping':'Strip casting','fase§Endeløs valsing':'Endless rolling','fase§Asteroideraffineri':'Asteroids','fase§Solspeil':'Solar mirrors',
 'Jernplater smeltes i en induksjonsfordeler og støpes mellom to kjølte stålbånd til et tynt bånd – rett til kveil på minutter.':'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.',
 'Valseverk i linja valser båndet endeløst ned til ferdig tykkelse. Tynnere kveiler gir bedre pris.':'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.',
 'Magnetsvevende godskapsler i et lavtrykksrør tar over eksporten. Alt som selges får maglev-pris.':'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.',
 'En oppskytningsrampe for gjenbrukbare romferger. Herfra bygges og forsynes månebasen.':'A launch pad for reusable shuttles. The Moon base is built and supplied from here.',
 'På Månen smeltes regolitt og splittes med strøm: jern samles ved katoden, oksygen ved anoden. Jernet blir romstål.':'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.',
 'En jern-nikkel-asteroide skjæres med lasere, metallet skilles ut med magneter og smeltes med induksjon – drevet av solkraft.':'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.',
 'Et enormt speilfelt samler sollys til raffineriet: induksjonssmelterne får 50 % mer kraft. Verket er komplett.':'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.',
 'Stålkveil':'Steel coil','Romstål':'Space-grade steel','Nikkelstål fra asteroide':'Asteroid nickel steel',
 'Båndfart':'Belt speed','Induksjonsfordeler':'Induction tundish','Ekstra haspel':'Extra down-coiler','Tynnere bånd':'Thinner gauge','Kapselfart':'Pod speed','Rørvakuum':'Tube vacuum','Oppskytningstakt':'Launch cadence',
 'Solcellefelt':'Solar arrays','Regolittgravere':'Regolith excavators','Flere reaktorer':'More reactors','Lastelandere':'Cargo landers','Skjærelasere':'Cutting lasers','Magnetseparatorer':'Magnetic separators','Induksjonssmelter':'Induction melters','Returslepere':'Return tugs',
 'Venter på plater fra karhallen':'Waiting for plates from the tank house','Flaskehals: båndstøperen':'Bottleneck: belt caster','Flaskehals: induksjonsfordeleren':'Bottleneck: induction tundish','Flaskehals: haspler':'Bottleneck: down-coilers',
 '{0} t/min stålkveil · {1} m/min':'{0} t/min steel coil · {1} m/min','Flaskehals: solkraft':'Bottleneck: solar power','Flaskehals: regolittgravere':'Bottleneck: regolith excavators','Flaskehals: lastelandere':'Bottleneck: cargo landers',
 '{0} t/min romstål · {1} reaktorer':'{0} t/min space steel · {1} reactors','Flaskehals: skjærelasere':'Bottleneck: cutting lasers','Flaskehals: magnetseparatorer':'Bottleneck: magnetic separators','Flaskehals: induksjonssmelter':'Bottleneck: induction melters','Flaskehals: returslepere':'Bottleneck: return tugs',
 '{0} t/min nikkelstål':'{0} t/min nickel steel','{0} ferder/min':'{0} flights/min','Klar – venter på månebasen':'Ready – waiting for the Moon base','Maglev-pris: lastebil ×{0}':'Maglev price: truck ×{0}',
 'haspler':'coilers','reaktorer':'reactors','+{0} % frakt':'+{0}% freight','Plater {0}/{1} t':'Plates {0}/{1} t','{0} valseverk':'{0} rolling stands','{0} valseverk – endeløs valsing kommer':'{0} rolling stands – endless rolling is next',
 'bil · tog · kai · maglev':'truck · train · quay · maglev',
 '220 år med stål – fra Bessemer til asteroidene':'220 years of steel – from Bessemer to the asteroids',
 'Alle ovnene du bygde står fortsatt – fra Bessemer-konverteren i 1880 til induksjonsovnen i 2050. Nå kommer jernet fra Månen og asteroidene.':'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.',
 'Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.':'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.',
 'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.':'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.',
 'Den nye linja står i et nytt område under verket. Trykk for å lukke.':'The new line stands in a new area below the works. Tap to close.',
 'Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.':'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.',
 'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.':'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.',
 'Lastebilen kjører nå varene til terminalen. Trykk for å lukke.':'The sales truck now takes the goods to the terminal. Tap to close.',
 'På Månen graves regolitt opp og smeltes. Strøm splitter den smeltede steinen: jern og silisium samles ved katoden, oksygen stiger opp ved anoden.':'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.',
 'Jernet blir romstål for byggeplasser i bane, oksygenet blir rakettdrivstoff. Lastelandere frakter stålet til romhavna.':'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.',
 'Basen styres fra kontrollrommet for månedrift. Trykk for å lukke.':'The base is run from the lunar operations room. Tap to close.',
 'En asteroide av jern og nikkel skjæres opp med lasere. Magneter skiller metallet fra steinen, og induksjonssmeltere gjør det om til nikkelstål.':'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.',
 'Alt drives av solkraft. Returslepere frakter metallet hjem. Bygg solspeilfeltet for å fullføre verket.':'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.',
 'Raffineriet styres fra kontrollrommet for asteroidedrift. Trykk for å lukke.':'The refinery is run from the asteroid operations room. Tap to close.'});
/* ---------- geometry (world units) ---------- */
const NEG={y0:1572,y1:2376,edge:2388,sy0:2440,
 L:{y:2160,mag0:-706,mag1:-626,mel:{x:-562,r:40},tun0:-514,tun1:-474,cas0:-462,cas1:-150,st0:-104,st1:300,cool0:330,cool1:650,coil0:700,cdx:50,chute:946},
 pad:{x:1420,y:2150,r:150},tower:{x:1588,y:2004,w:34,h:120},
 holoM:{x:2043,y:2150,r:92},holoA:{x:2603,y:2150,r:92},ctl:{x0:430,y0:1640,x1:770,y1:1780},
 hall:{x0:2952,y0:2032,x1:3488,y1:2296},etube:2170,
 /* space: the lunar vista (left) and the asteroid (right) */
 moon:{x0:-1620,x1:1560,hx:-30,hy:2790,earth:{x:-520,y:2700,r:130},lpad:{x:930,y:3040},hab:{x:60,y:2960},reac:{x0:-430,y:3110,dx:120},sol:{x0:-1520,y0:2940},pit:{x:-1080,y:3260}},
 ast:{x:3000,y:2930,r:250,st:{x:2240,y:2900},mir:{x:2060,y:2620}}};
const neHz=x=>NEG.moon.hy+Math.pow((x-NEG.moon.hx)/1600,2)*130;/* the lunar horizon */
const neLmb=x=>{const M=NEG.moon;return x>M.x1-420?Math.pow((x-M.x1+420)/420,2.4)*(WHS-M.hy+120):0};/* the right end of the surface curves down (the Moon's limb) */
/* ---------- rates (t per game second) ---------- */
const neCad=()=>1+.1*lv('lcad');
const neRates={
 belt:l=>6*(1+.12*(l==null?lv('bspd'):l))*(B_('eroll')?1.2:1),tund:l=>6.5*(1+.12*(l==null?lv('tund'):l)),coil:l=>8*(1+.5*(l==null?lv('coiler'):l)),
 strip:()=>min(neRates.belt(),neRates.tund(),neRates.coil()),
 dig:l=>15*(1+.12*(l==null?lv('mexc'):l)),reac:(l,c)=>(2+(c==null?lv('mcell'):c))*.9*(1+.1*(l==null?lv('mpow'):l)),land:l=>3*(1+.2*(l==null?lv('mland'):l))*neCad(),
 cut:l=>5*(1+.12*(l==null?lv('alas'):l)),sep:l=>6*(1+.1*(l==null?lv('amag'):l)),ind:l=>4.5*(1+.15*(l==null?lv('aind'):l))*(B_('smir')?1.5:1),tug:l=>5*(1+.25*(l==null?lv('atug'):l))*neCad()};
const FE_REG=.2,O2_FE=2.5,COIL_T=25,LAND_T=40,TUG_T=60,MAGCAP=160,REGCAP=600,FECAP=300,METCAP=500;
const neCoilP=()=>PR.scoil.p*(B_('eroll')?1.3:1)*(1+.05*lv('gauge'));
const neP=k=>k==='scoil'?neCoilP():PR[k].p;
/* the best export outlet: maglev from era 12, before that the sales truck's feeder price (ship / train) */
const neOut=()=>B_('mag')?'mag':feedTo()||'dock';
const neVal=(k,t)=>t*neP(k)*p3K()*SELLM[neOut()]()*gm();
/* ---------- state ---------- */
const NE={strip:{r:0,lim:'',L:{belt:0,tund:0,coil:0,plates:0},heat:0,pos:0,coils:[]},
 moon:{r:0,lim:'',L:{pow:0,exc:0,land:0},heat:0,dig:0},ast:{r:0,lim:'',L:{las:0,mag:0,ind:0,tug:0},heat:0},
 flights:[],pods:[],port:{t:9,ev:null,ivT:0},magLoad:0};
VEH.mag={load:0,off:0,drive:0,cap:30};
function neSell(k,t,src,x,y){const pr=neVal(k,t);S.money+=pr;earn(pr);S.st.sold++;S.st.soldK[k]=(S.st.soldK[k]||0)+1;S.st.prod[k]=(S.st.prod[k]||0)+1;
 rec('f:'+src+'>salg',t);rec('v:'+src,pr);rec('v:salg',pr);
 /* contracts (4c) see these sales too: coils, space steel and nickel steel can be offered, and count towards a running contract */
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
 /* era 13+: the Moon base – excavators dig regolith, the reactors (solar power) melt and split it, landers fly the iron out */
 const M=NE.moon;if(B_('moon')){const dig=min(neRates.dig()*dt,max(0,REGCAP-N.reg));N.reg+=dig;M.dig=dig/dt;
  const want=neRates.reac()*dt,fl=N.reg*FE_REG,room=max(0,FECAP-N.fe),m=max(0,min(want,fl,room));N.reg-=m/FE_REG;N.fe+=m;M.r=m/dt;
  if(m>0){rec('o:moon',m);rec('moon',m);const pr=m*O2_FE*6*BASEP()*gm();S.money+=pr;earn(pr);rec('v:moon',pr);rec('v:salg',pr)}
  neLimSet(M,m>=want*.98?'pow':fl<=room?'exc':'land',dt);M.heat=lerp(M.heat,m>0?1:.3,min(1,dt*.5));
  const d=min(N.fe,neRates.land()*dt);N.fe-=d;N.lacc+=d;while(N.lacc>=LAND_T){N.lacc-=LAND_T;const pr=neSell('lsteel',LAND_T,'moon');neFly('moon',pr)}}
 else{M.r=0;M.heat=0;if(!B_('lpad')){NE.flights.length=0;NE.port.ev=null}}
 /* era 14: the asteroid refinery – lasers cut, magnets separate, induction melts; tugs bring the metal home */
 const A=NE.ast;if(B_('ast')){const c={las:neRates.cut(),mag:neRates.sep(),ind:neRates.ind()},core=min(c.las,c.mag,c.ind),room=max(0,METCAP-N.met),m=max(0,min(core*dt,room));
  N.met+=m;A.r=m/dt;if(m>0){rec('o:ast',m);rec('ast',m)}neLimSet(A,room<core*dt*.98?'tug':neArgMin(c),dt);A.heat=lerp(A.heat,m>0?1:.3,min(1,dt*.5));
  const d=min(N.met,neRates.tug()*dt);N.met-=d;N.tacc+=d;while(N.tacc>=TUG_T){N.tacc-=TUG_T;const pr=neSell('feni',TUG_T,'ast');neFly('ast',pr)}}
 else{A.r=0;A.heat=0}
 /* era 12+: the maglev terminal – the feeder truck's loads fill pods (VEH.mag); a full pod leaves through the export tube */
 if(!B_('mag'))NE.pods.length=0;else{updVeh(VEH.mag,dt,2600);if(VEH.mag.drive>0&&VEH.mag.drive<=dt*1.5)nePod(0)}
 /* the spaceport: outbound supply launches now and then (crew, spare parts, anodes); inbound landers/tugs come from neFly */
 const Pt=NE.port;if(B_('lpad')){Pt.t-=dt;if(Pt.t<=0&&!Pt.ev){Pt.ev={k:'up',t:0};Pt.t=(B_('moon')?14:30)/neCad()}if(Pt.ev){Pt.ev.t+=dt;if(Pt.ev.t>4.2)Pt.ev=null}}
 /* the pictures move on */
 for(let i=SL.coils.length-1;i>=0;i--){const c=SL.coils[i];c.t+=dt;const p=nePath(c);if(p.done){SL.coils.splice(i,1);if(B_('mag'))nePod(1)}}
 for(let i=NE.flights.length-1;i>=0;i--){const f=NE.flights[i];f.t+=dt;if(f.t>=f.d){NE.flights.splice(i,1);if(f.pr){const P0=NEG.pad;const[sx,sy]=ws(P0.x,P0.y);if(sx>-40&&sx<cssW+40&&sy>-40&&sy<cssH+40)ftext('+'+kr(f.pr),P0.x,P0.y-90,C.uidim)}if(!Pt.ev)Pt.ev={k:'down',t:0}}}
 for(let i=NE.pods.length-1;i>=0;i--){const p=NE.pods[i];p.x+=p.v*dt;if(p.x>WW+200)NE.pods.splice(i,1)}}
/* called from updEW right after the plates grow: the strip line's plate robot takes its share first */
function neFeed(dt){if(!NE_ON||!B_('strip'))return;const N=S.ne,f=min(S.p5.cath,40*dt,max(0,MAGCAP-N.mag));if(f>0){S.p5.cath-=f;N.mag+=f;rec('f:ew>strip',f)}}
/* a coil's way: coiler → chute → (rail car / feeder tube) along Earth's edge → the sea (era 11) or the terminal (era 12+) */
function nePath(c){const L=NEG.L,ch=L.chute,e=NEG.edge,t=c.t,mg=B_('mag');
 if(t<.8){const k=ease(t/.8);return{x:lerp(c.x,ch,k),y:L.y}}if(t<1.6){const k=ease((t-.8)/.8);return{x:ch,y:lerp(L.y,e,k)}}
 const v=mg?1100:320,x=ch+(t-1.6)*v,end=mg?NEG.hall.x0+30:WW+120;return{x:min(x,end),y:e,done:x>=end,tube:mg}}
function nePod(k){if(NE.pods.length<24)NE.pods.push({x:NEG.hall.x1-40,v:900+60*lv('magp'),k})}
function neFly(src,pr){rec('flights',1);if(NE.flights.length<10)NE.flights.push({src,t:0,d:6.5,pr})}
/* ---------- status, urgent upgrades, upgrade subtitles ---------- */
const NEUP={strip:{belt:['bspd'],tund:['tund'],coil:['coiler']},moon:{pow:['mpow','mcell'],exc:['mexc'],land:['mland']},ast:{las:['alas'],mag:['amag'],ind:['aind'],tug:['atug']}};
const neMaxed=ids=>ids.every(id=>lv(id)>=UPm[id].max);
function neStatus(id){if(!NE_ON)return{lv:0,t:''};
 switch(id){
 case'strip':{const o=NE.strip;if(o.lim==='plates')return{lv:1,t:t_('Venter på plater fra karhallen')};const ids=NEUP.strip[o.lim];
  if(ids&&!neMaxed(ids))return{lv:2,t:t_({belt:'Flaskehals: båndstøperen',tund:'Flaskehals: induksjonsfordeleren',coil:'Flaskehals: haspler'}[o.lim])};
  return{lv:0,t:t_('{0} t/min stålkveil · {1} m/min',tf(rate('strip')),Math.round(6+o.r*1.6))}}
 case'moon':{const o=NE.moon,ids=NEUP.moon[o.lim];if(ids&&!neMaxed(ids))return{lv:2,t:t_({pow:'Flaskehals: solkraft',exc:'Flaskehals: regolittgravere',land:'Flaskehals: lastelandere'}[o.lim])};
  return{lv:0,t:t_('{0} t/min romstål · {1} reaktorer',tf(rate('moon')),2+lv('mcell'))}}
 case'ast':{const o=NE.ast,ids=NEUP.ast[o.lim];if(ids&&!neMaxed(ids))return{lv:2,t:t_({las:'Flaskehals: skjærelasere',mag:'Flaskehals: magnetseparatorer',ind:'Flaskehals: induksjonssmelter',tug:'Flaskehals: returslepere'}[o.lim])};
  return{lv:0,t:t_('{0} t/min nikkelstål',tf(rate('ast')))}}
 case'port':return B_('moon')?{lv:0,t:t_('{0} ferder/min',tf(rate('flights')))}:{lv:1,t:t_('Klar – venter på månebasen')};
 case'mag':return{lv:0,t:t_('Maglev-pris: lastebil ×{0}',dsep(RELP('mag').toFixed(2)))}}
 return{lv:0,t:''}}
function neUrgent(st){if(!NE_ON)return[];const o=NE[st];if(!o||!NEUP[st])return[];const ids=NEUP[st][o.lim];return ids&&!neMaxed(ids)?ids:[]}
function neSub(u){if(!NE_ON||!UPROW[u.st]||!ZN[u.st]||!ZN[u.st].ne)return null;const l=lv(u.id),nx=l+1,tm=v=>tf(v*60),ar=(a,b,un)=>a+' → '+b+(un?' '+un:''),R=neRates,pm=t_('t/min');
 switch(u.id){case'bspd':return ar(tm(R.belt()),tm(R.belt(nx)),pm);case'tund':return ar(tm(R.tund()),tm(R.tund(nx)),pm);case'coiler':return ar(1+l,2+l,t_('haspler'));
  case'gauge':case'magp':return t_('+{0} % pris',5);case'vac':return t_('+{0} % pris',4);case'lcad':return t_('+{0} % frakt',10);
  case'mpow':return ar(tm(R.reac()),tm(R.reac(nx)),pm);case'mexc':return ar(tm(R.dig()*FE_REG),tm(R.dig(nx)*FE_REG),pm);case'mcell':return ar(2+l,3+l,t_('reaktorer'));case'mland':return ar(tm(R.land()),tm(R.land(nx)),pm);
  case'alas':return ar(tm(R.cut()),tm(R.cut(nx)),pm);case'amag':return ar(tm(R.sep()),tm(R.sep(nx)),pm);case'aind':return ar(tm(R.ind()),tm(R.ind(nx)),pm);case'atug':return ar(tm(R.tug()),tm(R.tug(nx)),pm)}
 return null}
/* ---------- solids (the player walks round the machines; the space area is never walked) ---------- */
function neSolids(){if(!NE_ON)return[];const o=[],L=NEG.L;
 if(B_('strip')){const c=NEG.ctl;o.push({x:L.mag0-6,y:L.y-56,w:L.coil0+NEG.L.cdx*3+30-(L.mag0-6),h:112},{x:c.x0,y:c.y0,w:c.x1-c.x0,h:c.y1-c.y0})}
 if(B_('lpad')){const p=NEG.pad,t=NEG.tower;o.push({x:p.x,y:p.y,r:p.r+8},{x:t.x,y:t.y,w:t.w,h:t.h})}
 for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]])if(B_(id))o.push({x:h.x,y:h.y,r:h.r+8},{x:h.x-h.r-74,y:h.y-34,w:44,h:68},{x:h.x+h.r+30,y:h.y-34,w:44,h:68});
 if(B_('mag')){const h=NEG.hall;o.push({x:h.x0,y:h.y0,w:h.x1-h.x0,h:h.y1-h.y0},{x:h.x1,y:NEG.etube-20,w:QX-h.x1,h:40})}
 return o}
/* ---------- a build: the era card for the new eras, the world grows ---------- */
function neOnBuild(b){if(!NE_ON)return;if(['strip','mag','moon','ast'].indexOf(b.id)>=0){const E=E_();toast(E.yr+' · '+t_(E.n)+'!',true);eraCard();G.chFx=2;sfx('mile')}
 if(b.id==='lpad'){NE.port.t=3}if(b.id==='strip')S.ne.mag=max(S.ne.mag,40)}
/* ---------- era cards, carried upgrade levels, map nodes ---------- */
Object.assign(ECARD,{
 11:['Båndstøping','Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.',
  'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.','Den nye linja står i et nytt område under verket. Trykk for å lukke.'],
 12:['Maglev-frakt','Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.',
  'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.','Lastebilen kjører nå varene til terminalen. Trykk for å lukke.'],
 13:['Månebase','På Månen graves regolitt opp og smeltes. Strøm splitter den smeltede steinen: jern og silisium samles ved katoden, oksygen stiger opp ved anoden.',
  'Jernet blir romstål for byggeplasser i bane, oksygenet blir rakettdrivstoff. Lastelandere frakter stålet til romhavna.','Basen styres fra kontrollrommet for månedrift. Trykk for å lukke.'],
 14:['Asteroideraffineri','En asteroide av jern og nikkel skjæres opp med lasere. Magneter skiller metallet fra steinen, og induksjonssmeltere gjør det om til nikkelstål.',
  'Alt drives av solkraft. Returslepere frakter metallet hjem. Bygg solspeilfeltet for å fullføre verket.','Raffineriet styres fra kontrollrommet for asteroidedrift. Trykk for å lukke.']});
Object.assign(CARRY,{11:[[['bspd','tund'],['ewcur']]],12:[[['magp'],['kaip']]],13:[[['mpow','mexc'],['bspd','tund']]],14:[[['alas','amag'],['mpow','mexc']]]});
Object.assign(MN,{strip:{x:575,y:420,n:'Båndstøping'},moon:{x:830,y:55,n:'Månebase'},ast:{x:960,y:55,n:'Asteroideraffineri'}});
MEDG.push(['ew','strip','plate'],['strip','salg','scoil'],['moon','salg','lsteel'],['ast','salg','feni']);
Object.assign(PCOL,{scoil:'#8fe3ff',lsteel:'#e6ecff',feni:'#ffc98a'});Object.assign(PNAME,{scoil:'Stålkveil',lsteel:'Romstål',feni:'Nikkelstål fra asteroide'});

/* ======================= drawing: hyper-modern – bright white / teal, glass modules, light strips, holograms, no dust ======================= */
const NC_={teal:'#3fe0d0',tealD:'#1b9e94',white:'#f4f8fb',shell:'#e3eaef',steel:'#9aa7b2',dark:'#26303a',glass:'rgba(214,244,250,.42)',floor:'#c2ccd3'};
let NE_PAT=null,NE_STARS=null,NE_MOONC=null;
/* the band floor is the same light tile as the works above it (5e FK.tiles: 48 px tiles on the 24 px offset, an LED line every
   sixth tile), as one 288 px pattern anchored at the world origin, so the seams line up across the old floor's edge */
function nePat(){if(NE_PAT)return NE_PAT;const c=document.createElement('canvas');c.width=c.height=288;const q=c.getContext('2d');if(!q)return NC_.floor;
 if(typeof FK!=='undefined')FK.tiles(q,0,0,288,288);else{q.fillStyle=NC_.floor;q.fillRect(0,0,288,288)}
 NE_PAT=ctx.createPattern(c,'repeat')||NC_.floor;return NE_PAT}
function neStars(){if(NE_STARS)return NE_STARS;const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');NE_STARS=c;if(!q)return c;const r=seeded(97);
 for(let i=0;i<150;i++){const x=r()*512,y=r()*512,s=r(),a=.35+.65*r();q.fillStyle=s>.93?`rgba(255,226,180,${a})`:s>.8?`rgba(170,205,255,${a})`:`rgba(255,255,255,${a})`;q.beginPath();q.arc(x,y,.5+1.3*s*s,0,TAU);q.fill();
  if(s>.97){q.strokeStyle=`rgba(255,255,255,${a*.5})`;q.lineWidth=.8;q.beginPath();q.moveTo(x-6,y);q.lineTo(x+6,y);q.moveTo(x,y-6);q.lineTo(x,y+6);q.stroke()}}return c}
const MV_K=.6;
/* a crater seen from slightly above: bright rim, dark left wall, lit right wall */
function ffCrater(q,x,y,rx,ry){const E=(a,b,c,d,f)=>{q.fillStyle=f;q.beginPath();q.ellipse(a,b,c,d,0,0,TAU);q.fill()};q.save();q.translate(x,y);q.scale(rx,ry);const e=q.createRadialGradient(0,0,.7,0,0,1.55);e.addColorStop(0,'rgba(232,235,240,.3)');e.addColorStop(1,'rgba(232,235,240,0)');q.fillStyle=e;q.beginPath();q.arc(0,0,1.55,0,TAU);q.fill();q.restore();E(x,y-ry*.05,rx*1.07,ry*1.1,'#cbcfd5');E(x+rx*.03,y+ry*.07,rx*1.05,ry*1.05,'#7d828b');
 const k=q.createLinearGradient(x-rx,0,x+rx,0);k.addColorStop(0,'#2f333b');k.addColorStop(.42,'#575c66');k.addColorStop(.8,'#a9aeb6');k.addColorStop(1,'#d9dde2');E(x,y,rx,ry,k);q.save();q.beginPath();q.ellipse(x,y,rx,ry,0,0,TAU);q.clip();E(x+rx*.12,y+ry*.34,rx*.78,ry*.72,'rgba(140,146,155,.75)');E(x+rx*.3,y+ry*.42,rx*.5,ry*.42,'rgba(186,191,199,.4)');q.restore();q.strokeStyle='rgba(255,255,255,.6)';q.lineWidth=max(1.2,rx*.035);q.beginPath();q.ellipse(x,y,rx*1.03,ry*1.05,0,-.35*PI,.32*PI);q.stroke()}
function ffRock(q,x,y,r,s){q.fillStyle='rgba(20,22,28,.45)';q.beginPath();q.ellipse(x+r*1.3,y+r*.45,r*1.9,r*.42,.12,0,TAU);q.fill();const k=q.createLinearGradient(x-r,y-r,x+r,y+r*.5);k.addColorStop(0,'#e6e8ec');k.addColorStop(.45,'#9ba0a8');k.addColorStop(1,'#4b505a');q.fillStyle=k;q.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,d=r*(.8+.3*hsh(s*3.1+i));q.lineTo(x+Math.cos(a)*d,y-r*.18+Math.sin(a)*d*.74)}q.closePath();q.fill()}
/* the lunar vista, baked once (again when the works is built: the roads): Earth over the horizon, hills, craters, dust. Its own soft pixels
   (MV_K px per world px) are fine: the Moon is the backdrop, the buildings are drawn sharp on top */
function neMoonC(){const bs=B_('moon')?1:0;if(NE_MOONC&&NE_MOONC.bs===bs)return NE_MOONC;const M=NEG.moon,c=document.createElement('canvas');c.width=Math.ceil((M.x1-M.x0)*MV_K);c.height=Math.ceil((WHS-NEG.sy0)*MV_K);c.bs=bs;NE_MOONC=c;const q=c.getContext('2d');if(!q)return c;q.setTransform(MV_K,0,0,MV_K,-M.x0*MV_K,-NEG.sy0*MV_K);const r=seeded(53);
 /* Earth */
 {const E=M.earth,R=E.r,at=q.createRadialGradient(E.x,E.y,R*.92,E.x,E.y,R*1.42);at.addColorStop(0,'rgba(140,210,255,.7)');at.addColorStop(.25,'rgba(96,176,255,.28)');at.addColorStop(1,'rgba(80,150,255,0)');q.fillStyle=at;q.beginPath();q.arc(E.x,E.y,R*1.42,0,TAU);q.fill();q.save();q.beginPath();q.arc(E.x,E.y,R,0,TAU);q.clip();
  const o=q.createRadialGradient(E.x-R*.42,E.y-R*.42,R*.1,E.x,E.y,R*1.02);o.addColorStop(0,'#7cc6ff');o.addColorStop(.5,'#2f7fd8');o.addColorStop(1,'#143f8c');q.fillStyle=o;q.fillRect(E.x-R,E.y-R,2*R,2*R);
  for(const[lx,ly,n,s]of[[-.45,-.3,26,.34],[-.2,.35,20,.26],[.28,-.05,24,.32],[.1,-.75,12,.2],[-.75,.3,10,.16]])for(const p of[0,1]){const R2=seeded(floor((lx+2)*97+(ly+2)*31));for(let i=0;i<n;i++){const a=R2()*TAU,d=Math.sqrt(R2())*s*R,x=E.x+lx*R+Math.cos(a)*d*1.2,y=E.y+ly*R+Math.sin(a)*d*.8,w=R*(.05+.08*R2());q.fillStyle=p?['#4f9560','#5da468','#7cab66'][i%3]:'#b9ad7c';q.beginPath();q.ellipse(x,y,w+(p?0:3.4),w*.72+(p?0:3),a,0,TAU);q.fill()}}
  for(let i=0;i<16;i++){const y=E.y-R*.9+i*R*.115,n=5+floor(r()*6);let x=E.x-R+r()*R;for(let j=0;j<n;j++){q.fillStyle=`rgba(255,255,255,${.16+.34*r()})`;q.beginPath();q.ellipse(x,y+Math.sin(j*.9+i)*5,10+r()*20,2.6+r()*4.4,-.1,0,TAU);q.fill();x+=12+r()*18}}
  const s=q.createRadialGradient(E.x-R*.55,E.y-R*.3,R*.5,E.x-R*.4,E.y-R*.2,R*1.65);s.addColorStop(0,'rgba(3,8,24,0)');s.addColorStop(.5,'rgba(3,8,24,.12)');s.addColorStop(.86,'rgba(3,8,24,.86)');s.addColorStop(1,'rgba(3,8,24,.95)');q.fillStyle=s;q.fillRect(E.x-R,E.y-R,2*R,2*R);q.restore()}
 const hz=x=>neHz(x)+Math.sin(x*.013)*4+Math.sin(x*.041)*2+neLmb(x);
 /* far hills behind the horizon, lit on their left sides */
 for(const[b,n,h0,ca,cb]of[[11,9,46,'#b3b8c0','#555a64'],[5,13,26,'#cfd3d9','#777c86']])for(let i=0;i<n;i++){const x=M.x0+(M.x1-M.x0-460)*(i+.5+(hsh(i*b)-.5)*.8)/n,w=80+hsh(i*b+3)*120,h=h0*(.5+hsh(i*b+7)),y=hz(x)+14,k=q.createLinearGradient(x-w,0,x+w,0);k.addColorStop(0,ca);k.addColorStop(.46,ca);k.addColorStop(.62,cb);k.addColorStop(1,cb);q.fillStyle=k;q.beginPath();q.moveTo(x-w,hz(x-w)+9);q.quadraticCurveTo(x-w*.45,y-h*.55,x-w*.12,y-h*.95);q.quadraticCurveTo(x+w*.04,y-h*1.1,x+w*.24,y-h*.72);q.quadraticCurveTo(x+w*.6,y-h*.3,x+w,hz(x+w)+9);q.lineTo(x,y+30);q.fill()}
 q.beginPath();q.moveTo(M.x0,WHS);for(let x=M.x0;x<=M.x1;x+=20)q.lineTo(x,hz(x));q.lineTo(M.x1,WHS);q.closePath();const sg=q.createLinearGradient(0,M.hy,0,WHS);sg.addColorStop(0,'#dfe2e6');sg.addColorStop(.16,'#bfc3ca');sg.addColorStop(.6,'#989da6');sg.addColorStop(1,'#7b808a');q.fillStyle=sg;q.fill();q.save();q.clip();
 for(let i=0;i<90;i++){const x=M.x0+r()*(M.x1-M.x0),y=M.hy+20+r()*(WHS-M.hy),k=(y-M.hy)/(WHS-M.hy),w=90+260*k*r()+60,h=w*(.12+.12*k),lt=r()<.5;q.save();q.translate(x,y);q.scale(w,h);const e=q.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,lt?'rgba(255,255,255,.2)':'rgba(52,56,66,.17)');e.addColorStop(1,'rgba(128,132,140,0)');q.fillStyle=e;q.beginPath();q.arc(0,0,1,0,TAU);q.fill();q.restore()}
 /* craters where nothing of the works stands */
 {const U=[[M.pit.x,M.pit.y,230],[M.hab.x,M.hab.y+20,280],[M.lpad.x,M.lpad.y,190],[-560,3120,110]],R0=M.reac,free=(x,y,k)=>U.every(u=>hyp(x-u[0],(y-u[1])*2.2)>u[2]+k)&&!(x>R0.x0-110&&x<R0.x0+720&&Math.abs(y-R0.y)<100)&&!(x>-1590&&x<-700&&y>2910&&y<3150)&&!(x>260&&x<920&&y>3040&&y<3330),L=[];
  for(let i=0;i<170&&L.length<44;i++){const y=M.hy+44+Math.pow(r(),.8)*(WHS-M.hy-60),x=M.x0+r()*(M.x1-M.x0),k=(y-M.hy)/(WHS-M.hy),rx=(9+Math.pow(r(),2.2)*78)*(.35+k);if(free(x,y,rx)){U.push([x,y,rx*1.25]);L.push([x,y,rx,rx*(.3+.2*k)])}}L.sort((a,b)=>a[1]-b[1]);for(const a of L)ffCrater(q,...a);
  for(let i=0;i<260;i++){const y=M.hy+16+Math.pow(r(),.7)*(WHS-M.hy),x=M.x0+r()*(M.x1-M.x0),k=(y-M.hy)/(WHS-M.hy);if(i%4===0&&free(x,y,10))ffRock(q,x,y,2+r()*9*(.3+k),i);else{q.fillStyle=r()<.5?'rgba(255,255,255,.35)':'rgba(40,44,54,.35)';q.beginPath();q.ellipse(x,y,1.6+r()*2.4,1+r(),0,0,TAU);q.fill()}}}
 /* wheel tracks in the dust: pit, furnaces, dwelling, landing pad */
 if(bs){const p=M.pit,h=M.hab,lp=M.lpad,R0=M.reac,ry=R0.y+72,P_=()=>{q.beginPath();q.moveTo(p.x+110,p.y-26);q.quadraticCurveTo(-700,3196,R0.x0-60,R0.y+56);q.quadraticCurveTo(R0.x0,ry,R0.x0+90,ry);q.lineTo(R0.x0+5*R0.dx+40,ry);q.quadraticCurveTo(560,3150,lp.x-100,lp.y+14);q.moveTo(h.x-24,h.y+36);q.lineTo(h.x-10,ry)};q.lineJoin='round';q.strokeStyle='rgba(66,70,80,.24)';q.lineWidth=30;P_();q.stroke();for(const s of[-8,8]){q.save();q.translate(s,s);q.strokeStyle='rgba(44,48,58,.5)';q.lineWidth=5;q.setLineDash([4,3]);P_();q.stroke();q.restore()}q.lineJoin='miter'}
 q.restore();q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=2.4;q.beginPath();for(let x=M.x0;x<=M.x1;x+=20)q.lineTo(x,hz(x));q.stroke();return c}
/* a line of light with a soft edge */
function neLight(x0,y0,x1,y1,a,w){ctx.lineCap='round';ctx.strokeStyle=rgba(NC_.teal,.22*a);ctx.lineWidth=(w||3)*3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=rgba('#c8fff8',.9*a);ctx.lineWidth=w||3;ctx.stroke();ctx.lineCap='butt'}

/* ---------- under the world: the band floor, the sea beside it, Earth's edge, the space area ---------- */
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
 /* Earth's edge: a glazed railing; below it the space area (or nothing until the spaceport stands) */
 if(inView(1400,NEG.edge,3200)){const ex0=max(VX0,WX0),ex1=min(VX1,WW);g.fillStyle='#d9e2e8';g.fillRect(ex0,WHMAX-24,ex1-ex0,24);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(ex0,WHMAX-24,ex1-ex0,2);
  g.fillStyle='#9fb0bb';g.fillRect(ex0,WHMAX-2,ex1-ex0,2);for(let x=ceil48(ex0);x<ex1;x+=96){g.fillStyle=NC_.teal;g.fillRect(x,WHMAX-21,6,2)}}
 if(!spaceOn())return;
 {const x0=max(VX0,WX0),x1=min(VX1,WW),y0=max(VY0,WHMAX),y1=min(VY1,WHS);if(x1>x0&&y1>y0){g.fillStyle='#04070e';g.fillRect(x0,y0,x1-x0,y1-y0);
   const st=neStars();if(st.width>1){const T0=512;for(let ty=Math.floor((y0-WHMAX)/T0)*T0+WHMAX;ty<y1;ty+=T0)for(let tx=Math.floor((x0-WX0)/T0)*T0+WX0;tx<x1;tx+=T0)g.drawImage(st,tx,ty,T0,T0)}
   /* the atmosphere's glow along Earth's edge */
   if(y0<NEG.sy0+80){const ag=g.createLinearGradient(0,WHMAX,0,NEG.sy0+80);ag.addColorStop(0,'rgba(140,215,255,.55)');ag.addColorStop(.35,'rgba(60,130,220,.22)');ag.addColorStop(1,'rgba(20,40,90,0)');g.fillStyle=ag;g.fillRect(x0,WHMAX,x1-x0,NEG.sy0+80-WHMAX)}}}
 /* the lunar vista (baked) */
 {const M=NEG.moon;if(inView((M.x0+M.x1)/2,(NEG.sy0+WHS)/2,1700)){const c=neMoonC();if(c.width>1){const x0=max(VX0,M.x0),x1=min(VX1,M.x1),y0=max(VY0,NEG.sy0),y1=min(VY1,WHS);
   if(x1>x0&&y1>y0)g.drawImage(c,(x0-M.x0)*MV_K,(y0-NEG.sy0)*MV_K,(x1-x0)*MV_K,(y1-y0)*MV_K,x0,y0,x1-x0,y1-y0)}}}}
const ceil48=x=>Math.ceil(x/48)*48;

/* ---------- the machines ---------- */
function neDraw(){if(!NE_ON||!bandOn())return;neDrawStrip();neDrawPort();neDrawHolo();neDrawMag();neDrawTrack();if(spaceOn())neDrawSpace()}
/* the machines and everything in space are drawn in 5zf_future */
let neDrawStrip,neCoil,neDrawTrack,neDrawPort,neDrawHolo,neDrawMag,neDrawSpace,neLander,neGlow;
/* ---------- name plates in the space area (over everything; the plots on Earth have theirs on the floor) ---------- */
function neDrawOver(){if(LOOK&&LK.neDrawOver&&!LKX.neDrawOver)return LK.neDrawOver();if(!NE_ON||!spaceOn())return;const tag=(x,y,t,col,sub)=>{if(!inView(x+120,y,300))return;ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+18;hwSign(ctx,{t,x,y,h:20,col},w);/* glass hook (h) */
  if(sub){ctx.font=`700 11px ${FONT}`;const w2=ctx.measureText(sub).width+14;hwTag(ctx,x+w+6,y,w2,20);/* glass hook (h) */ctx.fillStyle=INK;ctx.fillText(sub,x+w+6+w2/2,y+10.5)}LOBS.push({x,y,w:w+300,h:20})};
 const nb=nextBuild(),M=NEG.moon,A=NEG.ast;
 tag(M.x0+40,NEG.sy0+30,B_('moon')?t_('MÅNEBASE')+' · '+(NO_()?'384 000':'384,000')+' km':t_('TOMT')+' · '+t_('MÅNEBASE'),B_('moon')?'#dfe5f0':'#7d8590',B_('moon')?neStatus('moon').t:nb&&nb.id==='moon'?t_('neste · {0}',kr(nb.cost)):'');
 if(B_('moon'))tag(1700,NEG.sy0+30,B_('ast')?t_('ASTEROIDERAFFINERI'):t_('TOMT')+' · '+t_('ASTEROIDERAFFINERI'),B_('ast')?'#ffb86b':'#7d8590',B_('ast')?neStatus('ast').t:nb&&nb.id==='ast'?t_('neste · {0}',kr(nb.cost)):'')}
/* ---------- tap-to-explain: things in the space area and on the new lines ---------- */
function neHit(wx,wy){if(!NE_ON||!bandOn())return null;const o=(id,x,y)=>({type:'ne',key:'ne:'+id,id,x,y}),L=NEG.L;
 if(spaceOn()&&wy>WHMAX){const M=NEG.moon,A=NEG.ast;if(hyp(wx-M.earth.x,wy-M.earth.y)<M.earth.r)return o('earth',M.earth.x,M.earth.y);
  if(B_('moon')&&hyp(wx-A.x,wy-A.y)<A.r*1.15)return o('asteroid',A.x,A.y);if(B_('ast')&&hyp(wx-A.st.x,wy-A.st.y)<200)return o('refinery',A.st.x,A.st.y);
  if(wx<M.x1&&wy>neHz(wx)+neLmb(wx)-40)return o(B_('moon')?'moonbase':'moon',wx,wy);return o('space',wx,wy)}
 if(B_('strip')&&Math.abs(wy-L.y)<60&&wx>L.mag0-10&&wx<L.coil0+4*L.cdx){const id=wx<L.mag1?'magazine':wx<L.tun1?'tundish':wx<L.cas1?'caster':wx<L.st1+20?'stands':wx<L.cool1?'cooling':'coilers';return o(id,wx,L.y)}
 if(B_('strip')&&Math.abs(wy-NEG.edge)<16&&wx>L.chute)return o(B_('mag')?'tube':'rail',wx,NEG.edge);
 if(B_('lpad')&&hyp(wx-NEG.pad.x,wy-NEG.pad.y)<NEG.pad.r)return o('pad',NEG.pad.x,NEG.pad.y);
 if(B_('moon')&&hyp(wx-NEG.holoM.x,wy-NEG.holoM.y)<NEG.holoM.r+10)return o('holom',NEG.holoM.x,NEG.holoM.y);if(B_('ast')&&hyp(wx-NEG.holoA.x,wy-NEG.holoA.y)<NEG.holoA.r+10)return o('holoa',NEG.holoA.x,NEG.holoA.y);
 if(B_('mag')&&(inR(wx,wy,NEG.hall.x0,NEG.hall.y0,NEG.hall.x1-NEG.hall.x0,NEG.hall.y1-NEG.hall.y0)||wx>NEG.hall.x1&&Math.abs(wy-NEG.etube)<18))return o('terminal',wx,wy);
 return null}
function neNums(id){const tm=v=>tf(v)+' t/min',R=neRates;switch(id){
 case'magazine':return t_('Plater {0}/{1} t',tf(S.ne.mag),MAGCAP);case'tundish':return tm(R.tund()*60)+' · '+upNums(UPm.tund);case'caster':return tm(R.belt()*60)+' · '+upNums(UPm.bspd);
 case'stands':return t_(B_('eroll')?'{0} valseverk':'{0} valseverk – endeløs valsing kommer',2+(B_('eroll')?4:0));case'cooling':case'coilers':return tm(R.coil()*60)+' · '+upNums(UPm.coiler);
 case'rail':case'tube':case'terminal':return t_('Pris: lastebil ×{0}',dsep(RELP(neOut()).toFixed(2)));case'pad':return(status('port')||{}).t||'';
 case'moonbase':case'holom':return(status('moon')||{}).t||'';case'refinery':case'holoa':case'asteroid':return(status('ast')||{}).t||'';default:return''}}
NE_ON=1;
/* the band / space may already be open in a loaded save: size the world, rebuild the solids and the floor once */
try{for(const k of['mag','cacc','reg','fe','met','lacc','tacc'])S.ne[k]=num(S.ne[k]);S.ne.mag=min(S.ne.mag,MAGCAP);S.ne.reg=min(S.ne.reg,REGCAP);S.ne.fe=min(S.ne.fe,FECAP);S.ne.met=min(S.ne.met,METCAP);
 S.ne.cacc=min(S.ne.cacc,COIL_T);S.ne.lacc=min(S.ne.lacc,LAND_T);S.ne.tacc=min(S.ne.tacc,TUG_T);rebuildSolids();if(bandOn())bakeFloor()}catch(e){}
