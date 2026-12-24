/* ---------- Molten Glass: eras 11 and 12: glass ribbon, freight ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   Era 11 (2060) the ribbon line: glass plates are softened, drawn down paper-thin and wound on rolls with a film between the layers.
   Era 12 (2070) the freight terminal: driverless electric trucks load in a covered hall and leave over a bridge.
   Positions, solids, rates and save fields are the engine's (5g_new_eras.js); only the drawings and the words are replaced here. */

/* ===== texts ===== */
Object.assign(EN,{
 'BÅNDSTØPING':'RIBBON LINE','MAGLEV-TERMINAL':'FREIGHT TERMINAL','MAGLEV':'FREIGHT','maglev':'freight terminal',
 'Båndstøping':'Flexible glass ribbon','Maglev-frakt':'Automated freight',
 'Båndstøpeanlegg':'Ribbon line','Endeløs valsing':'Thinning rolls','Endeløs valselinje':'Thinning rolls','Maglev':'Freight terminal','Maglev-terminal':'Automated freight terminal',
 'fase§Båndstøping':'Glass ribbon','fase§Endeløs valsing':'Thinning rolls','fase§Maglev':'Freight terminal',
 'kart§Båndstøping':'Ribbon line',
 'Stålkveil':'Glass ribbon',
 'Båndfart':'Drawing speed','Induksjonsfordeler':'Softening oven','Ekstra haspel':'Extra winder','Tynnere bånd':'Thinner ribbon','Kapselfart':'Smarter routes','Rørvakuum':'Loading robots',
 'Venter på plater fra karhallen':'Waiting for glass plates','Flaskehals: båndstøperen':'Bottleneck: drawing speed','Flaskehals: induksjonsfordeleren':'Bottleneck: softening oven','Flaskehals: haspler':'Bottleneck: winders',
 '{0} t/min stålkveil · {1} m/min':'{0} t/min glass ribbon · {1} m/min',
 'Maglev-pris: lastebil ×{0}':'Freight price: truck ×{0}',
 'haspler':'winders','{0} valseverk':'{0} pairs of edge rollers','{0} valseverk – endeløs valsing kommer':'{0} pairs of edge rollers – the thinning rolls are next',
 'bil · tog · kai · maglev':'truck · train · port · freight','Plater {0}/{1} t':'Plates {0}/{1} t',
 /* numbers that spoke of CO₂ per tonne of the engine's metal */
 'CO₂ per tonn':'Glass made','{0} t CO₂/t stål':'{0} t','{0} t/t stål':'{0} t/t','CO₂ {0} t/t · grønn pris ×{1}':'Green price ×{1}'});
/* the Works Plan has room for short names only */
MN.strip.n='kart§Båndstøping';
/* build cards */
{const d=(id,s)=>{const b=BUILDS.find(o=>o.id===id);if(b)EN[b.d]=s};
 d('strip','Glass plates are softened, drawn down until they are as thin as paper, and wound on a roll like cloth.');
 d('eroll','The ribbon is warmed a second time and drawn thinner still, held only by its edges. Thinner ribbon fetches a better price.');
 d('mag','Driverless electric trucks load in a covered hall and take over the exports. Everything sold gets the best price.')}
/* era cards */
{const T={11:['Flexible glass ribbon','Glass that bends already existed in 2020, only 30 micrometres thick. Here a whole line makes it: plates are softened, drawn down to a paper-thin ribbon and wound on a roll.',
   'A soft film goes between the layers so glass never touches glass. The ribbon line takes plates before the furnace does, so keep the supply of plates growing.','The new line stands in a new area below the works. Tap to close.'],
  12:['Automated freight','Driverless electric trucks back into a covered loading hall. Robots lift bottles, sheets, rolls and spools on board, and the trucks leave over the bridge.',
   'All exports now go through the terminal and pay better than the ship. Smarter routes and loading robots add more.','The sales truck now takes the goods to the terminal. Tap to close.']};
 for(const e in T)if(ECARD[e])ECARD[e].forEach((k,i)=>{if(T[e][i])EN[k]=T[e][i]})}
/* tap-to-explain */
{const e=(o,k,v)=>{if(o&&o[k])o[k][1]=v},U=IX.up,Z=IX.zone;
 e(IX.era,11,'Flexible glass ribbon (around 2060): the works melts as before, but a new line below it draws glass plates down to a paper-thin ribbon and winds it on rolls.');
 e(IX.era,12,'Automated freight (around 2070): driverless electric trucks carry all exports from a covered loading hall, at a better price than the ship.');
 e(U,'bspd','The pulling rollers run faster, so more ribbon is drawn per minute.');
 e(U,'tund','The softening oven warms the glass plates until they can be drawn. More electric heat softens more plates.');
 e(U,'coiler','One more winder: while a full roll is taken off, the next roll is already winding.');
 e(U,'gauge','The ribbon is drawn thinner still. Thinner glass bends more easily and fetches a better price.');
 e(U,'magp','The trucks plan their own routes together: the goods arrive sooner and the buyers pay more.');
 e(U,'vac','Robots load every truck gently and quickly, so less glass breaks and more trucks leave each hour.');
 e(Z,'strip','The ribbon line: glass plates are softened, drawn down paper-thin, annealed, trimmed and wound on rolls with a soft film between the layers.');
 e(Z,'mag','The freight terminal: robots load bottles, sheets, rolls and spools on driverless electric trucks.');
 const N=(k,t,d)=>{const o=IX.ne[k];if(o){o[2]=t;o[3]=d}};
 N('magazine','Plate rack','A robot lifts glass plates from the hall above and feeds them into the softening oven.');
 N('tundish','Softening oven','Electric heat makes the glass soft enough to stretch, but not runny.');
 N('caster','Drawing zone','The soft plate is pulled long. It gets narrower and thinner until it is a ribbon that bends.');
 N('stands','Thinning rolls','Small rollers hold the ribbon by its edges only, so the middle stays untouched and bright. A second warm zone draws it thinner still.');
 N('cooling','Annealing and trimming','The ribbon cools slowly so no stress is left in it. A laser trims the edges and a camera looks for flaws.');
 N('coilers','Winders','The ribbon is wound on rolls. A soft white film goes between the layers so glass never touches glass.');
 N('rail','Roll carts','Driverless electric carts take the rolls along the edge of the works to the harbour.');
 N('tube','Roll carts','Driverless electric carts take the rolls to the freight terminal.');
 N('terminal','Automated freight terminal','Everything the works sells is loaded here on driverless electric trucks. They leave over the bridge.')}

/* ===== drawing kit (style and light: 5p_look, 5p_kit) =====
   Still bodies are baked once (laS, laHC); per frame only what moves, glows or fills. Tall things go through lkTall, so people pass behind. */
const FF_SH='rgba(38,52,70,.32)',FF_AC='#20b2a6';
const ffEl=(q,x,y,a,b,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(x,y,a,b,0,0,TAU);q.fill()};
/* a pane of clear glass standing up: green at the edges, a glint across it */
function ffPane(q,x,y,w,h,a){const k=q.createLinearGradient(x,y,x+w,y+h);k.addColorStop(0,`rgba(214,250,244,${a||.5})`);k.addColorStop(.5,`rgba(130,214,202,${(a||.5)*.7})`);k.addColorStop(1,`rgba(70,164,152,${a||.5})`);q.fillStyle=k;q.fillRect(x,y,w,h);q.fillStyle='rgba(28,120,106,.7)';q.fillRect(x+w-1.4,y,1.4,h);q.fillRect(x,y+h-1,w,1);q.fillStyle='rgba(255,255,255,.95)';q.fillRect(x,y,w,1.3);q.fillRect(x,y,1,h);
 q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(x+w*.2,y);q.lineTo(x+w*.42,y);q.lineTo(x+w*.18,y+h);q.lineTo(x,y+h);q.lineTo(x,y+h*.8);q.fill()}
