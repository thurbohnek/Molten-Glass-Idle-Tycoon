/* ---------- Molten Glass: eras 11 to 14: glass ribbon, freight, Moon, orbit, ending ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   Era 11 (2060) the ribbon line: glass plates are softened, drawn down paper-thin and wound on rolls with a film between the layers.
   Era 12 (2070) the freight terminal: driverless electric trucks load in a covered hall and leave over a bridge.
   Era 13 (2085) the lunar glassworks: a mirror field focuses sunlight on moondust until it melts; glass and solar-cell glass come out.
   Era 14 (2100) the orbital fibre works: long shining fibres drawn in weightlessness and wound on spools; the solar mirrors light it.
   Positions, solids, rates and save fields are the engine's (5g_new_eras.js); only the drawings and the words are replaced here. */

/* ===== texts ===== */
Object.assign(EN,{
 'BÅNDSTØPING':'RIBBON LINE','MÅNEDRIFT':'LUNAR CONTROL','ASTEROIDEDRIFT':'ORBIT CONTROL','MAGLEV-TERMINAL':'FREIGHT TERMINAL','MÅNEBASE':'LUNAR GLASSWORKS','ASTEROIDERAFFINERI':'ORBITAL FIBRE WORKS','MAGLEV':'FREIGHT','maglev':'freight terminal',
 'Båndstøping':'Flexible glass ribbon','Maglev-frakt':'Automated freight','Månebase':'Lunar glassworks','Asteroideraffineri':'Orbital fibre works',
 'Båndstøpeanlegg':'Ribbon line','Endeløs valsing':'Thinning rolls','Endeløs valselinje':'Thinning rolls','Maglev':'Freight terminal','Maglev-terminal':'Automated freight terminal','Solspeil':'Solar mirrors','Solspeilfelt':'Solar mirrors',
 'fase§Båndstøping':'Glass ribbon','fase§Endeløs valsing':'Thinning rolls','fase§Asteroideraffineri':'Orbital fibre','fase§Solspeil':'Solar mirrors','fase§Månebase':'Lunar glass','fase§Maglev':'Freight terminal',
 'kart§Båndstøping':'Ribbon line','kart§Månebase':'Lunar glass','kart§Asteroideraffineri':'Orbital fibre',
 'Stålkveil':'Glass ribbon','Romstål':'Lunar glass','Nikkelstål fra asteroide':'Orbital fibre',
 'Båndfart':'Drawing speed','Induksjonsfordeler':'Softening oven','Ekstra haspel':'Extra winder','Tynnere bånd':'Thinner ribbon','Kapselfart':'Smarter routes','Rørvakuum':'Loading robots','Oppskytningstakt':'More launches',
 'Solcellefelt':'Mirror field','Regolittgravere':'Moondust diggers','Flere reaktorer':'More solar furnaces','Lastelandere':'Cargo landers','Skjærelasere':'Fibre lines','Magnetseparatorer':'Glass purifiers','Induksjonssmelter':'Preform furnaces','Returslepere':'Cargo shuttles',
 'Venter på plater fra karhallen':'Waiting for glass plates','Flaskehals: båndstøperen':'Bottleneck: drawing speed','Flaskehals: induksjonsfordeleren':'Bottleneck: softening oven','Flaskehals: haspler':'Bottleneck: winders',
 '{0} t/min stålkveil · {1} m/min':'{0} t/min glass ribbon · {1} m/min','Flaskehals: solkraft':'Bottleneck: sunlight','Flaskehals: regolittgravere':'Bottleneck: moondust diggers','Flaskehals: lastelandere':'Bottleneck: cargo landers',
 '{0} t/min romstål · {1} reaktorer':'{0} t/min lunar glass · {1} solar furnaces','Flaskehals: skjærelasere':'Bottleneck: fibre lines','Flaskehals: magnetseparatorer':'Bottleneck: glass purifiers','Flaskehals: induksjonssmelter':'Bottleneck: preform furnaces','Flaskehals: returslepere':'Bottleneck: cargo shuttles',
 '{0} t/min nikkelstål':'{0} t/min orbital fibre','Klar – venter på månebasen':'Ready – waiting for the lunar glassworks','Maglev-pris: lastebil ×{0}':'Freight price: truck ×{0}',
 'haspler':'winders','reaktorer':'furnaces','{0} valseverk':'{0} pairs of edge rollers','{0} valseverk – endeløs valsing kommer':'{0} pairs of edge rollers – the thinning rolls are next',
 'bil · tog · kai · maglev':'truck · train · port · freight','Plater {0}/{1} t':'Plates {0}/{1} t',
 /* the ending */
 'Verket er komplett':'The glassworks is complete','220 år med stål – fra Bessemer til asteroidene':'From clay pots in 1885 to glass fibre in orbit',
 'Alle ovnene du bygde står fortsatt – fra Bessemer-konverteren i 1880 til induksjonsovnen i 2050. Nå kommer jernet fra Månen og asteroidene.':'You began with clay pots in a brick cone. Now your glass is made on Earth, on the Moon and in orbit.',
 'Start et nytt verk og få <b>+{0} ekspertise</b>: all inntekt blir ×{1}.':'Start a new works and get <b>+{0} expertise</b>: all income becomes ×{1}.','Tjen {0} totalt for å starte et nytt verk.':'Earn {0} in total to start a new works.',
 /* numbers that spoke of CO₂ per tonne of the engine's metal */
 'CO₂ per tonn stål':'Glass made','CO₂ per tonn':'Glass made','{0} t CO₂/t stål':'{0} t','CO₂: {0} t per tonn stål':'{0}','{0} t/t stål':'{0} t/t','CO₂ {0} t/t · grønn pris ×{1}':'Green price ×{1}'});
/* the Works Plan has room for short names only */
MN.strip.n='kart§Båndstøping';MN.moon.n='kart§Månebase';MN.ast.n='kart§Asteroideraffineri';
/* build cards */
{const d=(id,s)=>{const b=BUILDS.find(o=>o.id===id);if(b)EN[b.d]=s};
 d('strip','Glass plates are softened, drawn down until they are as thin as paper, and wound on a roll like cloth.');
 d('eroll','The ribbon is warmed a second time and drawn thinner still, held only by its edges. Thinner ribbon fetches a better price.');
 d('mag','Driverless electric trucks load in a covered hall and take over the exports. Everything sold gets the best price.');
 d('lpad','A launch pad for reusable shuttles. The lunar glassworks is built and supplied from here.');
 d('moon','On the Moon, mirrors gather sunlight on heaps of moondust until it melts. It becomes glass and glass for solar cells.');
 d('ast','A works in orbit draws long glass fibre in weightlessness and winds it on spools. The Moon sends the raw glass.');
 d('smir','Big mirrors send sunlight straight to the preform furnaces in orbit: they melt 50% more. The glassworks is complete.')}
/* era cards */
{const T={11:['Flexible glass ribbon','Glass that bends already existed in 2020, only 30 micrometres thick. Here a whole line makes it: plates are softened, drawn down to a paper-thin ribbon and wound on a roll.',
   'A soft film goes between the layers so glass never touches glass. The ribbon line takes plates before the furnace does, so keep the supply of plates growing.','The new line stands in a new area below the works. Tap to close.'],
  12:['Automated freight','Driverless electric trucks back into a covered loading hall. Robots lift bottles, sheets, rolls and spools on board, and the trucks leave over the bridge.',
   'All exports now go through the terminal and pay better than the ship. Smarter routes and loading robots add more.','The sales truck now takes the goods to the terminal. Tap to close.'],
  13:['Lunar glassworks','Moondust can be melted with nothing but sunlight. A field of mirrors follows the sun and gathers the light on the solar furnaces, where the dust turns into glowing glass.',
   'Some becomes building glass, some becomes glass for solar cells. This is our picture of the future: so far only small tests have been made.','The glassworks is run from the lunar control room. Tap to close.'],
  14:['Orbital fibre works','Without weight a glass fibre can be drawn long and even, with nothing pulling on it but the spool. About 12 kilometres were drawn on a space station in 2024 as a test.',
   'Cargo ships bring raw glass up from the Moon and take full spools home. Build the solar mirrors to complete the glassworks.','The works is run from the orbit control room. Tap to close.']};
 for(const e in T)if(ECARD[e])ECARD[e].forEach((k,i)=>{if(T[e][i])EN[k]=T[e][i]})}