/* a roll of glass ribbon lying away from us: 0,0 = middle of the near end, L deep. Layers of clear glass and white film */
function ffRollQ(q,r,L){const k=q.createLinearGradient(-r,0,r,0);k.addColorStop(0,'#5fb3a8');k.addColorStop(.2,'#f4fffd');k.addColorStop(.34,'#c4efe7');k.addColorStop(.62,'#7fcabf');k.addColorStop(1,'#2b7a72');q.fillStyle=k;q.beginPath();q.arc(0,-L,r,PI,TAU);q.lineTo(r,0);q.arc(0,0,r,0,PI);q.closePath();q.fill();
 q.fillStyle='rgba(255,255,255,.7)';q.fillRect(-r*.68,-L-r*.5,r*.13,L);const e=q.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);e.addColorStop(0,'#ffffff');e.addColorStop(.55,'#c9f1ea');e.addColorStop(1,'#6fbdb2');q.fillStyle=e;circ(0,0,r,q);q.fill();
 q.lineWidth=max(.7,r*.055);for(let i=0;i<4;i++){q.strokeStyle=i%2?'rgba(255,255,255,.95)':'rgba(36,128,118,.6)';circ(0,0,r*(.44+i*.15),q);q.stroke()}q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1.1;q.beginPath();q.arc(0,0,r-.5,PI*.8,PI*1.7);q.stroke();q.fillStyle='#e4e9ee';circ(0,0,r*.32,q);q.fill();q.fillStyle='#3a4854';circ(0,0,r*.19,q);q.fill()}
const ffRoll=(x,y,r,L)=>{r=Math.round(r);lkPut(laS('ffr'+r+'_'+L,-r-2,-L-r-2,r+2,r+2,q=>ffRollQ(q,r,L)),x,y)};
/* one place of goods, 8 wide, standing on y: 0 bottle crates, 1 glass sheets on a frame, 2 ribbon rolls, 3 fibre spools */
function ffGoods(q,x,y,n,kind){for(let i=0;i<n;i++){const X=x+i*8.6;if(kind===0)for(const z of[0,9]){for(let k=0;k<3;k++){const c=['#3f9f6a','#c07a2a','#a9ded4'][(i+k+(z?1:0))%3];q.fillStyle=c;rr(X+.4+k*2.5,y-z-8.6,2.2,6,1,q);q.fill();q.fillStyle='rgba(255,255,255,.65)';q.fillRect(X+.7+k*2.5,y-z-8,.6,4)}q.fillStyle=mzLG(q,X,X+8,['#e9c48c','#c99a5c','#8a6234']);q.fillRect(X,y-z-4.6,7.8,4.6);q.fillStyle='rgba(80,50,24,.45)';q.fillRect(X,y-z-2.5,7.8,.7)}
  else if(kind===1){for(let k=0;k<3;k++){q.fillStyle=['rgba(70,164,152,.9)','rgba(140,216,204,.85)','rgba(220,250,245,.9)'][k];q.beginPath();q.moveTo(X+k*1.7,y-1);q.lineTo(X+k*1.7+2.6,y-18+k);q.lineTo(X+k*1.7+5,y-18+k);q.lineTo(X+k*1.7+2.4,y-1);q.fill()}q.fillStyle='#6c7985';q.fillRect(X-.4,y-1.6,8.4,1.6)}
  else if(kind===2)for(const z of[4.4,12.4]){const e=q.createRadialGradient(X+2.6,y-z-1.6,.4,X+4,y-z,4.2);e.addColorStop(0,'#fff');e.addColorStop(.6,'#a9e4da');e.addColorStop(1,'#3f978b');q.fillStyle=e;circ(X+4,y-z,4,q);q.fill();q.fillStyle='#3a4854';circ(X+4,y-z,1.1,q);q.fill()}
  else for(const z of[0,9]){q.fillStyle=mzLG(q,X,X+8,['#eafaff','#6fc4ea','#1f6b9c']);q.fillRect(X+1,y-z-7,6,5.8);q.fillStyle='#eef2f5';rr(X,y-z-8.4,1.8,8.2,.8,q);q.fill();q.fillStyle='#a9b5c0';rr(X+6.2,y-z-8.4,1.8,8.2,.8,q);q.fill()}}}
const ffWheel=(q,x,y,r)=>{q.fillStyle='#262e36';circ(x,y,r,q);q.fill();q.fillStyle='#aeb9c4';circ(x,y,r*.55,q);q.fill();q.fillStyle='#fff';circ(x-r*.12,y-r*.14,r*.22,q);q.fill()};
/* a driverless electric truck, seen from its side: glass load box, a round nose with a sensor band, no cab. Wheels stand at 0 */
function ffTruckQ(q,n,kind){q.fillStyle=FF_SH;rr(-38,-3,92,10,5,q);q.fill();q.fillStyle='#39434d';rr(-41,-10,84,6,2,q);q.fill();laBox(q,-42,-19,61,10,28,{r:5});laGl(q,-38.5,-33,54,21,3,['#f3fbfa','#cfe2e6','#93adb6'],1);ffGoods(q,-37,-12.4,n,kind);q.fillStyle='rgba(214,246,250,.2)';q.fillRect(-38.5,-33,54,21);q.fillStyle='rgba(255,255,255,.3)';q.beginPath();q.moveTo(-24,-33);q.lineTo(-14,-33);q.lineTo(-24,-12);q.lineTo(-34,-12);q.fill();
 laBox(q,22,-17,24,9,17,{r:7});q.fillStyle='#1c2a34';rr(33,-22,13,8,3.5,q);q.fill();q.fillStyle='#7fe9de';q.fillRect(35,-19,9,1.6);q.fillStyle=FF_AC;q.fillRect(-41,-9.4,59,2);q.fillRect(23,-9.4,22,2);q.fillStyle='#fff6cf';circ(44.6,-11.4,1.7,q);q.fill();for(const x of[-32,-20,31])ffWheel(q,x,-4.4,5.6)}
const ffTruck=(x,y,n,kind)=>lkPut(laS('fft'+n+kind,-46,-52,58,12,q=>ffTruckQ(q,n,kind)),x,y+12);
/* the small cart for one roll: from its side, and from behind when it drives up into the terminal */
const ffCart=(x,y,up)=>lkPut(up?laS('ffcu',-20,-40,26,14,q=>{q.fillStyle=FF_SH;rr(-12,0,30,10,5,q);q.fill();for(const a of[-10,6])q.fillStyle='#262e36',rr(a,-2,5,11,2,q),q.fill();laBox(q,-13,-24,26,30,7,{r:5,ac:FF_AC});q.save();q.translate(0,-10);ffRollQ(q,8,14);q.restore()}):laS('ffcs',-26,-34,34,14,q=>{q.fillStyle=FF_SH;rr(-20,3,50,9,4,q);q.fill();laBox(q,-23,-9,47,14,7,{r:5,ac:FF_AC});q.fillStyle='#1c2a34';rr(17,-7,7,5,2,q);q.fill();q.fillStyle='#8d99a6';rr(-13,-13,19,5,2,q);q.fill();q.save();q.translate(-4,-12);ffRollQ(q,8,10);q.restore();for(const x of[-14,14])ffWheel(q,x,5,4.6)}),x,y);