/* tap-to-explain */
{const e=(o,k,v)=>{if(o&&o[k])o[k][1]=v},U=IX.up,Z=IX.zone;
 e(IX.era,11,'Flexible glass ribbon (around 2060): the works melts as before, but a new line below it draws glass plates down to a paper-thin ribbon and winds it on rolls.');
 e(IX.era,12,'Automated freight (around 2070): driverless electric trucks carry all exports from a covered loading hall, at a better price than the ship.');
 e(IX.era,13,'Lunar glassworks (around 2085): on the Moon, mirrors focus sunlight on moondust until it melts. The glass is flown down by cargo landers.');
 e(IX.era,14,'Orbital fibre works (around 2100): glass fibre is drawn in weightlessness and wound on spools, with raw glass from the Moon and power from the sun.');
 e(U,'bspd','The pulling rollers run faster, so more ribbon is drawn per minute.');
 e(U,'tund','The softening oven warms the glass plates until they can be drawn. More electric heat softens more plates.');
 e(U,'coiler','One more winder: while a full roll is taken off, the next roll is already winding.');
 e(U,'gauge','The ribbon is drawn thinner still. Thinner glass bends more easily and fetches a better price.');
 e(U,'magp','The trucks plan their own routes together: the goods arrive sooner and the buyers pay more.');
 e(U,'vac','Robots load every truck gently and quickly, so less glass breaks and more trucks leave each hour.');
 e(U,'lcad','The spaceport launches and receives shuttles more often, so more glass comes home from the Moon and from orbit.');
 e(U,'mpow','More mirrors follow the sun and send more light to the solar furnaces, so they melt more moondust.');
 e(U,'mexc','More and bigger diggers bring moondust to the furnaces.');
 e(U,'mcell','One more solar furnace: moondust melts in the bright spot where the mirrors meet.');
 e(U,'mland','Bigger cargo landers fly more lunar glass to the spaceport.');
 e(U,'alas','More and faster fibre lines draw more glass fibre side by side.');
 e(U,'amag','The purifiers clean the raw glass from the Moon. The cleaner the glass, the farther light can travel in the fibre.');
 e(U,'aind','The preform furnaces make the thick glass rods that the fibre is drawn from. More heat makes more rods.');
 e(U,'atug','Cargo shuttles bring the full spools home. More shuttles bring more fibre.');
 e(Z,'strip','The ribbon line: glass plates are softened, drawn down paper-thin, annealed, trimmed and wound on rolls with a soft film between the layers.');
 e(Z,'port','The spaceport: reusable shuttles launch with supplies and land with glass from the Moon and fibre from orbit.');
 e(Z,'moon','Lunar control: the glassworks on the Moon is run and upgraded from here. The hologram shows which solar furnaces are lit.');
 e(Z,'ast','Orbit control: the orbital fibre works is run and upgraded from here. The hologram shows the fibre lines and the spools.');
 e(Z,'mag','The freight terminal: robots load bottles, sheets, rolls and spools on driverless electric trucks.');
 IX.ne.mirrors=['Speilfeltet','Speilene følger sola.','The mirror field','Every mirror turns with the sun and sends its light to the tower, which sends it down to the furnaces.'];
 IX.ne.mirsat=['Solspeil','Speil i bane.','Solar mirrors','Light mirrors in orbit send sunlight straight to the preform furnaces.'];
 const N=(k,t,d)=>{const o=IX.ne[k];if(o){o[2]=t;o[3]=d}};
 N('magazine','Plate rack','A robot lifts glass plates from the hall above and feeds them into the softening oven.');
 N('tundish','Softening oven','Electric heat makes the glass soft enough to stretch, but not runny.');
 N('caster','Drawing zone','The soft plate is pulled long. It gets narrower and thinner until it is a ribbon that bends.');
 N('stands','Thinning rolls','Small rollers hold the ribbon by its edges only, so the middle stays untouched and bright. A second warm zone draws it thinner still.');
 N('cooling','Annealing and trimming','The ribbon cools slowly so no stress is left in it. A laser trims the edges and a camera looks for flaws.');
 N('coilers','Winders','The ribbon is wound on rolls. A soft white film goes between the layers so glass never touches glass.');
 N('rail','Roll carts','Driverless electric carts take the rolls along the edge of the works to the harbour.');
 N('tube','Roll carts','Driverless electric carts take the rolls and the cargo from space to the freight terminal.');
 N('terminal','Automated freight terminal','Everything the works sells is loaded here on driverless electric trucks. They leave over the bridge.');
 N('pad','Launch pad','Reusable shuttles launch with supplies and land again with glass from the Moon and fibre from orbit.');
 N('holom','Hologram: the Moon','The lunar glassworks shown live. Each bright spot is a solar furnace.');
 N('holoa','Hologram: the fibre works','The orbital fibre works shown live: the fibre lines and the turning spools.');
 N('earth','Earth','Earth rising over the lunar horizon. Supplies come from here, and the glass goes there.');
 N('moon','The Moon','The lunar glassworks will stand here. Build it from the lunar control room.');
 N('moonbase','The lunar glassworks','Diggers bring moondust, and focused sunlight melts it to glowing glass. It cools into panes for buildings and glass for solar cells.');
 N('asteroid','Fibre spools','The spools turn slowly and pull the fibre. A full spool is packed and flown home.');
 N('refinery','The orbital fibre works','A thick glass rod is warmed at one end and drawn out to a long, thin fibre. In weightlessness the soft glass does not sag.');
 N('space','Space','Shuttles and landers travel between the spaceport, the Moon and the orbital fibre works.')}

/* ===== drawing kit (context first) ===== */
const FF_G={edge:'#4fb9ad',mid:'#c8f3ec',hi:'#ffffff',film:'#f7f3ea',hot:'#ffa640',hot2:'#fff0b4'};
/* static art on offscreen canvases: K px per world px, rebuilt when the version string changes */
const FFC={};
function ffSpr(key,v,x,y,w,h,K,build){let c=FFC[key];if(!c||c.v!==v){c=c||document.createElement('canvas');c.width=Math.ceil(w*K);c.height=Math.ceil(h*K);c.v=v;const q=c.getContext('2d');if(q){q.setTransform(K,0,0,K,-x*K,-y*K);build(q)}FFC[key]=c}
 if(inView(x+w/2,y+h/2,max(w,h)/2+10)&&c.width>1)ctx.drawImage(c,x,y,w,h)}
/* a clear glass pane or tube lying on something */
function ffPane(q,x,y,w,h,a){q.fillStyle=`rgba(150,226,216,${a==null?.55:a})`;q.fillRect(x,y,w,h);q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=.8;q.strokeRect(x,y,w,h);q.strokeStyle='rgba(255,255,255,.6)';q.beginPath();q.moveTo(x+w*.2,y+h*.8);q.lineTo(x+w*.5,y+h*.15);q.stroke()}
/* a roll of glass ribbon: a cylinder lying across, layers of glass and film, its near end showing the spiral */
function ffRoll(q,x,y,L,r,a){const y0=y-L/2,y1=y+L/2,ry=r*.42;
 q.fillStyle='rgba(30,50,60,.2)';SK.rr(q,x-r+4,y0+4,r*2+3,L+ry,r*.4);q.fill();
 q.fillStyle='#8fd6cb';q.fillRect(x-r,y0,r*2,L);q.fillStyle='#d9f7f2';q.fillRect(x-r*.62,y0,r*1.1,L);q.fillStyle='rgba(255,255,255,.95)';q.fillRect(x-r*.36,y0,r*.3,L);q.fillStyle='rgba(28,110,104,.35)';q.fillRect(x+r*.7,y0,r*.3,L);
 q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=1;for(let k=0;k<3;k++){const p=(a+k*TAU/3)%TAU;if(p<PI){const xx=x+Math.cos(p)*r*.96;q.beginPath();q.moveTo(xx,y0);q.lineTo(xx,y1);q.stroke()}}
 q.fillStyle='#e9fbf8';q.beginPath();q.ellipse(x,y1,r,ry,0,0,TAU);q.fill();q.strokeStyle='#4fb9ad';q.lineWidth=1.1;for(let k=1;k<=3;k++){q.beginPath();q.ellipse(x,y1,r*(.34+k*.22),ry*(.34+k*.22),0,a+k,a+k+TAU*.86);q.stroke()}
 q.fillStyle='#5b6b76';q.beginPath();q.ellipse(x,y1,r*.3,ry*.3,0,0,TAU);q.fill()}
/* a fibre spool seen from the side: two flanges and the wound, shining fibre */
function ffSpool(q,x,y,w,h,a,f){const b=h*(.22+.26*f);q.fillStyle='#dfe7ec';SK.rr(q,x-w/2-6,y-h/2,7,h,3);q.fill();SK.rr(q,x+w/2-1,y-h/2,7,h,3);q.fill();q.fillStyle='#8a98a4';q.fillRect(x-w/2-16,y-3,w+32,6);
 q.fillStyle='#4aa9d8';q.fillRect(x-w/2,y-b,w,b*2);q.fillStyle='#bfeaff';q.fillRect(x-w/2,y-b*.62,w,b*.62);q.fillStyle='rgba(255,255,255,.9)';q.fillRect(x-w/2,y-b*.42,w,b*.16);
 q.strokeStyle='rgba(20,80,120,.45)';q.lineWidth=.8;q.beginPath();for(let k=0;k<w/5;k++){const xx=x-w/2+((k*5+a*3)%w);q.moveTo(xx,y-b);q.lineTo(xx+2,y+b)}q.stroke()}
/* a driverless electric truck seen from above, driving to the right: no cab, a sensor nose, an open trailer that shows its goods */
function ffTruck(q,x,y,n,kind){q.fillStyle='rgba(30,50,60,.22)';SK.rr(q,x-40,y-9,86,27,6);q.fill();q.fillStyle='#2b333b';for(const dx of[-30,-18,24]){q.fillRect(x+dx-5,y-14,10,3.5);q.fillRect(x+dx-5,y+10.5,10,3.5)}
 q.fillStyle='#f5f8fa';SK.rr(q,x-42,y-12,60,24,3);q.fill();q.strokeStyle='#a9b6c2';q.lineWidth=1.2;q.stroke();q.fillStyle='#8b99a5';q.fillRect(x+18,y-3,5,6);
 q.fillStyle='#ffffff';SK.rr(q,x+22,y-11,22,22,7);q.fill();q.stroke();q.fillStyle='#1d2a34';SK.rr(q,x+33,y-8,7,16,3);q.fill();q.fillStyle=FPAL.t;q.fillRect(x+25,y-11,5,22);q.fillStyle='#fff6cf';q.fillRect(x+42,y-9,2.5,4);q.fillRect(x+42,y+5,2.5,4);
 q.fillStyle='#cdd8df';q.fillRect(x-39,y-9,54,18);ffGoods(q,x-37,y-8,n==null?6:n,kind||0)}
/* goods on a trailer or a pallet, up to 6 places of 8 × 16: 0 bottle cases, 1 glass sheets on edge, 2 ribbon rolls, 3 fibre spools */
function ffGoods(q,x,y,n,kind){for(let i=0;i<n;i++){const X=x+i*8.6;if(kind===0){q.fillStyle='#d8b27a';q.fillRect(X,y,7.6,16);q.fillStyle=GL.tint[i%2?0:2];for(let k=0;k<3;k++){SK.circ(q,X+2,y+3+k*5,1.5);q.fill();SK.circ(q,X+5.6,y+3+k*5,1.5);q.fill()}}
  else if(kind===1){q.fillStyle='rgba(120,205,196,.9)';q.fillRect(X,y,3,16);q.fillStyle='rgba(225,250,246,.95)';q.fillRect(X+3,y,2,16);q.fillStyle='#8a98a4';q.fillRect(X+5.4,y,1.4,16)}
  else if(kind===2){q.fillStyle='#8fd6cb';q.fillRect(X,y,7.4,16);q.fillStyle='#fff';q.fillRect(X+2,y,2,16)}
  else{q.fillStyle='#dfe7ec';q.fillRect(X,y,7.4,16);q.fillStyle='#5fb8e2';q.fillRect(X+.6,y+2.5,6.2,11);q.fillStyle='#d5f2ff';q.fillRect(X+2,y+2.5,1.6,11)}}}

/* ===== era 11: the ribbon line ===== */
const ffHalf=x=>{const L=NEG.L;if(x<L.cas0)return 36;if(x<L.cas1){const u=ease(clamp((x-L.cas0)/(L.cas1-L.cas0-40),0,1));return lerp(36,25,u)}return 25};
function ffStripArt(q){const L=NEG.L,y=L.y,xe=L.coil0+L.cdx*3+30,er=B_('eroll');
 FK.plinth(q,L.mag0-16,y-66,xe+18-(L.mag0-16),134,18);FK.strip(q,L.mag0,y-62,xe,y-62,FPAL.t,.7,1.4);FK.strip(q,L.mag0,y+64,xe,y+64,FPAL.t,.7,1.4);
 /* plate rack */FK.mod(q,L.mag0,y-52,L.mag1-L.mag0,104,10,{seam:0});q.fillStyle='#cfd8e0';q.fillRect(L.mag0+10,y-40,L.mag1-L.mag0-20,84);
 /* softening oven: a long insulated box with a window over the glass */FK.mod(q,L.mel.x-L.mel.r-10,y-54,L.tun1-L.mel.x+L.mel.r+14,108,12);
 /* drawing zone: a bed with side rails, open in the middle */FK.mod(q,L.cas0,y-54,L.cas1-L.cas0,108,14,{seam:26});q.fillStyle='#b9c6d0';SK.rr(q,L.cas0+6,y-44,L.cas1-L.cas0-12,88,8);q.fill();
 /* air table under the ribbon the rest of the way */q.fillStyle='#c4d0d8';SK.rr(q,L.cas1-4,y-34,L.coil0+L.cdx*3-L.cas1+8,68,6);q.fill();q.fillStyle='rgba(255,255,255,.8)';for(let x=L.cas1+8;x<L.coil0+L.cdx*3;x+=12)for(const dy of[-28,0,28])q.fillRect(x,y+dy-.7,1.6,1.6);
 /* the plot of the thinning rolls until they are built */if(!er){q.save();q.setLineDash([6,6]);q.strokeStyle='rgba(40,80,95,.45)';q.lineWidth=1.5;SK.rr(q,L.st0+44,y-46,L.st1-L.st0-88,92,8);q.stroke();q.restore()}
 /* the winding frame */FK.mod(q,L.coil0-28,y-58,L.cdx*3+56,12,5,{seam:0});FK.mod(q,L.coil0-28,y+48,L.cdx*3+56,10,5,{seam:0})
 /* the overhead conveyor from the plate hall */;const yy=P5G.ew.stack.y,x0=P5G.ew.stack.x+26;q.fillStyle='rgba(40,60,75,.12)';q.fillRect(x0,yy+10,L.mag0-x0,8)}
neDrawStrip=function(){if(!B_('strip')||!inView(150,NEG.L.y,980))return;const g=ctx,L=NEG.L,y=L.y,o=NE.strip,run=o.heat,on=o.r>.05,hot=run>.3,v=on?(RM?0:o.pos*4):0,er=B_('eroll'),nR=2+(er?4:0),nC=1+lv('coiler'),xEnd=L.coil0+(nC-1)*L.cdx;
 ffControl(run,on);
 ffSpr('strip',(er?1:0)+':'+FPV,L.mag0-30,y-76,L.coil0+L.cdx*3+80-L.mag0,156,2,ffStripArt);
 /* glass plates ride in from the hall above */
 {const yy=P5G.ew.stack.y,x0=P5G.ew.stack.x+26;SK.belt(g,x0,yy,L.mag0+4,yy,14,T,{speed:on?30:0,items:(g2,LL,w3,tt)=>{if(!on)return;for(let i=0;i<4;i++){const p=((RM?i/4:tt*.5+i/4)%1)*LL;ffPane(g2,p-9,-w3*.4,18,w3*.8,.7)}}});
  g.fillStyle='#dfe7ec';for(let x=x0+30;x<L.mag0;x+=60)g.fillRect(x-3,yy-14,6,28);SK.belt(g,L.mag0+4,yy,L.mag0+4,y+40,14,T,{speed:on?30:0})}
 /* the rack: plates standing on edge, and the robot */
 {const n=Math.round(clamp(S.ne.mag/MAGCAP,0,1)*15);for(let i=0;i<n;i++){g.fillStyle=i%2?'#a9e4db':'#7fcdc2';g.fillRect(L.mag0+14,y+38-i*5,L.mag1-L.mag0-28,3);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(L.mag0+14,y+38-i*5,12,1)}
  const a=RM||!on?0:Math.sin(T*2.2)*.7;robotArm(L.mag1-6,y-30,-.9+a,1.6-a*.6,26,22,'#e6ecf0','grip',on)}
 /* the glass itself, one shape from the oven to the last winder: amber where it is soft, clear when it has cooled */
 {const x0=L.mel.x-L.mel.r+2,x1=xEnd;g.beginPath();for(let x=x0;x<=L.cas1;x+=12)g.lineTo(x,y-ffHalf(x));g.lineTo(x1,y-25);g.lineTo(x1,y+25);for(let x=L.cas1;x>=x0;x-=12)g.lineTo(x,y+ffHalf(x));g.closePath();
  const q=g.createLinearGradient(x0,0,x1,0),s=(x,c)=>q.addColorStop(clamp((x-x0)/(x1-x0),0,1),c);
  if(hot){s(x0,'#c9efe6');s(L.mel.x-10,'#ffcf7a');s(L.tun0,'#ffb347');s(L.cas0+60,'#ff9d3a');s(L.cas0+170,'#ffcf8a');s(L.cas1-10,'#cdeee4');if(er){s(L.st0+60,'#c4efe7');s(L.st0+130,'#ffc676');s(L.st0+260,'#ffd79c');s(L.st1-30,'#c4efe7')}s(x1,'#aee9df')}
  else{s(x0,'#aee9df');s(x1,'#aee9df')}
  g.fillStyle='rgba(30,60,70,.18)';g.save();g.translate(3,5);g.fill();g.restore();g.globalAlpha=.88;g.fillStyle=q;g.fill();g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.6;g.stroke();
  /* light running along the bright surface */g.save();g.clip();g.strokeStyle='rgba(255,255,255,.7)';for(let k=0;k<16;k++){const px=x0+((k*88+v*5)%(x1-x0+60))-30;g.lineWidth=k%3?2:7;g.beginPath();g.moveTo(px,y+40);g.lineTo(px+34,y-40);g.stroke()}g.restore()}
 /* the oven's roof with its glowing slot */
 {const x=L.mel.x-L.mel.r+8,w=L.tun1-L.mel.x+L.mel.r-20;g.fillStyle='rgba(238,243,246,.96)';SK.rr(g,x,y-46,w,26,6);g.fill();SK.rr(g,x,y+20,w,26,6);g.fill();g.strokeStyle='#b8c4cc';g.lineWidth=1.2;SK.rr(g,x,y-46,w,26,6);g.stroke();SK.rr(g,x,y+20,w,26,6);g.stroke();
  for(let i=0;i<5;i++){g.fillStyle=hot?mix('#ff8a2a','#ffd98a',RM?.5:.5+.5*Math.sin(T*3+i)):'#8a98a4';for(const dy of[-30,28])SK.rr(g,x+10+i*(w-20)/5,y+dy,(w-20)/5-6,4,2),g.fill()}}
 /* pulling rollers at the edges of the drawing zone */
 const roll=(x,h,a)=>{for(const s of[-1,1]){const yy=y+s*(h+3);g.fillStyle='#5b6b76';SK.rr(g,x-6,yy-7,12,14,3);g.fill();g.fillStyle='#eef3f6';SK.rr(g,x-4.5,yy-6,9,12,2);g.fill();g.fillStyle='#20b2a6';const p=((a%12)+12)%12;g.fillRect(x-4.5,yy-6+(s<0?p*.8:9.6-p*.8),9,1.8);g.fillStyle='#8a98a4';g.fillRect(x-2,s<0?yy-20:yy+7,4,13)}};
 for(const x of[L.cas0+70,L.cas0+150,L.cas0+230])roll(x,ffHalf(x),v*.8);
 for(let i=0;i<nR;i++)roll(lerp(L.st0,L.st1,i/(nR-1)),25,v*.8);
 /* the second warm zone (thinning rolls): two heater bars over the ribbon */
 if(er)for(const x of[L.st0+122,L.st0+202,L.st0+282]){FK.mod(g,x-9,y-44,18,88,5,{seam:0,sha:.12});g.fillStyle=hot?mix('#ff9a3c','#fff0b4',RM?.4:.4+.3*Math.sin(T*3+x)):'#9aa7b2';SK.rr(g,x-3,y-34,6,68,3);g.fill()}
 /* annealing hood of glass, then the laser trimmers and the camera arch */
 {const x0=L.cool0,x1=L.cool1-60;neGlass(x0,y-42,x1-x0,84,10);g.strokeStyle='rgba(120,150,165,.45)';g.lineWidth=1.5;for(let x=x0+40;x<x1-10;x+=44){g.beginPath();g.moveTo(x,y-40);g.lineTo(x,y+40);g.stroke()}
  const X=L.cool1-28;for(const s of[-1,1]){FK.mod(g,X-26,y+s*40-9,20,18,5,{seam:0,noSh:1});if(on){g.strokeStyle='rgba(255,80,110,.9)';g.lineWidth=1.4;g.beginPath();g.moveTo(X-16,y+s*31);g.lineTo(X-16,y+s*24);g.stroke()}}
  FK.mod(g,X+2,y-48,14,96,5,{seam:0,sha:.12});g.fillStyle=on&&!RM&&Math.sin(T*6)>0?'#9ffcf0':'#20b2a6';g.fillRect(X+6,y-24,6,48)}
 /* winders: each with its own small roll of white film */
 for(let i=0;i<4;i++){const x=L.coil0+i*L.cdx;if(i>=nC){g.save();g.setLineDash([4,4]);g.strokeStyle='rgba(40,55,70,.4)';g.lineWidth=1.5;SK.rr(g,x-18,y-32,36,64,6);g.stroke();g.restore();continue}
  const u=on&&!RM?(T*.25+i*.27)%1:.7;ffRoll(g,x,y-2,68,12+8*u,RM?0:v*.12+i);
  g.fillStyle='#8a98a4';g.fillRect(x-20,y-57,40,4);g.fillStyle=FF_G.film;SK.rr(g,x-15,y-60,30,9,4);g.fill();g.strokeStyle='#c9bfa8';g.lineWidth=.8;g.stroke()}
 /* full rolls ride down to the edge of the works */
 {const x=L.chute;g.fillStyle='rgba(0,0,0,.1)';g.fillRect(x-6,y+40,24,NEG.edge-y-40);SK.belt(g,x,y,x,NEG.edge-14,16,T,{speed:on?24:0});g.fillStyle='#dfe7ec';SK.rr(g,x-20,y-12,40,20,5);g.fill()}
 for(const c of o.coils){const p=nePath(c);if(p.y>=NEG.edge-1&&p.x>L.chute+10)continue;neCoil(p.x,p.y,1)}};