/* ===== era 11: the ribbon line ===== */
const ffHalf=x=>{const L=NEG.L;if(x<L.cas0)return 36;if(x<L.cas1){const u=ease(clamp((x-L.cas0)/(L.cas1-L.cas0-40),0,1));return lerp(36,25,u)}return 25};
/* the ribbon lies on the bed, FF_RB above the old middle line */
const FF_RB=12;
function ffBedP(q){const L=NEG.L,y=L.y,a=L.mag0-16,b=L.coil0+L.cdx*3+48,yb=y+54;q.fillStyle=FF_SH;rr(a+5,yb-8,b-a+3,19,9,q);q.fill();laBox(q,a,y-50,b-a,104,12,{r:14,ac:FF_AC});
 /* the bed: dark, with rollers across it where the glass is soft; then a pale table that blows air */
 q.fillStyle='#8b98a4';rr(L.tun1-8,y-55,L.st1-L.tun1+22,88,7,q);q.fill();const k=q.createLinearGradient(0,y-52,0,y+32);k.addColorStop(0,'#33424e');k.addColorStop(1,'#5c6c79');q.fillStyle=k;rr(L.tun1-6,y-53,L.st1-L.tun1+18,84,6,q);q.fill();
 for(let x=L.tun1+4;x<L.st1+6;x+=14){q.fillStyle=mzLG(q,x-4,x+4,MZG);rr(x-3.6,y-51,7.2,80,3,q);q.fill()}
 q.fillStyle='#9fadb8';rr(L.st1+16,y-44,b-L.st1-40,66,6,q);q.fill();q.fillStyle='#dbe4ea';rr(L.st1+17,y-43,b-L.st1-42,63,6,q);q.fill();q.fillStyle='rgba(60,84,100,.4)';for(let x=L.st1+26;x<b-30;x+=11)for(let j=0;j<5;j++){circ(x+(j%2)*5,y-36+j*12,1,q);q.fill()}
 /* covers and feet in the front */q.fillStyle='rgba(60,76,94,.25)';for(let x=a+40;x<b-20;x+=62)q.fillRect(x,yb-11,1,8)}
/* one ribbon, painted cold or hot: amber where it is soft, clear when it has cooled. The bed shows through */
function ffRibP(q,hot,er,xe){const L=NEG.L,y=L.y-FF_RB,x0=L.tun1-10,P_=()=>{q.beginPath();for(let x=x0;x<=L.cas1;x+=12)q.lineTo(x,y-ffHalf(x));q.lineTo(xe,y-25);q.lineTo(xe,y+25);for(let x=L.cas1;x>=x0;x-=12)q.lineTo(x,y+ffHalf(x));q.closePath()},k=q.createLinearGradient(x0,0,xe,0),s=(x,c)=>k.addColorStop(clamp((x-x0)/(xe-x0),0,1),c);
 q.save();q.translate(3,5);P_();q.fillStyle='rgba(16,34,42,.3)';q.fill();q.restore();
 if(hot){s(x0,'rgba(255,214,120,.96)');s(L.cas0+40,'rgba(255,170,58,.94)');s(L.cas0+130,'rgba(255,146,44,.9)');s(L.cas0+220,'rgba(255,196,116,.78)');s(L.cas1+8,'rgba(178,234,224,.6)');if(er){s(L.st0+60,'rgba(178,234,224,.58)');s(L.st0+130,'rgba(255,180,84,.86)');s(L.st0+250,'rgba(255,196,110,.8)');s(L.st1-20,'rgba(196,240,228,.6)')}s(L.st1+60,'rgba(150,224,212,.62)');s(xe,'rgba(150,224,212,.66)')}
 else{s(x0,'rgba(160,226,216,.62)');s(xe,'rgba(150,224,212,.64)')}
 P_();q.fillStyle=k;q.fill();
 /* the light lies along the bright surface, the edges are thicker and greener */q.save();q.clip();const d=q.createLinearGradient(0,y-36,0,y+36);d.addColorStop(0,'rgba(255,255,255,.55)');d.addColorStop(.22,'rgba(255,255,255,.08)');d.addColorStop(.4,'rgba(255,255,255,.3)');d.addColorStop(.52,'rgba(255,255,255,0)');d.addColorStop(1,hot?'rgba(150,60,10,.12)':'rgba(20,110,100,.2)');q.fillStyle=d;q.fillRect(x0,y-40,xe-x0,80);q.restore();
 for(const e of[-1,1]){q.beginPath();for(let x=x0;x<=L.cas1;x+=12)q.lineTo(x,y+e*ffHalf(x));q.lineTo(xe,y+e*25);if(e>0){q.save();q.translate(0,1.6);q.strokeStyle='rgba(24,104,94,.75)';q.lineWidth=2;q.stroke();q.restore()}q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.5;q.stroke()}}
/* the plate rack: green sheets on edge, one behind the other */
function ffRackP(q){const L=NEG.L,y=L.y,x=L.mag0,w=L.mag1-L.mag0;laBox(q,x,y-46,w,96,9,{r:8});q.fillStyle='#64727e';rr(x+8,y-48,w-16,80,5,q);q.fill();q.fillStyle='#8d9aa6';for(let i=0;i<6;i++)q.fillRect(x+10,y-42+i*13,w-20,3);for(const a of[x+6,x+w-13]){q.fillStyle=mzLG(q,a,a+7,MZW);rr(a,y-98,7,62,3,q);q.fill()}}
function ffOvenP(q,h){const L=NEG.L,y=L.y,x=L.mel.x-50,w=L.tun1-x,yb=y+54;q.fillStyle=FF_SH;rr(x+3,yb-8,w+8,16,8,q);q.fill();laBox(q,x,y-44,w,98,56,{r:12,ac:FF_AC,rec:1});
 /* on the roof: copper bars that bring the current, and a small stack */for(let i=0;i<3;i++){const a=x+30+i*28;mzCyl(q,a,y-44,7,9,MZW,.42);q.fillStyle=mzLG(q,a-3,a+3,['#ffd9a8','#d98a45','#6f3a15']);q.fillRect(a-3,y-66,6,14)}q.fillStyle='#b8682a';rr(x+20,y-70,72,5,2.5,q);q.fill();q.fillStyle='#ffcf9a';q.fillRect(x+22,y-69.4,68,1.4);mzCyl(q,x+w-24,y-62,9,24,MZW,.4);ffEl(q,x+w-24,y-86,6,2.4,'#4c5661');
 /* the long window: a soft plate moves through the light */laGl(q,x+12,y+7,w-24,24,8,h?LAH:LAG,h?1:0);if(h){q.fillStyle='rgba(255,252,228,.9)';rr(x+18,y+18,w-36,5,2.5,q);q.fill();q.fillStyle='rgba(214,96,20,.35)';for(let i=1;i<5;i++)q.fillRect(x+12+i*(w-24)/5,y+7,2,24)}else{q.fillStyle='rgba(170,226,216,.7)';rr(x+18,y+19,w-36,3.4,1.5,q);q.fill()}
 /* the slot the ribbon comes out of */q.fillStyle=h?'#ffb347':'#46525d';rr(x+w-5,y-48,6,72,3,q);q.fill()}