/* the control room beside the line: glass roof, desks, and a hologram of the roll that is winding */
function ffControl(run,on){const g=ctx,c=NEG.ctl,w=c.x1-c.x0,h=c.y1-c.y0;if(!inView((c.x0+c.x1)/2,(c.y0+c.y1)/2,260))return;
 ffSpr('ctl',''+FPV,c.x0-10,c.y0-10,w+30,h+40,2,q=>{FK.mod(q,c.x0,c.y0,w,h,18,{seam:0});q.fillStyle='#d3e3ec';SK.rr(q,c.x0+10,c.y0+10,w-20,h-20,12);q.fill();for(let i=0;i<3;i++){const dx=c.x0+40+i*64;q.fillStyle='#eef3f6';SK.rr(q,dx,c.y1-52,48,18,5);q.fill();q.fillStyle='#10161c';SK.rr(q,dx+4,c.y1-68,40,16,3);q.fill()}q.fillStyle='#eef3f6';SK.circ(q,c.x1-70,c.y0+74,34);q.fill();q.fillStyle='#1e2a34';SK.circ(q,c.x1-70,c.y0+74,28);q.fill()});
 g.strokeStyle='#3fe0d0';g.lineWidth=1.2;for(let i=0;i<3;i++){const dx=c.x0+40+i*64;g.beginPath();for(let k=0;k<8;k++)g.lineTo(dx+6+k*5,c.y1-60+Math.sin((RM?0:T*2)+k+i)*3*run);g.stroke()}
 g.save();g.globalAlpha=.85;ffRoll(g,c.x1-70,c.y0+66,30,11,RM?0:T*(on?3:.3));g.restore();neGlass(c.x0+4,c.y0+4,w-8,h-8,16)}
/* one roll on its cradle */
neCoil=function(x,y,s){const g=ctx;g.fillStyle='#c9d3da';SK.rr(g,x-13*s,y-13*s,26*s,28*s,3*s);g.fill();ffRoll(g,x,y-1*s,20*s,9*s,1)};
/* rolls travel on electric carts along the edge of the works: to the harbour (era 11) or up into the terminal (era 12+) */
nePath=function(c){const L=NEG.L,ch=L.chute,e=NEG.edge-6,t=c.t,mg=B_('mag');
 if(t<.8)return{x:lerp(c.x,ch,ease(t/.8)),y:L.y};if(t<1.6)return{x:ch,y:lerp(L.y,NEG.edge,ease((t-.8)/.8))};
 const v=mg?420:320,end=mg?NEG.hall.x0+40:WW+120,x=ch+(t-1.6)*v;if(x<end)return{x,y:NEG.edge,done:false};if(!mg)return{x:end,y:NEG.edge,done:true};
 const yy=NEG.edge-(x-end);return{x:end,y:max(NEG.hall.y1,yy),up:1,done:yy<=NEG.hall.y1}};
neDrawTrack=function(){if(!B_('strip'))return;const g=ctx,e=NEG.edge,x0=NEG.L.chute-20,mg=B_('mag'),x1=mg?NEG.hall.x0+54:WW;if(!inView((x0+x1)/2,e,(x1-x0)/2+140))return;
 const a=max(VX0,x0),b=min(VX1,x1);if(b>a){g.fillStyle='#b7c4cd';g.fillRect(a,e-12,b-a,24);g.fillStyle='#eef3f6';g.fillRect(a,e-12,b-a,1.6);g.fillRect(a,e+10.4,b-a,1.6);g.fillStyle='rgba(32,178,166,.8)';for(let x=Math.ceil(a/28)*28;x<b;x+=28)g.fillRect(x,e-1,14,2)}
 if(mg){const x=NEG.hall.x0+40,y=NEG.hall.y1;g.fillStyle='#b7c4cd';g.fillRect(x-14,y,28,e-y+4);g.fillStyle='rgba(32,178,166,.8)';for(let k=y+6;k<e-6;k+=24)g.fillRect(x-1,k,2,12)}
 for(const c of NE.strip.coils){const p=nePath(c);if(!p.up&&(p.y<e-1||p.x<=NEG.L.chute+10)||!inView(p.x,p.y,40))continue;g.save();g.translate(p.x,p.y);if(p.up)g.rotate(-PI/2);
  g.fillStyle='rgba(30,50,60,.2)';SK.rr(g,-20,-7,46,19,5);g.fill();g.fillStyle='#2b333b';for(const dx of[-14,14]){g.fillRect(dx-4,-11,8,3);g.fillRect(dx-4,8,8,3)}g.fillStyle='#f5f8fa';SK.rr(g,-22,-9,46,18,5);g.fill();g.strokeStyle='#a9b6c2';g.lineWidth=1;g.stroke();g.fillStyle='#1d2a34';g.fillRect(18,-5,3,10);g.fillStyle=FPAL.t;g.fillRect(12,-9,3,18);
  ffRoll(g,-6,-1,13,7,1);g.restore()}};

/* ===== era 12: the freight terminal ===== */
/* trucks leave at road speed and keep their distance (the engine sent pods at tube speed) */
nePod=function(k){if(NE.pods.length>=24)return;let x=NEG.hall.x1-40;for(const p of NE.pods)x=min(x,p.x-116);NE.pods.push({x,v:240,k})};
neDrawMag=function(){if(!B_('mag'))return;const g=ctx,h=NEG.hall,e=NEG.etube,W2=h.x1-h.x0,H2=h.y1-h.y0;
 /* the bridge over the harbour, trucks on it */
 if(inView((h.x1+WW)/2,e,(WW-h.x1)/2+60)){const x0=max(VX0,h.x1),x1=min(VX1,WW);if(x1>x0){
   for(let x=Math.ceil(max(x0,QX+20)/130)*130;x<x1;x+=130){g.fillStyle='rgba(10,30,50,.25)';g.fillRect(x-7,e+22,18,30);g.fillStyle='#cfd8e0';g.fillRect(x-8,e+18,16,26)}
   g.fillStyle='#b7c4cd';g.fillRect(x0,e-22,x1-x0,44);g.fillStyle='#f5f8fa';g.fillRect(x0,e-24,x1-x0,4);g.fillRect(x0,e+20,x1-x0,4);g.fillStyle='rgba(32,178,166,.8)';for(let x=Math.ceil(x0/36)*36;x<x1;x+=36)g.fillRect(x,e-1,18,2);
   g.fillStyle='#8a98a4';for(let x=Math.ceil(x0/48)*48;x<x1;x+=48){g.fillRect(x,e-25,2,6);g.fillRect(x,e+19,2,6)}
   for(const p of NE.pods)if(p.x>h.x1-60&&p.x<x1+60)ffTruck(g,p.x,e,6,p.k?2:floor(p.x/997+p.v)%2)}}
 if(!inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,340))return;
 /* the hall: a pale floor, a through lane, loading platforms with goods above it, charging places below it */
 ffSpr('mag',''+FPV,h.x0-12,h.y0-12,W2+34,H2+40,2,q=>{FK.mod(q,h.x0,h.y0,W2,H2,16,{seam:0});q.fillStyle='#d9e4ea';SK.rr(q,h.x0+10,h.y0+10,W2-20,H2-20,10);q.fill();
  q.fillStyle='#b7c4cd';q.fillRect(h.x0+26,e-24,W2-26,48);q.fillStyle='#eef3f6';q.fillRect(h.x0+26,e-24,W2-26,1.6);q.fillRect(h.x0+26,e+22.4,W2-26,1.6);q.fillStyle='#b7c4cd';q.fillRect(h.x0+26,e-24,28,h.y1-e+24);q.fillStyle='rgba(32,178,166,.8)';for(let x=h.x0+60;x<h.x1-10;x+=36)q.fillRect(x,e-1,18,2);
  /* the platform and its goods: bottle cases, sheets on edge, ribbon rolls, fibre spools */
  FK.mod(q,h.x0+64,h.y0+22,W2-90,78,8,{seam:0,sha:.1});for(let i=0;i<4;i++){const x=h.x0+78+i*110;for(let r=0;r<3;r++){q.fillStyle='#c7a873';q.fillRect(x-2,h.y0+28+r*22,56,2);q.fillRect(x-2,h.y0+45+r*22,56,2);ffGoods(q,x,h.y0+29+r*22,6,i)}}
  /* charging posts */for(let i=0;i<4;i++){const x=h.x0+110+i*110;q.fillStyle='rgba(32,178,166,.14)';SK.rr(q,x-52,e+40,100,52,8);q.fill();q.strokeStyle='rgba(32,178,166,.7)';q.lineWidth=1.4;q.stroke();FK.mod(q,x-6,h.y1-32,12,18,3,{seam:0,noSh:1});q.fillStyle='#3ddc97';q.fillRect(x-3,h.y1-28,6,4)}});
 /* trucks at the platform fill up with the sales truck's loads, a robot arm at each */
 {const away=VEH.mag.drive>0,ld=away?0:VEH.mag.load;if(ld>ffLd.v+1e-6)ffLd.t=T;ffLd.v=ld;for(let i=0;i<3;i++){const bx=h.x0+134+i*132,n=clamp(ld-i*10,0,10),busy=n>0&&n<10&&T-ffLd.t<4;ffTruck(g,bx,e,Math.round(n*.6),i%2);
  g.fillStyle='#5b6b76';SK.circ(g,bx-12,e-42,8);g.fill();const a=busy&&!RM?Math.sin(T*2.4+i):.6,tx=bx-12+a*18,ty=e-16-(1-Math.abs(a))*10;g.strokeStyle='#eef3f6';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(bx-12,e-42);g.lineTo(bx-12+a*22,e-32);g.lineTo(tx,ty);g.stroke();g.lineCap='butt';g.fillStyle=FPAL.t;SK.circ(g,tx,ty,3.4);g.fill()}
  /* two more trucks on charge */for(const i of[0,2]){const x=h.x0+110+i*110;ffTruck(g,x,e+66,0,0);g.strokeStyle='#20b2a6';g.lineWidth=2;g.beginPath();g.moveTo(x,h.y1-24);g.quadraticCurveTo(x-20,h.y1-22,x-20,e+78);g.stroke();g.fillStyle=RM||Math.sin(T*2+i)>0?'#3ddc97':'#1f8f63';SK.circ(g,x+10,h.y1-24,3);g.fill()}}
 /* the glass roof: white beams and thin panes, open enough to see in */
 ffSpr('magroof','1',h.x0,h.y0,W2,H2,1.5,q=>{q.fillStyle='rgba(214,244,250,.14)';SK.rr(q,h.x0+8,h.y0+8,W2-16,H2-16,10);q.fill();for(let k=0;k<=4;k++){const x=h.x0+10+k*(W2-26)/4;q.fillStyle='rgba(60,85,100,.18)';q.fillRect(x+3,h.y0+8,6,H2-12);q.fillStyle='rgba(250,252,253,.95)';q.fillRect(x,h.y0+6,6,H2-12)}
  q.fillStyle='rgba(250,252,253,.95)';q.fillRect(h.x0+8,h.y0+6,W2-16,5);q.fillRect(h.x0+8,h.y1-11,W2-16,5);q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=3;for(let k=0;k<4;k++){const x=h.x0+60+k*(W2-26)/4;q.beginPath();q.moveTo(x+40,h.y0+14);q.lineTo(x-20,h.y1-14);q.stroke()}})};

/* ===== spaceport: crates of glass wait beside the pad ===== */
{const X0=neDrawPort;neDrawPort=function(){X0();if(!B_('moon')||!inView(NEG.pad.x,NEG.pad.y,260))return;const g=ctx,p=NEG.pad;for(const[dx,dy,k]of[[-96,-58,1],[-104,30,1],[-84,64,B_('ast')?3:1]]){g.fillStyle='#c7a873';SK.rr(g,p.x+dx-3,p.y+dy-3,58,22,2);g.fill();ffGoods(g,p.x+dx,p.y+dy,6,k)}}}

/* ===== the control tables: the Moon and the fibre works as live light ===== */
neDrawHolo=function(){const g=ctx;for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]]){if(!B_(id)||!inView(h.x,h.y,h.r+120))continue;
 ffSpr('holo'+id,''+FPV,h.x-h.r-84,h.y-h.r-10,h.r*2+168,h.r*2+34,2,q=>{q.fillStyle='rgba(40,55,70,.14)';SK.circ(q,h.x+4,h.y+9,h.r+2);q.fill();q.fillStyle='#f5f8fa';SK.circ(q,h.x,h.y,h.r);q.fill();q.strokeStyle='#b8c4cc';q.lineWidth=2;q.stroke();q.fillStyle='#14202a';SK.circ(q,h.x,h.y,h.r-12);q.fill();q.strokeStyle='rgba(63,224,208,.85)';q.stroke();
  for(const s of[-1,1]){const cx=s<0?h.x-h.r-74:h.x+h.r+30;FK.mod(q,cx,h.y-34,44,68,8,{seam:0});q.fillStyle='#10161c';SK.rr(q,cx+6,h.y-28,32,40,3);q.fill();q.fillStyle='#3fe0d0';q.fillRect(cx+6,h.y+18,32,3)}});
 const a=RM?0:T*.5,hy=h.y-6;g.lineWidth=1.2;g.strokeStyle='#3fe0d0';for(const s of[-1,1]){const cx=s<0?h.x-h.r-74:h.x+h.r+30;g.beginPath();for(let k=0;k<7;k++)g.lineTo(cx+8+k*4.5,h.y-8+Math.sin((RM?0:T*1.5)+k*1.3+s)*8);g.stroke()}
 g.strokeStyle='rgba(159,252,240,.85)';
 if(id==='moon'){const R0=60;SK.circ(g,h.x,hy,R0);g.stroke();for(let i=0;i<4;i++){g.beginPath();g.ellipse(h.x,hy,R0*Math.abs(Math.cos(a+i*PI/4)),R0,0,0,TAU);g.stroke()}for(const yy of[-30,0,30]){const w=Math.sqrt(R0*R0-yy*yy);g.beginPath();g.ellipse(h.x,hy+yy,w,w*.25,0,0,TAU);g.stroke()}
  for(let i=0;i<2+lv('mcell');i++){const b=a+i*.45;if(Math.cos(b)<0)continue;const x=h.x+Math.sin(b)*50;g.fillStyle='#ffcf6b';SK.circ(g,x,hy+18,3.4);g.fill();g.fillStyle='rgba(255,230,150,.35)';g.beginPath();g.moveTo(x-9,hy-14);g.lineTo(x+9,hy-14);g.lineTo(x,hy+18);g.fill()}}
 else{const n=2+floor(lv('alas')/5);SK.rr(g,h.x-66,hy-24,26,48,6);g.stroke();g.beginPath();g.moveTo(h.x-40,hy-26);g.lineTo(h.x+62,hy-26);g.stroke();for(const dx of[-14,22]){g.strokeRect(h.x+dx,hy-52,28,20)}
  for(let i=0;i<n;i++){const y=hy-20+i*40/max(1,n-1);g.beginPath();g.moveTo(h.x-40,y);g.lineTo(h.x+44,y);g.stroke();SK.rr(g,h.x+44,y-3,18,6,2);g.stroke();const u=((RM?.5:T*.4)+i*.3)%1;g.fillStyle='#fff';SK.circ(g,h.x-40+u*84,y,1.8);g.fill()}
  if(B_('smir')){g.beginPath();g.ellipse(h.x-30,hy-46,20,8,-.4,0,TAU);g.stroke();g.fillStyle='rgba(255,230,150,.3)';g.beginPath();g.moveTo(h.x-46,hy-42);g.lineTo(h.x-18,hy-46);g.lineTo(h.x-53,hy-10);g.fill()}}}};

/* ===== eras 13 and 14: the Moon and the orbital works ===== */
/* the engine's asteroid is not part of the glassworks: its picture is empty */
neAstC=function(){if(!NE_ASTC){NE_ASTC=document.createElement('canvas');NE_ASTC.width=NE_ASTC.height=1}return NE_ASTC};
const FF_M={tower:{x:-560,y0:3128,y1:2856},sun:{x:-1330,y:2560}},FF_O={mod:{x0:2170,x1:2330,y0:2914,y1:3130},sx:3170,truss:2896,line:i=>2942+i*32};
/* the light passes: thin beams (cheap triangles, no blur) */
function ffBeam(g,x0,y0,w0,x1,y1,w1,c){const a=Math.atan2(y1-y0,x1-x0)+PI/2,cx=Math.cos(a),cy=Math.sin(a);g.fillStyle=c;g.beginPath();g.moveTo(x0-cx*w0,y0-cy*w0);g.lineTo(x0+cx*w0,y0+cy*w0);g.lineTo(x1+cx*w1,y1+cy*w1);g.lineTo(x1-cx*w1,y1-cy*w1);g.closePath();g.fill()}
const ffMirPos=i=>{const c=i%7,r=floor(i/7);return[-1530+c*112+r*36,2950+r*74]};
function ffMoonArt(q){const M=NEG.moon,tw=FF_M.tower;
 /* tracks between the pit, the furnaces, the dwelling and the landing pad */
 q.strokeStyle='rgba(70,76,86,.5)';q.lineWidth=17;q.lineCap='round';const road=()=>{q.beginPath();q.moveTo(M.pit.x+60,M.pit.y-20);q.quadraticCurveTo(-700,3190,M.reac.x0-60,M.reac.y+50);q.lineTo(M.reac.x0+5*M.reac.dx+60,M.reac.y+50);q.quadraticCurveTo(560,3150,M.lpad.x-100,M.lpad.y+10);q.moveTo(M.hab.x+108,M.hab.y+16);q.lineTo(M.hab.x+52,M.reac.y+50);q.stroke()};road();q.strokeStyle='rgba(206,211,218,.75)';q.lineWidth=11;road();q.lineCap='butt';
 /* the digging pit */q.fillStyle='rgba(30,34,40,.6)';q.beginPath();q.ellipse(M.pit.x,M.pit.y,165,46,0,0,TAU);q.fill();q.fillStyle='rgba(120,126,134,.7)';q.beginPath();q.ellipse(M.pit.x,M.pit.y+9,130,28,0,0,TAU);q.fill();
 /* the light tower with its mirror head */q.fillStyle='rgba(20,24,30,.35)';q.beginPath();q.ellipse(tw.x+20,tw.y0+4,60,13,0,0,TAU);q.fill();q.strokeStyle='#e6ecf0';q.lineWidth=5;q.beginPath();q.moveTo(tw.x-26,tw.y0);q.lineTo(tw.x-6,tw.y1+14);q.moveTo(tw.x+26,tw.y0);q.lineTo(tw.x+6,tw.y1+14);q.stroke();q.lineWidth=2;for(let k=0;k<6;k++){const u=k/6,v=(k+1)/6,yy=lerp(tw.y0,tw.y1+14,u),y2=lerp(tw.y0,tw.y1+14,v);q.beginPath();q.moveTo(tw.x-lerp(26,6,u),yy);q.lineTo(tw.x+lerp(26,6,v),y2);q.moveTo(tw.x+lerp(26,6,u),yy);q.lineTo(tw.x-lerp(26,6,v),y2);q.stroke()}
 /* the dwelling: domes of lunar glass */const h=M.hab;for(const[dx,r]of[[-150,46],[150,40],[0,90]]){q.fillStyle='rgba(190,240,250,.3)';q.beginPath();q.arc(h.x+dx,h.y,r,PI,0);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=2.4;q.stroke();q.lineWidth=1.2;for(let k=1;k<4;k++){q.beginPath();q.ellipse(h.x+dx,h.y,r*k/4,r,0,PI,TAU);q.stroke()}q.beginPath();q.moveTo(h.x+dx-r*.87,h.y-r*.5);q.lineTo(h.x+dx+r*.87,h.y-r*.5);q.stroke();q.fillStyle='#e9eef2';SK.rr(q,h.x+dx-r-10,h.y,2*r+20,12,4);q.fill()}
 q.fillStyle='#4d8f5b';for(const[dx,s]of[[-160,11],[-140,8],[-46,14],[48,12]]){SK.circ(q,h.x+dx,h.y-s,s);q.fill()}q.fillStyle='#ffe7a8';for(let i=0;i<4;i++)q.fillRect(h.x-26+i*15,h.y-20,9,12);
 /* a mast */const cx=h.x+240,cy=h.y+4;q.strokeStyle='#e6ecf0';q.lineWidth=3;q.beginPath();q.moveTo(cx,cy);q.lineTo(cx,cy-110);q.stroke();q.fillStyle='#e6ecf0';q.beginPath();q.ellipse(cx,cy-88,22,8,-.4,0,TAU);q.fill();
 /* what the works makes: a row of solar panels of lunar glass, and racks of clear panes */for(let i=0;i<8;i++){const x=300+(i%4)*92+(i>3?26:0),y=3206+floor(i/4)*62;q.fillStyle='rgba(20,24,30,.35)';q.beginPath();q.ellipse(x+44,y+44,44,6,0,0,TAU);q.fill();q.fillStyle='#e6ecf0';q.fillRect(x+38,y+30,4,14);q.fillStyle='#1c3f78';q.beginPath();q.moveTo(x+12,y);q.lineTo(x+80,y);q.lineTo(x+70,y+34);q.lineTo(x,y+34);q.closePath();q.fill();q.strokeStyle='#9fd0ff';q.lineWidth=1.2;q.stroke();for(let k=1;k<4;k++){q.beginPath();q.moveTo(x+12+k*17,y);q.lineTo(x+k*17.5,y+34);q.stroke()}q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(x+18,y+2);q.lineTo(x+34,y+2);q.lineTo(x+16,y+32);q.lineTo(x+4,y+32);q.fill()}
 for(let r=0;r<3;r++){const x=640+r*62,y=3106;q.fillStyle='rgba(20,24,30,.35)';q.beginPath();q.ellipse(x+24,y+4,30,6,0,0,TAU);q.fill();q.fillStyle='#8a98a4';q.fillRect(x-4,y,56,5);for(let i=0;i<6;i++){q.fillStyle='rgba(170,232,224,.75)';q.beginPath();q.moveTo(x+i*8,y);q.lineTo(x+i*8+10,y-42);q.lineTo(x+i*8+13,y-42);q.lineTo(x+i*8+4,y);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=.8;q.stroke()}}
 /* the landing pad */const p=M.lpad;q.fillStyle='#8b919a';q.beginPath();q.ellipse(p.x,p.y+4,114,27,0,0,TAU);q.fill();q.fillStyle='#c6cbd2';q.beginPath();q.ellipse(p.x,p.y,110,25,0,0,TAU);q.fill();q.strokeStyle='#3fe0d0';q.lineWidth=2.4;q.beginPath();q.ellipse(p.x,p.y,92,20,0,0,TAU);q.stroke()}