/* a bridge that spans the bed: post in front, beam to the back. kind: 0 heater, 1 laser trimmer, 2 camera */
function ffSpanP(q,kind,h){const w=kind?22:24;q.fillStyle='rgba(38,52,70,.28)';rr(-w/2+5,-44,w,90,6,q);q.fill();if(kind===0&&h){const k=q.createLinearGradient(-40,0,40,0);k.addColorStop(0,'rgba(255,170,60,0)');k.addColorStop(.5,'rgba(255,200,90,.75)');k.addColorStop(1,'rgba(255,170,60,0)');q.fillStyle=k;q.fillRect(-40,-38,80,52)}
 laBox(q,-w/2,-46,w,98,30,{r:7,ac:FF_AC});q.fillStyle='#6c7985';rr(-w/2+5,-68,w-10,78,4,q);q.fill();if(kind===0){q.fillStyle=h?'#ffcf6b':'#a3b0bc';rr(-3.4,-64,6.8,70,3,q);q.fill();if(h){q.fillStyle='#fffbe0';rr(-1.4,-62,2.8,66,1.4,q);q.fill()}}else{q.fillStyle=kind===1?'#c6d0d8':'#24323d';rr(-w/2+7,-60,w-14,62,3,q);q.fill()}mzEye(q,0,33,3.4,h?(kind===0?'#ffd98a':'#7fe9de'):'#90a0ae')}
/* one head of an edge roller: only the rim of the ribbon is touched */
const ffHeadQ=(q,s)=>{if(s>0){q.fillStyle=FF_SH;rr(-7,11,20,7,3,q);q.fill();laBox(q,-8,6,16,9,12,{r:4});q.fillStyle='#6c7985';q.fillRect(-2,-6,4,8)}else{laBox(q,-8,-22,16,9,12,{r:4});q.fillStyle='#6c7985';q.fillRect(-2,-15,4,10)}q.fillStyle='#4c5a66';circ(0,-5,7,q);q.fill();q.fillStyle='#d9e1e7';circ(-.6,-5.6,5.6,q);q.fill();q.fillStyle=FF_AC;circ(0,-5,2,q);q.fill()};
function ffWinderP(q,back){if(back){laBox(q,-20,-58,40,12,30,{r:5});return}q.fillStyle=FF_SH;rr(-19,49,46,12,6,q);q.fill();laBox(q,-21,42,42,12,24,{r:6,ac:FF_AC});q.fillStyle='#4c5a66';circ(0,18,8,q);q.fill();q.fillStyle='#eef2f5';circ(-.8,17.2,6,q);q.fill();q.fillStyle=FF_AC;circ(0,18,2,q);q.fill()}
neDrawStrip=function(){if(!B_('strip')||!inView(150,NEG.L.y,980))return;const L=NEG.L,y=L.y,ry=y-FF_RB,o=NE.strip,run=o.heat,hot=clamp((run-.25)/.5,0,1),on=o.r>.05,v=on?(RM?0:o.pos*4):0,er=B_('eroll'),nR=2+(er?4:0),nC=1+lv('coiler'),xe=L.coil0+(nC-1)*L.cdx,yb=y+54,part=(a,b,h,fn)=>{if(b>VX0-20&&a<VX1+20)lkTall(yb+2,[a,y-h,b,yb],fn)};
 ffControl(run,on);
 lkPut(laS('ffbed',L.mag0-24,y-66,L.coil0+L.cdx*3+66,yb+14,ffBedP),0,0);
 /* the glass itself, one shape from the oven to the last winder */
 laHC('ffrib'+(er?1:0)+nC,L.tun1-14,ry-44,xe+4,ry+50,hot,(q,h)=>ffRibP(q,h,er,xe));
 if(on&&!RM)for(let k=0;k<14;k++){const px=L.tun1+20+((k*97+v*5)%(xe-L.tun1-60)),h=ffHalf(px)-2,w=k%3?3:9;if(px<VX0-40||px>VX1+40)continue;g.fillStyle='rgba(255,255,255,.42)';g.beginPath();g.moveTo(px-h*.4,ry+h);g.lineTo(px-h*.4+w,ry+h);g.lineTo(px+h*.4+w,ry-h);g.lineTo(px+h*.4,ry-h);g.fill()}
 if(hot>.05){laLit(L.cas0+90,yb+8,210,26,'#ffb347',.4*hot);laLit(L.mel.x+20,yb+8,100,24,'#ffa640',.5*hot)}
 /* plates ride in from the hall above, over the corridor */
 {const yy=P5G.ew.stack.y,x0=P5G.ew.stack.x+26;SK.belt(g,x0-26,yy+34,x0-26,NEG.y0-2,14,T,{speed:on?30:0});SK.belt(g,x0-26,NEG.y0-8,L.mag0+4,NEG.y0-8,14,T,{trestle:true,speed:on?30:0,items:(q,LL,w3,tt)=>{if(!on)return;for(let i=0;i<4;i++){const p=((RM?i/4:tt*.5+i/4)%1)*LL;ffPane(q,p-9,-9,18,12,.8)}}});SK.belt(g,L.mag0+4,NEG.y0-8,L.mag0+4,y-30,14,T,{speed:on?30:0})}
 part(L.mag0,L.mag1,98,()=>{lkPut(laS('ffrack',L.mag0-6,y-104,L.mag1+8,yb+4,ffRackP),0,0);const n=Math.round(clamp(S.ne.mag/MAGCAP,0,1)*15),x=L.mag0+15,w=L.mag1-L.mag0-30;for(let i=0;i<n;i++){const Y=y-34+i*4.6;g.fillStyle=i%3?'rgba(120,206,194,.5)':'rgba(70,170,156,.55)';g.fillRect(x,Y-42,w,42);g.fillStyle='rgba(248,255,253,.95)';g.fillRect(x,Y-42,w,1.3);g.fillStyle='rgba(20,108,96,.65)';g.fillRect(x+w-1.4,Y-41,1.4,41)}
  if(n){g.fillStyle='rgba(255,255,255,.4)';const Y=y-34+(n-1)*4.6;g.beginPath();g.moveTo(x+12,Y-41);g.lineTo(x+24,Y-41);g.lineTo(x+10,Y);g.lineTo(x,Y);g.lineTo(x,Y-6);g.fill()}
  const a=RM||!on?0:Math.sin(T*2.2)*.7;robotArm(L.mag1-2,y-46,-1.9+a*.5,1.7-a*.6,24,20,'#e6ecf0','grip',on)});
 part(L.mel.x-50,L.tun1+2,142,()=>{const x=L.mel.x-50;laHC('ffov',x-6,y-150,L.tun1+16,yb+12,hot,ffOvenP);if(hot>.3&&on&&!RM){const u=(T*.35)%1;g.fillStyle='rgba(255,255,240,.55)';g.fillRect(x+18+u*(L.tun1-x-60),y+17,26,7)}});
 /* rollers at the two edges */
 {const heads=(x,i)=>{const h=ffHalf(x);if(!inView(x,ry,60))return;for(const s of[-1,1]){const Y=ry+s*h;lkPut(laS('ffh'+s,-12,-38,18,20,q=>ffHeadQ(q,s)),x,Y);const a=(v*.16+i)*1;g.strokeStyle='#4c5a66';g.lineWidth=1.6;g.beginPath();g.moveTo(x-Math.cos(a)*4.6,Y-5-Math.sin(a)*4.6);g.lineTo(x+Math.cos(a)*4.6,Y-5+Math.sin(a)*4.6);g.stroke()}};
  part(L.cas0,L.st1+10,70,()=>{[70,150,230].forEach((d,i)=>heads(L.cas0+d,i));for(let i=0;i<nR;i++)heads(lerp(L.st0,L.st1,i/(nR-1)),i)})}
 /* the second warm zone (thinning rolls) */
 for(const d of[122,202,282]){const x=L.st0+d;if(er)part(x-12,x+12,78,()=>laHC('ffsp0',-42,-82,42,62,hot,(q,h)=>ffSpanP(q,0,h),x,y));else if(inView(x,y,60))lkPut(laS('ffsp-',-20,26,20,58,q=>{q.strokeStyle='rgba(70,96,112,.55)';q.setLineDash([4,4]);q.lineWidth=1.6;rr(-12,30,24,10,4,q);q.stroke()}),x,y)}
 /* annealing under a long glass vault, then the laser trimmers and the camera */
 part(L.cool0,L.cool1-60,96,()=>lkPut(laS('ffann',L.cool0-10,y-108,L.cool1-44,yb+12,q=>{const x0=L.cool0,w=L.cool1-60-x0,t=y-96,b=y+40;q.fillStyle='rgba(38,52,70,.26)';rr(x0+4,yb-6,w+6,14,7,q);q.fill();const k=q.createLinearGradient(0,t,0,b);k.addColorStop(0,'rgba(236,252,255,.62)');k.addColorStop(.2,'rgba(170,226,240,.24)');k.addColorStop(.55,'rgba(214,244,250,.16)');k.addColorStop(1,'rgba(120,186,204,.42)');q.fillStyle=k;rr(x0,t,w,b-t,16,q);q.fill();
   q.fillStyle='rgba(255,255,255,.5)';rr(x0+10,t+9,w-20,4,2,q);q.fill();q.fillStyle='rgba(255,255,255,.22)';for(let a=x0+26;a<x0+w-30;a+=88){q.beginPath();q.moveTo(a+26,t+16);q.lineTo(a+44,t+16);q.lineTo(a+18,b-8);q.lineTo(a,b-8);q.fill()}
   for(let i=0;i<=5;i++){const a=x0+4+i*(w-8)/5;q.fillStyle='rgba(38,60,76,.25)';rr(a+1,t+5,6,b-t-4,3,q);q.fill();q.fillStyle=mzLG(q,a-3,a+3,MZW);rr(a-3,t,6,b-t+6,3,q);q.fill()}laBox(q,x0-4,y+40,w+8,14,8,{r:5,ac:FF_AC});q.fillStyle=mzLG(q,x0,x0+w,MZW);rr(x0-2,t-3,w+4,6,3,q);q.fill()}),0,0));
 {const a=L.cool1-32,b=L.cool1+6;part(a-12,a+12,78,()=>{laHC('ffsp1',-42,-82,42,62,on?1:0,(q,h)=>ffSpanP(q,1,h),a,y);if(on){g.fillStyle='rgba(255,70,100,.95)';for(const s of[-1,1])g.fillRect(a+11,ry+s*25-1,9,2);if(!RM)for(const s of[-1,1])glowC(a+18,ry+s*25,8,'#ff6a8a',.6)}});part(b-12,b+12,78,()=>{laHC('ffsp2',-42,-82,42,62,on?1:0,(q,h)=>ffSpanP(q,2,h),b,y);if(on){g.fillStyle='rgba(120,255,240,.75)';g.fillRect(b+11,ry-24,2.4,48);const u=RM?.5:.5+.5*Math.sin(T*3);g.fillStyle='#fff';g.fillRect(b+10.4,ry-24+u*42,3.6,6)}})}
 /* winders: each with its own small roll of white film */
 part(L.coil0-24,L.coil0+L.cdx*3+24,100,()=>{for(let i=0;i<4;i++){const x=L.coil0+i*L.cdx;if(i>=nC){lkPut(laS('ffwn',-24,20,24,60,q=>{q.strokeStyle='rgba(70,96,112,.55)';q.setLineDash([4,4]);q.lineWidth=1.6;rr(-19,30,38,12,5,q);q.stroke()}),x,y);continue}
  const u=on&&!RM?(T*.25+i*.27)%1:.7,r=12+8*u;lkPut(laS('ffwb',-24,-94,24,-40,q=>ffWinderP(q,1)),x,y);lkPut(laS('ffwf',-16,-98,16,-46,q=>{const k=q.createLinearGradient(-8,0,8,0);k.addColorStop(0,'#e9e2d2');k.addColorStop(.3,'#ffffff');k.addColorStop(1,'#b5ab96');q.fillStyle=k;rr(-9,-94,18,40,8,q);q.fill();ffEl(q,0,-60,8,7,'#fbf7ee');ffEl(q,0,-60,2.6,2.4,'#6c7985')}),x,y);
  ffRoll(x,y+18-4,r,52);const a=RM?0:v*.12+i;g.strokeStyle='rgba(20,96,88,.8)';g.lineWidth=1.6;g.beginPath();g.arc(x,y+14,r*.7,a,a+1.5);g.stroke();lkPut(laS('ffwa',-26,4,32,64,q=>ffWinderP(q,0)),x,y)}});
 /* full rolls ride down to the edge of the works */
 {const x=L.chute;SK.belt(g,L.coil0+L.cdx*3+46,y,x+8,y,18,T,{speed:on?24:0});SK.belt(g,x,y-4,x,NEG.edge-14,18,T,{speed:on?24:0})}
 for(const c of o.coils){const p=nePath(c);if(p.y>=NEG.edge-1&&p.x>L.chute+10||p.x<L.coil0+L.cdx*3+40)continue;neCoil(p.x,p.y,1)}};