function ffMirror(g,x,y,i){/* a mirror on a post, turned to the tower */g.fillStyle='rgba(20,24,30,.35)';g.beginPath();g.ellipse(x+8,y+22,30,6,0,0,TAU);g.fill();g.fillStyle='#dfe6ec';g.fillRect(x-2,y,4,22);
 g.fillStyle='#7f95ab';g.beginPath();g.moveTo(x-30,y-22);g.lineTo(x+22,y-30);g.lineTo(x+32,y+6);g.lineTo(x-20,y+14);g.closePath();g.fill();g.fillStyle='#dcecf8';g.beginPath();g.moveTo(x-28,y-24);g.lineTo(x+22,y-32);g.lineTo(x+31,y+3);g.lineTo(x-19,y+11);g.closePath();g.fill();
 g.strokeStyle='rgba(90,120,150,.7)';g.lineWidth=1;g.beginPath();g.moveTo(x-3,y-28);g.lineTo(x+6,y+7);g.moveTo(x-24,y-7);g.lineTo(x+26,y-14);g.stroke();const u=RM?.4:(T*.12+i*.37)%1;g.fillStyle='rgba(255,252,225,.95)';g.beginPath();const a=x-26+u*36;g.moveTo(a,y-22-u*5);g.lineTo(a+9,y-23-u*5);g.lineTo(a+17,y+4-u*5);g.lineTo(a+8,y+5-u*5);g.fill()}
function ffMoon(){const g=ctx,M=NEG.moon,o=NE.moon,run=o.r>.01,hk=run?o.heat:min(o.heat,.3),nR=2+lv('mcell'),nM=min(21,7+floor(lv('mpow')*.7)),nE=1+floor(lv('mexc')/5),tw=FF_M.tower;
 /* the sun, low over the horizon */
 {const s=FF_M.sun;if(inView(s.x,s.y,260)){const gr=g.createRadialGradient(s.x,s.y,10,s.x,s.y,230);gr.addColorStop(0,'rgba(255,246,214,.95)');gr.addColorStop(.12,'rgba(255,236,180,.55)');gr.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=gr;g.fillRect(s.x-230,max(s.y-230,WHMAX),460,s.y+230-max(s.y-230,WHMAX));g.fillStyle='#fffbe8';SK.circ(g,s.x,s.y,34);g.fill()}}
 ffSpr('moon','1',M.x0+200,2840,2660,520,1,ffMoonArt);
 /* the mirror field, its light, and the tower's mirror head */
 for(let i=0;i<nM;i++){const[x,y]=ffMirPos(i);ffMirror(g,x,y,i)}
 {const al=run?.13:.05;for(let i=0;i<nM;i++){const[x,y]=ffMirPos(i);ffBeam(g,x+4,y-10,14,tw.x,tw.y1,4,`rgba(255,240,180,${al})`)}}
 for(let i=0;i<nR;i++){const x=M.reac.x0+i*M.reac.dx;ffBeam(g,tw.x,tw.y1+4,5,x,M.reac.y-8,17,`rgba(255,236,160,${run?.34:.1})`)}
 g.save();g.translate(tw.x,tw.y1);g.fillStyle='#e6ecf0';SK.rr(g,-12,-4,24,20,5);g.fill();g.fillStyle='#fffbe0';g.beginPath();g.ellipse(0,-6,34,12,0,0,TAU);g.fill();g.strokeStyle='#c9d6e2';g.lineWidth=3;g.stroke();g.restore();
 /* the solar furnaces: a crucible of glowing melt in the bright spot, a chute of glass coming out in front */
 for(let i=0;i<6;i++){const x=M.reac.x0+i*M.reac.dx,y=M.reac.y;if(i>=nR){g.save();g.setLineDash([5,5]);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y+4,42,15,0,0,TAU);g.stroke();g.restore();continue}
  g.fillStyle='rgba(20,24,30,.4)';g.beginPath();g.ellipse(x+10,y+34,54,10,0,0,TAU);g.fill();g.fillStyle='#aeb9c3';g.beginPath();g.moveTo(x-46,y);g.lineTo(x-34,y+34);g.lineTo(x+34,y+34);g.lineTo(x+46,y);g.closePath();g.fill();g.fillStyle='#e9eef2';g.beginPath();g.moveTo(x-46,y);g.lineTo(x-34,y+34);g.lineTo(x-14,y+34);g.lineTo(x-18,y);g.closePath();g.fill();
  g.fillStyle='#f5f8fa';g.beginPath();g.ellipse(x,y,47,16,0,0,TAU);g.fill();g.fillStyle='#4a4038';g.beginPath();g.ellipse(x,y,39,12,0,0,TAU);g.fill();const k=hk*(RM?1:.88+.12*Math.sin(T*3+i));g.fillStyle=hk>.35?mix('#ff8a2a','#ffd061',k):'#6a625a';g.beginPath();g.ellipse(x,y+1,36,10.5,0,0,TAU);g.fill();
  if(hk>.35){g.fillStyle='#fffbe0';g.beginPath();g.ellipse(x-2+(RM?0:Math.sin(T+i)*3),y,17,5,0,0,TAU);g.fill();/* the glass sheet slides out and cools */const u=run&&!RM?(T*.22+i*.3)%1:.6;for(let j=0;j<4;j++){const w=(j+u)/4;g.globalAlpha=.9*(1-w*.3);g.fillStyle=mix('#ffb347','#bdeee6',min(1,w*1.6));g.fillRect(x-15,y+16+w*42,30,8);g.globalAlpha=1}}
  else for(let j=0;j<8;j++){g.fillStyle='#9a9489';SK.circ(g,x-26+j*7.5,y+hsh(j+i)*5,3);g.fill()}}
 /* diggers between the pit and the furnaces: they drive only while they dig */
 if(o.dig>.01&&!RM)o.u=(o.u||0)+min(.1,max(0,T-(o.uT==null?T:o.uT)))*.05;o.uT=T;
 for(let i=0;i<nE;i++){const u=RM?.3:((o.u||0)+i/nE)%1,go=u<.5,k=ease(go?u*2:2-u*2),x=lerp(M.pit.x+60,M.reac.x0-50,k),y=lerp(M.pit.y-14,M.reac.y+44,k)-Math.sin(k*PI)*8,d=go?1:-1;g.save();g.translate(x,y);g.scale(d,1);
  g.fillStyle='rgba(20,24,30,.35)';g.beginPath();g.ellipse(0,13,30,5,0,0,TAU);g.fill();if(go){g.fillStyle='#8d939b';g.beginPath();g.moveTo(-22,-7);g.quadraticCurveTo(-8,-24,8,-7);g.fill()}g.fillStyle='#f5f8fa';SK.rr(g,-24,-8,34,14,4);g.fill();g.fillStyle='#e8b23a';SK.rr(g,10,-14,14,20,4);g.fill();g.fillStyle='#1d2a34';SK.rr(g,16,-11,7,8,2);g.fill();g.strokeStyle='#cfd8e0';g.lineWidth=3;g.beginPath();g.moveTo(22,2);g.lineTo(34,7);g.stroke();g.fillStyle='#7d8892';SK.circ(g,36,7,6);g.fill();g.fillStyle='#2b333b';for(const dx of[-16,-2,14]){SK.circ(g,dx,8,5.5);g.fill()}g.restore()}
 /* people in spacesuits by the furnaces and the panes */
 for(const[x,y,i]of[[-300,3172,0],[205,3152,1],[600,3118,2]]){const s=RM?0:Math.sin(T*1.4+i*2);ffAstro(g,x+s*6,y,1,s)}
 {const cx=M.hab.x+240,cy=M.hab.y-110;g.fillStyle=RM||Math.sin(T*4)>0?'#ff6b5a':'#5a2a26';SK.circ(g,cx,cy,4);g.fill()}
 {const p=M.lpad,fl=NE.flights.filter(f=>f.src==='moon'),u=fl.length?clamp(fl[fl.length-1].t/1.2,0,1):0;if(u<1)neLander(p.x,p.y-30-u*80,1,u>0);g.fillStyle='#8a98a4';g.fillRect(p.x-96,p.y-2,34,4);ffGoods(g,p.x-94,p.y-18,3,1)}}
function ffAstro(g,x,y,s,a,rot){g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);g.fillStyle='#d3dbe1';SK.rr(g,-9,-24,6,15,2);g.fill();g.fillStyle='#ffffff';SK.rr(g,-6,-24,13,17,5);g.fill();SK.rr(g,-6,-9,5.5,11,2.5);g.fill();SK.rr(g,1.5,-9,5.5,11,2.5);g.fill();g.save();g.translate(5,-20);g.rotate(-.5+a*.4);SK.rr(g,0,-2.5,12,5,2.5);g.fill();g.restore();g.fillStyle='#ff9d3a';g.fillRect(-6,-14,13,2);g.fillStyle='#ffffff';SK.circ(g,1,-30,7.5);g.fill();g.fillStyle='#25445c';SK.rr(g,-1,-34,9,7.5,3.5);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.fillRect(1,-33,3,1.6);g.restore()}

/* the orbital fibre works: furnace module on the left, fibres to the right, spools at the end, solar wings on the truss above */
function ffOrbitArt(q){const O=FF_O,m=O.mod,ty=O.truss,xr=3330;
 /* solar wings on masts */for(let i=0;i<4;i++){const x=2450+i*200;q.strokeStyle='#dfe7ec';q.lineWidth=5;q.beginPath();q.moveTo(x,ty);q.lineTo(x,ty-150);q.stroke();for(const s of[-1,1]){const X=s<0?x-90:x+8;for(let r=0;r<2;r++){const Y=ty-146+r*58;q.fillStyle='#1c3f78';q.fillRect(X,Y,82,52);q.fillStyle='rgba(140,200,255,.22)';q.beginPath();q.moveTo(X+10,Y);q.lineTo(X+42,Y);q.lineTo(X+20,Y+52);q.lineTo(X,Y+52);q.lineTo(X,Y+22);q.fill();q.strokeStyle='#8fc0ff';q.lineWidth=1;q.strokeRect(X,Y,82,52);q.beginPath();for(let k=1;k<4;k++){q.moveTo(X+k*20.5,Y);q.lineTo(X+k*20.5,Y+52)}q.moveTo(X,Y+26);q.lineTo(X+82,Y+26);q.stroke()}}}
 /* the truss */q.fillStyle='#4b5762';q.fillRect(2180,ty-12,xr-2180,24);q.strokeStyle='#eef3f6';q.lineWidth=3;q.strokeRect(2180,ty-12,xr-2180,24);q.lineWidth=2;q.beginPath();for(let x=2180;x<xr-10;x+=24){q.moveTo(x,ty+12);q.lineTo(x+12,ty-12);q.lineTo(x+24,ty+12)}q.stroke();
 /* the crew's home on the truss */FK.mod(q,2602,ty+10,150,32,15,{noSh:1,seam:30});for(let i=0;i<5;i++){q.fillStyle='#ffe7a8';SK.circ(q,2624+i*26,ty+26,4.6);q.fill();q.strokeStyle='#8a98a4';q.lineWidth=1.4;q.stroke()}
 /* the furnace module */FK.mod(q,m.x0,m.y0,m.x1-m.x0,m.y1-m.y0,26,{noSh:1,seam:54});q.fillStyle='#20b2a6';q.fillRect(m.x0,m.y0+34,m.x1-m.x0,4);
 /* glass rods waiting on the module's side */q.fillStyle='#8a98a4';SK.rr(q,m.x0-52,m.y0+60,52,96,6);q.fill();for(let i=0;i<8;i++){q.fillStyle='#bfeee6';SK.rr(q,m.x0-46,m.y0+66+i*11,42,7,3.5);q.fill();q.fillStyle='rgba(255,255,255,.95)';q.fillRect(m.x0-42,m.y0+67.5+i*11,34,1.8)}
 /* the winding frame at the right end */q.strokeStyle='#cfd8e0';q.lineWidth=8;q.beginPath();q.moveTo(O.sx-34,ty+12);q.lineTo(O.sx-34,O.line(5)+30);q.moveTo(O.sx+94,ty+12);q.lineTo(O.sx+94,O.line(5)+30);q.moveTo(O.sx-40,O.line(5)+30);q.lineTo(O.sx+100,O.line(5)+30);q.stroke();
 /* the dock */FK.mod(q,xr-6,ty-26,46,52,8,{noSh:1,seam:0});q.fillStyle='#ffb547';q.fillRect(xr+34,ty-20,5,40)}
function ffOrbit(){const g=ctx,O=FF_O,m=O.mod,A=NEG.ast,o=NE.ast,run=o.r>.01,on=o.r>.05,hk=run?o.heat:min(o.heat,.3),n=min(6,2+floor(lv('alas')/5)),tt=RM?0:T;
 /* the solar mirrors: a cluster of six-sided mirrors that sends its light into the furnace module */
 {const M=A.mir,on2=B_('smir');g.save();g.translate(M.x,M.y);g.rotate(-.42);g.scale(1,.5);const R=44;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1],[2,-1],[-2,1],[1,1],[-1,-1],[2,0],[-2,0]]){const x=(a+b/2)*R*1.76,y=b*R*1.53;g.beginPath();for(let k=0;k<6;k++){const w=k*PI/3+PI/6;g.lineTo(x+Math.cos(w)*R*.96,y+Math.sin(w)*R*.96)}g.closePath();
   if(on2){g.fillStyle=['#dcecf8','#f6fbff','#b9d0e4'][((a+b*2)%3+3)%3];g.fill();const s=.5+.5*Math.sin(tt*.6+a*1.3+b);g.fillStyle=`rgba(255,246,205,${s*.6})`;g.fill();g.strokeStyle='#6d8aa6';g.lineWidth=2}else{g.strokeStyle='rgba(159,252,240,.28)';g.lineWidth=2}g.stroke()}g.restore();
  if(on2)ffBeam(g,M.x+10,M.y+20,80,m.x0+80,m.y0+4,26,'rgba(255,240,180,.26)')}
 ffSpr('orbit',''+FPV,2090,2720,1300,440,1.25,ffOrbitArt);
 /* furnace windows */for(let i=0;i<3;i++){const y=m.y0+66+i*52,x=m.x0+56;g.fillStyle='#8a98a4';SK.circ(g,x,y,21);g.fill();g.fillStyle=hk>.35?mix('#ff8a2a','#ffd98a',(RM?.7:.7+.3*Math.sin(T*2.4+i))*hk):'#3b4852';SK.circ(g,x,y,16.5);g.fill();if(hk>.35){g.fillStyle='rgba(255,253,235,.9)';SK.rr(g,x-10,y-3.5,22,7,3.5);g.fill()}}
 /* the fibres */
 for(let i=0;i<6;i++){const y=O.line(i),live=i<n,x0=m.x1,x1=O.sx-8;if(!live){g.save();g.setLineDash([3,9]);g.strokeStyle='rgba(159,252,240,.3)';g.lineWidth=1.2;g.beginPath();g.moveTo(x0+30,y);g.lineTo(x1,y);g.stroke();g.restore();continue}
  g.fillStyle='#cfd8e0';SK.rr(g,x0-4,y-11,26,22,4);g.fill();g.fillStyle=hk>.35?'#ffb347':'#6f7882';g.beginPath();g.moveTo(x0+22,y-7);g.quadraticCurveTo(x0+38,y-2,x0+62,y-1);g.lineTo(x0+62,y+1);g.quadraticCurveTo(x0+38,y+2,x0+22,y+7);g.closePath();g.fill();
  const cq=g.createLinearGradient(x0+50,0,x0+330,0);cq.addColorStop(0,'#ffd98a');cq.addColorStop(1,'#d8fbff');g.strokeStyle='rgba(120,220,255,.2)';g.lineWidth=10;g.beginPath();g.moveTo(x0+58,y);g.lineTo(x1,y);g.stroke();g.strokeStyle=hk>.35?cq:'#d8fbff';g.lineWidth=2.6;g.stroke();
  if(on)for(let k=0;k<4;k++){const x=x0+60+((k*215+i*70+tt*260)%(x1-x0-70));g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.moveTo(max(x0+60,x-34),y);g.lineTo(x,y);g.stroke();g.fillStyle='rgba(255,255,255,.9)';SK.circ(g,x,y,3);g.fill()}
  ffSpool(g,O.sx+30,y,86,30,on?tt*7+i:i,.35+.6*((i*.31+(on?tt*.03:0))%1))}
 /* three measuring rings the fibres pass through */
 for(const x of[2540,2780,3010]){g.strokeStyle='#eef3f6';g.lineWidth=7;SK.rr(g,x-9,O.line(0)-22,18,O.line(5)-O.line(0)+44,9);g.stroke();g.strokeStyle=RM||Math.sin(T*3+x)>-.2?'#3fe0d0':'#1b9e94';g.lineWidth=2;g.stroke();g.strokeStyle='#8a98a4';g.lineWidth=4;g.beginPath();g.moveTo(x,O.truss+12);g.lineTo(x,O.line(0)-25);g.stroke()}
 /* two people on tethers */for(const[x,y,i]of[[2890,3172,0],[2440,3176,1]]){const dy=Math.sin(tt*.5+i*2)*9,dx=Math.sin(tt*.31+i)*12;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(x-30,O.truss+12);g.quadraticCurveTo(x-60,y-60,x+dx,y+dy-14);g.stroke();ffAstro(g,x+dx,y+dy,1.15,Math.sin(tt+i),i?-.35:.3)}}