/* the control room beside the line: a glasshouse with three desks and a hologram of the roll that is winding */
function ffControl(run,on){const c=NEG.ctl,w=c.x1-c.x0,H=58,yf=c.y1-H;if(!inView((c.x0+c.x1)/2,(c.y0+c.y1)/2-20,270))return;lkTall(c.y1+1,[c.x0,c.y0-H,c.x1,c.y1],()=>{
 lkPut(laS('ffctl',c.x0-8,c.y0-H-10,c.x1+22,c.y1+16,q=>{q.fillStyle=FF_SH;rr(c.x0+5,c.y1-14,w+9,26,13,q);q.fill();laBox(q,c.x0,c.y0-4,w,c.y1-c.y0+4,8,{r:18,ac:FF_AC});
   /* inside: back wall with big pictures of the line, wooden floor, desks */const k=q.createLinearGradient(0,c.y0-H+8,0,c.y0+20);k.addColorStop(0,'#c5d8e0');k.addColorStop(1,'#a3bbc6');q.fillStyle=k;rr(c.x0+8,c.y0-H+6,w-16,84,10,q);q.fill();q.fillStyle='#d9c29c';q.fillRect(c.x0+8,c.y0+26,w-16,96);q.fillStyle='rgba(120,84,44,.16)';for(let i=0;i<8;i++)q.fillRect(c.x0+8,c.y0+30+i*12,w-16,1);laGl(q,c.x0+26,c.y0-34,190,44,5,['#1d3a48','#17303c','#112530'],1);
   for(let i=0;i<3;i++){const x=c.x0+34+i*66;q.fillStyle='rgba(60,40,20,.25)';rr(x+3,c.y0+92,52,12,5,q);q.fill();laBox(q,x,c.y0+74,50,16,12,{r:4});laGl(q,x+8,c.y0+48,34,17,3,['#24404e','#1b3440','#152a34'],1)}
   ffEl(q,c.x1-66,c.y0+88,36,13,'rgba(60,40,20,.25)');mzCyl(q,c.x1-68,c.y0+82,32,14,MZW,.36);ffEl(q,c.x1-68,c.y0+68,26,8.6,'#17303c')}),0,0);
 g.strokeStyle='#5ff0e0';g.lineWidth=1.3;for(let i=0;i<3;i++){const x=c.x0+34+i*66;g.beginPath();for(let k=0;k<8;k++)g.lineTo(x+10+k*4.2,c.y0+56.5+Math.sin((RM||!on?0:T*2)+k+i)*4*run);g.stroke()}
 {const x=c.x1-68,Y=c.y0+54;g.fillStyle='rgba(110,240,226,.16)';g.beginPath();g.moveTo(x-18,Y+14);g.lineTo(x+18,Y+14);g.lineTo(x+26,Y-30);g.lineTo(x-26,Y-30);g.fill();g.save();g.globalAlpha*=.8;ffRoll(x,Y-8,13,18);g.restore();const a=RM||!on?0:T*3;g.strokeStyle='#9ffcf0';g.lineWidth=1.4;g.beginPath();g.arc(x,Y-8,9,a,a+2);g.stroke();
  /* the line itself as a small light picture on the wall */g.strokeStyle='rgba(120,240,226,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(c.x0+36,c.y0-18);g.lineTo(c.x0+90,c.y0-18);g.lineTo(c.x0+120,c.y0-14);g.lineTo(c.x0+200,c.y0-14);g.moveTo(c.x0+36,c.y0-4);g.lineTo(c.x0+90,c.y0-4);g.lineTo(c.x0+120,c.y0-8);g.lineTo(c.x0+200,c.y0-8);g.stroke();if(on)g.fillStyle='#ffb347',g.fillRect(c.x0+60,c.y0-16,34,10)}
 /* the glass: roof with white ribs, front with glints */
 lkPut(laS('ffctg',c.x0-8,c.y0-H-10,c.x1+22,c.y1+16,q=>{const t=c.y0-H,k=q.createLinearGradient(0,t,0,yf);k.addColorStop(0,'rgba(246,254,255,.7)');k.addColorStop(.3,'rgba(190,232,242,.3)');k.addColorStop(1,'rgba(150,212,228,.22)');q.fillStyle=k;rr(c.x0+2,t,w-4,yf-t+4,16,q);q.fill();const f=q.createLinearGradient(0,yf,0,c.y1);f.addColorStop(0,'rgba(200,238,246,.3)');f.addColorStop(1,'rgba(120,190,208,.26)');q.fillStyle=f;q.fillRect(c.x0+4,yf,w-8,H-9);
   q.fillStyle='rgba(255,255,255,.26)';for(const a of[46,138,232]){q.beginPath();q.moveTo(c.x0+a+30,t+6);q.lineTo(c.x0+a+54,t+6);q.lineTo(c.x0+a-18,yf);q.lineTo(c.x0+a-42,yf);q.fill();q.beginPath();q.moveTo(c.x0+a+10,yf+3);q.lineTo(c.x0+a+26,yf+3);q.lineTo(c.x0+a+8,c.y1-10);q.lineTo(c.x0+a-8,c.y1-10);q.fill()}
   for(let i=0;i<=5;i++){const a=c.x0+5+i*(w-10)/5;q.fillStyle=mzLG(q,a-2.6,a+2.6,MZW);rr(a-2.6,t+(i%5?0:8),5.2,c.y1-t-9-(i%5?0:8),2.4,q);q.fill()}q.fillStyle=mzLG(q,c.x0,c.x1,MZW);rr(c.x0,yf-4,w,7,3,q);q.fill();q.fillStyle=FF_AC;q.fillRect(c.x0+4,yf+1.6,w-8,1.8);q.fillStyle='#fff';rr(c.x0+12,t-3,w-24,6,3,q);q.fill()}),0,0)})}
/* one roll on its cradle */
neCoil=function(x,y,s){lkPut(laS('ffcoil',-18,-28,22,20,q=>{q.fillStyle=FF_SH;rr(-11,6,28,9,4,q);q.fill();laBox(q,-13,-2,26,13,5,{r:3});q.save();q.translate(0,-2);ffRollQ(q,10,14);q.restore()}),x,y)};
/* rolls travel on electric carts along the edge of the works: to the harbour (era 11) or up into the terminal (era 12+) */
nePath=function(c){const L=NEG.L,ch=L.chute,e=NEG.edge-6,t=c.t,mg=B_('mag');
 if(t<.8)return{x:lerp(c.x,ch,ease(t/.8)),y:L.y};if(t<1.6)return{x:ch,y:lerp(L.y,NEG.edge,ease((t-.8)/.8))};
 const v=mg?420:320,end=mg?NEG.hall.x0+40:WW+900,x=ch+(t-1.6)*v;if(x<end)return{x,y:NEG.edge,done:false};if(!mg)return{x:end,y:NEG.edge,done:true};
 const yy=NEG.edge-(x-end);return{x:end,y:max(NEG.hall.y1,yy),up:1,done:yy<=NEG.hall.y1}};
/* a smooth pale road with a kerb and dashes of light set in it */
function ffRoad(x0,x1,y,h){g.fillStyle='#8796a2';g.fillRect(x0,y-h,x1-x0,2*h+3);g.fillStyle='#a9b7c1';g.fillRect(x0,y-h+2,x1-x0,2*h-3);g.fillStyle='#f4f7f9';g.fillRect(x0,y-h,x1-x0,2.4);g.fillRect(x0,y+h-1.6,x1-x0,2.4);g.fillStyle='rgba(38,52,70,.18)';g.fillRect(x0,y-h+2.4,x1-x0,2.4);g.fillStyle='rgba(224,255,250,.9)';for(let x=Math.ceil(x0/36)*36;x<x1-14;x+=36)g.fillRect(x,y-1,16,2)}
neDrawTrack=function(){if(!B_('strip'))return;const e=NEG.edge,x0=NEG.L.chute-20,mg=B_('mag'),x1=mg?NEG.hall.x0+54:QX+20;if(!mg)ffSpan(QX-40,e,0);if(!inView((x0+x1)/2,e,(x1-x0)/2+140)&&(mg||VX1<QX-200))return;
 const a=max(VX0,x0),b=min(VX1,x1);if(b>a)ffRoad(a,b,e,12);
 if(mg&&inView(NEG.hall.x0+40,(NEG.hall.y1+e)/2,120)){const x=NEG.hall.x0+40,y=NEG.hall.y1;g.fillStyle='#f4f7f9';g.fillRect(x-16,y,32,e-y-10);g.fillStyle='#a9b7c1';g.fillRect(x-14,y,28,e-y+2);g.fillStyle='rgba(224,255,250,.9)';for(let k=y+6;k<e-10;k+=24)g.fillRect(x-1,k,2,12)}
 for(const c of NE.strip.coils){const p=nePath(c);if(!p.up&&(p.y<e-1||p.x<=NEG.L.chute+10)||!inView(p.x,p.y,40))continue;ffCart(p.x,p.y,p.up)}if(!mg)ffSpan(QX-40,e,1)};
/* era 11: from the shore the rolls' road is a bridge, the same kind as the terminal's later one (f: 0 deck and piers, 1 the front parapet) */
function ffSpan(x0,e,f){const E=WW+1400;if(!inView((x0+E)/2,e,(E-x0)/2+130))return;g.save();g.beginPath();g.rect(x0,e-140,E-x0,270);g.clip();for(let x=x0;x<E;x+=260)if(x<VX1+10&&x+260>VX0-10)lkPut(laS('ffbr'+f,0,-122,260,102,q=>ffBridgeP(q,f)),x,e);g.restore()}

/* ===== era 12: the freight terminal ===== */
/* trucks leave at road speed and keep their distance (the engine sent pods at tube speed) */
nePod=function(k){if(NE.pods.length>=24)return;let x=NEG.hall.x1-40;for(const p of NE.pods)x=min(x,p.x-116);NE.pods.push({x,v:240,k})};
/* 260 of the bridge: its shadow and piers in the water, the deck, and (front) the glass parapet with stays from a white mast */
function ffBridgeP(q,front){if(!front){q.fillStyle='rgba(6,40,66,.3)';q.fillRect(0,40,260,30);for(const x of[130]){ffEl(q,x+6,92,30,8,'rgba(6,40,66,.35)');ffEl(q,x,88,25,8,'rgba(225,246,252,.5)');mzCyl(q,x,86,13,56,MZW,.4);q.fillStyle='rgba(38,60,80,.4)';q.fillRect(x-13,34,26,12)}
  q.fillStyle='#8796a2';q.fillRect(0,-22,260,44);q.fillStyle='#a9b7c1';q.fillRect(0,-19,260,38);q.fillStyle='#f4f7f9';q.fillRect(0,-24,260,4);q.fillStyle='rgba(38,52,70,.2)';q.fillRect(0,-20,260,3);q.fillStyle='rgba(224,255,250,.9)';for(let x=6;x<260;x+=43.33)q.fillRect(x,-1,20,2);q.fillStyle='rgba(190,238,246,.35)';q.fillRect(0,-36,260,13);q.fillStyle='rgba(255,255,255,.95)';q.fillRect(0,-37,260,1.8);for(let x=0;x<260;x+=26)q.fillRect(x,-37,1.8,14)}
 else{const k=q.createLinearGradient(0,20,0,42);k.addColorStop(0,'#ffffff');k.addColorStop(.25,'#dfe6ec');k.addColorStop(1,'#8d99a6');q.fillStyle=k;q.fillRect(0,20,260,21);q.fillStyle=FF_AC;q.fillRect(0,31,260,2.4);q.fillStyle='rgba(60,76,94,.25)';for(let x=0;x<260;x+=65)q.fillRect(x,22,1.2,18);q.fillStyle='rgba(190,238,246,.24)';q.fillRect(0,8,260,12);q.fillStyle='rgba(255,255,255,.95)';q.fillRect(0,7,260,1.6);for(let x=0;x<260;x+=26)q.fillRect(x,8,1.6,12);
  q.strokeStyle='rgba(244,248,251,.9)';q.lineWidth=1.3;q.beginPath();for(const d of[28,56,84,112])for(const s of[-1,1]){q.moveTo(130,-104+d*.28);q.lineTo(130+s*d,22)}q.stroke();q.fillStyle=mzLG(q,124,136,MZW);q.beginPath();q.moveTo(123,24);q.lineTo(127,-112);q.quadraticCurveTo(130,-118,133,-112);q.lineTo(137,24);q.fill();q.fillStyle=FF_AC;q.fillRect(126.6,-102,6.8,2.4)}}
function ffBridge(){const E=WW+1400;/* the bridge goes on over the sea, out of the picture */const h=NEG.hall,e=NEG.etube,x0=h.x1-6;if(!inView((x0+E)/2,e,(E-x0)/2+130))return;const tile=f=>{for(let x=x0;x<E;x+=260)if(x<VX1+10&&x+260>VX0-10)lkPut(laS('ffbr'+f,0,-122,260,102,q=>ffBridgeP(q,f)),x,e)};g.save();g.beginPath();g.rect(x0,e-140,E-x0,270);g.clip();tile(0);for(const p of NE.pods)if(p.x>x0-60&&p.x<VX1+60&&p.x>VX0-60)ffTruck(p.x,e,6,p.k?2:floor(p.x/997+p.v)%2);tile(1);g.restore()}
function ffHallP(q){const h=NEG.hall,e=NEG.etube,W=h.x1-h.x0,x0=h.x0+66,w=W-84,f=h.y0+98;q.fillStyle=FF_SH;rr(h.x0+5,h.y1-12,W+8,24,12,q);q.fill();laBox(q,h.x0,h.y0-6,W,h.y1-h.y0+6,7,{r:16,ac:FF_AC});
 /* the lane through the hall, and the way in from the south */q.fillStyle='#f4f7f9';q.fillRect(h.x0+22,e-26,W-22,52);q.fillRect(h.x0+22,e,36,h.y1-e-6);q.fillStyle='#a9b7c1';q.fillRect(h.x0+25,e-23.6,W-25,47);q.fillRect(h.x0+25,e,30,h.y1-e-4);q.fillStyle='rgba(224,255,250,.9)';for(let x=h.x0+62;x<h.x1-10;x+=36)q.fillRect(x,e-1,18,2);for(let y=e+34;y<h.y1-14;y+=24)q.fillRect(h.x0+39,y,2,12);
 /* charging places: glass tiles that collect light, set in the floor */for(let i=0;i<4;i++){const x=h.x0+110+i*110;q.fillStyle='#7c8d9b';rr(x-52,e+38,100,56,8,q);q.fill();const k=q.createLinearGradient(x-50,e+38,x+48,e+92);k.addColorStop(0,'#4f8fae');k.addColorStop(.5,'#2f6684');k.addColorStop(1,'#234d68');q.fillStyle=k;rr(x-50,e+39.4,96,52,7,q);q.fill();q.strokeStyle='rgba(180,232,246,.35)';q.lineWidth=1;q.beginPath();for(let a=1;a<4;a++){q.moveTo(x-50+a*24,e+41);q.lineTo(x-50+a*24,e+90)}q.moveTo(x-48,e+65);q.lineTo(x+44,e+65);q.stroke();q.fillStyle='rgba(255,255,255,.14)';q.beginPath();q.moveTo(x-40,e+40);q.lineTo(x-14,e+40);q.lineTo(x-38,e+91);q.lineTo(x-50,e+91);q.lineTo(x-50,e+60);q.fill()}
 /* the store: a white house with four open doors on the lane, skylights on its roof */q.fillStyle='rgba(38,52,70,.3)';rr(x0+3,f-3,w+8,12,5,q);q.fill();laBox(q,x0,h.y0+6,w,f-h.y0-6,60,{r:10,ac:FF_AC});for(let i=0;i<4;i++){const a=x0+14+i*(w-14)/4,b=(w-14)/4-14;q.fillStyle='#8b98a4';rr(a-2,h.y0-46,b+4,34,5,q);q.fill();const k=q.createLinearGradient(a,h.y0-44,a+b,h.y0-14);k.addColorStop(0,'#dff6fb');k.addColorStop(.45,'#8fc8da');k.addColorStop(1,'#5b9db6');q.fillStyle=k;rr(a,h.y0-44,b,30,4,q);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.beginPath();q.moveTo(a+20,h.y0-44);q.lineTo(a+36,h.y0-44);q.lineTo(a+20,h.y0-14);q.lineTo(a+4,h.y0-14);q.fill();
  /* a door: warm light, goods on two shelves */const X=a+8,wd=b-16;q.fillStyle='#6c7985';rr(X-4,f-50,wd+8,44,4,q);q.fill();const m=q.createLinearGradient(0,f-48,0,f-8);m.addColorStop(0,'#fff4d6');m.addColorStop(1,'#d9b98a');q.fillStyle=m;q.fillRect(X,f-46,wd,38);const n=floor((wd-6)/8.6);ffGoods(q,X+4,f-28,n,i);ffGoods(q,X+4,f-9,n,i);q.fillStyle='#8a6a44';q.fillRect(X,f-28,wd,1.8);q.fillStyle='rgba(60,40,20,.22)';q.fillRect(X,f-46,wd,4);q.fillStyle='#e4e9ee';rr(X-6,f-8,wd+12,6,2,q);q.fill()}}
/* the roof over lane and charging places: slim white ribs and panes thin enough to look through */
function ffHallRoofP(q){const h=NEG.hall,W=h.x1-h.x0,x0=h.x0+60,w=W-74,a=h.y0+42,b=h.y1-32,yb=h.y1-6;const k=q.createLinearGradient(0,a,0,b);k.addColorStop(0,'rgba(220,246,252,.12)');k.addColorStop(1,'rgba(190,236,246,.2)');q.fillStyle=k;q.fillRect(x0,a,w,b-a);q.fillStyle='rgba(255,255,255,.17)';for(let i=0;i<4;i++){const x=x0+i*w/4+70;q.beginPath();q.moveTo(x+26,a);q.lineTo(x+44,a);q.lineTo(x-12,b);q.lineTo(x-30,b);q.fill()}
 for(let i=0;i<=4;i++){const x=x0+3+i*(w-6)/4;q.fillStyle='rgba(38,52,70,.16)';q.fillRect(x+4,a+4,4,b-a);q.fillStyle=mzLG(q,x-3,x+3,MZW);rr(x-3,a-2,6,b-a+6,3,q);q.fill();q.fillStyle=mzLG(q,x-3.5,x+3.5,MZG);rr(x-3.5,b,7,yb-b,3,q);q.fill();ffEl(q,x,yb,7,3,'#8d99a6')}q.fillStyle='#fff';rr(x0-3,b-3,w+6,7,3,q);q.fill();q.fillStyle=FF_AC;q.fillRect(x0,b+2,w,2)}
neDrawMag=function(){if(!B_('mag'))return;const h=NEG.hall,e=NEG.etube;ffBridge();if(!inView((h.x0+h.x1)/2,(h.y0+h.y1)/2-20,360))return;
 lkTall(h.y1-1,[h.x0+66,h.y0-54,h.x1-18,h.y1],()=>{lkPut(laS('ffhall',h.x0-4,h.y0-60,h.x1+18,h.y1+16,ffHallP),0,0);
  /* trucks at the doors fill up with the sales truck's loads, a robot arm at each */
  const away=VEH.mag.drive>0,ld=away?0:VEH.mag.load;if(ld>ffLd.v+1e-6)ffLd.t=T;ffLd.v=ld;for(let i=0;i<3;i++){const bx=h.x0+134+i*132,n=clamp(ld-i*10,0,10),busy=n>0&&n<10&&T-ffLd.t<4,a=busy&&!RM?Math.sin(T*2.4+i):.3;robotArm(bx+56,e-34,2.5+a*.35,-1.2-a*.3,22,18,'#e6ecf0','grip',busy);ffTruck(bx,e,Math.round(n*.6),i%2)}
  /* trucks that already drive out under the roof */for(const p of NE.pods)if(p.x<h.x1+40)ffTruck(p.x,e,6,p.k?2:floor(p.x/997+p.v)%2);
  /* two more trucks on charge */for(const i of[0,2]){const x=h.x0+110+i*110;ffTruck(x-4,e+62,0,0);lkPut(laS('ffch',-14,-44,44,14,q=>{q.fillStyle=FF_SH;rr(28,-3,16,8,3,q);q.fill();laBox(q,27,-6,12,8,30,{r:4});q.fillStyle='#17303c';rr(29.4,-30,7,9,2,q);q.fill();eaHose(q,33,-14,16,4,-6,-10,2.4,FF_AC)}),x+22,e+80);g.fillStyle='#3ddc97';circ(x+55,e+54,2.4);g.fill()}
  lkPut(laS('ffroof',h.x0+50,h.y0+34,h.x1+4,h.y1+4,ffHallRoofP),0,0)})};

/* glows */
neGlow=function(){if(!NE_ON||!bandOn())return;const L=NEG.L;
 if(B_('strip')&&NE.strip.heat>.3&&inView(L.mel.x+100,L.y,600)){const k=NE.strip.heat;glowC(L.mel.x+18,L.y+18,95,'#ffb347',.26*k);glowC(L.cas0+90,L.y-FF_RB,130,'#ffb36b',.16*k);if(B_('eroll'))glowC(L.st0+200,L.y-FF_RB,110,'#ffb36b',.12*k)}};

/* cast shadows (5o_depth): the ribbon line, its control room, the terminal */
DPG.push(A=>{if(!FUT()||!NE_ON)return;const L=NEG.L,b=L.y+54;
 if(B_('strip')){A(dpBox(L.mag0-16,L.y-50,L.coil0+L.cdx*3+48-L.mag0+16,104,14));A(dpBox(L.mag0,L.y-34,80,78,96));A(dpBox(L.mel.x-50,L.y-34,L.tun1-L.mel.x+50,86,92));A(dpBox(L.cool0,L.y-30,L.cool1-60-L.cool0,80,58));for(const x of B_('eroll')?[L.st0+122,L.st0+202,L.st0+282,L.cool1-32,L.cool1+6]:[L.cool1-32,L.cool1+6])A(dpBox(x-11,L.y-34,22,86,50));for(let i=0;i<=lv('coiler');i++)A(dpBox(L.coil0+i*L.cdx-18,L.y-30,36,80,48));const c=NEG.ctl;A(dpBox(c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,72))}
 if(B_('mag')){const h=NEG.hall;A(dpBox(h.x0,h.y0,h.x1-h.x0,h.y1-h.y0,10));A(dpBox(h.x0+66,h.y0+6,h.x1-h.x0-84,92,96))}});

/* sound: the engine lets the rolling stands thump; glass rollers are silent */
{const X0=ambNE;ambNE=function(put,c){AMB.ev.st=T;return X0(put,c)}}

const ffLd={v:0,t:-9};/* when the terminal's truck last got a load: the arms rest otherwise */
/* ===== the figures in the menu, from era 1 on: what a glassworks counts ===== */
function ffStats(){const st=S.st,m=floor((st.play||0)/60),pd=st.prod||{},K=(k,v)=>k+': <b>'+v+'</b>',on=k=>prodOn(k)&&pd[k]>0,o=[];
 o.push(K('Playing time',m>=60?t_('{0} t {1} min',floor(m/60),m%60):m+' min'),K(era()>10?'Stage':'Furnace',year()+' · '+t_(E_().n)),K('Melts',fmt(S.heats||0))+(st.steelT>0?' · '+K('Glass made',tons(st.steelT)):''));if(st.scrap>0)o.push(K('Cullet melted',fmt(st.scrap)+' t'));
 const it=PRK.filter(k=>k!=='pig'&&on(k)).map(k=>K(t_(PR[k].n),fmt(pd[k])));for(const k of['scoil'])if(pd[k]>0)it.push(K(t_(PR[k].n),fmt(pd[k])));if(it.length)o.push(it.join(' · '));
 if(lv('pass')&&AUTO())o.push(K('Green price','×'+dsep(greenK().toFixed(2))));if(st.ord)o.push(K('Orders delivered',st.ord));
 o.push(K('Sold',fmt(st.sold||0))+' · '+K('Income',kr(S.rate*60,'/min')),K('Earned in total',kr(S.life)),K('Campaigns finished',S.pres.n)+' · '+K('Expertise',S.pres.pts)+' (×'+L1(1+PRES_K*S.pres.pts)+')'+ctStats());return o.join('<br>')}
{const X0=syncMenu;syncMenu=function(...a){const r=X0(...a);if(!G0()&&!NO_())try{$('stats').innerHTML=ffStats()}catch(e){}return r}}