/* a cargo ship: white hull, its hold open to show the spools */
function ffShuttle(g,x,y,s,a){g.save();g.translate(x,y);g.rotate(a||0);g.scale(s,s);g.fillStyle='rgba(150,220,255,.75)';g.beginPath();g.moveTo(-30,-6);g.lineTo(-52-(RM?0:hsh(floor(T*20))*10),0);g.lineTo(-30,6);g.fill();g.fillStyle='#f5f8fa';SK.rr(g,-30,-12,56,24,9);g.fill();g.beginPath();g.moveTo(20,-12);g.quadraticCurveTo(42,-6,42,0);g.quadraticCurveTo(42,6,20,12);g.fill();g.fillStyle='#20b2a6';g.fillRect(14,-12,3,24);g.fillStyle='#24323d';SK.rr(g,26,-5,8,10,3);g.fill();g.fillStyle='#24323d';SK.rr(g,-24,-9,34,18,3);g.fill();ffGoods(g,-22,-8,4,3);g.restore()}
const ffArc=(f,u)=>{const M=NEG.moon,A=NEG.ast,mo=f==='moon',sx=mo?M.lpad.x:A.st.x+60+1090,sy=mo?M.lpad.y-110:FF_O.truss-20,cx=mo?1300:2300,cy=mo?2700:2480,ex=NEG.pad.x,ey=WHMAX+10,v=1-u;return[v*v*sx+2*v*u*cx+u*u*ex,v*v*sy+2*v*u*cy+u*u*ey]};
/* raw glass goes from the Moon up to the orbital works */
const ffLift=u=>{const M=NEG.moon,v=1-u,sx=M.lpad.x+60,sy=M.lpad.y-90,ex=FF_O.mod.x0-70,ey=FF_O.mod.y0+120;return[v*v*sx+2*v*u*1560+u*u*ex,v*v*sy+2*v*u*2760+u*u*ey]};
neDrawSpace=function(){const g=ctx;if(!B_('moon'))return;
 g.save();g.setLineDash([10,12]);g.lineDashOffset=RM?0:-T*30;g.strokeStyle='rgba(159,252,240,.32)';g.lineWidth=3;const path=f=>{g.beginPath();for(let k=0;k<=20;k++){const p=f(k/20);g.lineTo(p[0],p[1])}g.stroke()};path(u=>ffArc('moon',u));if(B_('ast')){path(u=>ffArc('ast',u));path(ffLift)}g.restore();
 if(inView(-250,3000,1500))ffMoon();
 if(B_('ast')){if(inView(2650,2900,1000))ffOrbit();
  /* the ship with raw glass from the Moon */if(!RM&&NE.ast.r>.01){const u=(T*.07)%1,e=ease(u),p=ffLift(e),q=ffLift(min(1,e+.02));if(inView(p[0],p[1],60)){g.globalAlpha=clamp(min(u,1-u)*12,0,1);neLander(p[0],p[1],.75,true);g.globalAlpha=1}}}
 for(const f of NE.flights){const u=ease(clamp(f.t/f.d,0,1)),p=ffArc(f.src,u);if(!inView(p[0],p[1],60))continue;if(f.src==='moon')neLander(p[0],p[1],.8,true);else{const q=ffArc(f.src,min(1,u+.02));ffShuttle(g,p[0],p[1],1,Math.atan2(q[1]-p[1],q[0]-p[0]))}}};

/* glows */
neGlow=function(){if(!NE_ON||!bandOn())return;const L=NEG.L;
 if(B_('strip')&&NE.strip.heat>.3&&inView(L.mel.x+100,L.y,600)){const k=NE.strip.heat;glowC(L.mel.x+20,L.y,95,'#ffb347',.22*k);glowC(L.cas0+90,L.y,130,'#ffb36b',.16*k);if(B_('eroll'))glowC(L.st0+200,L.y,110,'#ffb36b',.12*k)}
 if(B_('lpad')&&NE.port.ev){const ev=NE.port.ev,u=clamp(ev.t/4,0,1),k=ev.k==='up'?u:1-u,p=NEG.pad;if(k<.95){glowC(p.x,p.y-k*40+40,90+120*k,'#ffd49a',.55*(1-k));if(!RM)glowC(p.x,p.y,(60+260*u)*(ev.k==='up'?1:.5),'#e6f6ff',.25*(1-u))}}
 for(const h of[[NEG.holoM,'moon'],[NEG.holoA,'ast']])if(B_(h[1]))glowC(h[0].x,h[0].y-10,70,'#3fe0d0',.16);
 if(!spaceOn())return;const M=NEG.moon,O=FF_O;
 if(B_('moon')&&NE.moon.r>.01){const k=NE.moon.heat;glowC(FF_M.tower.x,FF_M.tower.y1-6,90,'#fff0b8',.6*k);for(let i=0;i<2+lv('mcell');i++)glowC(M.reac.x0+i*M.reac.dx,M.reac.y,80,'#ffb347',.42*k)}
 if(B_('ast')&&NE.ast.r>.01){glowC(O.mod.x0+56,O.mod.y0+118,120,'#ffb347',.28*NE.ast.heat);glowC(O.mod.x1+30,O.line(2),90,'#ffc978',.25*NE.ast.heat);if(B_('smir'))glowC(NEG.ast.mir.x,NEG.ast.mir.y,190,'#fff0c0',.22)}
 glowC(M.earth.x,M.earth.y,M.earth.r*1.6,'#6fc0ff',.12)};

/* tap-to-explain: the new places in space */
{const X0=neHit;neHit=function(wx,wy){if(NE_ON&&bandOn()&&spaceOn()&&wy>WHMAX){const o=(id,x,y)=>({type:'ne',key:'ne:'+id,id,x,y}),O=FF_O,A=NEG.ast;
  if(B_('ast')){if(hyp(wx-A.mir.x,(wy-A.mir.y)*1.4)<150&&B_('smir'))return o('mirsat',A.mir.x,A.mir.y);if(inR(wx,wy,O.sx-50,O.line(0)-30,170,O.line(5)-O.line(0)+70))return o('asteroid',O.sx+30,O.line(2));if(inR(wx,wy,2110,2740,1270,410))return o('refinery',wx,wy)}
  if(B_('moon')&&inR(wx,wy,-1580,2900,840,240))return o('mirrors',wx,wy);
  const r=X0(wx,wy);return r&&(r.id==='asteroid'||r.id==='refinery')?o('space',wx,wy):r}return X0(wx,wy)}}
/* sound: the engine lets the rolling stands thump; glass rollers are silent */
{const X0=ambNE;ambNE=function(put,c){AMB.ev.st=T;return X0(put,c)}}

const ffLd={v:0,t:-9};/* when the terminal's truck last got a load: the arms rest otherwise */
/* ===== the ending ===== */
/* one line about each era, shown under its name */
const FF_ENDL=['Glass melted in clay pots','One big tank that never cools','The bottle machine takes over','Glowing drops, mould after mould','Electric current through the glass','Window glass floats on molten tin','Old bottles become new bottles','Pure oxygen, a cleaner flame','Melted with electricity alone','Fire bubbling inside the glass','Glass that grows without a fire','Glass you can roll up','Electric trucks, no drivers','Sunlight turns moondust into glass','Fibre drawn in weightlessness'];
{const X0=endTick;endTick=function(dt){const ei=END.ei,r=X0(dt);if(END.on&&END.ei!==ei&&END.ei>=0)try{$('enEc').textContent=FF_ENDL[END.ei]||'';if(END.ei===2)$('enEn').textContent='Machine tank furnace'}catch(e){}return r}}
/* the last stops of the flight: the ribbon line, the terminal, the Moon and the orbital works */
{const X0=endKeys;endKeys=function(){const k=X0().filter(s=>!(s.t>12*END_ERA&&s.t<END_DUR||s.t>6*END_ERA&&s.t<10*END_ERA)),stop=(a,b,x,y,w)=>[{t:a*END_ERA,x,y,w},{t:b*END_ERA,x:x+40,y,w:w*.94}];
 /* 1977 the recycling plant, 1991 the furnace hall, 2024 the all-electric melters, 2035 the submerged melter */
 k.push(...stop(6.3,6.7,-1150,330,1300),...stop(7.35,7.7,800,620,1500),...stop(8.35,8.7,-1180,1295,1300),...stop(9.3,9.7,-1180,1745,1300),...stop(12.25,12.65,3130,2140,1500),...stop(13.3,13.75,-440,2960,1800),...stop(14.3,14.8,2700,2880,1700));return k.sort((a,b)=>a.t-b.t)}}
/* no name plates in the film */
{const X0=neDrawOver;neDrawOver=function(){if(!END.on)X0()}}
try{$('enSkip').style.color='#14322f'}catch(e){}/* (the light theme's button had pale letters on a pale ground) */
{const X0=endShowCard;endShowCard=function(){const was=END.card;X0();if(was)return;try{const el=$('enRows'),b=S.st.prod&&S.st.prod.ingot||0;
 el.innerHTML=el.innerHTML.replace(new RegExp('<span>'+t_('CO₂ per tonn stål')+'</span><b>[^<]*→[^<]*</b>'),b?'<span>Loads of bottles made</span><b>'+fmt(b)+'</b>':'')}catch(e){}}}

/* ===== the figures in the menu, from era 1 on: what a glassworks counts ===== */
function ffStats(){const st=S.st,m=floor((st.play||0)/60),pd=st.prod||{},K=(k,v)=>k+': <b>'+v+'</b>',on=k=>prodOn(k)&&pd[k]>0,o=[];
 o.push(K('Playing time',m>=60?t_('{0} t {1} min',floor(m/60),m%60):m+' min'),K(era()>10?'Stage':'Furnace',year()+' · '+t_(E_().n)),K('Melts',fmt(S.heats||0))+(st.steelT>0?' · '+K('Glass made',tons(st.steelT)):''));if(st.scrap>0)o.push(K('Cullet melted',fmt(st.scrap)+' t'));
 const it=PRK.filter(k=>k!=='pig'&&on(k)).map(k=>K(t_(PR[k].n),fmt(pd[k])));for(const k of['scoil','lsteel','feni'])if(pd[k]>0)it.push(K(t_(PR[k].n),fmt(pd[k])));if(it.length)o.push(it.join(' · '));
 if(lv('pass')&&AUTO())o.push(K('Green price','×'+dsep(greenK().toFixed(2))));if(st.ord)o.push(K('Orders delivered',st.ord));
 o.push(K('Sold',fmt(st.sold||0))+' · '+K('Income',kr(S.rate*60,'/min')),K('Earned in total',kr(S.life)),K('Campaigns finished',S.pres.n)+' · '+K('Expertise',S.pres.pts)+' (×'+L1(1+.5*S.pres.pts)+')'+ctStats());return o.join('<br>')}
{const X0=syncMenu;syncMenu=function(...a){const r=X0(...a);if(!G0()&&!NO_())try{$('stats').innerHTML=ffStats()}catch(e){}return r}}
