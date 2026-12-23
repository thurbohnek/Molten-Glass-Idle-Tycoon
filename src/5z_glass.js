/* ---------- Molten Glass: the glass layer over the Molten Mill engine (GLASS-PLAN.md) ----------
   The engine, the tables and the Norwegian dictionary keys are kept as they were. This file (loaded after 5b_info.js, before the
   money and main files) puts the glassworks on top:
     · English texts: EN values for the dictionary keys, IX (tap-to-explain) texts, the route-choice options;
     · drawings: the pot furnace, the mixing room, sand dryers, batch carts, soda ash, cullet, sand, bagged batch, bottles, the glass cone, the lehr.
   Done so far: era 0 (the pot furnace) and everything seen before the first build. The later eras still show the steel content
   until they are converted, era by era. Later blocks in this file override earlier ones; words true in one era only are in ERATXT. */

/* ===== texts: era 0 and the general ones ===== */
Object.assign(EN,{
 /* start card, phases, the works */
 '{0}. Du overtar et lite jernverk: en koksmasovn og en Bessemer-konverter.':'{0}. You take over a small glassworks: a mixing room and a pot furnace in a brick glass cone, where the glassblowers gather the glass on their pipes.',
 'Bær malm og skrap, stå på rutene for å kjøpe oppgraderinger og ansette hjelpere.':'Carry sand and cullet, stand on the pads to buy upgrades and hire helpers.',
 'Bygg verket ut gjennom over to hundre år med stålproduksjon – fra 1880 til Månen og asteroidene.':'Grow the works through more than two centuries of glassmaking – from the glassblower’s pipe to fibre optics, screen glass and space.',
 'fase§Masovn og Bessemer':'Batch & Pot Furnace','Masovn og Bessemer':'Mixing room & pot furnace','Fase 1: Masovn og Bessemer-konverter':'Phase 1: Mixing room and pot furnace',
 'Verksnivå {0}! Bonus +{1}':'Works level {0}! Bonus +{1}',
 'Mens du var borte tjente verket <b>{0}</b>.<br>Se en kort video for å doble det?':'While you were away the glassworks earned <b>{0}</b>.<br>Watch a short video to double it?',
 'Charger':'Melts','Stål støpt':'Glass made','Verk nr. {0}':'Glassworks no. {0}','Ditt stålverk':'Your glassworks',
 'Nytt verk':'New Works','Nytt verk! Inntekt ×{0}':'New Works! Income ×{0}','Startbonus fra forrige verk: +{0}':'Starting bonus from your previous works: +{0}',
 'Nytt verk! Nå starter du helt fra malmen: masovn, torpedovogner og Bessemer-konverter.':'New Works! You start again from the sand: mixing room, barrows and a pot furnace.',
 'Start et nytt verk og få <b>+{0} ekspertise</b>: all inntekt blir ×{1}.':'Start a new works and get <b>+{0} expertise</b>: all income becomes ×{1}.',
 'Tjen {0} totalt for å starte et nytt verk.':'Earn {0} in total to start a new works.',
 'Mål: <span>Nytt verk</span> er klart':'Goal: <span>New Works</span> is ready','Mål: tjen {0} → <span>Nytt verk</span>':'Goal: earn {0} → <span>New Works</span>',
 'Start nytt verk?':'Start a New Works?','Start nytt verk':'Start New Works',
 'Du bygger et nytt stålverk fra bunnen. Du får <b>+{0} ekspertise</b> – all inntekt blir <b>×{1}</b> for alltid.<br>Penger, stasjoner og oppgraderinger nullstilles.':'You build a new glassworks from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.',
 'Du trenger mer inntekt i dette verket. Tjen <b>{0}</b> totalt for første ekspertisepoeng.':'You need more income in this works. Earn <b>{0}</b> in total for your first expertise point.',
 'Molten Mill spillområde. Dra eller bruk piltaster for å gå. Gå på rutene for å kjøpe. Trykk på ting for en forklaring.':'Molten Glass play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.',
 'Oppgrader ovnen for å lage mer stål.':'Upgrade the furnace to make more glass.','Flytende stål':'Liquid glass','{0} t/min stål':'{0} t/min of glass',
 /* zones */
 'FORSYNING · RÅJERN':'SUPPLY · BATCH','RÅJERNSVERK':'BATCH YARD','MASOVN':'MIXING ROOM','SKRAPPLASS':'CULLET YARD','SMELTEVERK':'FURNACE HALL','STÅLVERK':'FURNACE HALL',
 'BLOKKSTØPING':'LEHR','ØSEOVN':'FINISHING','SM-OVN':'TANK FURNACE','BESSEMER':'POT FURNACE',
 'Stålverk':'Furnace hall','Koksmasovn':'Mixing room','Bessemer-konverter':'Pot furnace','Siemens-Martin-ovn':'Regenerative tank furnace','SM-ovn':'Tank furnace','Øseovn':'Finishing shop',
 /* the mixing room (sand + soda ash + limestone → batch) */
 'MALM':'SAND','SKIP':'SKIP','KOKS KJØPES INN':'SODA ASH IS BOUGHT IN','KALDBLÅST':'NO DRYER','RÅJERN':'BATCH','RÅJERN?':'BATCH?',
 'malm':'sand','koks':'soda ash','cowpere':'sand dryers','Råjern':'Batch','Masseljern':'Bagged batch','masseljern':'bagged batch','Malmlager':'Sand pit',
 'Koksverk':'Soda store','Cowpere':'Sand dryers','Sinterverk':'Sand washer','Pelletverk':'Batch mixer','{0} → {1} % jern':'{0} → {1}% glass',
 'Større masovn':'Bigger mixing room','Malmtilførsel':'Sand carts','Malmkran':'Sand crane','Større skip':'Bigger skip','Malmhjelper':'Sand helper',
 'Større torpedovogn':'Bigger batch cart','Ekstra torpedovogn':'Extra batch cart','Torpedovogner':'Batch carts','+{0} % råjern':'+{0}% batch','+{0} % malm':'+{0}% sand',
 'skipet':'the skip','Hent {0} fra malmlageret':'Fetch {0} from the sand pit','Hent malm i <span>malmlageret</span>':'Fetch sand from the <span>sand pit</span>',
 'Legg malmen i <span>skipet</span> – den går opp i masovnen':'Put the sand in the <span>skip</span> – it is hoisted up into the mixing room',
 'Venter på <span>råjern</span> fra masovnen ({0} t klart)':'Waiting for <span>batch</span> from the mixing room ({0} t ready)',
 '{0} t/min råjern':'{0} t/min batch','råjern {0} t':'batch {0} t','Venter på råjern':'Waiting for batch','Venter på torpedovogn':'Waiting for a batch cart',
 'Torpedovogna kommer':'The batch cart is on its way','Overskudd støpes til masseljern':'Surplus batch is bagged','Råjern → stålverket':'Batch → furnace hall',
 'Masovnen mangler malm':'The mixing room is out of sand','Venter på malm':'Waiting for sand','Flaskehals: masovnen':'Bottleneck: the mixing room','Flaskehals: malm til ovnen':'Bottleneck: sand to the mixing room',
 /* the cullet yard */
 'SKRAP':'CULLET','SKRAPHAUG 2':'CULLET HEAP 2','skrap':'cullet','skrapkassa':'cullet box','Legg skrapet i <span>{0}</span>':'Put the cullet in the <span>{0}</span>',
 'Hent {0} fra skraphaugen':'Fetch {0} from the cullet heap','Skrapkassa er full (litt kjøleskrap)':'Cullet box full – little cullet needed',
 'Skraptilførsel':'Cullet deliveries','Skrapkran':'Cullet crane','Større skrapkasse':'Bigger cullet box','Skraphaug 2':'Cullet heap 2','Skraphjelper':'Cullet helper','+{0} % skrap':'+{0}% cullet',
 /* the furnace hall: melt → fine → gather */
 'Konverteren tippes: skrap og <span>råjern</span> chargeres':'The pots are filled: <span>batch</span> and cullet are shovelled in',
 'Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The batch melts in the pots … <span>{0} °C</span>',
 'Blåser':'Melting','blåser {0} %':'melting {0}%','BLÅSER':'MELTING','s blåsing':'s melt','Sterkere blåsemaskin':'Stronger draught','Større konverter':'Bigger pots',
 'Prøvetaking …':'Fining …','PRØVE':'FINING',
 '1625 °C – KLAR!':'1450 °C – READY!','TAPP':'GATHER','Klar for tapping! Gå på TAPP':'Ready to gather! Step on GATHER','Gå på <span>TAPP</span> for å tappe ovnen':'Step on <span>GATHER</span> to take the glass out',
 'Klar – gå på TAPP':'Ready – step on GATHER','Ovnen er klar – gå på TAPP':'The furnace is ready – step on GATHER',
 'Tapper snart':'Gathering soon','tapper snart':'gathering soon','Tapper stål i øsa!':'Bottles onto the tray!','v§Tapper':'Gathering','tapper':'gathering','v§TAPPER':'GATHERING',
 'Tapper':'Gatherer','Raskere tapping':'Faster gathering','Charge {0}: {1} t stål':'Melt {0}: {1} t of glass','Venter på stål':'Waiting for glass',
 'Ekstra øse':'Extra glass pot','Venter på øsekranen':'Waiting for the pot crane','Øsekrana kommer':'The pot crane is on its way',
 'tap-til-tap {0}':'melt to melt {0} in real life','≈16 t':'≈16 h','kalk/dolo':'limestone',
 /* glassblowing (the ingot pit) */
 'PLATE':'BENCH','bunnplata':'the blowing bench','KOKILLER · {0} klare':'MOULDS · {0} ready',
 'Støpeblokk':'Blown glass','støpeblokker':'blown glass','{0} støpeblokker':'{0} blown glass','Hent <span>støpeblokkene</span>':'Pick up the <span>blown glass</span>',
 'Blokkhjelper':'Glassblower','Blokkene størkner …':'The glass is cooling …','Støper':'Blowing','Stigstøper':'Blowing',
 'Stigstøping: stålet stiger i kokillene!':'Blowing: the glass fills the moulds!','Strippekranen løfter av kokillene':'The moulds open – the glass is out',
 'Murer kanaler …':'Heating pipes …','Ben i kanalene: −{0} %':'Glass left on the pipes: −{0}%',
 'Raskere størkning':'Faster cooling','Kanalsteinlager':'Blowpipe rack','Varmholdsmasse':'Mould paste',
 /* the next builds (shown as plots) */
 'Råjern og skrap i kasser – større charger, men trenger kalk.':'A regenerative tank furnace fired with producer gas: it melts all the time and much more, but the batch needs more limestone.',
 'Legeringer og temperatur i øsa gir bedre kvalitet og høyere pris.':'The bottle necks are reheated and the lips finished with a tool: better bottles and a higher price.',
 'Chargen: {0}–{1} % råjern, resten skrap':'The charge: {0}–{1}% batch, the rest cullet'});
/* the furnace era's melt-to-melt time (real life) */
ERA[0].tt='≈16 t';

/* tap-to-explain: [Norwegian, English] or [Norwegian title, Norwegian text, English title, English text] – only the English side is set */
{const e=(o,k,v)=>{if(o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o[k]){o[k][2]=t;o[k][3]=d}};
 const U=IX.up;
 e(U,'yard','More cullet deliveries to the cullet heap: it refills faster and holds more.');
 e(U,'kran','An overhead crane with a grab moves cullet from the heap to the charging box by itself. Each level lifts more and moves faster.');
 e(U,'charge','More room for cullet at the furnace: a bigger cullet box now, more charging boxes and faster conveyors later.');
 e(U,'yard2','A second cullet heap with its own deliveries – twice as much cullet to pick from.');
 e(U,'furnace','Bigger pots in the furnace: more glass per melt. It also needs more cullet, batch and supplies.');
 e(U,'power','Faster melting: a stronger draught for the fire now, stronger burners and more power in the later furnaces.');
 e(U,'refine','Less time from a melted batch to glass that is ready to gather: the bubbles rise out (fining) faster.');
 e(U,'operator','A gatherer at the bench next to GATHER. They gather every melt for you, so you don’t have to walk there.');
 e(U,'ladle','One more bottle tray. While one tray is at the lehr, the next can fill at the bottle shop.');
 e(U,'rjsize','A bigger mixing room mixes more sand, soda ash and limestone into batch per minute.');
 e(U,'malmtog','More sand wagons to the sand pit: it refills faster and holds more.');
 e(U,'malmkran','A grab crane moves sand from the sand pit to the skip by itself. Each level gives a bigger grab and a faster crane.');
 e(U,'skip','A steam hoist lifts the sand in the skip up to the top floor of the mixing room. A bigger skip holds more sand.');
 e(U,'torp','Batch carts take the mixed batch from the mixing room to the furnace hall. A bigger cart takes more per trip and runs a little faster.');
 e(U,'torpn','One more batch cart, so one can fill while another empties at the furnace hall.');
 e(U,'koks','Soda ash makes the sand melt at a much lower heat. It is bought in by the sack and mixed into the batch.');
 e(U,'cowper','Sand dryers: coal-fired stoves with iron pans that dry the wet sand. Dry sand mixes evenly, so the mixing room makes more batch.');
 e(U,'sinter','A sand washer, and later a batch mixer, cleans the sand and mixes the batch evenly, so more good glass comes out of every tonne of sand.');
 e(U,'kokup','More moulds on the blowing bench, so a full pot can be blown in one go.');
 e(U,'kokbig','Bigger moulds: every piece holds more glass.');
 e(U,'solid','The glass cools faster in the moulds, so the bench is free sooner.');
 e(U,'kran2','The mould crane moves empty and hot moulds faster by itself.');
 e(U,'kanal','A rack of ready-heated blowpipes: the set-up at the bench goes much faster.');
 e(U,'hette','Mould paste coats the inside of each mould so the glass comes out smooth – fewer cracked pieces, more good glass per pot.');
 const H=IX.hire;
 e(H,'rj','Sand helpers carry sand from the sand pit to the skip, and bagged batch to sale.');
 e(H,'skrap','Cullet helpers carry cullet from the heap to the charging box.');
 e(H,'blokk','Glassblowers set moulds on the bench, carry blowpipes, mould paste and hot moulds, and sell the blown glass.');
 const Z=IX.zone;
 e(Z,'rjsup','Supplies for the mixing room: the soda ash store and the sand dryers. The mixing room can’t mix faster than its supplies.');
 e(Z,'rj','The mixing room: sand, soda ash and limestone are weighed and mixed cold into batch, which goes by cart to the furnace hall. Any surplus is bagged and sold.');
 e(Z,'skrap','The cullet yard: broken glass is taken from the heaps to the charging box next to the furnace. Cullet melts easier than raw sand.');
 e(Z,'sup','Supply plants for the glass furnace: limestone, and later oxygen and gas. The furnace never melts faster than the weakest plant delivers.');
 e(Z,'ovn','The furnace hall: batch and cullet melt into liquid glass at about 1450 °C. The furnace type changes through the game.');
 e(Z,'lf','The colour room adds colourants and fining agents to the glass in the pot. Better glass gives a higher price.');
 e(Z,'blokk','Glassblowing: the glassblowers blow the hot glass into moulds on the bench. When the glass has cooled, the moulds open.');
 const K=IX.kind;
 e(K,'scrap','Cullet: broken glass to be melted again. It melts easier than raw sand and saves fuel.');
 e(K,'ore','Sand: clean quartz sand, the main raw material of glass.');
 e(K,'pig','Bagged batch: mixed batch that the furnace hall does not need, sold by the sack.');
 e(K,'kokk','Blow moulds: thick cast-iron moulds that the glass is blown into.');
 e(K,'kokv','Hot moulds straight from the bench. They must cool in the mould store before they can be used again.');
 e(K,'kanal','Blowpipes: long iron pipes that the glassblower gathers the glass on and blows through.');
 e(K,'hette','Mould paste: a coating that lets the glass come out of the mould smooth.');
 e(K,'ingot','Blown glass: jugs, bottles and bowls blown by hand. Once the bottle machine is built, hand-blown pieces become art glass with a higher price.');
 IX.era[0][1]='The pot furnace: a round brick furnace with clay pots of glass inside and a fire below. It stands in the middle of a brick glass cone, which is both its chimney and the workshop. Batch and cullet are shovelled into the pots; the glass melts and fines; then the bottle shop gathers it through the glory holes on their pipes and blows the bottles in iron moulds.';
 IX.rje[0][1]='The mixing room: a steam hoist lifts the sand to the top floor, where it is mixed with soda ash and limestone. The cold batch comes down a chute into carts for the furnace hall.';
 e(IX.drop,'conv','Cullet box: broken glass for the furnace. The pot furnace takes only a little cullet; later furnaces take much more.');
 const R=IX.ring;
 e4(R,'tap','GATHER','Stand here when the glass is ready: the bottle shop gathers it from the pots and blows the bottles onto the tray.');
 e4(R,'skip','Skip','The skip is hoisted up into the mixing room. Drop sand here.');
 e4(R,'rjsale','Sale at the mixing room','Bagged batch is sold here.');
 e4(R,'plate','Blowing bench','Put moulds here, plus blowpipes and mould paste. The glassblowers blow the glass into the moulds.');
 e4(R,'koklag','Mould store','Cold moulds are taken from here to the bench. Hot moulds come back here to cool.');
 e4(R,'y0','Cullet heap','Refilled by cullet deliveries. Pick up cullet here.');
 e4(R,'y1','Cullet heap 2','Refilled by cullet deliveries. Pick up cullet here.');
 e4(R,'ore','Sand pit','The sand train tips sand here. Take sand to the skip.');
 e4(R,'st_kanal','Blowpipe rack','Ready-heated blowpipes. Carry them to the blowing bench.');
 e4(R,'st_hette','Mould paste','Tubs of mould paste. Carry them to the blowing bench.');
 e4(R,'kokv','Hot moulds','Moulds straight from the bench. Carry them to the mould store to cool.');
 e(IX.sw,'rjsw','Switch: the batch goes to the furnace hall, or it is bagged for sale. Stand on it to flip.');
 const M=IX.misc;
 e4(M,'torp','Batch cart','An iron tipping cart that takes the batch from the mixing room to the furnace hall.');
 e4(M,'ladle','Bottle tray','A wooden tray for the hot bottles. The carriers carry it from the bottle shop to the lehr.');
 e4(M,'hmL','Batch box','The batch carts tip into this box. It is pushed to the furnace and the batch is shovelled into the pots.');
 e4(M,'pigm','Bagging','Batch that the furnace hall does not need is bagged here and sold.');
 e4(M,'train','Sand carts','Horse carts bring quartz sand from the pit and tip it at the sand heap.');
 e4(M,'tapdesk','Gatherer’s bench','The gatherer sits here and gathers the glass for you when it is ready.');
 e4(M,'prestige','New Works','Start a new glassworks from scratch and earn expertise that raises all income for good.');
 const CR=IX.crane;
 e(CR,'skrap','An overhead crane with a grab that fetches cullet by itself.');
 e(CR,'malm','A grab crane that moves sand to the skip by itself.');
 e(CR,'ose','The carriers carry the trays of hot bottles from the bottle shop to the lehr, and the empty trays back.')}
/* the crane and the ladle get their titles from the dictionary */
Object.assign(EN,{'Øsekran':'Pot crane','Støpeøse':'Glass pot','Malmtog':'Sand carts','Lastebil':'Truck'});

/* route choice: where the batch goes */
RTS.rjsw.opts=[[1,'Furnace hall','The batch goes to the pot furnace and is melted into glass.'],[0,'Sale','The batch is bagged and sold.']];

/* temperatures: gT() in 1_core.js shows the engine's steel numbers (1250–1625 °C) about 11 % lower, as glass (≈1110–1450 °C) */

/* ===== drawings ===== */
/* hot glass and cooled glass */
const GL={tint:['#7fcfb4','#a8e6d8','#c9a35a','#6fb0d8','#d8efe8'],hot:'#ffb347',hi:'#fff0b8'};
const GLASS0=()=>era()===0;

/* ===== the look of the early glassworks (23.12, one light and one view: 5p_look.js) =====
   Tools for eras 0–2, used here and in 5zb_tanks.js: brickwork, arched openings with fire, slate roofs, planks, casks, heaps and glass.
   gkB bakes a still body once (key = everything that can change in it); live are only light, glass and hands. */
const GKC={brick:'#ad6442',brick2:'#8c4c35',cold:'#8a7b70',cold2:'#6b5f57',stone:'#968a79',wood:'#8f6843',wood2:'#6d4c30',iron:'#565b62',iron2:'#363a40',brass:'#c9a24a',slate:'#5b6470',lime:'#efe9da'};
function gkB(key,x,y,b,fn,g2){lkPut(lkCache('gk|'+key,b[0]+b[2],b[1]+b[3],b[0],b[1],fn),x,y,g2)}
const gkV=(q,y0,y1,...c)=>{const k=q.createLinearGradient(0,y0,0,y1);c.forEach((a,i)=>k.addColorStop(i/(c.length-1),a));return k},gkH=(q,x0,x1,...c)=>{const k=q.createLinearGradient(x0,0,x1,0);c.forEach((a,i)=>k.addColorStop(i/(c.length-1),a));return k};
const gkFl=(s,a)=>RM?1:1-(a||.14)+(a||.14)*Math.sin(T*9+s)*Math.sin(T*5.3+s*2.1);
/* brickwork on a flat face: some bricks lighter, some burnt, dark joints */
function gkBrick(q,x,y,w,h,s,a){s=s||4.4;a=a||1;q.save();q.beginPath();q.rect(x,y,w,h);q.clip();for(let j=0;j*s<h;j++)for(let i=-1;i*s*2.2<w;i++){const X=x+i*s*2.2+(j&1?s*1.1:0),Y=y+j*s,v=hsh(i*3.7+j*11.3+x);if(v>.7){q.fillStyle=`rgba(255,206,160,${.17*a})`;q.fillRect(X,Y,s*2.2-.8,s-.8)}else if(v<.28){q.fillStyle=`rgba(50,14,6,${.22*a})`;q.fillRect(X,Y,s*2.2-.8,s-.8)}}
 q.fillStyle=`rgba(46,20,12,${.4*a})`;for(let j=1;j*s<h;j++)q.fillRect(x,y+j*s-.8,w,.8);for(let j=0;j*s<h;j++)for(let i=0;i*s*2.2<w+s;i++)q.fillRect(x+i*s*2.2+(j&1?s*1.1:0)-.8,y+j*s,.8,s);q.restore()}
/* the same round a cylinder or cone, z0…z1 */
function gkBrickC(q,x,y,r0,r1,z0,z1,k,s){s=s||6;const n=Math.max(1,Math.round((z1-z0)/s));q.lineWidth=.8;for(let j=0;j<=n;j++){const z=lerp(z0,z1,j/n),r=lerp(r0,r1,j/n);q.strokeStyle='rgba(46,20,12,.42)';q.beginPath();q.ellipse(x,y-z*OK,r,r*k,0,0,PI);q.stroke();if(j===n)break;const m=Math.max(4,Math.round(r/3.2)),hh=(z1-z0)/n*OK;
  for(let i=0;i<=m;i++){const a=(i+(j&1?.5:0))/m*PI;if(a>PI)continue;const X=x+Math.cos(a)*r,Y=y-z*OK+Math.sin(a)*r*k,v=hsh(i*7+j*3.3);if(v>.68||v<.22){q.fillStyle=v>.5?'rgba(255,206,160,.16)':'rgba(50,14,6,.2)';q.fillRect(X,Y-hh,r/m*2.8*Math.sin(a),hh-.6)}q.fillStyle='rgba(46,20,12,.36)';q.fillRect(X-.4,Y-hh,.8,hh)}}}
/* an iron hoop round a cylinder, with bolts */
function gkHoop(q,x,y,z,r,k,h){const Y=y-z*OK;q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(x,Y+1.6,r,r*k,0,0,PI);q.ellipse(x,Y-h*OK,r,r*k,0,PI,0,true);q.fill();q.fillStyle=lkSide(q,x,r,GKC.iron2);q.beginPath();q.ellipse(x,Y,r,r*k,0,0,PI);q.lineTo(x-r,Y-h*OK);q.ellipse(x,Y-h*OK,r,r*k,0,PI,0,true);q.closePath();q.fill();irRiv(q,x,y,z+h*.4,r,k,Math.max(8,Math.round(r/5)))}
/* an arched opening: x centre, y foot, w wide, h high (on the screen). k: <0 cold and dark, 0 dim … 1 white hot; ring of bricks round it */
function gkArch(q,x,y,w,h,k,o){o=o||{};const P=e=>{const a=w/2+e,t=y-h-e;q.beginPath();q.moveTo(x-a,y);q.lineTo(x-a,t+a);q.arc(x,t+a,a,PI,0);q.lineTo(x+a,y);q.closePath()},e=o.e||max(1.6,w*.2),rc=o.col||'#c98864';
 q.fillStyle=lkL(rc,-.55);P(e+.9);q.fill();q.fillStyle=gkH(q,x-w/2-e,x+w/2+e,lkL(rc,.22),rc,lkL(rc,-.3));P(e);q.fill();
 q.strokeStyle='rgba(60,24,14,.5)';q.lineWidth=.7;const n=Math.max(5,Math.round(w/2.2)),cy=y-h+w/2;q.beginPath();for(let i=0;i<=n;i++){const a=PI+i/n*PI;q.moveTo(x+Math.cos(a)*w/2,cy+Math.sin(a)*w/2);q.lineTo(x+Math.cos(a)*(w/2+e),cy+Math.sin(a)*(w/2+e))}q.stroke();
 const f=q.createRadialGradient(x,y-h*.35,.4,x,y-h*.4,max(w,h)*.8);if(k>=0){f.addColorStop(0,mix('#ff9a3c','#fff8dc',k));f.addColorStop(.45,mix('#b8400e','#ffc456',k));f.addColorStop(1,mix('#4a160a','#ee6a14',k))}else{f.addColorStop(0,'#2c221d');f.addColorStop(1,'#120d0b')}q.fillStyle=f;P(0);q.fill();
 /* the thickness of the wall: the left cheek in shade, the right one lit by the fire */
 if(w>5){q.save();P(0);q.clip();q.fillStyle=k>=0?'rgba(70,18,6,.55)':'rgba(0,0,0,.5)';q.fillRect(x-w/2,y-h,w*.16,h);q.fillStyle=k>=0?'rgba(255,240,190,.5)':'rgba(255,230,200,.1)';q.fillRect(x+w/2-w*.12,y-h+w*.4,w*.12,h);q.strokeStyle='rgba(40,10,4,.6)';q.lineWidth=max(1,w*.12);q.beginPath();q.arc(x,cy,w/2-.3,PI,TAU);q.stroke();q.restore()}}
/* firelight that falls on the brick round an opening (baked, only on what is already painted) */
function gkWarm(q,x,y,r,a){q.save();q.globalCompositeOperation='source-atop';const k=q.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,`rgba(255,176,84,${a})`);k.addColorStop(.5,`rgba(255,128,44,${a*.4})`);k.addColorStop(1,'rgba(255,110,30,0)');q.fillStyle=k;q.fillRect(x-r,y-r,2*r,2*r);q.restore()}
/* soot on a wall: from above an opening upwards */
function gkSoot(q,x,y,w,h,a){q.save();q.globalCompositeOperation='source-atop';const k=q.createRadialGradient(x,y,0,x,y,h);k.addColorStop(0,`rgba(22,14,10,${a})`);k.addColorStop(1,'rgba(22,14,10,0)');q.translate(x,y);q.scale(w/h,1);q.translate(-x,-y);q.fillStyle=k;q.fillRect(x-h,y-h,2*h,h*1.12);q.restore()}
/* wear over all that is baked: soot from above, damp and dust at the foot, a few streaks */
function gkWear(q,x,y,w,h,a,seed){q.save();q.globalCompositeOperation='source-atop';q.fillStyle=gkV(q,y+h*.55,y+h,'rgba(34,22,15,0)',`rgba(30,19,13,${.5*a})`);q.fillRect(x,y+h*.55,w,h*.45);q.fillStyle=gkV(q,y,y+h*.35,`rgba(20,16,15,${.42*a})`,'rgba(20,16,15,0)');q.fillRect(x,y,w,h*.35);
 for(let i=0,n=Math.round(w*h/520*a);i<n;i++){const X=x+hsh(i*3.1+seed)*w,Y=y+hsh(i*5.7+seed)*h*.8,L=5+hsh(i*7.3+seed)*h*.14;q.fillStyle=gkV(q,Y,Y+L,`rgba(26,18,14,${.12+.2*hsh(i+seed)})`,'rgba(26,18,14,0)');q.fillRect(X,Y,1+hsh(i*2.2)*2.2,L)}q.restore()}
/* a brick block: footprint x,y (back left), w, d, height h, flat brick or stone top */
function gkBlock(q,x,y,w,d,h,o){o=o||{};const c=o.col||GKC.brick,H=h*OK;lkBox(q,x,y,w,d,h,c,{z:o.z,r:o.r==null?1.5:o.r,top:o.top||lkL(c,.1)});const z=(o.z||0)*OK;gkBrick(q,x,y+d-H-z,w,H,o.s||4.4);if(!o.top)gkBrick(q,x+1,y-H-z+1,w-2,d-2,(o.s||4.4)*1.15,.6);if(o.cap){q.fillStyle=gkH(q,x,x+w,'#d2bfa2','#a9967e','#6f6252');q.fillRect(x-1.5,y+d-H-z-1.5,w+3,3.4)}}
/* a round brick stack with a cap, z up from the foot */
function gkStack(q,x,y,r0,r1,h,col,o){o=o||{};col=col||GKC.brick2;lkCyl(q,x,y,r0+3.5,7,GKC.stone);lkCone(q,x,y,r0,r1,h,col,{z:6});gkBrickC(q,x,y,r0,r1,6,h+6,.36,o.s||6);for(const z of o.hoops||[])gkHoop(q,x,y,z,lerp(r0,r1,z/h)+.6,.36,3);lkCone(q,x,y,r1+1,r1+3.4,6,lkL(col,.06),{z:h-1});lkCyl(q,x,y,r1+3.4,5,lkL(col,.12),{z:h+5});q.fillStyle='#110b09';q.beginPath();q.ellipse(x,y-(h+10)*OK,r1*.86,r1*.31,0,0,TAU);q.fill();if(o.lit){q.fillStyle='rgba(255,120,40,.35)';q.beginPath();q.ellipse(x,y-(h+10)*OK+r1*.08,r1*.6,r1*.2,0,0,TAU);q.fill()}gkSoot(q,x,y-(h+4)*OK,r1*3,h*.34*OK,.55)}
/* a gabled slate roof over a footprint: eaves at height h, ridge rh higher along x; ov = overhang */
function gkRoof(q,x,y,w,d,h,rh,ov,col){col=col||GKC.slate;const x0=x-ov,x1=x+w+ov,ye=y+d+ov*.6-(h-2)*OK,yr=y+d/2-(h+rh)*OK,yb=y-ov*.6-(h-2)*OK;
 q.fillStyle=gkH(q,x0,x1,lkL(col,.34),lkL(col,.16),lkL(col,-.1));q.fillRect(x0,yb,w+2*ov,yr-yb+1);q.fillStyle=gkV(q,yr,ye,lkL(col,.12),lkL(col,-.06),lkL(col,-.28));q.fillRect(x0,yr,w+2*ov,ye-yr);
 q.save();q.beginPath();q.rect(x0,yb,w+2*ov,ye-yb);q.clip();const S=6.2;for(let j=0,Y=yr;Y<ye;Y+=S,j++)for(let i=0,X=x0-(j&1?4.5:0);X<x1;X+=9,i++){const v=hsh(i*3.3+j*9.1+w);if(v>.7||v<.22){q.fillStyle=v>.5?'rgba(214,226,240,.13)':'rgba(10,12,18,.2)';q.fillRect(X,Y,8.2,S-.8)}q.fillStyle='rgba(12,14,20,.3)';q.fillRect(X-.4,Y,.8,S)}
 q.fillStyle='rgba(10,12,18,.36)';for(let Y=yr+S;Y<ye;Y+=S)q.fillRect(x0,Y-.9,w+2*ov,.9);q.fillStyle='rgba(10,12,18,.2)';for(let Y=yb+4;Y<yr;Y+=4.4)q.fillRect(x0,Y,w+2*ov,.7);q.fillStyle=gkH(q,x0,x1,'rgba(255,240,214,.2)','rgba(255,240,214,0)','rgba(0,0,0,.3)');q.fillRect(x0,yb,w+2*ov,ye-yb);q.restore();
 /* ridge tiles, bargeboards, eaves with the shadow under them */
 q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x0,ye,w+2*ov,3.2);q.fillStyle=lkL(GKC.wood2,-.2);q.fillRect(x0,ye-1.6,w+2*ov,2.6);q.fillStyle='#8a5a44';q.fillRect(x0,yr-2,w+2*ov,4);q.fillStyle='rgba(255,220,190,.4)';q.fillRect(x0,yr-2,w+2*ov,1.1);q.fillStyle='rgba(30,10,6,.4)';for(let X=x0+8;X<x1;X+=9)q.fillRect(X,yr-2,.8,4);return{ye,yr,yb,x0,x1}}
/* planks: v = standing boards */
function gkWood(q,x,y,w,h,s,v,col){col=col||GKC.wood;q.fillStyle=v?gkH(q,x,x+w,lkL(col,.14),col,lkL(col,-.3)):gkV(q,y,y+h,lkL(col,.12),col,lkL(col,-.2));q.fillRect(x,y,w,h);const n=Math.ceil((v?w:h)/s);for(let i=0;i<n;i++){const u=hsh(i*5.3+x+y*.3),a=(v?x:y)+i*s;q.fillStyle=u>.5?`rgba(255,222,176,${(u-.5)*.26})`:`rgba(30,14,6,${(.5-u)*.36})`;v?q.fillRect(a,y,min(s,x+w-a),h):q.fillRect(x,a,w,min(s,y+h-a));q.fillStyle='rgba(28,14,6,.5)';if(i)v?q.fillRect(a-.5,y,.9,h):q.fillRect(x,a-.5,w,.9)}}
/* a cask standing on its end; lid = what lies open in it */
function gkCask(q,x,y,s,col,lid){const r=9*s,h=26*s*OK;q.save();q.fillStyle=lkSide(q,x,r*1.1,col||GKC.wood);q.beginPath();q.moveTo(x-r*.92,y-h);q.quadraticCurveTo(x-r*1.24,y-h/2,x-r*.92,y);q.ellipse(x,y,r*.92,r*.32,0,PI,0,true);q.quadraticCurveTo(x+r*1.24,y-h/2,x+r*.92,y-h);q.closePath();q.fill();q.clip();q.strokeStyle='rgba(40,20,8,.35)';q.lineWidth=.7;for(let i=-3;i<4;i++){q.beginPath();q.moveTo(x+i*r*.28,y-h);q.quadraticCurveTo(x+i*r*.36,y-h/2,x+i*r*.28,y+r*.3);q.stroke()}
 for(const k of[.16,.8]){q.strokeStyle='#2f3237';q.lineWidth=2*s;q.beginPath();q.ellipse(x,y-h*k,r*1.08,r*.36,0,0,PI);q.stroke();q.strokeStyle='rgba(255,255,255,.22)';q.lineWidth=.6;q.beginPath();q.ellipse(x,y-h*k-.8*s,r*1.08,r*.36,0,PI*.5,PI*.95);q.stroke()}q.restore();
 q.fillStyle=lkL(col||GKC.wood,.1);q.beginPath();q.ellipse(x,y-h,r*.92,r*.34,0,0,TAU);q.fill();q.fillStyle=lid?'#3a281a':lkL(col||GKC.wood,-.16);q.beginPath();q.ellipse(x,y-h,r*.74,r*.25,0,0,TAU);q.fill();if(lid){q.fillStyle=lid;q.beginPath();q.ellipse(x,y-h-.4,r*.68,r*.24,0,0,TAU);q.fill();lkDome(q,x,y-h,r*.6,6*s,lid,.3)}}
/* a heap of powder: smooth, lit from the left, with grains and small slides */
function gkHeap(q,x,y,rx,ry,h,col,seed,n){const H=h*OK,P=()=>{q.beginPath();q.ellipse(x,y,rx,ry,0,0,PI);q.bezierCurveTo(x-rx*.86,y-ry*.4-H*.1,x-rx*.42,y-H*.98,x-rx*.05,y-H);q.bezierCurveTo(x+rx*.36,y-H*.98,x+rx*.84,y-ry*.4-H*.12,x+rx,y);q.closePath()};
 const g1=q.createRadialGradient(x-rx*.42,y-H*.85,rx*.05,x-rx*.05,y-H*.25,rx*1.12);g1.addColorStop(0,lkL(col,.5));g1.addColorStop(.38,lkL(col,.12));g1.addColorStop(.72,lkL(col,-.16));g1.addColorStop(1,lkL(col,-.48));q.fillStyle=g1;P();q.fill();q.save();P();q.clip();
 for(let i=0;i<7;i++){const a=(i+.5)/7*PI+hsh(i+seed)*.2,X=x+Math.cos(a)*rx,Y=y+Math.sin(a)*ry;q.strokeStyle=i&1?'rgba(255,246,220,.13)':'rgba(60,36,14,.12)';q.lineWidth=3+hsh(i*3+seed)*5;q.beginPath();q.moveTo(x-rx*.04+(X-x)*.12,y-H*.86);q.quadraticCurveTo(lerp(x,X,.4),y-H*.42,X,Y);q.stroke()}
 for(let i=0,m=n||Math.round(rx*ry*.16);i<m;i++){const a=hsh(i*2.1+seed)*TAU,r=Math.sqrt(hsh(i*5.3+seed)),X=x+Math.cos(a)*rx*r,Y=y+Math.sin(a)*ry*r-H*(1-r)*.95,v=hsh(i*1.7+seed);q.fillStyle=v>.55?lkL(col,.42):v>.25?lkL(col,-.3):'rgba(255,255,255,.55)';q.globalAlpha=.55;q.fillRect(X,Y,1.3+v,1)}q.globalAlpha=1;q.restore();
 for(let i=0;i<rx*.7;i++){const a=hsh(i*4.1+seed)*PI,k=1+hsh(i*9.7+seed)*.14;q.fillStyle=hsh(i)>.5?lkL(col,.1):lkL(col,-.3);q.beginPath();q.ellipse(x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k,1.4+hsh(i*3)*1.6,1,0,0,TAU);q.fill()}}
/* one piece of broken glass: clear in the middle, a dark and a bright edge, a glint */
function gkShard(q,x,y,s,seed,c){const n=3+floor(hsh(seed*3.1)*2.99),a0=hsh(seed*7.7)*TAU,p=[];for(let i=0;i<n;i++){const a=a0+(i+hsh(seed+i*1.9)*.55)/n*TAU,r=s*(.62+.5*hsh(seed*2.3+i));p.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.72])}const S_=(dx,dy)=>{q.beginPath();p.forEach((v,i)=>i?q.lineTo(v[0]+dx,v[1]+dy):q.moveTo(v[0]+dx,v[1]+dy));q.closePath()};
 q.fillStyle=lkL(c,-.62);S_(.5,1.1);q.fill();const k=q.createLinearGradient(x-s,y-s,x+s,y+s);k.addColorStop(0,lkL(c,.55));k.addColorStop(.45,c);k.addColorStop(1,lkL(c,-.3));q.fillStyle=k;q.globalAlpha=.93;S_(0,0);q.fill();q.globalAlpha=1;q.strokeStyle='rgba(240,255,250,.6)';q.lineWidth=max(.5,s*.1);q.beginPath();q.moveTo(p[0][0],p[0][1]);q.lineTo(p[1][0],p[1][1]);q.stroke();
 if(hsh(seed*5.9)>.55){q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.moveTo(lerp(p[0][0],x,.3),lerp(p[0][1],y,.3));q.lineTo(lerp(p[1][0],x,.45),lerp(p[1][1],y,.45));q.lineTo(x,y);q.fill()}}
const GKSH=['#4f9c80','#6fbfa3','#3f8468','#a9dccd','#b98543','#cfeee4','#7fb7d6','#5aa58a'];
/* a heap of cullet: shards from the back to the front */
function gkCullet(q,x,y,rx,ry,h,seed,s){const H=h*OK;gkHeap(q,x,y,rx*.97,ry*.95,h*.93,'#3f6f5e',seed,1);const L=[],n=Math.round(rx*(ry+H*.6)/(s*s)*1.5);for(let i=0;i<n;i++){const a=hsh(i*2.7+seed)*TAU,r=Math.sqrt(hsh(i*6.1+seed)),back=Math.sin(a)<0;const X=x+Math.cos(a)*rx*r,Y=y+Math.sin(a)*ry*r*(back?.55:1)-H*Math.pow(1-r,.8);L.push([X,Y,i])}L.sort((a,b)=>a[1]-b[1]);
 for(const[X,Y,i]of L)gkShard(q,X,Y,s*(.75+.7*hsh(i*3.9)),i+seed,GKSH[floor(hsh(i*8.3+seed)*GKSH.length)]);
 q.save();q.globalCompositeOperation='source-atop';q.fillStyle=gkH(q,x-rx,x+rx,'rgba(255,246,220,.2)','rgba(255,246,220,0)','rgba(6,16,14,.5)');q.fillRect(x-rx-8,y-H-8,2*rx+16,H+ry+16);q.fillStyle=gkV(q,y,y+ry,'rgba(6,16,14,0)','rgba(6,16,14,.4)');q.fillRect(x-rx-8,y,2*rx+16,ry+6);q.restore()}
/* ---------- a bottle standing on its foot (0,0), 24 high: translucent, rim light, a glint; hot = 0 cold … 1 straight from the mould ---------- */
function gkBotP(q){q.beginPath();q.moveTo(-4.7,-1.2);q.quadraticCurveTo(-4.7,.9,-2.6,1);q.lineTo(2.6,1);q.quadraticCurveTo(4.7,.9,4.7,-1.2);q.lineTo(4.7,-12.4);q.bezierCurveTo(4.7,-16.2,1.9,-15.8,1.8,-18.6);q.lineTo(1.75,-22);q.lineTo(-1.75,-22);q.lineTo(-1.8,-18.6);q.bezierCurveTo(-1.9,-15.8,-4.7,-16.2,-4.7,-12.4);q.closePath()}
function gkBot(q,c,h){const m=(a,b)=>h>0?mix(a,b,h):a,ed=m(lkL(c,-.52),'#c2480e'),mi=m(lkL(c,.06),'#ffa636'),hi=m(lkL(c,.52),'#fff0b4');if(h>.15){const k=q.createRadialGradient(0,-9,1,0,-9,17);k.addColorStop(0,`rgba(255,176,70,${.5*h})`);k.addColorStop(1,'rgba(255,140,40,0)');q.fillStyle=k;q.fillRect(-17,-26,34,34)}
 q.globalAlpha=.94;q.fillStyle=gkH(q,-4.7,4.7,ed,mi,hi,mi,mi,ed);gkBotP(q);q.fill();q.globalAlpha=1;q.save();gkBotP(q);q.clip();q.fillStyle=gkV(q,-6,1,'rgba(255,255,255,0)',h>.2?'rgba(255,246,200,.55)':'rgba(230,255,246,.42)');q.beginPath();q.ellipse(1.2,-2.4,3.4,3,0,0,TAU);q.fill();q.fillStyle=h>.3?'rgba(170,50,6,.35)':'rgba(4,20,16,.34)';q.fillRect(-5,.1,10,1.2);q.restore();
 q.fillStyle='rgba(255,255,255,.82)';q.beginPath();q.moveTo(-3.3,-3);q.lineTo(-2.2,-3);q.lineTo(-2.2,-12);q.quadraticCurveTo(-3.3,-12,-3.3,-10.6);q.closePath();q.fill();q.fillRect(-1,-21,.8,3.4);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(3.2,-11.5,.8,9);
 q.fillStyle=m(lkL(c,-.2),'#ff9a34');q.fillRect(-2.5,-23.6,5,2);q.fillStyle=m(lkL(c,.55),'#fff2c0');q.fillRect(-2.5,-23.6,5,.8)}
/* standing: foot at x, y */
function gkBotS(g2,x,y,s,hot,col){col=col||GL.tint[0];const h=Math.round(clamp(hot||0,0,1)*8),c=lkCache('gkbs'+col+h,68,64,34,54,q=>{q.scale(2,2);gkBot(q,col,h/8)});g2.drawImage(c.e,x-17*s,y-27*s,34*s,32*s)}
/* a gather of hot glass on a pipe (r), or a blown bubble (len > r): honey in the middle, darker at the rim */
function gkGob(g2,x,y,r,len,a,h){const k=Math.round(clamp(h==null?1:h,0,1)*4),c=lkCache('gkgob'+k,40,40,20,20,q=>{const w=k/4,gl=q.createRadialGradient(0,0,3,0,0,19);gl.addColorStop(0,`rgba(255,176,70,${.75*w+.1})`);gl.addColorStop(1,'rgba(255,130,30,0)');q.fillStyle=gl;q.fillRect(-20,-20,40,40);const b=q.createRadialGradient(-2,-2.5,.5,0,0,9);b.addColorStop(0,mix('#ffd488','#fffbe2',w));b.addColorStop(.5,mix('#e2872c','#ffc04a',w));b.addColorStop(1,mix('#8a3c10','#ea6a12',w));q.fillStyle=b;q.beginPath();q.arc(0,0,9,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.ellipse(-3,-4,1.8,1.1,-.6,0,TAU);q.fill()});
 g2.save();g2.translate(x,y);g2.rotate(a||0);g2.drawImage(c.e,-20*(len||r)/9,-20*r/9,40*(len||r)/9,40*r/9);g2.restore()}
/* a blowing iron from the hand to the glass */
function gkPipe(g2,x0,y0,x1,y1){SK.line(g2,x0,y0+.8,x1,y1+.8,'rgba(12,10,10,.55)',2.8);SK.line(g2,x0,y0,x1,y1,'#8e959d',2.2);SK.line(g2,x0,y0-.6,x1,y1-.6,'rgba(255,255,255,.5)',.7);SK.line(g2,x0,y0,lerp(x0,x1,.22),lerp(y0,y1,.22),'#6d4c30',3)}
/* cullet in the hands: a few shards of bottle green, clear, amber and blue */
drawScrap=function(x,y,s,k,rot){const c=lkCache('gkscr'+(k&15),40,40,20,20,q=>{q.scale(2,2);q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.ellipse(.6,2.4,7,3,0,0,TAU);q.fill();gkShard(q,0,0,7.4,(k&15)+3.3,GKSH[(k&15)%GKSH.length])});ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);const w=s*20/7.4;ctx.drawImage(c.e,-w,-w,2*w,2*w);ctx.restore()};
/* the shards in heaps and barrows */
SK.SCRAPC.splice(0,SK.SCRAPC.length,'#6fbfa3','#9fd8c9','#b98d47','#5f9fc8','#c6e3db');
/* sand: a small heap of pale quartz sand; batch in a tied sack */
const gkItem=(key,x,y,s,fn)=>{const c=lkCache('gki'+key,80,80,40,44,q=>{q.scale(2,2);fn(q)});ctx.drawImage(c.e,x-20*s,y-22*s,40*s,40*s)};
drawOre=function(x,y,s,k){gkItem('ore'+(k|0)%3,x,y,s,q=>{q.fillStyle='rgba(0,0,0,.26)';q.beginPath();q.ellipse(1.4,3,11.5,5,0,0,TAU);q.fill();gkHeap(q,0,1,10.5,4.6,13,'#d9c491',(k|0)%3,60)})};
function gkSack(q,x,y,s,col){q.save();q.translate(x,y);q.scale(s,s);const P=()=>{q.beginPath();q.moveTo(-8,2);q.bezierCurveTo(-11,-4,-8,-12,-3,-13.4);q.lineTo(3,-13.4);q.bezierCurveTo(8,-12,11,-4,8,2);q.quadraticCurveTo(0,5,-8,2);q.closePath()};const k=q.createRadialGradient(-3,-8,1,0,-4,13);k.addColorStop(0,lkL(col,.42));k.addColorStop(.5,col);k.addColorStop(1,lkL(col,-.5));q.fillStyle=k;P();q.fill();q.save();P();q.clip();q.strokeStyle='rgba(70,46,20,.22)';q.lineWidth=.6;for(let i=-10;i<11;i+=2){q.beginPath();q.moveTo(i,-14);q.quadraticCurveTo(i*1.3,-5,i,5);q.stroke()}q.restore();
 q.fillStyle=lkL(col,.2);q.beginPath();q.moveTo(-3,-13);q.lineTo(-5,-17.5);q.quadraticCurveTo(0,-15.8,5,-17.5);q.lineTo(3,-13);q.closePath();q.fill();q.fillStyle='#5f4728';q.fillRect(-3.4,-14,6.8,1.7);q.restore()}
drawPig=function(x,y,s){gkItem('pig',x,y,s,q=>{q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(2,4,11,4,0,0,TAU);q.fill();gkSack(q,0,3,1,'#c8ab78')})};
/* a bottle lying down, its neck to the east (hot = glowing gold) */
function glassBottle(g,x,y,s,hot,col){col=col||GL.tint[0];const h=Math.round(clamp(hot||0,0,1)*8),c=lkCache('gkbl'+col+h,72,60,36,30,q=>{q.scale(2,2);q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(1.6,4.4,12,3,0,0,TAU);q.fill();q.translate(-11.4,0);q.rotate(PI/2);gkBot(q,col,h/8)});g.drawImage(c.e,x-18*s,y-15*s,36*s,30*s)}
drawIngot=function(x,y,s,hot){glassBottle(ctx,x,y,s,hot)};
{const ing0=SK.ingot;SK.ingot=function(g,x,y,s,k){if(FUT())return ing0(g,x,y,s,k);glassBottle(g,x,y,s/9,k>.05?k:0)}}

/* what the engine calls a ladle is a tray of bottles here */
{const L0=SK.ladle;SK.ladle=function(g,x,y,r,t,o){if(FUT()||era()>2||o&&o.lid)return L0(g,x,y,r,t,o);const s=r/26;g.save();g.translate(x,y);g.scale(s,s);glassTray(g,0,0,o&&o.fill!=null?o.fill:1,.5);g.restore()}}

/* the pot furnace (era 0, and the mothballed one later): a round brick furnace with a domed crown on a stone siege, working holes all
   round and a fire below. It does not tilt: the engine's tilt only moves the point where the batch goes in (the west working hole)
   and the glass comes out (the east one), see potPt. gkPK = how round it lies on the floor, gkPF = its foot south of the middle. */
const POTZ=R=>({wall:R*.62,dome:R*.62,rad:R*1.28}),gkPK=.46,gkPF=16,gkPWH=74,gkPDH=44;
const potZ=R=>(R*.62*.58*OK+gkPF)/OK;/* height of the middle of the side holes above the foot, so that the glass still meets the pipes */
const potA=[.13,.315,.5,.685,.87];/* the five holes that are seen, as shares of the half circle */
const potHole=(R,i)=>{const a=potA[i]*PI,r=R*1.28;return[Math.cos(a)*r,gkPF+Math.sin(a)*r*gkPK-potZ(R)*OK,Math.sin(a)]};
function potArt(q,R,hot,cold){const r=R*1.28,B=cold?GKC.cold:GKC.brick,B2=cold?GKC.cold2:GKC.brick2,k=hot,zh=potZ(R);
 /* the siege: two stone steps the men stand on */
 lkCyl(q,0,gkPF+7,r*1.2,6,cold?'#7d746a':GKC.stone,{k:.52});q.strokeStyle='rgba(40,28,18,.35)';q.lineWidth=.9;for(let i=0;i<18;i++){const a=(i+.5)/18*PI;q.beginPath();q.moveTo(Math.cos(a)*r,gkPF+3+Math.sin(a)*r*.5);q.lineTo(Math.cos(a)*r*1.2,gkPF+7-6*OK+Math.sin(a)*r*1.2*.52);q.lineTo(Math.cos(a)*r*1.2,gkPF+7+Math.sin(a)*r*1.2*.52);q.stroke()}
 lkCyl(q,0,gkPF+2,r*1.07,10,cold?'#857b70':lkL(GKC.stone,.06),{k:.49});
 /* the wall, with a stone ledge under the holes and pilasters between them */
 lkCone(q,0,gkPF,r,r*.985,gkPWH,B,{k:gkPK});gkBrickC(q,0,gkPF,r,r*.985,4,gkPWH,gkPK,6);
 lkCyl(q,0,gkPF,r+3.4,5,cold?'#9a8f84':'#b7a48b',{k:gkPK,z:zh-15,top:cold?'#a69b90':'#cbb799'});gkBrickC(q,0,gkPF,r,r*.985,zh-9.5,gkPWH,gkPK,6);
 for(const u of[.02,.222,.408,.592,.778,.98]){const a=u*PI,X=Math.cos(a)*(r+1.5),Y=gkPF+Math.sin(a)*(r+1.5)*gkPK,w=5+6*Math.sin(a);q.fillStyle=gkH(q,X-w/2,X+w/2,lkL(B,.26),lkL(B,.02),lkL(B2,-.3));q.fillRect(X-w/2,Y-gkPWH*OK,w,gkPWH*OK-3);gkBrick(q,X-w/2,Y-gkPWH*OK,w,gkPWH*OK-3,4,.8)}
 gkHoop(q,0,gkPF,gkPWH-9,r+2.2,gkPK,5);gkHoop(q,0,gkPF,12,r+2,gkPK,4);
 /* the domed crown: courses that close in, then the short flue */
 lkCyl(q,0,gkPF,r+2.6,5,lkL(B,.08),{k:gkPK,z:gkPWH});{const y0=gkPF-(gkPWH+5)*OK,H=gkPDH*OK*1.32,g1=q.createRadialGradient(-r*.42,y0-H*.62,r*.05,0,y0-H*.1,r*1.12);g1.addColorStop(0,lkL(B,.5));g1.addColorStop(.35,lkL(B,.13));g1.addColorStop(.7,B2);g1.addColorStop(1,lkL(B2,-.5));const D=()=>{q.beginPath();q.ellipse(0,y0,r*.97,r*.97*gkPK,0,0,PI);q.bezierCurveTo(-r*.95,y0-H*.82,-r*.5,y0-H,0,y0-H);q.bezierCurveTo(r*.5,y0-H,r*.95,y0-H*.82,r*.97,y0);q.closePath()};q.fillStyle=g1;D();q.fill();q.save();D();q.clip();
  for(let j=1;j<9;j++){const u=j/9,rr0=r*.97*Math.sqrt(1-u*u),Y=y0-H*.92*u;q.strokeStyle='rgba(46,20,12,.36)';q.lineWidth=.8;q.beginPath();q.ellipse(0,Y,rr0,rr0*gkPK,0,0,PI);q.stroke();const m=Math.max(5,Math.round(rr0/4.4));for(let i=0;i<=m;i++){const a=(i+(j&1?.5:0))/m*PI;if(a>PI)continue;const X=Math.cos(a)*rr0,V=Y+Math.sin(a)*rr0*gkPK,h=hsh(i*3.7+j*9.1);q.fillStyle='rgba(46,20,12,.32)';q.fillRect(X-.4,V,.8,H/9);if(h>.7){q.fillStyle='rgba(255,214,170,.16)';q.fillRect(X,V+.4,rr0/m*2.8*Math.sin(a),H/9-1)}}}q.restore();
  /* iron ribs over the crown */q.lineWidth=2.6;for(const u of[-.62,0,.62]){q.strokeStyle='#2b2e33';q.beginPath();q.moveTo(u*r*1.02,y0+Math.sqrt(1-u*u)*r*.97*gkPK);q.quadraticCurveTo(u*r*1.18,y0-H*.5,u*r*.2,y0-H*.97);q.stroke();q.strokeStyle='rgba(255,236,210,.25)';q.lineWidth=.8;q.beginPath();q.moveTo(u*r*1.02-.9,y0+Math.sqrt(1-u*u)*r*.97*gkPK);q.quadraticCurveTo(u*r*1.18-.9,y0-H*.5,u*r*.2-.9,y0-H*.97);q.stroke();q.lineWidth=2.6}
  const zt=(gkPF-(y0-H))/OK-4;lkCone(q,0,gkPF,r*.26,r*.21,24,B2,{z:zt});gkBrickC(q,0,gkPF,r*.26,r*.21,zt,zt+24,.36,5);lkCyl(q,0,gkPF,r*.26,5,lkL(B2,.14),{z:zt+22});const Y=gkPF-(zt+27)*OK;q.fillStyle='#120b08';q.beginPath();q.ellipse(0,Y,r*.2,r*.072,0,0,TAU);q.fill();if(!cold){const f=q.createRadialGradient(0,Y+1,0,0,Y+1,r*.2);f.addColorStop(0,mix('#a03c10','#ffe2a0',k));f.addColorStop(1,mix('#3a140a','#d8560f',k));q.fillStyle=f;q.beginPath();q.ellipse(0,Y+.8,r*.17,r*.055,0,0,TAU);q.fill()}}
 /* the holes: first their light on the brick, then the openings; soot over each */
 for(let i=0;i<5;i++){const[X,Y,s]=potHole(R,i),w=5+9.5*s;gkSoot(q,X,Y-9,w*1.5,26,.5);if(!cold)gkWarm(q,X,Y-2,24+16*k,.34+.4*k)}
 for(const s of[-1,1]){const X=s*r*1.0,Y=gkPF-zh*OK;if(!cold)gkWarm(q,X,Y,24,.5);q.fillStyle=gkH(q,X-7,X+7,lkL(B,.2),B,lkL(B2,-.3));q.fillRect(X-6.5,Y-11,13,20);gkBrick(q,X-6.5,Y-11,13,20,4,.8);gkArch(q,X+s*1.4,Y+7,6,13,cold?-1:.35+.65*k,{col:cold?'#a39a90':'#c98864',e:1.8});q.fillStyle=cold?'#a69b90':'#cbb799';q.fillRect(X-8,Y+7,16,3)}
 for(let i=0;i<5;i++){const[X,Y,s]=potHole(R,i);gkArch(q,X,Y+8,4.5+9*s,17,cold?-1:.35+.65*k,{col:cold?'#a39a90':'#d0936c'})}
 /* the stoke hole in front, below the ledge, with its iron door open and the coal in front of it */
 {const X=0,Y=gkPF+r*gkPK+2.5;if(!cold)gkWarm(q,X,Y-6,26,.5);gkArch(q,X,Y-1,17,13,cold?-1:.55,{col:'#8d8172',e:3});if(!cold){q.strokeStyle='#2a2420';q.lineWidth=1.3;for(let i=-2;i<3;i++){q.beginPath();q.moveTo(i*3.2,Y-1);q.lineTo(i*3.2,Y-8);q.stroke()}}
  q.fillStyle='#33363c';lkRR(q,10.5,Y-13,7.5,13,1.4);q.fill();q.fillStyle='rgba(255,255,255,.2)';q.fillRect(11,Y-12.4,1,11.6);if(!cold){for(let i=0;i<34;i++){const a=hsh(i*3.1)*TAU,u=Math.sqrt(hsh(i*7.7)),x=-30+Math.cos(a)*u*13,y=Y+7+Math.sin(a)*u*4.5-(1-u)*7;q.fillStyle='#0f0e10';q.beginPath();q.arc(x+.5,y+.8,2.4,0,TAU);q.fill();q.fillStyle=['#2c2b2f','#3a393f','#222125'][i%3];q.beginPath();q.arc(x,y,2.2,0,TAU);q.fill();q.fillStyle='rgba(210,220,235,.3)';q.fillRect(x-1,y-1.2,1.2,.8)}}}
 gkWear(q,-r*1.2,-112,r*2.4,112+gkPF+r*.7,cold?.9:.55,R)}
function potFurnace(g,cx,cy,R,t,o){o=o||{};const hot=o.hot||0,run=o.blow||0,cold=o.cold,r=R*1.28,hs=Math.round(clamp(.25+.75*hot,0,1)*3),b=[r*1.35,150,r*1.35,r*.9+14],art=()=>gkB('pot'+R+(cold?'c':hs),cx,cy,b,q=>potArt(q,R,hs/3,cold),g);
 if(cold||g!==ctx)return art();
 /* firelight on the floor of the cone, then the furnace itself among the people */
 const h=.3+.7*hot,tp=o.tapping?1:0;irGlow(cx,cy+r*.7,r*2.5,r*1.05,'#ff8a2e',.34*h*gkFl(1));irGlow(cx,cy+r*.62+8,40,13,'#ffb254',.55*gkFl(5,.3));
 lkTall(cy+gkPF+4,[cx-r*1.05,cy-100,cx+r*1.05,cy+gkPF],()=>{const g2=ctx;gkB('pot'+R+hs,cx,cy,b,q=>potArt(q,R,hs/3,0));
  for(let i=0;i<5;i++){const[X,Y,s]=potHole(R,i);irGlow(cx+X,cy+Y,15+12*s,17+7*s,'#ff9d3c',.6*h*gkFl(i*1.7,.22))}
  for(const s of[-1,1])irGlow(cx+s*r,cy+gkPF-potZ(R)*OK,22,19,'#ffab4a',(s>0&&tp?1:.55)*h*gkFl(s*3+4,.22));irGlow(cx,cy+gkPF+r*gkPK-4,22,13,'#ff8a2e',.7*gkFl(9,.3));
  if(run>0&&!RM)for(let i=0;i<4;i++){const f=(T*.32+i/4)%1;g2.fillStyle=`rgba(255,${190+30*i},130,${.16*(1-f)*min(1,f*6)})`;g2.beginPath();g2.arc(cx+Math.sin(i*2.3+T)*4,cy-96-f*44,5+f*10,0,TAU);g2.fill()}})}
/* where the batch goes in (tilt < 0: the west working hole) and where the glass comes out (tilt > 0: the east glory hole) */
function potPt(cx,cy,R,tl){const P=POTZ(R),top=[cx,cy-94],k=clamp(Math.abs(tl)/1.2,0,1),sx=cx+(tl<0?-1:1)*P.rad*1.02,sy=cy-P.wall*.58*OK;return[lerp(top[0],sx,k),lerp(top[1],sy,k)]}
{const C0=SK2.converter,P0=SK2.convPt;
 SK2.converter=function(g,cx,cy,R,t,o){if(FUT()||o&&o.ld)return C0(g,cx,cy,R,t,o);const mb=!(cx===F.x&&cy===F.y);potFurnace(g,cx,cy,R,t,Object.assign({},o,{cold:mb}))};
 SK2.convPt=function(cx,cy,R,tl,s){if(era()===0&&cx===F.x&&cy===F.y&&s>1)return potPt(cx,cy,R,tl);return P0(cx,cy,R,tl,s)}}

/* ===== the mixing room (era 0, the ironworks plot) =====
   Sand, soda ash and limestone are weighed and mixed cold into "batch". The blast furnace's place holds a low brick mixing room;
   men wheel the batch on planks to the furnace. Nothing glows here. (GLASS-EPOKE1.md) */
let tbAs0=0;/* glass hook (b): 5zb sets this while it borrows the hand-era drawings (mixing room, lehr, trays, carriers) for eras 1–2 */
const gBar=()=>!FUT()&&(era()===0||tbAs0>0)&&!rjEra();
const BATCH='#e4ddca',BATCH2='#c9c1aa';
/* falling batch: a short curtain of pale powder from (x0,y0) to (x1,y1) */
function batchFall(x0,y0,x1,y1,w){if(!inView((x0+x1)/2,(y0+y1)/2,120))return;w=w==null?1:w;const p=ctx;p.save();p.lineCap='round';p.strokeStyle='rgba(228,221,202,.5)';p.lineWidth=5*w;p.beginPath();p.moveTo(x0,y0);p.quadraticCurveTo(lerp(x0,x1,.6),lerp(y0,y1,.3),x1,y1);p.stroke();p.restore();
 for(let i=0;i<12;i++){const ph=((RM?i/12:T*1.6+i/12)%1),x=lerp(x0,x1,ph)+(hsh(i*3.1)-.5)*6*w,y=lerp(y0,y1,ph)+ph*ph*6;p.fillStyle=i%2?'#f6f1e4':BATCH2;p.globalAlpha=.85*(1-ph*.4);p.beginPath();p.arc(x,y,1.2+1.1*w,0,TAU);p.fill()}
 p.globalAlpha=1;p.fillStyle='rgba(240,235,222,.16)';for(let i=0;i<3;i++){const f=RM?.5:(T*.9+i/3)%1;p.beginPath();p.arc(x1+(i-1)*5*w,y1-f*6*w,(5+8*f)*w*(1-f*.3),0,TAU);p.fill()}}
/* the building: footprint 156 × 92, brick with a slate roof; two wide arches show the mixing floor, the batch goes out by the east door */
const BH={w:156,d:92,h:84};
function batchArt(q,lit){const w=BH.w,x0=-w/2,x1=w/2,yb=BH.d/2,H=BH.h*OK,B=GKC.brick;
 lkBox(q,x0-5,-BH.d/2,w+10,BH.d+5,5,GKC.stone,{r:2});gkBlock(q,x0,-BH.d/2,w,BH.d,BH.h,{});q.fillStyle=gkH(q,x0,x1,'#c9b397','#a48e74','#75654f');q.fillRect(x0-1,yb-H+7,w+2,3.4);q.fillRect(x0-1,yb-5,w+2,5);for(const x of[x0,x1-7]){for(let i=0;i<7;i++){q.fillStyle=lkL('#b7a288',x<0?.16:-.2);q.fillRect(x+(i&1?0:x<0?0:-3),yb-5-(i+1)*6.4,i&1?7:10,5.8)}}
 /* the mixing floor behind two arches: lamp light, a heap of white batch and one of sand, shovels against the wall */
 for(const[x,i]of[[-49,0],[-9,1]]){const W=33,h=38,yf=yb-1,P=()=>{q.beginPath();q.moveTo(x-W/2,yf);q.lineTo(x-W/2,yf-h+W/2);q.arc(x,yf-h+W/2,W/2,PI,0);q.lineTo(x+W/2,yf);q.closePath()};gkArch(q,x,yf,W,h,-1,{e:4.5,col:'#d0a07c'});q.save();P();q.clip();const l=q.createRadialGradient(x+2,yf-h+10,1,x,yf-14,34);l.addColorStop(0,lit?'#ffdf9a':'#6a5540');l.addColorStop(.35,lit?'#c98a48':'#4a392b');l.addColorStop(1,lit?'#4a2c1a':'#1f1712');q.fillStyle=l;q.fillRect(x-20,yf-h-2,40,h+4);gkBrick(q,x-20,yf-h,40,h-10,4,.5);
  q.fillStyle=gkV(q,yf-11,yf,lit?'#7a5638':'#33271e',lit?'#a87c52':'#4a392b');q.fillRect(x-20,yf-11,40,12);gkHeap(q,x+(i?-3:3),yf-3,i?13:15,4,i?20:24,i?'#d8c491':GKC.lime,i+3,50);q.strokeStyle='#6d4c30';q.lineWidth=1.6;q.beginPath();q.moveTo(x-14,yf-2);q.lineTo(x-9,yf-24);q.stroke();q.fillStyle='#8b929a';q.fillRect(x-16.4,yf-6,5,5);
  q.fillStyle='rgba(0,0,0,.4)';q.fillRect(x-W/2,yf-h,5,h);q.restore();q.fillStyle='#bfa98c';q.fillRect(x-W/2-6,yf-1,W+12,3)}
 /* the east door with its lintel, and the little window over it */
 {const x=x1-26;q.fillStyle='#d8c5a6';q.fillRect(x-14,yb-37,28,37);q.fillStyle='#14100d';q.fillRect(x-10.5,yb-33,21,33);if(lit){q.fillStyle=gkV(q,yb-33,yb,'rgba(255,190,100,.5)','rgba(255,170,80,.12)');q.fillRect(x-10.5,yb-33,21,33)}gkWood(q,x+7,yb-33,3.5,33,4,1,GKC.wood2);q.fillStyle='rgba(228,221,202,.75)';q.beginPath();q.ellipse(x,yb,14,3.4,0,0,TAU);q.fill()}
 /* roof with a louvred lantern: the dust of the mixing floor goes out there */
 const R=gkRoof(q,x0,-BH.d/2,w,BH.d,BH.h,36,7);{const y=R.yr;q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-36,y+9,80,8);lkBox(q,-40,y-6,80,15,18,GKC.wood2,{r:1});q.fillStyle='#241912';for(let i=0;i<5;i++)q.fillRect(-37,y+9-2.6-i*2.1,74,1.1);gkRoof(q,-40,y-6,80,15,18,9,4)}
 /* a lamp on the wall between the arches */
 q.strokeStyle='#26292e';q.lineWidth=1.6;q.beginPath();q.moveTo(-29,yb-41);q.lineTo(-29,yb-34);q.stroke();q.fillStyle='#2b2e33';q.fillRect(-32,yb-35,6,2);q.fillStyle=lit?'#ffe9a8':'#8d8a78';q.fillRect(-31.4,yb-33,4.8,6);q.fillStyle='#2b2e33';q.fillRect(-32,yb-27,6,1.6);if(lit)gkWarm(q,-29,yb-30,30,.42);gkWear(q,x0-6,-100,w+12,150,.6,4)}
function batchHouse(g,cx,cy,t,o){o=o||{};const run=o.run||0,lit=run>0?1:0,b=[96,140,96,60];if(g!==ctx)return gkB('bh'+lit,cx,cy,b,q=>batchArt(q,lit),g);
 if(lit){irGlow(cx-29,cy+52,74,20,'#ffb45a',.3);irGlow(cx-29,cy+17,20,16,'#ffce7a',.4)}
 lkTall(cy+BH.d/2,[cx-84,cy-116,cx+84,cy+10],()=>{gkB('bh'+lit,cx,cy,b,q=>batchArt(q,lit));if(o.tapping){ctx.fillStyle='rgba(236,230,214,.35)';ctx.beginPath();ctx.ellipse(cx+BH.w/2-26,cy+BH.d/2-6,12,7,0,0,TAU);ctx.fill()}
  if(run>0&&!RM)for(let i=0;i<4;i++){const f=(T*.3+i/4)%1;ctx.fillStyle=`rgba(236,230,214,${.2*(1-f)*min(1,f*6)*run})`;ctx.beginPath();ctx.arc(cx+(hsh(i*3.3)-.5)*60+f*10,cy-96-f*26,4+f*9,0,TAU);ctx.fill()}})}
const BHdoor=()=>[RJX+BH.w/2-26,RJY+BH.d/2];
{const BF0=SK2.blastFurnace;SK2.blastFurnace=function(g,cx,cy,t,o){if(!G0())/* glass hook (b) */return BF0(g,cx,cy,t,o);batchHouse(g,cx,cy,t,o)}}
/* sand washers instead of hot-blast stoves: a long wooden trough on trestles; water runs through, a man rakes the sand against it so clay and iron wash away */
{const CW0=SK2.cowper;SK2.cowper=function(g,x,y,t,blast,on){if(rjEra()||!G0())/* glass hook (b) */return CW0(g,x,y,t,blast,on);
 gkB('wash'+(on?1:0),x,y,[42,46,46,30],q=>{q.fillStyle='rgba(0,0,0,.26)';q.fillRect(-28,-2,64,22);for(const X of[-27,20])for(const Y of[-14,8])lkBox(q,X,Y,5,6,14,GKC.wood2,{r:1});lkBox(q,-31,-20,62,34,13,GKC.wood,{z:12,r:2,front:GKC.wood2});gkWood(q,-31,14-25*OK,62,13*OK,4,0,GKC.wood2);const Y=-20-25*OK;q.fillStyle='#2f2118';q.fillRect(-28,Y+3,56,28);q.fillStyle=on?gkV(q,Y+3,Y+31,'#355c62','#6fa3a6'):gkV(q,Y+3,Y+31,'#3d3a30','#7a6c4c');q.fillRect(-26.5,Y+5,53,25);
  gkHeap(q,-13,Y+24,13,4.5,12,'#d8c491',2,40);for(let i=0;i<26;i++){q.fillStyle=i%2?'#e2d3a4':'#bba878';q.globalAlpha=.6;q.fillRect(-24+hsh(i)*46,Y+8+hsh(i*7)*19,2.2,1.2)}q.globalAlpha=1;for(const X of[-9,9])lkBox(q,X,-20,2.6,34,3,GKC.wood2,{z:24,r:1});
  /* the hand pump that feeds it, and the spout with muddy water */
  lkCyl(q,-36,2,4,40,GKC.iron2,{bands:[[30,3,GKC.iron]]});q.strokeStyle='#2b2e33';q.lineWidth=2.2;q.beginPath();q.moveTo(-36,-24);q.lineTo(-24,-31);q.stroke();q.fillStyle='#4b4f56';q.fillRect(-36,-20,9,3);lkBox(q,30,-6,10,8,4,GKC.wood2,{z:10,r:1})});
 if(on){const Y=y-20-25*OK,k=RM?0:(t*14)%8;g.strokeStyle='rgba(230,248,250,.5)';g.lineWidth=1;g.beginPath();for(let j=0;j<3;j++)for(let i=0;i<4;i++){const X=x-24+((i*13+k*1.6+j*5)%50);g.moveTo(X,Y+9+j*7);g.quadraticCurveTo(X+2.5,Y+7.6+j*7,X+5,Y+9+j*7)}g.stroke();SK.line(g,x+39,y-9,x+42,y+8,'rgba(170,140,96,.8)',3)}}}
{const DC0=drawCowpers;drawCowpers=function(){if(!gBar())return DC0();const lvC=lv('cowper'),n=lvC?min(4,1+floor(lvC/5)):0,on=rjRun()>0;
 if(!n){gkB('unw',-268,232,[44,34,44,20],q=>{q.fillStyle='rgba(0,0,0,.26)';q.beginPath();q.ellipse(5,3,34,13,0,0,TAU);q.fill();gkHeap(q,0,0,31,12,30,'#a08a5c',7);gkCask(q,30,8,.7,GKC.wood2,'#5d7f84')});if(!rjClosed())labFix('kaldbl',t_('KALDBLÅST'),-268,254,10,C.uidim)}
 for(let i=0;i<4;i++){const x=-470+i*70;if(i<n)SK2.cowper(g,x,240,T,0,on)}}}
/* the wooden batch chute from the mixing room's door to the cart road, and the bagging chute to the sale (live only while batch runs) */
function gkChute(q,p,w,z){const L=(dx,dy,c,lw)=>{q.strokeStyle=c;q.lineWidth=lw;q.lineJoin='round';q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0]+dx,a[1]+dy):q.moveTo(a[0]+dx,a[1]+dy));q.stroke()};L(4,9,'rgba(0,0,0,.24)',w+3);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],X=(a[0]+b[0])/2,Y=(a[1]+b[1])/2;q.fillStyle='#4a3422';q.fillRect(X-2,Y,4,z);q.fillRect(X-6,Y+z-2,12,3)}L(0,4,lkL(GKC.wood2,-.3),w+3);L(0,0,GKC.wood,w+3);L(0,.8,'#3a281a',w-2.6);L(-.4,-w*.42,'rgba(255,226,184,.4)',1)}
function gkFlow(p,w){const S_=(c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke()};S_(BATCH2,w);g.setLineDash([4,5]);g.lineDashOffset=RM?0:-T*26;S_('#fbf7ec',w*.6);g.setLineDash([])}
/* the ironworks plot as a whole in era 0: no dust catcher, no gas mains, no glowing runners, no pig-casting machine */
{const RJ0=drawRJ;drawRJ=function(){if(!gBar())return RJ0();if(rjGone()||!inView(-368,570,560))return;const cl=rjClosed(),run=rjRun();
 drawOreTrain();drawCoke();drawCowpers();gkTower();
 /* the weigh beam: every barrow of sand is weighed, then wheeled in at the west door of the mixing room (PSM 1889) */
 weighBeam(g,POS.skip.x,POS.skip.y-66,S.rj.ore/max(1,skipCap()));
 {const wd=[RJX-BH.w/2-6,RJY+BH.d/2-12],sc=[POS.skip.x+30,POS.skip.y-56];plankWay(g,sc,wd);
  const ph=RM?.3:(RJ.skipT*.25)%2,k=ph<1?ph:2-ph,on=run>0&&S.rj.ore>0;if(on||RM)barrowMan('wh0',lerp(sc[0],wd[0],k),lerp(sc[1],wd[1],k),ph<1?Math.atan2(wd[1]-sc[1],wd[0]-sc[0]):Math.atan2(sc[1]-wd[1],sc[0]-wd[0]),ph<1?'#d8c595':null)}
 gkRjChutes(BHdoor(),cl);
 SK2.blastFurnace(g,RJX,RJY,T,{run,tapping:RJ.tapping});gkRjSacks(cl);
 if(cl)gkRjShut();else gkRjScale()}}
function gkRjChutes(d,cl){const ch=[[d[0],d[1]],[-200,606],[-150,640],[-112,668]],bg=[[-150,640],[-40,640]];gkB('chute',-150,640,[110,50,130,60],q=>{const m=p=>p.map(a=>[a[0]+150,a[1]-640]);gkChute(q,m(bg),9,12);gkChute(q,m(ch),11,15)});if(RJ.tapping&&!RJ.overflow&&!cl)gkFlow(ch,6);if(RJ.overflow>0&&!cl)gkFlow(bg,5)}
/* bagging: a man wheels the sacks down a plank way to the sale */
function gkRjSacks(cl){const x=-40,y0=640,y1=900,mv=RJ.overflow>0&&!cl;plankWay(g,[x,y0],[x,y1]);if(mv){const ph=RM?.3:(T*.22)%2,k=ph<1?ph:2-ph;barrowMan('wsack',x,lerp(y0,y1,k),ph<1?PI/2:-PI/2,ph<1?'#b89a6a':null)}for(let i=0;i<min(6,RJ.pig|0);i++)drawPig(x+24+(i%2)*14,y1-14-floor(i/2)*10,.7)}
function gkRjShut(){g.save();const z0=ZN.rjsup,z1=ZN.rj;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(18,20,24,.42)';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.restore();lkTall(RJY+300,null,()=>{const g=ctx;g.globalAlpha=.85;SK.box(g,RJX-60,RJY-40,120,28,'rgba(16,19,26,.9)','rgba(255,255,255,.2)',8);txt(t_('NEDLAGT'),RJX,RJY-26,14,C.uidim,800);g.globalAlpha=1})}
function gkRjScale(){const t=t_('SKIP')+' '+tf(S.rj.ore)+'/'+skipCap()+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'skip',x:POS.skip.x-w/2,y:POS.skip.y+44,w,h:15,pr:1,ax:POS.skip.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,RJ.starve>1.5?C.danger:C.ui,800,'center',3)})}

/* the soda store: white soda ash instead of black coke. It comes in casks and is kept dry in timber sheds */
function sodaShed(q,v){lkBox(q,-26,-24,52,46,5,GKC.stone,{r:1.5});const H=52*OK,yb=20;lkBox(q,-24,-22,48,42,52,GKC.wood,{r:1,front:GKC.wood2});gkWood(q,-24,yb-H,48,H,5.5,1,v?'#80603f':GKC.wood);q.fillStyle='#1d140e';q.fillRect(-17,yb-26,34,26);q.fillStyle=gkV(q,yb-26,yb,'#33241a','#5a4230');q.fillRect(-15.5,yb-24.5,31,24.5);gkCask(q,-8,yb-5,.62,lkL(GKC.wood,.1),GKC.lime);gkCask(q,4,yb-6,.62,GKC.wood);gkCask(q,-3,yb-1,.66,lkL(GKC.wood,.14),GKC.lime);gkSack(q,11,yb-1,.62,GKC.lime);
 for(const X of[-17.8,15.6])q.fillStyle=lkL(GKC.wood,.2),q.fillRect(X,yb-27,2.4,27);q.fillStyle=lkL(GKC.wood,.24);q.fillRect(-19,yb-28.4,38,3);gkRoof(q,-24,-22,48,42,52,24,4);gkWear(q,-32,-70,64,94,.5,v+2)}
drawCoke=function(){const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,u=rjSupCap('koks')>0?clamp(rate('s:koks')/(rjSupCap('koks')*60),0,1):0;
 if(!n){gkB('sodah',-616,196,[62,36,62,30],q=>{q.fillStyle='rgba(0,0,0,.26)';q.beginPath();q.ellipse(6,6,50,17,0,0,TAU);q.fill();gkCask(q,-34,-2,.95,GKC.wood);gkCask(q,-20,-6,.95,lkL(GKC.wood,.1));gkHeap(q,4,4,36,13,30,'#e2ddcf',4);gkCask(q,38,8,.95,GKC.wood,GKC.lime);gkSack(q,-32,14,.8,GKC.lime);gkSack(q,-20,17,.8,'#dcd4c2')});if(!rjClosed())labFix('koks',t_('KOKS KJØPES INN'),-616,232,10,C.uidim)}
 for(let i=0;i<3;i++)if(i<n)gkB('soda'+(i&1),-690+i*52,214,[36,84,36,30],q=>sodaShed(q,i&1));
 if(G0()){/* 1885: a man wheels the soda to the mixing room (no belts yet) */
  if(n&&u>.01&&!rjClosed()){const a=[-616,262],b=[RJX-BH.w/2-6,RJY+BH.d/2-30];plankWay(g,a,b);const ph=RM?.3:(T*.18)%2,k=ph<1?ph:2-ph;barrowMan('wsoda',lerp(a[0],b[0],k),lerp(a[1],b[1],k),ph<1?Math.atan2(b[1]-a[1],b[0]-a[0]):Math.atan2(a[1]-b[1],a[0]-b[0]),ph<1?'#efece2':null)}return}
 const items=(g2,L,w2,tt)=>{if(!n||u<.01)return;const nn=max(6,floor(L/16));for(let i=0;i<nn;i++){const p=((RM?i/nn:tt*.08*(.4+u)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#f4f1e8':'#cfcabd';SK.circ(g2,p,(hsh(i)-.5)*w2*.5,2.2);g2.fill()}};
 const cs=rjRun()>0?16+50*u:0;SK.belt(g,-540,224,-540,640,10,T,{trestle:true,speed:cs,items});SK.belt(g,-540,640,-500,664,10,T,{speed:cs,items})};

/* the batch box at the furnace: the barrows tip into it; it is pushed to the working hole and the batch is shovelled in */
{const HS0=drawHMStation,HP0=drawHMPour,CC0=drawConvCharge;
 drawHMStation=function(){if(!gBar())return HS0();if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const p=hmLadlePos(),hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1),fq=S.hm>.05?1+Math.round(f*4):0;
  gkB('hmpl',hp.x,hp.y,[46,20,46,24],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-39,-9,80,26,3);q.fill();for(let i=0;i<3;i++)lkBox(q,-40+i*27,-12,26,25,2,['#6d6a68','#76726f','#66635f'][i],{r:1.5})});dpB(p.x-26,p.y-12,52,26,16);
  gkB('hmbox'+fq,p.x,p.y,[34,40,34,18],q=>{for(const X of[-18,18]){lkCyl(q,X,12,4,3,'#1d1f23');q.fillStyle='#17181b';q.beginPath();q.arc(X,9,5,0,TAU);q.fill();q.fillStyle='#8a9098';q.beginPath();q.arc(X,9,2,0,TAU);q.fill()}lkBox(q,-27,-13,54,26,17,GKC.iron,{z:6,r:3,front:'#474c53'});irRivBox(q,-27,13-23*OK,54,17*OK);const Y=-13-23*OK;q.fillStyle='#1c1e22';lkRR(q,-24,Y+3,48,20,2);q.fill();if(fq){q.save();q.beginPath();q.rect(-24,Y-20,48,43);q.clip();gkHeap(q,0,Y+16,24,6.5,6+fq*4.2,BATCH,3,80);q.restore()}q.fillStyle='rgba(255,255,255,.28)';q.fillRect(-24,Y+22.4,48,1.2);for(const s of[-1,1]){q.strokeStyle=GKC.wood;q.lineWidth=3;q.beginPath();q.moveTo(s*27,-4);q.lineTo(s*33,-13);q.stroke()}});
  const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;
  LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.ui,800,'center',3)})};
 drawHMPour=function(){if(!gBar())return HP0();if(!usesHM())return;if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220)){const p=hmLadlePos();batchFall(G.torpPour[0],G.torpPour[1],p.x,p.y-16,1)}
  const p=hmLadlePos();if(!p.pour||!p.to)return;const to=[p.to[0],p.to[1]];lkTall(F.y+gkPF+5,null,()=>batchFall(p.x+18,p.y-18,to[0],to[1],.8))};
 /* the cullet goes in the same way: a barrow wheeled to the hole, no crane */
 drawConvCharge=function(){if(!gBar())return CC0();const c=F.ch;if(!c||ET()!=='conv')return;const k=c.t/c.dur,[mx,my]=convMouth();
  if(c.s>0&&k>.1&&k<.5){const kk=(k-.1)/.4,mv=ease(min(1,kk*2)),bx=lerp(POS.drop.x+84,mx-40,mv),by=lerp(POS.drop.y,my+22,mv);
   const an=Math.atan2(my+22-POS.drop.y,mx-40-POS.drop.x-84);barrowMan('wcull',bx-14,by,an,kk<.7?'cullet3':null,mv>=1);
   if(kk>.55)lkTall(F.y+gkPF+5,null,()=>SK.parts(10,2.5,5,T,(ff,a)=>gkShard(ctx,lerp(bx+14,mx,ff)+(a-.5)*8,lerp(by-14,my,ff)-Math.sin(ff*PI)*7,3.4,floor(a*20),GKSH[floor(a*7.99)])))}}}
/* rivets round the edge of a flat iron face */
function irRivBox(q,x,y,w,h){for(let i=0,n=Math.round(w/6);i<=n;i++)for(const Y of[y+1.8,y+h-2]){const X=x+2+(w-4)*i/n;q.fillStyle='rgba(0,0,0,.4)';q.fillRect(X-.5,Y-.1,1.6,1.6);q.fillStyle='rgba(255,240,220,.45)';q.fillRect(X-.7,Y-.7,1.1,1.1)}}


/* ===== sparks: glass does not spark =====
   In era 0 the only sparks are a few embers out of the coal fire, up the furnace's flue while it melts. Later eras keep the
   engine's sparks until they are made glass. */
{const ES0=emSparks;emSparks=function(){if(FUT()||era()!==0)return ES0();if(RM||F.stop||!(F.state==='melt'||F.state==='refine'))return;
 const x=F.x,y=F.y-94;if(!inView(x,y,120))return;ctx.lineCap='round';
 for(let i=0;i<4;i++){const u=T*.45+i*.618,ph=u%1,h=hsh(i*7+floor(u)),a=-PI/2+(h-.5)*.7,sp=90*(.5+.7*hsh(i*3+floor(u))),hx=x+Math.cos(a)*sp*ph+Math.sin(T*2+i)*4*ph,hy=y+Math.sin(a)*sp*ph;
  ctx.strokeStyle=h<.5?'#ffcf7a':'#ff9a3c';ctx.globalAlpha=(1-ph)*(ph<.1?ph/.1:1)*.75;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(hx-Math.cos(a)*3,hy-Math.sin(a)*3);ctx.lineTo(hx,hy);ctx.stroke()}ctx.globalAlpha=1}}

/* ===== the sand train (eras 0–1 wooden wagons): no rust streaks or red ore dust, pale sand dust instead; a fine sand load ===== */
{const OW0=oreWagonBake;oreWagonBake=function(q,s,A,seed){if(FUT()||s!==0)return OW0(q,s,A,seed);OW0(q,s,0,seed);
 vGrime(q,-44,-20,92,44,A,seed,{dust:1.6,dc:[214,196,148],dark:[70,58,40],chip:[220,205,165],film:[[-40,-15,80,30]],box:[[-40,-15,80,30]]})}}
{const OH0=oreHeapBake;oreHeapBake=function(q,seed){if(FUT())return OH0(q,seed);const R=dbRng(seed);
 const gr=q.createRadialGradient(-4,-3,2,0,0,36);gr.addColorStop(0,'#eadcae');gr.addColorStop(.7,'#cdb987');gr.addColorStop(1,'#a8925f');q.fillStyle=gr;q.beginPath();q.ellipse(0,0,35,10,0,0,TAU);q.fill();
 /* a soft ridge along the load and fine grains */
 q.fillStyle='rgba(255,248,225,.35)';q.beginPath();q.ellipse(-3,-2.5,24,3.2,0,0,TAU);q.fill();
 for(let i=0;i<220;i++){const a=R()*TAU,rr=Math.sqrt(R()),x=Math.cos(a)*rr*33,y=Math.sin(a)*rr*9;q.fillStyle=['#f3e7c4','#d8c595','#b8a478','#e6d6a8'][floor(R()*4)];q.fillRect(x,y,.7,.7)}}}

/* ===== era 0: the glass cone, the bottle shop at the glory holes, the carriers (GLASS-REALISME.md) =====
   Nothing is poured in a pot-furnace glasshouse: the gatherer takes glass from the pot on his pipe, the blower blows the bottle
   in an iron mould at his feet, and a carrier takes the bottles to the lehr. There is no overhead crane. So in era 0: no molten
   streams, no spark particles, no arc bolts; the pot crane is not drawn (its runway is not baked); the "ladle" is a tray of
   bottles, carried by two carriers. */
const G0=()=>!FUT()&&(era()===0||tbAs0>0);/* glass hook (b) */
{const S0=stream;stream=function(x0,y0,x1,y1,w){if(G0())return;return S0(x0,y0,x1,y1,w)}}
{const SP0=spark;spark=function(x,y,n,sp,c,life,up){if(G0())return;return SP0(x,y,n,sp,c,life,up)}}
{const B0=bolt;bolt=function(x,y,len){if(G0())return;return B0(x,y,len)}}
{const CB0=drawCraneBridge;drawCraneBridge=function(c){if(G0()&&c.id==='ose')return;return CB0(c)}}
{const CR0=crnRunway;crnRunway=function(f,id,st){if(G0()&&id==='ose'&&!st)return;return CR0(f,id,st)}}
Object.assign(EN,{'ØSEKRAN':'TAKING-IN','Øsekran':'Carriers','Venter på øsekranen':'Waiting for the carriers','Øsekrana kommer':'The carriers are coming',
 'Ekstra øse':'Extra tray','Støpeøse':'Bottle tray','Tapper stål i øsa!':'Bottles onto the tray!'});

/* a small actor for drawPerson (5_draw.js): fixed look, facing and "carrying" pose */
const GPPL={};const gPer=(k,face,carry)=>{const a=GPPL[k]||(GPPL[k]={look:{skin:['#e0b48c','#c98f62','#f0c9a4','#a8724a'][k.length%4],k:k.length},face:'d',stack:null});a.face=face;a.stack=carry?[1]:null;return a};
/* the bottle tray: a low wooden stand, the bottles upright on it in two rows; hot ones glow. x, y = the middle of its place on the floor */
const GKBC=['#6fbf9c','#9fdcc4','#6fbf9c','#c08a3e','#8fd0bc'];
function glassTray(g,x,y,f,hot,up){const H=up||0;gkB('tray',x,y-H,[36,34,36,26],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-29,-10,62,30,4);q.fill();for(const X of[-28,23])for(const Y of[-9,12])lkBox(q,X,Y,5,5,9,GKC.wood2,{r:1});lkBox(q,-31,-17,62,34,5,GKC.wood,{z:8,r:2,front:GKC.wood2});gkWood(q,-29,-24,58,30,6,0,lkL(GKC.wood,.06));lkBox(q,-31,13,62,4,5,GKC.wood2,{z:13,r:1});q.fillStyle='rgba(20,10,4,.3)';q.fillRect(-29,-24,58,2)},g);
 const n=Math.round(clamp(f,0,1)*12);if(hot>.3&&n&&g===ctx)irGlow(x,y-14-H,36,20,'#ff9a3c',.45*hot*n/12);for(let i=0;i<n;i++){const row=n>6?floor(i*2/n):0,c=row?i-Math.ceil(n/2):i;gkBotS(g,x-23+c*9.2+(row?3:0),y-9+row*11-H,.78,hot,GKBC[i%5])}
 gkB('trayf',x,y-H,[33,2,33,20],q=>{q.save();q.globalAlpha=.92;lkBox(q,-31,13,62,4,5,GKC.wood2,{z:13,r:1});q.restore()},g)}
{const DL0=drawLadle;drawLadle=function(L){if(!G0())return DL0(L);if(!inView(L.x,L.y,80))return;const f=L.sm>0?clamp(L.steel/L.sm,0,1):0,car=L.state==='carried',hot=L.state==='filling'||L.state==='await'||car?.55:.15;
 if(car){dpB(L.x-30,L.y-4,60,24,10);const c=CRm.ose,mv=c&&c.state&&c.state!=='idle'&&c.state!=='down'&&c.state!=='up',sw=mv&&!RM?Math.sin(T*11)*3:0,bob=mv&&!RM?Math.abs(Math.sin(T*11))*1.5:0;
  for(const s of[-1,1]){const a=gPer('tb'+(s<0?'a':'bb'),s<0?'r':'l',1);a.moving=false;drawPerson(a,L.x+s*40,L.y+16,bob,sw,'#7a6a58',false)}glassTray(g,L.x,L.y,f,hot,12)}
 else{dpB(L.x-30,L.y-10,60,26,12);glassTray(g,L.x,L.y,f,hot)}
 if(L.steel>.05&&L.state!=='filling'){const t=tf(L.steel)+' t';ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:L.x-w/2,y:L.y-54,w,h:16,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,11,C.ui,800,'center',3)})}}}

/* the bottle shop ("chair") at the east glory hole: a gatherer at the hole, the blower over the mould, a carrier taking the bottles to
   the tray. They work while the glass is being taken out (the engine's tap) and stand by otherwise. */
function bottleShop(){if(!G0()||F.stop||!inView(F.x+130,F.y,190))return;const R=convR(),P=POTZ(R),hx=F.x+P.rad*1.02,hy=F.y-P.wall*.58*OK,work=F.state==='tapping',t=RM?0:T,cyc=work?(RM?.45:(t*.4)%1):0;
 /* the marver: a polished iron slab on a stone block, where the gather is rolled; the water tub for the tools */
 {const x=hx+29,y=F.y+44;dpB(x-14,y-9,28,18,16);lkTall(y+9,null,()=>gkB('marv',x,y,[34,34,24,16],q=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-13,-6,32,17);gkBlock(q,-14,-9,28,18,15,{col:GKC.stone,s:5.5,top:'#82786b'});lkBox(q,-16,-11,32,21,4,'#7e868f',{z:15,r:1.5,top:'#a3abb4'});q.fillStyle='rgba(255,255,255,.5)';q.beginPath();q.moveTo(-12,-19);q.lineTo(-2,-19);q.lineTo(-8,-5);q.lineTo(-14,-5);q.fill();q.fillStyle='rgba(255,170,80,.3)';q.fillRect(4,-21,10,18);gkCask(q,-24,8,.74,GKC.wood,'#7fb4bb')}))}
 /* the gatherer at the hole: his pipe into the furnace, the gather glowing at its end when it comes out and is rolled on the slab */
 const gx=hx+45,gy=F.y+6,out=work?ease(clamp((cyc-.18)/.14,0,1))*(1-ease(clamp((cyc-.62)/.1,0,1))):0,tipx=lerp(hx+3,hx+30,out),tipy=lerp(hy+2,F.y+26,out);
 lkTall(gy,null,()=>{drawPerson(gPer('gath','l',0),gx,gy,0,0,'#6a5a4a',false);gkPipe(ctx,gx-6,gy-17,tipx,tipy);if(work&&cyc>.12&&cyc<.72)gkGob(ctx,tipx,tipy,4.4,6+2*Math.sin(t*6)*out,.3,1)});
 /* the blower on his step: the bubble hangs from the pipe and grows longer, then goes down into the iron mould and is blown full */
 const bx=hx+62,by=F.y+62,mx=bx+20,my=by+8,k=work?cyc:0,hang=work&&k<.5,u=clamp(k/.5,0,1),blow=work&&k>=.5&&k<.86;dpB(mx-8,my-6,16,12,16);
 lkTall(by+1,null,()=>{gkB('step',bx,by,[20,14,20,10],q=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-15,-2,34,11);lkBox(q,-17,-6,34,13,7,GKC.wood,{r:1.5,front:GKC.wood2});gkWood(q,-16,-10,32,12,4,0)});
  drawPerson(gPer('blow',hang?'r':'d',0),bx,by-4,blow&&!RM?Math.abs(Math.sin(t*3)):0,0,'#4a5a6a',false);
  if(hang){const sw=RM?0:Math.sin(t*3.2)*.22,a=1.12+sw,x1=bx+4+Math.cos(a)*25,y1=by-34+Math.sin(a)*25;gkPipe(ctx,bx+4,by-34,x1,y1);gkGob(ctx,x1+Math.cos(a)*(5+4*u),y1+Math.sin(a)*(5+4*u),4+2.4*u,6+6*u,a,1-.25*u)}});
 lkTall(my+7,null,()=>{const op=work&&k>=.86;gkB('bmould'+(op?1:0),mx,my,[17,28,17,10],q=>{q.fillStyle='rgba(0,0,0,.34)';q.beginPath();q.ellipse(3,2,13,5,0,0,TAU);q.fill();if(op)for(const s of[-1,1])lkCyl(q,s*8.4,0,5,22,GKC.iron,{});else{lkCyl(q,0,0,8,24,GKC.iron,{bands:[[4,3,GKC.iron2],[17,3,GKC.iron2]],open:'#17181b'});q.strokeStyle='rgba(0,0,0,.6)';q.lineWidth=1;q.beginPath();q.moveTo(0,2.6);q.lineTo(0,-12);q.stroke()}});
  if(blow){const f=clamp((k-.5)/.3,0,1);irGlow(mx,my-15,13,9,'#ffae4a',.9*(1-.4*f));gkPipe(ctx,bx+3,by-36,mx,my-16)}if(op)gkBotS(ctx,mx,my+1,.86,.85,GKBC[0])})}
{const C1=SK2.converter;SK2.converter=function(g,cx,cy,R,t,o){C1(g,cx,cy,R,t,o);if(cx===F.x&&cy===F.y&&G0()&&!(o&&o.ld))bottleShop()}}

/* the glass cone: the furnace stands in the middle of a tall brick cone that is its chimney and the workshop round it. The cone is cut
   away near the ground: its foot is a ring of thick brick wall with openings east (to the lehr) and west (charging), flagstones inside.
   Baked into the floor through crnRunway(f,'skrap'), which bakeFloor always calls first, so nothing is covered. */
{const BK0=crnRunway;
 crnRunway=function(f,id,st){if(G0()&&era()===0&&id==='skrap'&&!st&&F&&!F.stop){const cx=F.x,cy=F.y,Rc=232,W=11,hz=9;
   {const gr=f.createRadialGradient(cx,cy,40,cx,cy,Rc);gr.addColorStop(0,'rgba(96,62,40,.5)');gr.addColorStop(.6,'rgba(62,42,30,.42)');gr.addColorStop(1,'rgba(30,20,15,.5)');f.fillStyle=gr;f.beginPath();f.arc(cx,cy,Rc,0,TAU);f.fill()}
   /* flagstones in rings, worn smooth round the furnace */
   for(let r=104,j=0;r<Rc-12;r+=21,j++){const n=Math.round(r*TAU/34);for(let i=0;i<n;i++){const a0=(i+(j&1)*.5)/n*TAU,a1=a0+TAU/n-.018-.6/r,h=hsh(i*3.3+j*17);f.beginPath();f.arc(cx,cy,r+.8,a0,a1);f.arc(cx,cy,r+19.6,a1,a0,true);f.closePath();f.fillStyle=h>.6?'rgba(168,140,112,.24)':h>.25?'rgba(128,104,82,.24)':'rgba(70,54,44,.28)';f.fill();f.strokeStyle='rgba(255,232,200,.1)';f.lineWidth=1;f.beginPath();f.arc(cx,cy,h>.5?r+19:r+1.4,a0,a1);f.stroke()}}
   for(const[a0,a1]of[[-PI+.34,-.34],[.34,PI-.34]]){const ring=(r,w,c,dy)=>{f.strokeStyle=c;f.lineWidth=w;f.beginPath();f.arc(cx,cy+(dy||0),r,a0,a1);f.stroke()};f.lineCap='butt';
    f.save();f.translate(7,5);ring(Rc,W*2+3,'rgba(8,5,4,.4)');f.restore();for(let z=0;z<=hz;z++)ring(Rc,W*2,z<hz?['#5e2f20','#6d3826','#6d3826'][z%3]:'#b87552',-z);
    /* the cut top: two rows of bricks laid across the wall, light on the edge that faces the windows */
    f.save();f.translate(0,-hz);for(const[q0,q1]of[[-W,-.6],[.6,W]])for(let a=a0,i=0;a<a1-.01;a+=.044,i++){const h=hsh(i*5.1+q0+a0);f.fillStyle=h>.7?'#cf8d66':h>.3?'#b4714e':'#8f4f38';f.beginPath();f.arc(cx,cy,Rc+q0,a,a+.039);f.arc(cx,cy,Rc+q1,a+.039,a,true);f.closePath();f.fill()}f.lineWidth=1.4;f.strokeStyle='rgba(255,226,190,.5)';f.beginPath();f.arc(cx,cy,Rc+W-.6,Math.max(a0,-PI+.34),Math.min(a1,-PI*.35));f.stroke();f.beginPath();f.arc(cx,cy,Rc-W+.6,Math.max(a0,0),a1);f.stroke();f.restore();
    /* stone jambs at the openings */
    for(const a of[a0,a1])lkBox(f,cx+Math.cos(a)*Rc-14,cy+Math.sin(a)*Rc-9,28,18,18,'#a5957f',{r:2})}}
  return BK0(f,id,st)}}
/* 1885: the batch comes on barrow planks and the trays stand on stone: no rails in the cone and on the way to it (the engine's floor bakes tracks) */
{const T0=lfTrack;lfTrack=function(f,a,b,c,o){if(era()===0&&!FUT()&&!rjClosed()){if(c===POS.torpA||c===POS.torpB){plankWay(f,[a,c+3],[b,c+3]);return}
  if(o&&o.v&&c===POS.tap.x){for(let y=a,j=0;y<b;y+=22,j++)for(let i=0;i<2;i++){const h=hsh(j*3+i*7);f.fillStyle='rgba(14,9,6,.4)';SK.rr(f,c-30+i*31,y+1.5,30,21,3);f.fill();f.fillStyle=h>.5?'#7d7164':'#71665a';SK.rr(f,c-31+i*31,y,30,20,3);f.fill();f.fillStyle='rgba(255,236,206,.16)';f.fillRect(c-29+i*31,y+.6,26,1.4)}return}
  if(c===POS.oreTrainY){/* a cart road with ruts */f.save();const y=c;f.fillStyle='rgba(58,42,28,.5)';SK.rr(f,a,y-27,b-a,60,14);f.fill();for(const o2 of[-22,3,-1,25]){f.fillStyle='rgba(24,15,9,.45)';f.fillRect(a+6,y+o2,b-a-12,3.6);f.fillStyle='rgba(255,224,180,.12)';f.fillRect(a+6,y+o2+3.6,b-a-12,1.2)}for(let i=0;i<90;i++){f.fillStyle=hsh(i*3)>.5?'rgba(216,197,149,.3)':'rgba(30,20,12,.3)';f.fillRect(a+hsh(i*7.1)*(b-a),y-24+hsh(i*2.3)*54,2+hsh(i)*3,1.6)}f.restore();return}}
 return T0(f,a,b,c,o)}}
{const RV0=SK.railV;SK.railV=function(f,x,y0,y1,w){if(G0()&&x===POS.tap.x){lfTrack(f,y0,y1,x,{v:1});return}return RV0(f,x,y0,y1,w)}}


/* ===== the lehr (era 0, the ingot pit's place) =====
   Every bottle must be cooled slowly or it cracks. From the 1880s the bottles went on iron pans through a lehr: a long brick tunnel
   fired at one end, the pans pushed slowly from the hot end to the cold end. The engine's ingot pit drives it: 'prep' fires the
   lehr, 'pour' sets the bottles from the tray onto the pans at the hot end, 'solid' the pans move through, 'strip' the bottles are
   taken off at the cold end. The moulds are the pans; the mould store is the pan rack. (GLASS-REALISME.md) */
const LH={x0:-116,x1:116,y0:-44,y1:44,fb:28,col:[-66,-36,-6,24],lane:[-26,0,26],run:60};
/* a lehr pan: a shallow iron tray; S is the half-width; fill > 0 puts bottles on it, hot tints them. Baked at one size */
function lehrPan(g,x,y,S,fill,hot,o){const n=fill>0?max(1,Math.round(3*clamp(fill,0,1))):0,h=n?Math.round(clamp(hot,0,1)*6):0,c=lkCache('gkpan'+n+h,96,96,48,60,q=>{q.scale(3,3);q.translate(0,1);q.fillStyle='rgba(0,0,0,.34)';lkRR(q,-11.6,-7,26,16,1.6);q.fill();q.fillStyle='#24262a';lkRR(q,-13,-8.6,26,17.4,1.6);q.fill();q.fillStyle=gkH(q,-13,13,'#7b828a','#5b6168','#3b4046');lkRR(q,-13,-10,26,17,1.6);q.fill();q.fillStyle=gkV(q,-9,6,'#33373c','#4b5057');lkRR(q,-11.4,-8.6,22.8,14,1);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(-12.4,-9.8,24.8,.7);
  if(n)for(let r=0;r<n;r++)for(let i=0;i<4;i++){q.save();q.translate(-8.2+i*5.4+(r&1?1:0),-4.6+r*(n>1?8.4/(n-1):0));q.scale(.52,.52);gkBot(q,GKBC[(i+r*2)%5],h/6);q.restore()}});const k=S/13;g.drawImage(c.e,x-16*k,y-20*k,32*k,32*k)}
{const M0=SK.mould;SK.mould=function(g,x,y,S,fill,hot,o){if(!G0())return M0(g,x,y,S,fill,hot,o);lehrPan(g,x,y,S*.9,fill,hot,o)}}
{const DM0=drawMould;drawMould=function(x,y,sc,hot){if(!G0())return DM0(x,y,sc,hot);lehrPan(ctx,x,y,9*sc,0,0)}}
/* lehr coal (the runner-brick store) */
function gkCoal(q,x,y,rx,ry,h,seed){const L=[];for(let i=0,n=Math.round(rx*(ry+h*.5)*.22);i<n;i++){const a=hsh(i*3.1+seed)*TAU,u=Math.sqrt(hsh(i*7.7+seed));L.push([x+Math.cos(a)*u*rx,y+Math.sin(a)*u*ry*(Math.sin(a)<0?.6:1)-(1-u)*h*OK*1.1,i])}L.sort((a,b)=>a[1]-b[1]);for(const[X,Y,i]of L){const s=1.5+hsh(i*1.7+seed)*1.5;q.fillStyle='#0b0a0c';q.beginPath();q.arc(X+.5,Y+.8,s+.3,0,TAU);q.fill();q.fillStyle=['#2b2a2f','#38373d','#201f23'][i%3];q.beginPath();q.arc(X,Y,s,0,TAU);q.fill();q.fillStyle='rgba(214,224,240,.35)';q.fillRect(X-s*.5,Y-s*.6,s*.6,.7)}}
{const DB0=drawBrick;drawBrick=function(x,y,s,hole){if(!G0()||hole!==1)return DB0(x,y,s,hole);gkItem('coal',x,y,s,q=>{q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(1.6,3.6,11,5,0,0,TAU);q.fill();gkCask(q,0,4,.95,GKC.wood);gkCoal(q,0,-11,7,3,6,2)})}}
/* the lehr drawn cut open (all three early eras): floor, back wall, fire end and front wall; the pans go in between. G = its box */
function gkLehr(q,G,o){const{x0,x1,y0,y1}=G,w=x1-x0,d=y1-y0,B=GKC.brick,hb=G.hb||34,hf=11;if(o.part===0){
  q.fillStyle='rgba(0,0,0,.3)';lkRR(q,x0-8,y0-6,w+22,d+18,5);q.fill();lkBox(q,x0-12,y0-12,w+24,d+24,4,GKC.stone,{r:3});q.strokeStyle='rgba(40,28,18,.25)';q.lineWidth=1;for(let x=x0+14;x<x1+8;x+=26){q.beginPath();q.moveTo(x,y1+9);q.lineTo(x,y1+12);q.stroke()}
  /* the floor of the tunnel: red at the fire, grey at the cold end; plate rails for the pans */
  q.fillStyle=gkH(q,x0,x1,'#d8661f','#8a3f20','#4f3528','#3b332d','#38332f');q.fillRect(x0,y0-4,w,d+4);q.save();q.globalAlpha=.6;gkBrick(q,x0,y0-4,w,d+4,6,.8);q.restore();for(const ly of G.rail){for(const e of[-6,6]){q.fillStyle='rgba(0,0,0,.45)';q.fillRect(x0+G.fb,ly+e+1,w-G.fb,1.6);q.fillStyle='#8b8f94';q.fillRect(x0+G.fb,ly+e-.6,w-G.fb,1.6);q.fillStyle='rgba(255,255,255,.35)';q.fillRect(x0+G.fb,ly+e-.6,w-G.fb,.6)}}
  /* back wall, its inside seen: warm near the fire, small vents along it, the spring of the vault on top */
  const H=hb*OK;q.fillStyle=gkH(q,x0,x1,'#e07a34','#a85735','#80472f','#6a4030');q.fillRect(x0,y0-4-H,w,H);gkBrick(q,x0,y0-4-H,w,H,4.4);q.fillStyle=gkV(q,y0-4-H,y0-4,'rgba(20,8,4,.42)','rgba(20,8,4,0)','rgba(20,8,4,.3)');q.fillRect(x0,y0-4-H,w,H);lkBox(q,x0-3,y0-15,w+6,11,6,lkL(B,.04),{z:hb,r:1.5});gkBrick(q,x0-2,y0-15-(hb+6)*OK,w+4,10,4.6,.8);
  for(let x=x0+G.fb+26;x<x1-10;x+=40)gkArch(q,x,y0-5,8,11,-1,{e:1.6,col:'#b06f4d'});return}
 if(o.part===1){/* the fire end: a brick block with a stack behind, its fire door in front; warm vault over the first pans */
  const f=G.fb+4,Hb=44;gkStack(q,x0+8,y0-8,10,8,104,GKC.brick2,{lit:o.fire,hoops:[34,74]});gkBlock(q,x0-8,y0-10,f+8,d+18,Hb,{});q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x0+f,y0-4-hb*OK,5,d+4+hb*OK-8);const yf=y1+8;
  /* glow of the tunnel mouth on the east cheek of the block */q.fillStyle=gkV(q,y0-Hb*OK,y1,'rgba(255,170,80,0)','rgba(255,170,80,.5)');q.fillRect(x0+f-2.6,y0-Hb*OK+12,2.6,d+Hb*OK-16);if(o.fire)gkWarm(q,x0+10,yf-8,30,.55);gkSoot(q,x0+10,yf-15,24,22,.5);for(const[X,W]of G.door||[[x0+10,16]])gkArch(q,X,yf-1,W,15,o.fire?.6:-1,{e:3});
  for(const X of[x0-7,x0+f-5]){q.fillStyle=gkH(q,X,X+4,'#6b7179','#2c2f34');q.fillRect(X,yf-Hb*OK,4,Hb*OK)}q.fillStyle='#2c2f34';q.fillRect(x0-8,yf-Hb*OK+3,f+8,3);irRivL2(q,x0-6,yf-Hb*OK+4.4,x0+f-2,7);gkWear(q,x0-10,y0-46,f+16,d+60,.7,3);return}
 /* the low front wall, iron posts and tie bars over the open part */
 lkBox(q,x0+G.fb-2,y1,w-G.fb+5,9,hf,B,{r:1.5});gkBrick(q,x0+G.fb-2,y1+9-hf*OK,w-G.fb+5,hf*OK,4);gkBrick(q,x0+G.fb,y1-hf*OK,w-G.fb,8,4.6,.7);q.fillStyle='rgba(255,226,196,.4)';q.fillRect(x0+G.fb-2,y1-hf*OK,w-G.fb+5,1);
 for(let x=x0+G.fb+18;x<x1+2;x+=40){const X=min(x,x1-4),yt=y0-9-(hb+9)*OK,yb=y1+6-(hb-4)*OK;q.fillStyle=gkH(q,X-2,X+2.4,'#8b9199','#34383e');q.fillRect(X-2,yb,4.4,(hb-4)*OK+3);q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=3;q.beginPath();q.moveTo(X+2,yt+1);q.lineTo(X+2,yb+2);q.stroke();q.strokeStyle='#565b62';q.lineWidth=2.4;q.beginPath();q.moveTo(X,yt);q.lineTo(X,yb+1);q.stroke();q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=.7;q.beginPath();q.moveTo(X-.8,yt);q.lineTo(X-.8,yb);q.stroke()}}
function irRivL2(q,x0,y,x1,st){for(let x=x0;x<=x1;x+=st){q.fillStyle='rgba(0,0,0,.5)';q.fillRect(x-.5,y-.1,1.6,1.6);q.fillStyle='rgba(255,240,220,.5)';q.fillRect(x-.7,y-.7,1.1,1.1)}}
{const P0=drawPit;drawPit=function(){if(!G0())return P0();const p=POS.pit;if(!inView(p.x,p.y,220))return;gkPitDraw({x0:LH.x0,x1:LH.x1,y0:LH.y0,y1:LH.y1,fb:LH.fb,rail:LH.lane,run:LH.run,S:13},i=>[[LH.col[i%4],LH.lane[floor(i/4)]]])}}
/* the lehr at work: the engine's ingot pit drives it. at(i) = the places of pan i */
function gkPitDraw(G,at){const p=POS.pit,g=ctx,st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),sk=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0,hotK=pour?1:st==='solid'?1-sk*.85:st==='strip'?.12:0,fire=st==='prep'?clamp(PIT.t/max(.01,PIT.dur),0,1):1,tr=st==='solid'?ease(clamp(sk,0,1))*G.run:st==='strip'?G.run:0,take=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0,b=[150,150,170,100],k=G.key||'';
 gkB('lehr0'+k,p.x,p.y,b,q=>gkLehr(q,G,{part:0}));irGlow(p.x+G.x0+50,p.y,96,58,'#ff8a34',.5*(.3+.7*fire)*gkFl(2,.1));
 for(let i=0;i<12&&i<slotsMax();i++)for(const[dx,dy]of at(i)){const cx=p.x+dx,cy=p.y+dy;if(i<n){if(take>0){lehrPan(g,cx+tr,cy,G.S,0,0);g.globalAlpha=1-take;lehrPan(g,cx+tr,cy-take*12,G.S,1,hotK*.5);g.globalAlpha=1}else lehrPan(g,cx+tr,cy,G.S,pour?min(1,f*1.4):st==='idle'||st==='prep'?0:1,hotK*.9)}
  else if(i<n+S.kok.slots)lehrPan(g,cx,cy,G.S,0,0);else{g.fillStyle='rgba(255,236,206,.07)';lkRR(g,cx-G.S,cy-G.S*.7,G.S*2,G.S*1.4,2);g.fill();g.strokeStyle='rgba(255,236,206,.2)';g.lineWidth=1;g.stroke()}}
 if(hotK>.2)irGlow(p.x+tr*.8-10,p.y-6,92,46,'#ff9a3c',.42*hotK*(pour?clamp(f*1.4,0,1):1));
 gkB('lehr1'+k,p.x,p.y,b,q=>gkLehr(q,G,{part:1,fire:1}));for(const[X]of G.door||[[G.x0+10]]){irGlow(p.x+X,p.y+G.y1+2,22,17,'#ff9a3c',.75*(.35+.65*fire)*gkFl(X,.25));irGlow(p.x+X,p.y+G.y1+16,34,11,'#ff8a2e',.4*fire)}
 if(G.roof)G.roof(fire);gkB('lehr2'+k,p.x,p.y,b,q=>gkLehr(q,G,{part:2}));
 /* loading: bottles hop from the tray onto the pans at the hot end */
 if(pour&&PIT.L){const L=PIT.L,q0=at(0)[0];SK.parts(6,1.1,3,T,(ff,a)=>{const tx=p.x+at(floor(a*3.99))[0][0],ty=p.y+q0[1];gkBotS(g,lerp(L.x,tx,ff),lerp(L.y,ty,ff)-Math.sin(ff*PI)*12,.6,.55,GKBC[floor(a*4.99)])})}
 const y1=G.y1+12;if(st==='prep'){const u=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,p.y+y1+12,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,p.y+y1+20,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,p.y+y1+20,60*u,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,p.y+y1+12,11,C.danger,800,'center',3)}
/* the pan store: a timber rack with two shelves */
{const K0=drawKok;drawKok=function(){if(!G0())return K0();const p=POS.koklag;if(inView(p.x,p.y,90)){const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  gkB('panrack',p.x,p.y,[68,44,72,46],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-58,-26,124,64,4);q.fill();lkBox(q,-61,-30,122,64,7,GKC.wood,{r:2.5,front:GKC.wood2});gkWood(q,-59,-33,118,60,7.5,0,lkL(GKC.wood,.04));lkBox(q,-61,4,122,4,6,GKC.wood2,{z:7,r:1});for(const X of[-61,-22,18,57])lkBox(q,X,-30,4,62,5,GKC.wood2,{z:7,r:1})});
  for(let i=0;i<nr;i++)lehrPan(g,p.x-46+(i%6)*18.4,p.y-20+floor(i/6)*12-7,7.6,0,0);for(let i=0;i<nc;i++)lehrPan(g,p.x-46+(i%6)*18.4,p.y+14,7.6,0,clamp(cool[i]/coolT(),0,1)*.5);
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-46,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);irGlow(k.x,k.y,56,30,'#ff8a34',.22);for(let i=0;i<n;i++)lehrPan(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*14,7.6,0,.5);labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.ui)}}}
/* glows: hot bottles and the lehr glow far less than liquid steel */
{const GC0=glowC;glowC=function(x,y,r,col,a){if(G0()&&!(x===F.x&&y===F.y))a*=.4;return GC0(x,y,r,col,a)}}
Object.assign(EN,{
 'PLATE':'LEHR','bunnplata':'the lehr','KOKILLER · {0} klare':'PANS · {0} ready','{0} varme':'{0} hot',
 'Støpeblokk':'Bottles','støpeblokker':'bottles','{0} støpeblokker':'{0} bottles','Hent <span>støpeblokkene</span>':'Pick up the <span>bottles</span>',
 'Blokkhjelper':'Lehr man','Blokkene størkner …':'Annealing …','Støper':'Loading','Stigstøper':'Loading',
 'Stigstøping: stålet stiger i kokillene!':'The bottles go onto the pans in the lehr!','Strippekranen løfter av kokillene':'The pans reach the cold end – bottles off',
 'Murer kanaler …':'Firing the lehr …','Kanalstein klar':'Lehr fired','Ben i kanalene: −{0} %':'Cracked in the lehr: −{0}%',
 'Raskere størkning':'Faster annealing','Kanalsteinlager':'Lehr coal','Varmholdsmasse':'Packing straw','KANALSTEIN':'LEHR COAL','HETTEPULVER':'STRAW',
 'Flere kokiller':'More pans','Større kokiller':'Bigger pans','Raskere kokillekran':'Faster lehr men','Raskere oppsett':'Faster firing','Mindre kapp':'Fewer breakages',
 'Mangler kokiller!':'No pans!','Flaskehals: blokkstøping':'Bottleneck: the lehr'});
{const e=(o,k,v)=>{if(o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o[k]){o[k][2]=t;o[k][3]=d}};
 const U=IX.up;e(U,'kokup','More iron pans for the lehr, so a whole tray of bottles goes through at once.');e(U,'kokbig','Bigger pans: each takes more bottles.');
 e(U,'solid','A longer, better-fired lehr: the bottles are annealed faster and the lehr is free sooner.');e(U,'kran2','The lehr men carry empty and hot pans faster.');
 e(U,'kanal','A store of coal for the lehr fire: the lehr is fired much faster, and fewer bottles crack.');e(U,'hette','Straw to pack the bottles in: fewer break on the way, more good bottles to sell.');
 e(IX.hire,'blokk','Lehr men set pans in the lehr, carry coal, straw and hot pans, and sell the bottles.');
 e(IX.zone,'blokk','The lehr: a long brick tunnel fired at one end. The bottles go through on iron pans and cool slowly, so they do not crack.');
 const K=IX.kind;e(K,'kokk','Lehr pans: shallow iron trays that carry the bottles through the lehr.');e(K,'kokv','Hot pans from the cold end of the lehr. They cool on the rack before they are used again.');
 e(K,'kanal','Lehr coal: fuel for the lehr fire.');e(K,'hette','Packing straw: the bottles are packed in it so they do not break.');
 e(K,'ingot','Bottles: blown by hand in iron moulds and annealed in the lehr. Once the bottle machine is built, hand-blown pieces become art glass with a higher price.');
 const R=IX.ring;e4(R,'plate','Lehr','Put pans in here, plus coal and straw. The bottles are annealed on the pans.');e4(R,'koklag','Pan rack','Cold pans are taken from here to the lehr. Hot pans come back here to cool.');
 e4(R,'st_kanal','Lehr coal','Coal for the lehr fire. Carry it to the lehr.');e4(R,'st_hette','Packing straw','Bales of straw. Carry them to the lehr.');e4(R,'kokv','Hot pans','Pans from the cold end of the lehr. Carry them to the rack to cool.')}

/* ===== the sale wagon (eras 0–1, the steam-wagon style): a horse and a wooden wagon; crates of bottles as the load =====
   Horse-drawn delivery lasted into the 1920s (GLASS-REALISME.md). The engine's cab becomes the horse in the shafts. */
{const TA0=truckAxles;truckAxles=function(L,s){if(s!==0||FUT())return TA0(L,s);const len=L.b1-L.b0;return[L.b0+len*.22,L.b1-len*.2]}}
function horseTop(q,x,y,w,col){/* x: the horse's hindquarters, w: its length to the nose; top-down, nose to +x */
 const cx=x+w*.42;q.fillStyle='rgba(0,0,0,.22)';q.beginPath();q.ellipse(cx+3,y+4,w*.42,w*.16,0,0,TAU);q.fill();
 q.fillStyle='#2a1a10';q.beginPath();q.ellipse(x+2,y,w*.08,w*.05,0,0,TAU);q.fill();/* tail */
 const gr=q.createLinearGradient(0,y-w*.16,0,y+w*.16);gr.addColorStop(0,mix(col,'#ffffff',.18));gr.addColorStop(.5,col);gr.addColorStop(1,mix(col,'#000000',.3));
 q.fillStyle=gr;q.beginPath();q.ellipse(cx,y,w*.36,w*.21,0,0,TAU);q.fill();/* body */
 q.beginPath();q.ellipse(x+w*.84,y,w*.16,w*.09,0,0,TAU);q.fill();/* neck and head */
 q.fillStyle=mix(col,'#000000',.25);q.beginPath();q.ellipse(x+w*.98,y,w*.06,w*.045,0,0,TAU);q.fill();/* muzzle */
 q.fillStyle='#1c120c';q.fillRect(x+w*.56,y-1,w*.34,2);/* mane */
 for(const sd of[-1,1]){q.fillStyle=mix(col,'#000000',.2);q.beginPath();q.ellipse(x+w*.9,y+sd*w*.05,w*.02,w*.015,0,0,TAU);q.fill()}/* ears */
 q.strokeStyle='#2a1c12';q.lineWidth=1.6;q.beginPath();q.ellipse(x+w*.7,y,w*.035,w*.19,0,0,TAU);q.stroke();/* collar */
 q.lineWidth=1;q.beginPath();q.moveTo(x+w*.3,y-w*.15);q.lineTo(x+w*.3,y+w*.15);q.stroke()/* belly band */}
{const TB0=truckBake;truckBake=function(q,L,s,A,seed){if(s!==0||FUT())return TB0(q,L,s,A,seed);const{b0,b1,bw,c0,c1,cw}=L,len=b1-b0;
 vShadow(q,b0+3,-bw+5,len,2*bw,8,.9);
 for(const ax of truckAxles(L,s))for(const sd of[-1,1]){q.fillStyle='#3a2a1c';SK.rr(q,ax-13,sd*(bw+1)-2.2,26,4.4,1.6);q.fill();q.fillStyle='#6a4a30';q.fillRect(ax-1.5,sd*(bw+1)-2.2,3,4.4)}
 q.fillStyle='#3b2a1c';SK.rr(q,b0,-bw,len,2*bw,3);q.fill();vPlanks(q,b0+3,-bw+3,len-6,2*bw-6,0,7,'#7a5a3c',{seed,joint:1});
 q.strokeStyle='#4a3524';q.lineWidth=3;SK.rr(q,b0+1.5,-bw+1.5,len-3,2*bw-3,2.5);q.stroke();
 /* the driver's bench at the front of the wagon, with the driver's hat */
 q.fillStyle='#5a4028';q.fillRect(b1-14,-bw+4,10,2*bw-8);q.fillStyle='#2a2a2e';SK.circ(q,b1-9,-6,5.5);q.fill();q.fillStyle='#1a1a1d';SK.circ(q,b1-9,-6,3.4);q.fill();
 /* shafts and the horse */
 q.strokeStyle='#6a4a30';q.lineWidth=2.4;for(const sd of[-1,1]){q.beginPath();q.moveTo(b1,sd*14);q.lineTo(c1-6,sd*11);q.stroke()}
 horseTop(q,b1-2,0,c1-b1+15,'#7a5232');
 vLight(q,b0-6,-bw-10,c1-b0+16,2*bw+22)}}
/* no steam puffs from the horse */
{const VP0=vPuffs;vPuffs=function(x,y,col,n,life,rise,r0,r1,a,dx,ph0){if(col==='#d9d6cf'&&vSty()===0&&!FUT())return;return VP0(x,y,col,n,life,rise,r0,r1,a,dx,ph0)}}
/* crates of bottles: a wooden crate with the necks standing up in it (x, y = its back left corner on the floor) */
function bottleCrate(g,x,y,w,h){const c=lkCache('gkcr'+w+'x'+h,w+8,h+22,3,16,q=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(2,2,w+2,h);lkBox(q,0,0,w,h,9,GKC.wood,{r:1,top:'#3a281a',front:lkL(GKC.wood,.04)});const n=Math.max(3,Math.round(w/7));for(let r=0;r<2;r++)for(let i=0;i<n;i++){q.save();q.translate((i+.6)*w/n-.6,h*(.42+r*.4)-3);q.scale(.52,.5);gkBot(q,GKBC[(i+r)%5],0);q.restore()}q.fillStyle=gkH(q,0,w,lkL(GKC.wood,.2),lkL(GKC.wood,-.2));q.fillRect(0,h-6,w,6);q.fillStyle='rgba(40,20,8,.5)';q.fillRect(0,h-3.2,w,.8);q.fillStyle='rgba(255,226,184,.5)';q.fillRect(0,h-6,w,.8);q.fillStyle='rgba(40,20,8,.35)';q.fillRect(w/2-.5,h-6,1,6)});lkPut(c,x,y,g)}
{const TV0=drawTruckV;drawTruckV=function(cx,cy,v){if(!G0())return TV0(cx,cy,v);const o=v.off,s=vSty();g.save();g.beginPath();g.rect(cx-60,cy-140,120,WH);g.clip();g.translate(cx,cy+o);g.globalAlpha=1-clamp(o/500,0,.9);
 vBlit(truckSpr(TRK_V,1,'v'),0,0);const n=v.drive?v.cap:v.load;for(let i=0;i<n;i++){const r=floor(i/2),c=i%2;bottleCrate(g,-30+c*32,-96+r*24,28,12)}
 g.save();g.rotate(PI/2);truckLive(TRK_V,s,o,truckState(v));g.restore();g.restore()}}
Object.assign(EN,{'Cowpere':'Sand washers','cowpere':'sand washers','KALDBLÅST':'UNWASHED','Sinterverk':'Weighing room','Pelletverk':'Batch mixer',
 'Masseljern':'Washed sand','masseljern':'washed sand','Overskudd støpes til masseljern':'Surplus washed sand is sold','Varmholdsmasse':'Packing crates','HETTEPULVER':'CRATES','Lastebil':'Wagon'});
{const e=(o,k,v)=>{if(o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o[k]){o[k][2]=t;o[k][3]=d}};
 e(IX.up,'cowper','Sand washers: water troughs that wash the clay and iron out of the sand. Clean sand gives more good batch.');
 e(IX.up,'sinter','A weighing room, and later a batch mixer: every batch is weighed to the recipe and mixed evenly, so more good glass comes out of every tonne of sand.');
 e(IX.up,'hette','Wooden crates with partitions to pack the bottles in: fewer break on the way, more good bottles to sell.');
 e(IX.zone,'rjsup','Supplies for the mixing room: the soda ash store and the sand washers. The mixing room can’t mix faster than its supplies.');
 e(IX.zone,'rj','The mixing room: washed sand, soda ash and limestone are weighed and mixed cold into batch, which goes by cart to the furnace hall. When the furnace hall needs no more, washed sand is sold.');
 e(IX.kind,'pig','Washed sand: clean glass sand that the furnace hall does not need, sold by the sack.');
 e(IX.kind,'hette','Packing crates: wooden crates with partitions for the bottles.');
 e4(IX.ring,'st_hette','Packing crates','Stacks of crates. Carry them to the lehr.');
 e4(IX.ring,'rjsale','Sale at the mixing room','Washed sand is sold here.');
 e4(IX.misc,'pigm','Bagging','Washed sand that the furnace hall does not need is bagged here and sold.');
 e(IX.sw,'rjsw','Switch: the batch goes to the furnace hall, or the washed sand is bagged for sale. Stand on it to flip.')}
RTS.rjsw.opts=[[1,'Furnace hall','The batch goes to the pot furnace and is melted into glass.'],[0,'Sale','The washed sand is bagged and sold.']];
/* packing crates instead of straw bales (the hot-top item) */
{const DS1=drawSack;drawSack=function(x,y,sc,kk,col){if(!G0()||col!==C.hette)return DS1(x,y,sc,kk,col);ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);bottleCrate(ctx,-11,-7,22,13);ctx.restore()}}

/* ===== era 0: barrows and the weigh beam instead of the skip and the grab cranes (PSM Dec 1889: "large wooden wheelbarrows come
   and go, stopping long enough only to have their weight taken") ===== */
/* a plank way: one strip of ten planks is baked and laid end to end */
function plankWay(g,a,b){const L=hyp(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]),c=lkCache('gkplank',260,28,0,12,q=>{q.fillStyle='rgba(8,5,3,.36)';q.fillRect(0,-7,260,19);for(let i=0;i<10;i++){const h=hsh(i*3.7+1),x=i*26,y=(h-.5)*2,cc=['#8f6e4b','#80613f','#987655'][i%3];q.fillStyle=lkL(cc,-.45);q.fillRect(x+.5,y+6.4,25,2.6);q.fillStyle=gkV(q,y-9,y+7,lkL(cc,.16),cc,lkL(cc,-.1));q.fillRect(x+.5,y-9,25,16);q.fillStyle='rgba(40,22,10,.32)';for(let j=0;j<3;j++)q.fillRect(x+1,y-6+j*5+hsh(i+j)*2,24,.7);q.fillStyle='rgba(255,230,190,.26)';q.fillRect(x+.5,y-9,25,1);q.fillStyle='rgba(230,214,178,.12)';q.fillRect(x+1,y-2.6,24,4);for(const u of[3,22]){q.fillStyle='#2b241e';q.fillRect(x+u,y-6,1.3,1.3);q.fillRect(x+u,y+3,1.3,1.3)}}});
 g.save();g.translate(a[0],a[1]);g.rotate(an);for(let x=0;x<L;x+=260){const w=min(260,L-x);g.drawImage(c.e,0,0,w*2,56,x,-12,w,28)}g.restore()}
/* the scale: a wooden platform with a pile of sand, an iron post with beam, counterweight and brass pointer */
function weighBeam(g,x,y,fill){const n=fill>0?1+Math.round(clamp(fill,0,1)*4):0;gkB('scale'+n,x,y,[42,64,52,34],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-26,-4,66,32,3);q.fill();lkBox(q,-30,-10,58,33,8,GKC.wood,{r:2,front:GKC.wood2});gkWood(q,-29,-14,56,31,6,1,GKC.wood);q.strokeStyle='#3a3e44';q.lineWidth=2;q.strokeRect(-28.5,-13.6,55,29.6);if(n)gkHeap(q,-3,6,11+n*2.2,5+n,8+n*5,'#d8c491',3);
  lkBox(q,29,-9,12,12,6,GKC.stone,{r:2});lkCyl(q,35,-3,3,72,GKC.iron,{z:6,bands:[[2,4,GKC.iron2],[64,5,GKC.brass]]})});
 const tilt=((RM?.5:clamp(fill,0,1))*4-2)*.04,g2=g;g2.save();g2.translate(x+35,y-50);g2.rotate(tilt);g2.fillStyle='#23262b';g2.fillRect(-40,-1.4,56,4.2);g2.fillStyle='#7d858e';g2.fillRect(-40,-2,56,2.4);g2.fillStyle='rgba(255,255,255,.45)';g2.fillRect(-40,-2,56,.8);SK.line(g2,-38,1,-38,17,'#3a3e44',1.4);g2.fillStyle='#4b4f56';g2.fillRect(-45,16,14,3);g2.fillStyle=GKC.iron2;g2.fillRect(8,-1,8,11);g2.fillStyle='rgba(255,255,255,.25)';g2.fillRect(8.6,-.4,1.4,10);g2.restore();g2.fillStyle=GKC.brass;SK.circ(g2,x+35,y-50,2.6);g2.fill();g2.fillStyle='#fff2c8';SK.circ(g2,x+34.2,y-50.8,.9);g2.fill()}
/* a wooden wheelbarrow, seen from the side (nose to the east) or from the front/back; load = colour of the powder, or 'cullet1…3' */
function gkBarrow(q,v,load){const cu=load&&load.slice(0,6)==='cullet'?+load[6]:0,W='#9a7148';q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(2,3,v?11:21,4.4,0,0,TAU);q.fill();
 const wheel=(x,y,rx,r)=>{q.fillStyle='#211a15';q.beginPath();q.ellipse(x,y,rx,r,0,0,TAU);q.fill();if(rx>4){q.fillStyle='#6d4c30';q.beginPath();q.arc(x,y,r-1.4,0,TAU);q.fill();q.fillStyle='#2a1c12';q.beginPath();q.arc(x,y,r-2.8,0,TAU);q.fill();q.strokeStyle='#8f6843';q.lineWidth=1.2;q.beginPath();for(let i=0;i<4;i++){const a=i*PI/4+.3;q.moveTo(x-Math.cos(a)*(r-2),y-Math.sin(a)*(r-2));q.lineTo(x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2))}q.stroke();q.strokeStyle='rgba(210,216,224,.6)';q.lineWidth=.9;q.beginPath();q.arc(x,y,r-.5,PI,PI*1.6);q.stroke()}else{q.fillStyle='rgba(210,216,224,.4)';q.fillRect(x-rx*.5,y-r+1,1,r*1.4)}q.fillStyle='#8b929a';q.beginPath();q.arc(x,y,1.4,0,TAU);q.fill()};
 const pile=(x,y,rx)=>{if(cu){for(let i=0;i<5+cu*6;i++){const u=hsh(i*3.3)*2-1;gkShard(q,x+u*rx*.86,y-(1-Math.abs(u))*hsh(i*1.7)*(2+cu*2)+1,2.7,i+2,GKSH[i%8])}}else if(load)gkHeap(q,x,y+1,rx,3.2,13,load,5,40)};
 if(!v){/* side */q.strokeStyle='#4a3422';q.lineWidth=2.4;q.beginPath();q.moveTo(-9,-7);q.lineTo(-11,2);q.stroke();wheel(15,-4,7,7);q.strokeStyle='#5f4229';q.lineWidth=2.6;q.beginPath();q.moveTo(-24,-14);q.lineTo(-9,-9);q.lineTo(15,-4);q.stroke();
  q.fillStyle='#33241a';q.beginPath();q.ellipse(-1,-17,13.6,4,0,0,TAU);q.fill();pile(-1,-17,12.4);q.fillStyle=gkV(q,-18,-6,lkL(W,.18),W,lkL(W,-.34));q.beginPath();q.moveTo(-15,-17);q.quadraticCurveTo(-1,-12.4,14,-17);q.lineTo(9,-6);q.lineTo(-10,-6);q.closePath();q.fill();q.strokeStyle='rgba(40,20,8,.45)';q.lineWidth=.8;q.beginPath();q.moveTo(-13,-12);q.quadraticCurveTo(-1,-8,11.4,-12);q.stroke();q.strokeStyle='rgba(255,226,184,.55)';q.beginPath();q.moveTo(-15,-17);q.quadraticCurveTo(-1,-12.4,14,-17);q.stroke();q.fillStyle='#2f3237';q.fillRect(-6,-14.6,1.6,8.4);q.fillRect(5,-14.8,1.6,8.4)}
 else{/* from the front (v 1) or the back (v 2) */for(const s of[-1,1]){q.strokeStyle='#4a3422';q.lineWidth=2.2;q.beginPath();q.moveTo(s*7,-8);q.lineTo(s*8,1);q.stroke()}if(v===2)wheel(0,-6,2.4,5);q.fillStyle='#33241a';q.beginPath();q.ellipse(0,-18,11,4.4,0,0,TAU);q.fill();pile(0,-18,10);q.fillStyle=gkH(q,-11,11,lkL(W,.2),W,lkL(W,-.3));q.beginPath();q.moveTo(-11.4,-18);q.quadraticCurveTo(0,-12.6,11.4,-18);q.lineTo(8,-6);q.lineTo(-8,-6);q.closePath();q.fill();q.strokeStyle='rgba(40,20,8,.45)';q.lineWidth=.8;q.beginPath();q.moveTo(-10,-12);q.lineTo(10,-12);q.stroke();q.strokeStyle='rgba(255,226,184,.55)';q.beginPath();q.moveTo(-11.4,-18);q.quadraticCurveTo(0,-12.6,11.4,-18);q.stroke();if(v===1)wheel(0,-3.6,3,6.6);else{q.strokeStyle='#5f4229';q.lineWidth=2.6;for(const s of[-1,1]){q.beginPath();q.moveTo(s*7,-8);q.lineTo(s*8,-13+9);q.stroke()}}}}
function barrowTop(g,x,y,an,load){const c=Math.cos(an),s=Math.sin(an),v=Math.abs(c)>.42?0:s>0?1:2,k=lkCache('gkbar'+v+(load||''),108,84,54,60,q=>{q.scale(2,2);gkBarrow(q,v,load)});g.save();g.translate(x,y+4);if(!v&&c<0)g.scale(-1,1);if(!v)g.rotate(clamp(c<0?-Math.atan2(s,-c)*-.25:Math.atan2(s,c)*.25,-.16,.16));g.drawImage(k.e,-27,-30,54,42);g.restore()}
const BARP={};
function barrowMan(k,x,y,an,load,still){const c=Math.cos(an),sn=Math.sin(an),face=Math.abs(c)>.42?(c>0?'r':'l'):(sn>0?'d':'u'),up=face==='u',go=()=>{const a=gPer(k,face,0);still=still||RM;a.moving=false;drawPerson(a,x-c*18,y+3-sn*(sn>0?16:20),still?0:Math.abs(Math.sin(T*8))*1.2,still?0:Math.sin(T*8)*3,'#5a4a3a',false)};
 const bx=x+c*14,by=y+sn*14;if(face==='d')go();barrowTop(g,bx,by,an,load);if(face!=='d')go();dpC(bx,by,9,8)}
/* the sand and cullet "cranes" are gangs of wheelers in era 0: no bridge, no runway, a man with a barrow where the trolley was */
{const CB1=drawCraneBridge;drawCraneBridge=function(c){if(!(G0()&&(c.id==='malm'||c.id==='skrap')))return CB1(c);if(!c.built()||!inView(c.x,c.y,80))return;
 const p=BARP[c.id]||(BARP[c.id]={x:c.x,y:c.y,a:0});const dx=c.x-p.x,dy=c.y-p.y;if(hyp(dx,dy)>.4)p.a=Math.atan2(dy,dx);p.x=c.x;p.y=c.y;
 barrowMan('wb'+c.id,c.x,c.y+10,p.a,c.load>0?(c.id==='malm'?'#d8c595':'#9fd3c4'):null)}}
{const CR2=crnRunway;crnRunway=function(f,id,st){if(G0()&&(id==='malm'||id==='skrap')&&!st)return;return CR2(f,id,st)}}
Object.assign(EN,{'SKIP':'SCALE','skipet':'the scale','Større skip':'Bigger scale','Malmkran':'Sand wheelers','Skrapkran':'Cullet wheelers','MALMKRAN':'WHEELERS','SKRAPKRAN':'WHEELERS',
 'Legg malmen i <span>skipet</span> – den går opp i masovnen':'Tip the sand on the <span>scale</span> – it is weighed and wheeled into the mixing room'});
{const e=(o,k,v)=>{if(o&&o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o&&o[k]){o[k][2]=t;o[k][3]=d}};
 e(IX.up,'malmkran','Wheelers: men with wooden barrows who take sand from the sand heap to the scale by themselves. Each level is one more barrow and a quicker man.');
 e(IX.up,'skip','The weigh beam: every barrow is weighed before it goes into the mixing room. A bigger scale takes more sand at a time.');
 e4(IX.ring,'skip','Scale','Every barrow of sand is weighed here, then wheeled into the mixing room. Tip sand here.');
 e4(IX.ring,'ore','Sand heap','Sand from the pit nearby is tipped here. Wheel it to the scale.');
 e(IX.crane,'malm','Wheelers take sand to the scale by themselves.');e(IX.crane,'skrap','Wheelers take cullet from the heap to the furnace by themselves.')}

/* ===== glass lens pads (eras 0–7; the future eras have their own) =====
   A ground-glass lens in a brass rim instead of the black and yellow ring. What the place holds stands in the lens as glass:
   nearly empty = dull red, filling = amber, full = clear green. */
{const PR0=padRing;padRing=function(x,y,r,label,glow,fill,col){if(FUT())return PR0(x,y,r,label,glow,fill,col);if(!inView(x,y,r+10))return;const c=ctx,ri=r-5;
 c.fillStyle='rgba(0,0,0,.32)';circ(x+2,y+4,r);c.fill();
 c.fillStyle='#5f4a26';circ(x,y,r);c.fill();c.strokeStyle='#d9b871';c.lineWidth=1.6;circ(x,y,r-1.4);c.stroke();c.strokeStyle='#8f713a';c.lineWidth=1.2;circ(x,y,r-3.6);c.stroke();
 const b=col?mix(col,'#16302e',.62):'#1c3a37';c.fillStyle=glow?mix(b,C.molten,glow):b;circ(x,y,ri);c.fill();
 c.save();circ(x,y,ri);c.clip();
 if(fill!=null&&fill>0){const f=clamp(fill,0,1),h=ri*2*f,top=y+ri-h,k=fill>=1?'#5fbf9a':fill<.25?'#c2553a':'#e39a3c';c.fillStyle=rgba(k,.5);c.beginPath();c.moveTo(x-ri,y+ri);c.lineTo(x-ri,top);
  const w=RM||f>=1?0:1.6;for(let i=0;i<=8;i++)c.lineTo(x-ri+ri*i/4,top+Math.sin(T*2+i*1.1)*w);c.lineTo(x+ri,y+ri);c.fill();c.fillStyle=rgba('#ffffff',.22);if(f<1)c.fillRect(x-ri,top-.6,ri*2,1.4)}
 /* thick glass: a dark lower edge, a soft shine at the upper left and a small spark of light opposite */
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=5;c.beginPath();c.arc(x,y,ri-1,.25*PI,.95*PI);c.stroke();
 c.strokeStyle='rgba(225,255,246,.42)';c.lineWidth=3;c.lineCap='round';c.beginPath();c.arc(x,y,ri-5,1.08*PI,1.42*PI);c.stroke();c.strokeStyle='rgba(225,255,246,.2)';c.lineWidth=2;c.beginPath();c.arc(x,y,ri-5,.12*PI,.26*PI);c.stroke();c.lineCap='butt';
 c.restore();
 if(label){const n=label.length;txt(label,x,y+1,n>8?8.5:n>7?9.5:n>5?10.5:13,'#f6f1e2',800)}LOBS.push({x:x-r,y:y-r,w:2*r,h:2*r,ring:1})}}

/* ===== the people of the early works (eras 0–1) =====
   Drawn from scratch: taller and slimmer than the engine's round men. The player is the manager: bowler hat, dark frock coat,
   waistcoat and watch chain. The hands work in collarless shirts with rolled sleeves, a waistcoat, a neckerchief in the colour
   of their job, and a cap; foremen wear a brown coat and a bowler. */
{const DP0=drawPerson;drawPerson=function(a,x,y,bob,sw,vest,helmet){if(FUT()||era()>2&&!tbAs0)/* glass hook (b, g) */return DP0(a,x,y,bob,sw,vest,helmet);
 const q=ctx,L=personLook(a),carry=a.stack&&a.stack.length>0,f=personFace(a),side=f==='l'||f==='r',d=f==='l'?-1:1,back=f==='u',mgr=a===P,boss=!!a.boss,coat=mgr||boss,kk=L.k|0;
 const cc=mgr?'#26303a':boss?'#5b4632':null,shirt=['#e6dcc6','#d8d2c2','#cfc6b0','#dcd6cc'][kk%4],wc=['#4b4338','#3f4640','#54463a'][kk%3],trou=mgr?'#4a4a4e':['#4a4238','#3c3a38','#544a3c'][(kk+1)%3];
 const ty=y-27-bob,hipY=y-12-bob*.5,hy=y-34-bob,bw=side?11:16;
 shadow(x,y+3,12,6,.35);
 /* long legs from the hip, boots */
 const leg=(ox,lift)=>{q.fillStyle=trou;rr(x+ox-2.4,hipY-1,4.8,y-hipY+2+min(0,lift),1.8);q.fill();q.fillStyle='#1f1814';const by=y+min(0,lift);if(side)rr(x+ox-2.6+(d>0?0:-2),by-.5,7.2,3.8,1.6);else rr(x+ox-2.8,by-.5,5.6,3.8,1.6);q.fill()};
 if(side){leg(sw*.8*d,0);leg(-sw*.8*d,0)}else{leg(-4,-Math.max(0,sw)*.8);leg(4,-Math.max(0,-sw)*.8)}
 /* an arm: shoulder to hand, the sleeve rolled up to the elbow on the hands */
 const arm=(sx,ex,ey)=>{const sy=ty+3.5,mx=(sx+ex)/2,my=(sy+ey)/2;q.lineCap='round';q.lineWidth=4.6;q.strokeStyle=coat?mix(cc,'#000000',.12):shirt;q.beginPath();q.moveTo(sx,sy);q.lineTo(coat?ex:mx,coat?ey-1:my);q.stroke();
  if(!coat){q.lineWidth=3.6;q.strokeStyle=L.skin;q.beginPath();q.moveTo(mx,my);q.lineTo(ex,ey);q.stroke()}q.lineCap='butt';q.fillStyle=L.skin;circ(ex,ey,2.3);q.fill()};
 const aS=sw*1.1;if(side)arm(x-d,carry?x+d*7:x-d+aS*d,carry?ty+7:ty+14);
 /* body */
 if(coat){q.fillStyle=cc;q.beginPath();q.moveTo(x-bw/2+1,ty);q.lineTo(x+bw/2-1,ty);q.lineTo(x+bw/2,hipY-1);q.lineTo(x+bw/2+1.5,hipY+5);q.lineTo(x-bw/2-1.5,hipY+5);q.lineTo(x-bw/2,hipY-1);q.closePath();q.fill();
  if(back){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x-.5,hipY-3,1,8);q.fillStyle='#c9a35a';circ(x-2.6,hipY-3,.8);q.fill();circ(x+2.6,hipY-3,.8);q.fill()}
  else if(!side){q.fillStyle='#f3efe4';q.beginPath();q.moveTo(x-3.4,ty);q.lineTo(x+3.4,ty);q.lineTo(x,ty+7);q.fill();q.fillStyle=mgr?'#7c2f2a':'#2f3a2e';q.fillRect(x-1,ty+1,2,5);q.fillStyle=mgr?'#6b5a3a':'#3d342a';q.beginPath();q.moveTo(x-3.4,ty+4);q.lineTo(x,ty+7.5);q.lineTo(x+3.4,ty+4);q.lineTo(x+2.6,hipY-1);q.lineTo(x-2.6,hipY-1);q.fill();
   q.strokeStyle='#e2bf6e';q.lineWidth=.9;q.beginPath();q.moveTo(x-2.4,ty+10);q.quadraticCurveTo(x,ty+13,x+2.6,ty+9.6);q.stroke()}
  else{q.fillStyle='#f3efe4';q.fillRect(x+d*3-.8,ty,1.8,3)}
  q.fillStyle='rgba(255,255,255,.1)';q.fillRect(x-bw/2+1,ty+1,2,hipY-ty-2)}
 else{q.fillStyle=shirt;rr(x-bw/2,ty,bw,hipY-ty+2,4);q.fill();q.fillStyle=wc;
  if(back||side)rr(x-bw/2+(side?1:1.4),ty+.6,bw-(side?2:2.8),hipY-ty,3),q.fill();else{q.beginPath();q.moveTo(x-bw/2+1.4,ty+.6);q.lineTo(x-2,ty+.6);q.lineTo(x,ty+7);q.lineTo(x+2,ty+.6);q.lineTo(x+bw/2-1.4,ty+.6);q.lineTo(x+bw/2-1.4,hipY);q.lineTo(x-bw/2+1.4,hipY);q.fill();q.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++)q.fillRect(x-.5,ty+8+i*2.4,1,1)}
  q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x-bw/2,hipY-1,bw,1.6);
  /* the neckerchief: the colour of the job */q.fillStyle=vest;if(back||side)rr(x-4,ty-1.4,8,3,1.4),q.fill();else{q.beginPath();q.moveTo(x-4.6,ty-1.2);q.lineTo(x+4.6,ty-1.2);q.lineTo(x,ty+5);q.fill()}}
 if(side)arm(x+d,carry?x+d*9:x+d-aS*d,carry?ty+6:ty+14);
 else if(carry){arm(x-bw/2,x-6,ty+4);arm(x+bw/2,x+6,ty+4)}else{arm(x-bw/2,x-bw/2-1.6,ty+14+aS*.4);arm(x+bw/2,x+bw/2+1.6,ty+14-aS*.4)}
 if(boss&&!back&&!carry){q.fillStyle='#f1e9d4';rr(x+(side?d*6:7)-2,ty+9,7,8,1);q.fill();q.fillStyle='rgba(60,40,20,.6)';for(let i=0;i<3;i++)q.fillRect(x+(side?d*6:7)-.6,ty+11+i*1.8,4,.7)}
 /* head: hair, face, moustache */
 q.fillStyle=L.skin;q.fillRect(x-1.8,hy+4,3.6,4);q.beginPath();q.ellipse(x,hy,5,5.8,0,0,TAU);q.fill();const hair=['#3a2a20','#5a4632','#7a5a38','#8c8478'][kk%4];
 if(back){q.fillStyle=hair;q.beginPath();q.ellipse(x,hy-.4,5.1,5.2,0,0,TAU);q.fill()}
 else if(side){q.fillStyle=hair;q.beginPath();q.ellipse(x-d*2.6,hy-.6,2.7,4,0,0,TAU);q.fill();q.fillStyle=L.skin;circ(x+d*5,hy+.8,1.2);q.fill();q.fillStyle='#1f1a16';circ(x+d*2.8,hy-.4,.85);q.fill();if(mgr||kk%2){q.fillStyle=hair;rr(x+d*3.4-1.7,hy+2,3.4,1.4,.7);q.fill()}}
 else{q.fillStyle='#1f1a16';circ(x-1.9,hy-.3,.85);q.fill();circ(x+1.9,hy-.3,.85);q.fill();if(mgr||kk%2){q.fillStyle=hair;q.beginPath();q.ellipse(x-1.6,hy+2.6,2,.9,.25,0,TAU);q.ellipse(x+1.6,hy+2.6,2,.9,-.25,0,TAU);q.fill()}}
 /* hats */
 if(coat){const hc=mgr?'#17191d':'#4a3a2a';q.fillStyle=hc;q.beginPath();q.ellipse(x,hy-3.4,8,2.2,0,0,TAU);q.fill();q.beginPath();q.moveTo(x-5.3,hy-3.6);q.bezierCurveTo(x-5.6,hy-12.4,x+5.6,hy-12.4,x+5.3,hy-3.6);q.fill();q.fillStyle=mgr?'#6b5a3a':'#2c2219';q.fillRect(x-5.3,hy-5.8,10.6,1.6);q.fillStyle='rgba(255,255,255,.22)';q.beginPath();q.ellipse(x-2,hy-8.2,1.3,1.8,.4,0,TAU);q.fill()}
 else if(kk%4!==3){const hc=['#6b6256','#3f3b38','#7a6448'][kk%3];q.fillStyle=hc;q.beginPath();q.ellipse(x-(side?d:0),hy-4.6,6.4,3.4,0,0,TAU);q.fill();q.fillStyle=mix(hc,'#000000',.3);if(!back){q.beginPath();q.ellipse(x+(side?d*4.4:0),hy-2.8,side?3.4:4.8,1.2,0,0,TAU);q.fill()}}
 else{q.fillStyle=hair;q.beginPath();q.ellipse(x,hy-3.4,5.2,3,0,0,TAU);q.fill()}/* bareheaded: hot work */
}}

/* ===== the batch road (era 0): men with barrows on planks from the mixing room to the furnace, no carts on rails ===== */
{const TO1=drawTorps;drawTorps=function(){if(!gBar())return TO1();G.torpPour=null;if(rjClosed()||!inView(220,700,700))return;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,70))continue;
  const p=BARP['t'+t.i]||(BARP['t'+t.i]={x:t.x,on:0});p.on=Math.abs(t.x-p.x)>.02?8:Math.max(0,p.on-1);p.x=t.x;const mv=p.on>0,left=t.st==='back',k=t.load/max(1,torpCap()),n=2;
  /* two men and two barrows to a load, one behind the other */
  for(let i=0;i<n;i++){const bx=t.x+(left?-1:1)*(20-i*48),load=k>i/n+.01?BATCH:null;barrowMan('bt'+t.i+i,bx,y,left?PI:0,load,!mv)}
  if(t.st==='pour'&&t.pouring)G.torpPour=[t.x+42,y-8];
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-62,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow)batchFall(-112,668,tc.x+30,POS.torpA-4,1)}}

/* ===== the sand road (era 0): horse carts from the sand pit tip at the heap and go back for more, no train ===== */
/* a draught horse from the side, nose to the east; its hind foot at x 0. The legs walk (ph, null = it stands) */
function gkHorse(g2,x,y,ph){const leg=(X,o,far)=>{const u=ph==null?0:Math.sin(ph+o),lift=ph==null?0:max(0,Math.cos(ph+o))*3,k=u*6,y0=-17;g2.strokeStyle=far?'#3a2516':'#5a3a24';g2.lineWidth=4.2;g2.beginPath();g2.moveTo(x+X,y+y0);g2.lineTo(x+X+k*.45-1,y-8-lift*.5);g2.stroke();g2.lineWidth=3;g2.beginPath();g2.moveTo(x+X+k*.45-1,y-8-lift*.5);g2.lineTo(x+X+k,y-lift);g2.stroke();g2.fillStyle='#1d140e';g2.fillRect(x+X+k-2,y-lift-2,5,2.6)};
 g2.lineCap='round';leg(7,2.2,1);leg(35,5.3,1);gkB('horse',x,y,[14,62,70,8],q=>{q.fillStyle='rgba(0,0,0,.26)';q.beginPath();q.ellipse(24,2,30,5,0,0,TAU);q.fill();const c='#7f5434',k=q.createRadialGradient(18,-33,3,22,-24,30);k.addColorStop(0,lkL(c,.4));k.addColorStop(.45,c);k.addColorStop(1,lkL(c,-.52));
  q.strokeStyle='#23160e';q.lineWidth=4;q.beginPath();q.moveTo(1,-29);q.quadraticCurveTo(-7,-24,-5,-11);q.stroke();q.fillStyle=k;q.beginPath();q.moveTo(0,-27);q.bezierCurveTo(0,-37,10,-37,18,-34);q.bezierCurveTo(26,-33,32,-35,37,-38);q.lineTo(46,-52);q.quadraticCurveTo(50,-57,54,-52.5);q.lineTo(62,-44.5);q.quadraticCurveTo(63,-40.5,59,-40.6);q.lineTo(51,-43);q.quadraticCurveTo(46,-36,43,-27);q.bezierCurveTo(41,-17,32,-16,24,-16.5);q.bezierCurveTo(12,-14,1,-15,0,-27);q.closePath();q.fill();
  q.fillStyle=lkL(c,-.1);q.beginPath();q.moveTo(48,-54);q.lineTo(49,-60);q.lineTo(52,-54.4);q.closePath();q.fill();q.fillStyle='#1a120c';q.beginPath();q.arc(55,-49.4,1,0,TAU);q.fill();q.fillRect(60,-43.6,1.4,1);q.strokeStyle='#23160e';q.lineWidth=3.4;q.beginPath();q.moveTo(48,-54);q.quadraticCurveTo(41,-48,36,-38);q.stroke();
  /* harness: collar, saddle, bridle */q.strokeStyle='#2a1a10';q.lineWidth=4.2;q.beginPath();q.moveTo(38,-39);q.quadraticCurveTo(43,-30,38.6,-20);q.stroke();q.strokeStyle='#c9a24a';q.lineWidth=1.1;q.beginPath();q.moveTo(37.6,-38);q.quadraticCurveTo(42,-30,38,-21);q.stroke();q.strokeStyle='#33211a';q.lineWidth=2;q.beginPath();q.moveTo(20,-34);q.lineTo(20.6,-17);q.stroke();q.lineWidth=1.3;q.beginPath();q.moveTo(0,-27);q.lineTo(38,-28);q.moveTo(56,-52);q.lineTo(54,-42.6);q.moveTo(50,-46);q.lineTo(60,-46);q.stroke();q.fillStyle='#4a2f1e';lkRR(q,16,-36.5,9,4,2);q.fill()},g2);leg(3,0);leg(39,3.3);g2.lineCap='butt'}
/* a two-wheeled tip cart behind it */
function gkCart(q,load){const W='#8a6540';q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(-16,3,27,6,0,0,TAU);q.fill();q.fillStyle='#33241a';q.beginPath();q.ellipse(-17,-27,23,6,0,0,TAU);q.fill();if(load)gkHeap(q,-17,-26,21,5,8+load*7,'#d8c491',6,90);q.fillStyle=gkV(q,-28,-9,lkL(W,.2),W,lkL(W,-.34));q.beginPath();q.moveTo(-41,-28);q.lineTo(7,-28);q.lineTo(4,-9);q.lineTo(-38,-9);q.closePath();q.fill();q.strokeStyle='rgba(40,20,8,.5)';q.lineWidth=.9;q.beginPath();q.moveTo(-40,-21.6);q.lineTo(6,-21.6);q.moveTo(-39,-15.4);q.lineTo(5,-15.4);q.stroke();q.strokeStyle='rgba(255,226,184,.5)';q.beginPath();q.moveTo(-41,-28);q.lineTo(7,-28);q.stroke();for(const X of[-37,-18,1]){q.fillStyle='#4a3422';q.fillRect(X,-28,2.4,19)}}
function sandCart(q,x,y,dir,load,tip,ph){q.save();q.translate(x,y);q.scale(dir,1);gkHorse(q,14,4,ph);
 q.save();q.translate(-16,-9);q.rotate(-tip*.5);q.translate(16,9);gkB('scart'+(load>.05?1+Math.round(load*2):0),0,0,[48,56,14,12],k=>gkCart(k,load>.05?(1+Math.round(load*2))/3:0),q);q.restore();SK.line(q,4,-15,50,-20,'#4a3422',2.6);SK.line(q,4,-15.8,50,-20.8,'rgba(255,226,184,.35)',.8);
 const r=13,a=ph==null?.4:ph*.42;gkB('cwheel',-16,-7,[16,16,16,16],k=>{k.fillStyle='#1f1914';k.beginPath();k.arc(0,0,r,0,TAU);k.fill();k.fillStyle='#8a6540';k.beginPath();k.arc(0,0,r-1.8,0,TAU);k.fill();k.fillStyle='#2b1d13';k.beginPath();k.arc(0,0,r-4,0,TAU);k.fill();k.strokeStyle='rgba(220,226,232,.55)';k.lineWidth=1;k.beginPath();k.arc(0,0,r-.6,PI,PI*1.6);k.stroke()},q);q.strokeStyle='#a37a4e';q.lineWidth=1.8;q.beginPath();for(let i=0;i<4;i++){const b=a+i*PI/4,c=Math.cos(b)*(r-3.4),s=Math.sin(b)*(r-3.4);q.moveTo(-16-c,-7-s);q.lineTo(-16+c,-7+s)}q.stroke();q.fillStyle='#3a3e44';SK.circ(q,-16,-7,3);q.fill();q.fillStyle='#8b929a';SK.circ(q,-16.5,-7.5,1.4);q.fill();q.restore()}
{const OT0=drawOreTrain;drawOreTrain=function(){if(!G0())return OT0();const y=POS.oreTrainY,cl=rjClosed(),full=yardT(SRCm.ore)>=oreYardCap()-1,x0=WXL0+40,x1=POS.ore.x+36;if(!inView((x0+x1)/2,y,(x1-x0)/2+80))return;
 if(cl)return;
 for(let i=0;i<2;i++){/* 12 s a round: in along the upper lane, tip, turn, back along the lower lane; they wait loaded when the heap is full */
  const c=full?(i?.2:.4):((RJ.trainT/12+i*.5)%1);let x,yy,dir,load=1,tip=0;
  if(c<.4){const k=c/.4;x=lerp(x0,x1,k);yy=y-9;dir=1}
  else if(c<.58){x=x1;yy=y-9;dir=1;const k=(c-.4)/.18;tip=full?0:Math.sin(PI*k);load=full?1:1-k}
  else{const k=(c-.58)/.42;x=lerp(x1,x0,ease(k));yy=y+15;dir=-1;load=0}
  const go=!RM&&!full&&tip<=0,ph=go?x*dir*.2:null;dpB(x-38,yy-8,96,14,22);
  /* the carter walks at the horse's head */
  lkTall(yy+6,null,()=>{const g=ctx;if(tip>.15){const sx=x-dir*44;SK.parts(10,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#e2d2a6':'#b8a478';SK.circ(g,sx+(a-.5)*22-ff*8,lerp(yy-18,yy+4,ff*ff),2.4);g.fill()})}
   sandCart(g,x,yy,dir,load,tip,ph);const m=gPer('cart'+i,dir>0?'r':'l',0);m.moving=false;drawPerson(m,x+dir*84,yy+8,go?Math.abs(Math.sin(T*7))*1.2:0,go?Math.sin(T*7)*3:0,'#7a5a3a',false)})}}}

/* ===== the hands' bench (eras 0–1): a plank bench and a water barrel where the men wait, no control desk with screens ===== */
{const DK0=desk;desk=function(x,y,lab,on,arm,n){if(FUT()||era()>2/* glass hook (g) */)return DK0(x,y,lab,on,arm,n);if(!inView(x,y,80))return;const hw=max(24,((n||1)*SEAT+14)/2);
 shadow(x+2,y+3,hw+4,6,.3);for(const s of[-1,1]){ctx.fillStyle='#3d2a1a';ctx.fillRect(x+s*(hw-5)-2,y-14,4,15)}ctx.fillStyle='#6f5236';rr(x-hw,y-18,2*hw,9,1.5);ctx.fill();ctx.fillStyle='#8a6a48';ctx.fillRect(x-hw+1,y-17,2*hw-2,2.6);ctx.fillStyle='rgba(40,26,14,.45)';ctx.fillRect(x-hw,y-13.4,2*hw,.8);
 const bx=x+hw+11;shadow(bx+1,y,8,4,.3);ctx.fillStyle='#6a4a2e';rr(bx-7,y-19,14,19,4);ctx.fill();ctx.fillStyle='#2f3136';ctx.fillRect(bx-7,y-15,14,1.8);ctx.fillRect(bx-7,y-6,14,1.8);ctx.fillStyle='#8fb7bd';ctx.beginPath();ctx.ellipse(bx,y-18.4,5.4,2,0,0,TAU);ctx.fill();
 LOBS.push({x:x-hw,y:y-20,w:2*hw+20,h:24})}}
{const DS0=drawSeated;drawSeated=function(h,col){if(FUT()||era()>2/* glass hook (g) */)return DS0(h,col);const x=h.x,y=h.y+8,face=h.face,mv=h.moving;h.face='d';h.moving=false;
 ctx.save();ctx.beginPath();ctx.rect(x-30,y-70,60,58);ctx.clip();drawPerson(h,x,y,0,0,col,false);ctx.restore();h.face=face;h.moving=mv;
 const tr=['#4a4238','#3c3a38','#544a3c'][((personLook(h).k|0)%3+1)%3];for(const s of[-1,1]){ctx.fillStyle=mix(tr,'#ffffff',.08);rr(x+s*4-2.8,y-13,5.6,5,2);ctx.fill();ctx.fillStyle=tr;ctx.fillRect(x+s*4-2.3,y-9,4.6,8);ctx.fillStyle='#1f1814';rr(x+s*4-2.8,y-2,5.6,3.8,1.6);ctx.fill()}}}

/* ===== the cullet barrow (era 0) at the heap, no box on rails ===== */
{const CH0=drawCharge;drawCharge=function(){if(!(G0()&&E_().ch==='conv'))return CH0();const cx=POS.drop.x,cy=POS.drop.y;if(!inView(cx+90,cy,140))return;
 const k=clamp(S.chg/chgCap(),0,1),out=F.ch&&F.ch.s>0&&F.ch.t/F.ch.dur>.1&&F.ch.t/F.ch.dur<.5;if(out)return;
 for(let i=0;i<2;i++)cullBarrow(cx+76,cy-13+i*27,0,clamp(k*2-i,0,1))}}
function cullBarrow(x,y,an,f){const n=f>.02?1+Math.round(f*2):0;barrowTop(g,x,y,an,n?'cullet'+n:null)}

/* names of the trade instead of the engine's words */
Object.assign(EN,{'Fase {0} · Nivå {1}':'Furnace {0} · Campaign {1}','Fase {0} · ny stasjon':'Stage {0} · new station','Fase 1: Masovn og Bessemer-konverter':'Furnace 1: Mixing room and pot furnace',
 'SALG':'DESPATCH','SALG 2':'DESPATCH 2','Malmhjelper':'Sand carrier','Skraphjelper':'Cullet carrier','Ovnshjelper':'Furnace man',
 'Hjelpere {0} av {1}':'Hands {0} of {1}','Hjelpere':'Hands','Hjelperfart':'Pace of the hands','Hjelperkapasitet':'Load per man','Hjelpere leverer til':'The hands deliver to',
 'Malmhjelperne får nye jobber · +{0} tilbake':'The sand carriers get new jobs · +{0} refunded',
 'Bær malm og skrap, stå på rutene for å kjøpe oppgraderinger og ansette hjelpere.':'Carry sand and cullet, stand on the pads to buy upgrades and take on hands.'});

/* ===== heaps: sand and cullet lie in a real heap that rises, baked again only when it has grown a step (eras 0–7) ===== */
const gkYQ=s=>{const t=yardT(s);return t<=.05?0:Math.max(1,Math.round(16*Math.sqrt(min(1,t/90))))};
{const DY0=drawYard;drawYard=function(s){if(FUT())return DY0(s);if(!s.open()||!inView(s.x,s.y,170))return;const ore=s.kind==='ore',t=yardT(s),q=gkYQ(s);
 if(q){const k=q/16,rx=28+60*k,ry=20+44*k,h=22+62*k,fy=s.y+26+(1-k)*10;const put=()=>gkB('yard'+(ore?'o':'c')+q+'|'+(s.x%7),s.x,fy,[104,h*OK+16,104,ry+12],f=>{f.fillStyle='rgba(0,0,0,.25)';f.beginPath();f.ellipse(4,5,rx*1.03,ry*1.02,0,0,TAU);f.fill();if(ore)gkHeap(f,0,0,rx,ry,h,'#d3bd87',s.x%7,900*k+150);else gkCullet(f,0,0,rx,ry,h,3+(s.x%5),4.6)});
  if(k>.5)lkTall(fy-8,[s.x-rx*.8,fy-h*OK,s.x+rx*.8,fy-6],put);else put()}
 txt(tf(t)+' t',s.x,s.y+112,10,C.ui,800,'center',3);LOBS.push({x:s.x-26,y:s.y+105,w:52,h:14})}}
/* the water tower behind the mixing room (it stands on the engine's dust-catcher plot) and the casks stacked beside it */
function gkTower(){if(!inView(-150,380,160))return;const x=-150,y=426;lkTall(396,[x-26,330,x+30,392],()=>gkB('casks',x,392,[34,52,38,14],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-24,-26,54,32,4);q.fill();for(const[X,Y]of[[-16,-20],[0,-20],[16,-20],[-16,-4],[0,-4],[16,-4]])gkCask(q,X,Y,.92,lkL(GKC.wood,(hsh(X*3+Y)-.5)*.2));for(const X of[-8,8])gkCask(q,X,-26,.92,lkL(GKC.wood,.06))}));
 lkTall(y+12,[x-30,y-104,x+30,y-8],()=>gkB('wtower',x,y,[38,120,44,28],q=>{q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(5,6,32,14,0,0,TAU);q.fill();const L=(X,Y,w)=>{q.fillStyle=gkH(q,X-w/2,X+w/2,lkL(GKC.wood,.18),lkL(GKC.wood2,-.2));q.fillRect(X-w/2,Y-74*OK,w,74*OK);lkBox(q,X-5,Y-4,10,7,4,GKC.stone,{r:1})};for(const X of[-17,17])L(X,-9,4);q.strokeStyle='#4a3422';q.lineWidth=2.4;q.beginPath();q.moveTo(-17,-9);q.lineTo(17,-45);q.moveTo(17,-9);q.lineTo(-17,-45);q.stroke();for(const X of[-20,20])L(X,12,5.4);q.strokeStyle='#5f4229';q.lineWidth=3;q.beginPath();q.moveTo(-20,8);q.lineTo(20,-28);q.moveTo(20,8);q.lineTo(-20,-28);q.stroke();
  lkBox(q,-28,-16,56,34,5,GKC.wood,{z:72,r:1.5,front:GKC.wood2});const z=77;lkCyl(q,0,2,24,52,GKC.wood,{z,open:'#33525a'});q.save();q.beginPath();q.rect(-24,2-(z+52)*OK,48,52*OK+9);q.clip();q.strokeStyle='rgba(40,20,8,.4)';q.lineWidth=.8;for(let i=1;i<14;i++){const a=i/14*PI,X=Math.cos(a)*24,Y=Math.sin(a)*24*.36+2;q.beginPath();q.moveTo(X,Y-z*OK);q.lineTo(X,Y-(z+52)*OK);q.stroke()}q.restore();for(const b of[5,24,43])gkHoop(q,0,2,z+b,24.6,.36,3);q.fillStyle='rgba(200,236,240,.3)';q.beginPath();q.ellipse(-4,1-(z+52)*OK,9,2.4,0,0,TAU);q.fill();
  lkPipe(q,[[8,12,76],[8,12,8],[-2,18,8]],4,GKC.iron);gkWear(q,-32,-100,64,124,.45,5)}))}

/* ===== words that belong to one era =====
   The engine has one dictionary for all eras. ERATXT[e] holds the words that are only true in era e; they are put in when that
   era starts and taken out again when it ends. en: dictionary values, ix: tap-to-explain texts by group ([text] or [title, text]). */
const ERATXT={0:{en:{'Torpedovogner':'Batch barrows','Større torpedovogn':'Bigger barrows','Ekstra torpedovogn':'Extra pair of wheelers','Torpedovogna kommer':'The batch is being wheeled in','Venter på torpedovogn':'Waiting for the wheelers','malmkran':'sand wheelers','lastebil':'wagon','lastebilen':'the wagon','Leveres nå til {0} · ×{1} lastebilprisen':'Delivering to the {0} now · ×{1} the wagon price','Priser per tonn (lastebil)':'Prices per tonne (wagon)'},
 ix:{up:{kran:['Wheelers: men with wooden barrows who take cullet from the heap to the furnace by themselves. Each level is a bigger load and a quicker man.'],
   charge:['More barrows of cullet standing ready at the furnace.'],malmtog:['More horse carts from the sand pit: the heap refills faster and holds more.'],
   torp:['Two men wheel the mixed batch on planks from the mixing room to the furnace. Bigger barrows take more per trip and run a little faster.'],torpn:['One more pair of wheelers, so one pair can load while the other empties at the furnace.'],
   koks:['Soda ash makes the sand melt at a much lower heat. It is bought in by the cask and mixed into the batch.']},
  rje:{0:['The mixing room: sand, soda ash and limestone are weighed, spread on the floor and turned with shovels until the batch is even. Men wheel it to the furnace.']},
  zone:{rj:['The mixing room: washed sand, soda ash and limestone are weighed and mixed cold into batch, which is wheeled to the furnace. When the furnace needs no more, washed sand is sold.'],
   salg1:['Despatch: the horse wagon buys everything you bring. Money from your hands is stacked next to it.']},
  misc:{torp:['Batch barrows','Wooden barrows that take the batch on planks from the mixing room to the furnace.'],hmL:['Batch box','The barrows tip into this box. It is pushed to the furnace and the batch is shovelled into the pots.'],desk:['Bench','Hands who are not needed wait here, and go back to work when there is something to carry.']}}}};
let eraTxt=-1;const eraTxtOld=[];
function eraTexts(){const e=era();/* glass hook (e) */if(e===eraTxt)return;eraTxt=e;while(eraTxtOld.length){const[o,k,v]=eraTxtOld.pop();o[k]=v}const set=(o,k,v)=>{if(o&&o[k]!==undefined){eraTxtOld.push([o,k,o[k]]);o[k]=v}};
 /* ERATXT[99] (5zc) holds the words for every era after 1991 */
 for(const D of e>7?[ERATXT[99],ERATXT[e]]:[ERATXT[e]]){if(!D)continue;for(const k in D.en)set(EN,k,D.en[k]);
 for(const gr in D.ix)for(const k in D.ix[gr]){const o=IX[gr]&&IX[gr][k],v=D.ix[gr][k];if(!o)continue;if(v.length>1){set(o,2,v[0]);set(o,3,v[1])}else set(o,1,v[0])}}}
{const HD0=hud;hud=function(...a){eraTexts();return HD0(...a)}}
/* glass hook (b): no eraTexts() call here – later files still set base words, and a call now would put the old ones back when the era ends */
/* the people are hands, not helpers, in every era */
{const e=(o,k,v)=>{if(o&&o[k])o[k][1]=v},H=IX.hire,U=IX.up;e(U,'hspeed','All hands walk faster.');e(U,'hcap','All hands carry more per trip.');
 e(H,'rj','Sand carriers take sand from the sand heap to the scale, and washed sand to despatch.');e(H,'skrap','Cullet carriers take cullet from the heap to the furnace.');
 for(const k in H)if(Array.isArray(H[k])&&typeof H[k][1]==='string')H[k][1]=H[k][1].replace(/\bhelpers\b/g,'hands')}

/* ===== light and dark by era (Ørjan 21.12: dark like it was, lit up step by step as the works move indoors and get cleaner) =====
   Eras 0–2: the cone and the sheds are dark – lit by the furnace mouths, the glory holes, the lehr fire, daylight through the
   cone's arches and a few oil lamps. The yard outside is daylight under coal smoke. Era 3–4: electric lamps (less dark).
   From era 5: bright halls (no overlay). Drawn in screen space after the world and before the glow pass, so the glows sit on
   top of the dark; upgrade pads, labels and the HUD come later and are never darkened, the floor rings get their own light. */
const DARK_IN=['ovn','lf','blokk','strang'],DARKK=[.62,.55,.48,.3,.16];
let DKC=null;
function darkPass(){if(FUT()||END.on)return;const e=era(),k=DARKK[e];if(!k)return;
 const W=cssW,H=cssH;if(!DKC)DKC=document.createElement('canvas');const pw=Math.ceil(W*dpr*.5),ph=Math.ceil(H*dpr*.5);if(DKC.width!==pw||DKC.height!==ph){DKC.width=pw;DKC.height=ph}
 const q=DKC.getContext('2d'),s=pw/W,sx=x=>((x-cam.x)*zoom+W/2)*s,sy=y=>((y-cam.y)*zoom+H/2)*s,sr=r=>r*zoom*s;
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,pw,ph);
 /* outdoors: coal smoke over the yard; indoors: the dark of the cone and the sheds */
 q.fillStyle=`rgba(14,10,6,${(k*.28).toFixed(3)})`;q.fillRect(0,0,pw,ph);
 q.fillStyle=`rgba(10,7,4,${(k*.72).toFixed(3)})`;for(const z of ZONES){if(DARK_IN.indexOf(z.id)<0)continue;if(z.b&&!B_(z.b))continue;q.fillRect(sx(z.x0),sy(z.y0),sr(z.x1-z.x0),sr(z.y1-z.y0))}
 q.globalCompositeOperation='destination-out';
 const hole=(x,y,r,a)=>{if(!(a>0))return;const X=sx(x),Y=sy(y),R=sr(r);if(X<-R||Y<-R||X>pw+R||Y>ph+R)return;const gr=q.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,`rgba(0,0,0,${min(1,a)})`);gr.addColorStop(.55,`rgba(0,0,0,${min(1,a)*.55})`);gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(X-R,Y-R,R*2,R*2)};
 const fl=RM?1:.92+.08*Math.sin(T*7.3)*Math.sin(T*3.1),on=!F.stop;
 if(on){hole(F.x,F.y,e<=2?330:420,.95*fl);hole(F.x+150,F.y-20,150,.7*fl)}/* the furnace and the glory holes of the shop */
 if(e<=2){hole(F.x-232,F.y,150,.55);hole(F.x+232,F.y+40,130,.5)}/* daylight through the arches of the cone */
 if(B_('lf'))hole(POS.lf.x,POS.lf.y,140,.6*fl);
 {const x0=POS.pit.x+LH.x0;hole(x0+20,POS.pit.y,170,.75*fl);hole(POS.pit.x,POS.pit.y,220,.35)}/* the lehr fire, then the tunnel */
 /* oil lamps (3–4: electric lamps on the stanchions, brighter and more of them) */
 const lamps=e<=2?[[700,420],[900,1000],[1400,120],[1700,460]]:[[620,400],[800,400],[980,400],[620,900],[800,900],[980,900],[1400,140],[1600,140],[1400,420],[1600,420]];
 for(const[x,y]of lamps)hole(x,y,e<=2?70:150,e<=2?.7:.85);
 /* the floor rings are drawn with the world: keep the light on every place the player has to walk to */
 const ring=[POS.tapPad,POS.plate,POS.drop];if(!rjClosed())ring.push(POS.skip);if(TGm.rjsale.open())ring.push(POS.rjsale);ring.push(POS.bil1);if(slagOn())ring.push(POS.slagp);
 for(const r of ring)if(r)hole(r.x,r.y,92,1);
 hole(P.x,P.y,e<=2?80:100,.6);/* and around the player */
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.drawImage(DKC,0,0,pw,ph,0,0,W*dpr,H*dpr);
 if(e<=2&&on){/* the warm cast of the fire on the floor of the cone */ctx.globalCompositeOperation='soft-light';const X=sx(F.x)/s*dpr,Y=sy(F.y)/s*dpr,R=330*zoom*dpr;const gr=ctx.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(255,150,60,.32)');gr.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gr;ctx.fillRect(X-R,Y-R,R*2,R*2)}
 ctx.restore()}

/* ===== the glass theme on the canvas and the map: light tiles instead of dark dashed squares ===== */
const INK='#1f3236',INKD='#53686a',TEAL='#1f7a72',AMBR='#b8660c';
/* the Works Plan: the map keeps its shapes, its dark palette is exchanged for ink on cream */
const MAPC={'#f4f1ea':INK,'#a7adb7':'#53686a','#1b2029':'#fffdf6','#151a22':'#e4eee8','#14161b':'#ddd6c4','#6b7079':'#7b8782','#7d8590':'#7f918d','#ffcf33':'#c07a16','#2a1414':'#f8ddd4','#ff6b5a':'#b8402c','#5fd38d':'#2b7d55','#1a0b08':'#ffffff','#c9ced6':'#53686a','#f5c518':'#e3a33c'};
function glassMap(h){return h.replace(/#(?:[0-9a-f]{6})\b/g,c=>MAPC[c]||c).replace(/rgba\((?:244,241,234|255,255,255),/g,'rgba(31,50,54,').replace(/stroke="#000" stroke-opacity="\.45"/g,'stroke="#1f3236" stroke-opacity=".25"')}
/* one buy tile. o: s size, rd corner, kind (bld, pres, urg), aff can be bought, pl pulse 0–1 or -1, paid 0–1, gl glint 0–1 or -1 */
function glassTile(q,o){const s=o.s,rd=o.rd,R=(x,y,w,h,r)=>{q.beginPath();q.roundRect?q.roundRect(x,y,w,h,r):q.rect(x,y,w,h)};
 q.fillStyle='rgba(0,0,0,.34)';R(-s+2,-s+4,2*s,2*s,rd);q.fill();
 const c=o.urg?['#fdeee8','#f0c3b4']:o.bld?['#eef6fd','#b7d3ea']:o.pres?['#fff6dc','#f0d08a']:['#fffef8','#d6e3da'],gr=q.createLinearGradient(-s,-s,s,s);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);q.fillStyle=gr;R(-s,-s,2*s,2*s,rd);q.fill();
 q.save();R(-s,-s,2*s,2*s,rd);q.clip();
 if(o.paid>0){const y=s-2*s*min(1,o.paid),g2=q.createLinearGradient(0,y,0,s);g2.addColorStop(0,'#ffd98a');g2.addColorStop(1,'#f09a34');q.fillStyle=g2;q.fillRect(-s,y,2*s,s-y);q.fillStyle='rgba(255,255,255,.7)';q.fillRect(-s,y-.7,2*s,1.6)}
 q.fillStyle='rgba(255,255,255,.55)';q.beginPath();q.moveTo(-s,-s);q.lineTo(-s*.1,-s);q.lineTo(-s,s*.1);q.fill();
 if(o.gl>=0){const x=lerp(-2.2*s,2.2*s,o.gl);q.fillStyle='rgba(255,255,255,.75)';q.beginPath();q.moveTo(x,-s);q.lineTo(x+s*.35,-s);q.lineTo(x-s*.35,s);q.lineTo(x-s*.7,s);q.fill()}
 q.restore();
 const rim=o.urg?'#b8402c':o.aff?'#e08a1e':o.bld?'#4f86b8':'#8fa39c';q.strokeStyle=rim;q.lineWidth=o.urg||o.aff?3:2;R(-s,-s,2*s,2*s,rd);q.stroke();q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=1;R(-s+2,-s+2,2*s-4,2*s-4,max(1,rd-2));q.stroke();
 if(o.pl>=0){q.strokeStyle=rgba('#ffb84a',.3+.45*o.pl);q.lineWidth=2.5;const e=3+2.5*o.pl;R(-s-e,-s-e,2*s+2*e,2*s+2*e,rd+e);q.stroke()}
 if(o.urg){q.fillStyle='#b8402c';q.beginPath();q.arc(s-2,-s+2,6.5,0,TAU);q.fill();q.fillStyle='#fff';q.fillRect(s-3,-s-1.5,2,5);q.fillRect(s-3,-s+4.5,2,2)}}
function glassMax(q,s){const R=()=>{q.beginPath();q.roundRect?q.roundRect(-s,-s,2*s,2*s,s*.55):q.rect(-s,-s,2*s,2*s)};q.fillStyle='rgba(196,228,212,.82)';R();q.fill();q.strokeStyle='#2f8a5f';q.lineWidth=1.8;R();q.stroke();q.lineWidth=2.4;q.lineCap='round';q.beginPath();q.moveTo(-s*.45,0);q.lineTo(-s*.12,s*.32);q.lineTo(s*.5,-s*.38);q.stroke();q.lineCap='butt'}
/* the tile's picture: the engine's icons with the theme's ink; hire and build drawn here */
function handsIcon(q,n,l,col){for(let i=0;i<n;i++){const hx=(i-(n-1)/2)*12,on=i<l;q.fillStyle=on?mix(col,INK,.25):'rgba(31,50,54,.18)';q.beginPath();q.arc(hx,-3,3.3,0,TAU);q.fill();q.beginPath();q.ellipse(hx,-5.2,4.4,1.5,0,0,TAU);q.fill();q.beginPath();q.moveTo(hx-4.6,8);q.quadraticCurveTo(hx-4.6,1,hx,1);q.quadraticCurveTo(hx+4.6,1,hx+4.6,8);q.fill()}}
function buildIcon(q){q.strokeStyle='#2f5f94';q.lineWidth=2;q.lineJoin='round';q.beginPath();q.moveTo(-10,8);q.lineTo(-10,-1);q.lineTo(-4,-5);q.lineTo(-4,-1);q.lineTo(2,-5);q.lineTo(2,8);q.closePath();q.stroke();q.beginPath();q.moveTo(8,-7);q.lineTo(8,1);q.moveTo(4,-3);q.lineTo(12,-3);q.stroke()}
{const IC0=icon;icon=function(d,x,y){ctx.save();ctx.translate(x,y);if(d.kind==='hire'){handsIcon(ctx,d.h.costs.length,lv(d.h.id),d.h.col);ctx.restore();return}if(d.kind==='build'){buildIcon(ctx);ctx.restore();return}ctx.restore();
 const h=C.hazard;C.hazard=TEAL;try{IC0(d,x,y)}finally{C.hazard=h}}}
drawRowLab=function(L,lx,ly,urg,maks){ctx.fillStyle='rgba(0,0,0,.28)';rr(lx+1,ly+2,L.w,L.h,4);ctx.fill();ctx.fillStyle=urg?'#f8ddd4':maks?'rgba(226,232,220,.88)':'#f8f3e4';rr(lx,ly,L.w,L.h,4);ctx.fill();ctx.strokeStyle=urg?'#b8402c':'rgba(31,50,54,.28)';ctx.lineWidth=urg?1.5:.8;rr(lx+.5,ly+.5,L.w-1,L.h-1,4);ctx.stroke();
 let y=ly+3.5+(L.fs+1)/2;for(const t of L.lines){txt(t,lx+L.w/2,y,L.fs,maks?INKD:INK,800);y+=L.fs+1}txt(L.sub,lx+L.w/2,y-(L.fs+1)/2+L.sf/2+1.5,L.sf,maks?'#2b7d55':urg?'#9c3322':INKD,maks?800:600)};
/* the price as large as the tile holds, about 9.5 px on the screen at the usual zoom */
const pfit=(t,f,w)=>{ctx.font=`800 ${f}px ${FONT}`;const m=ctx.measureText(t).width;return m>w?f*w/m:f};
drawUpPads=function(){layoutPads();for(const d of PADS){const maks=padMaks(d);if(!maks&&!vis(d)||!inView(d.x,d.y,90))continue;const pres=d.kind==='prestige',bld=d.kind==='build',row=d.kind==='up'||d.kind==='hire',L=padLab(d);
 if(maks){ctx.save();ctx.translate(d.x,d.y);glassMax(ctx,16);ctx.restore();LOBS.push({x:d.x-16,y:d.y-16,w:32,h:32});LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:1,ax:null,fix:1,f:(lx,ly)=>drawRowLab(L,lx,ly,false,true)});continue}
 const c=cost(d),paid=S.paid[paidKey(d)]||0,pr=pres?0:paid/max(1,c),lockR=d.kind==='restart'&&!restartOK(d.u),aff=pres?presGain()>0:lockR?false:S.money+paid>=c,urg=padUrgent(d),s=bld?34:row?24:30;
 ctx.save();ctx.translate(d.x,d.y);
 /* a tile you can buy: a soft amber halo and a glint of light that crosses the glass; everything else stands still */
 const gp=(T*.45+hsh(d.x+d.y))%1.8;glassTile(ctx,{s,rd:row?8:11,urg,bld,pres,aff,paid:pr,pl:aff?RM?.5:.5+.5*Math.sin(T*4):-1,gl:aff&&!RM&&gp<1?gp:-1});
 if(d.lock&&aff){ctx.globalAlpha=RM?1:.8+.2*Math.sin(T*6);txt(t_('NESTE'),0,row?-7:-8,row?10:11,'#2b7d55',800);ctx.globalAlpha=1}
 else if(row){ctx.save();ctx.translate(0,-7);ctx.scale(.8,.8);icon(d,0,0);ctx.restore()}else icon(d,0,-8);
 const ct=lockR?t_('LÅST'):kr(Math.ceil(c-paid)),cl=ct.length-(NO_()?3:0);
 txt(pres?(aff?t_('KLAR'):'—'):ct,0,row?12:16,pfit(ct,row?clamp(9.5/zoom,10,13.5):clamp(10.5/zoom,12,16),2*s-5),aff&&pr<.3?AMBR:INK,800);ctx.restore();
 LOBS.push({x:d.x-s,y:d.y-s,w:2*s,h:2*s});
 if(row)LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:2,ax:null,fix:1,f:(lx,ly)=>drawRowLab(L,lx,ly,urg,false)});
 else LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:2,ax:d.x,f:(lx,ly)=>{ctx.fillStyle='rgba(0,0,0,.28)';rr(lx+1,ly+2,L.w,28,5);ctx.fill();ctx.fillStyle=bld?'#e6f0f8':'#f8f3e4';rr(lx,ly,L.w,28,5);ctx.fill();ctx.strokeStyle='rgba(31,50,54,.28)';ctx.lineWidth=.8;rr(lx+.5,ly+.5,L.w-1,27,5);ctx.stroke();txt(L.nm,lx+L.w/2,ly+9,11,INK,800);txt(L.sub,lx+L.w/2,ly+21,9,bld?'#2f5f94':INKD,600)}})}};
/* zoomed far out: the same tiles as small glass squares, those close together shown as one */
drawPadDots=function(){const Z=15/zoom,pu=RM?1:.93+.07*Math.sin(T*3),L=[];
 for(const d of PADS){if(d.x<-9000||!vis(d)||!payable(d))continue;let c;try{c=cost(d)}catch(e){continue}const paid=S.paid[paidKey(d)]||0;if(!(c<=S.money+paid+.01)||!inView(d.x,d.y,Z*3))continue;
  let m=null;for(const o of L)if(Math.abs(o.x-d.x)<Z*2.1&&Math.abs(o.y-d.y)<Z*2.1){m=o;break}if(m){m.n++;if(c<m.c){m.c=c;m.k=d.kind}}else L.push({x:d.x,y:d.y,c,k:d.kind,n:1})}
 for(const o of L){ctx.save();ctx.translate(o.x,o.y);ctx.scale(Z*pu/24,Z*pu/24);glassTile(ctx,{s:24,rd:8,bld:o.k==='build',aff:1,paid:0,pl:-1,gl:-1});ctx.save();ctx.translate(0,-7);
  if(o.k==='build')buildIcon(ctx);else if(o.k==='hire')handsIcon(ctx,1,1,TEAL);else{ctx.strokeStyle=TEAL;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-8,4);ctx.lineTo(0,-5);ctx.lineTo(8,4);ctx.stroke();ctx.lineCap='butt'}ctx.restore();
  txt(kr(o.c),0,12,10,AMBR,800);if(o.n>1){ctx.fillStyle=TEAL;circ(21,-21,10);ctx.fill();txt('+'+(o.n-1),21,-20.5,11,'#fff',800)}ctx.restore()}
 G.padDots=L.length;if(L.length&&!G.zoHint&&G.mode==='play'){G.zoHint=1;toast(t_('Zoom inn for å se og kjøpe oppgraderinger'))}};
/* the pad guide in the menu, with the new looks */
pkDraw=function(cv,o){const dpr=min(2,window.devicePixelRatio||1),W=64;cv.width=W*dpr;cv.height=W*dpr;const q=cv.getContext('2d');q.scale(dpr,dpr);q.translate(W/2,W/2);
 const X=(t,x,y,f,c)=>{q.font='800 '+f+'px '+FONT;q.fillStyle=c;q.textAlign='center';q.textBaseline='middle';q.fillText(t,x,y)};if(o.maks){glassMax(q,14);return}
 const s=o.s||22;glassTile(q,{s,rd:o.row?8:10,urg:o.urg,bld:o.bld,pres:o.pres,aff:o.aff,paid:o.paid||0,pl:o.ring?.6:-1,gl:o.ring?.62:-1});q.save();q.translate(0,-6);q.strokeStyle=q.fillStyle=TEAL;q.lineWidth=2.2;q.lineCap='round';q.lineJoin='round';
 if(o.next)X('NEXT',0,0,9.5,'#2b7d55');else if(o.hire){q.scale(.8,.8);handsIcon(q,3,1,'#e84d3a')}else if(o.bld)buildIcon(q);
 else if(o.pres){q.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?4.5:10;q.lineTo(Math.cos(a)*r,Math.sin(a)*r)}q.closePath();q.fill()}
 else if(o.rst){q.beginPath();q.arc(0,1,7,-PI/2+.7,-PI/2-.7+TAU);q.moveTo(0,-8);q.lineTo(0,1);q.stroke()}
 else if(o.dem){q.beginPath();q.moveTo(-9,-9);q.lineTo(3,-2);q.stroke();q.beginPath();q.arc(5,0,6,0,TAU);q.fill()}
 else{q.beginPath();q.moveTo(-8,-6);q.lineTo(-2,0);q.lineTo(-8,6);q.moveTo(1,-6);q.lineTo(7,0);q.lineTo(1,6);q.stroke()}q.restore();
 if(o.plus){q.fillStyle=TEAL;q.beginPath();q.arc(s-2,-s+1,9,0,TAU);q.fill();X('+2',s-2,-s+1.5,9,'#fff')}
 const pt=o.price==null?(o.next?'$1.2K':'$850'):o.price;if(pt)X(pt,0,11,pt.length>5?9:10.5,o.aff?AMBR:INK)};
{const W2=[['Not enough money yet','A clear tile with a grey rim. You can still stop on it: the money you have goes in and is kept (the molten glass rises).'],
 ['You can buy it','An amber rim, a soft glow and a glint of light across the glass. Stop on the tile and stand still to buy.'],
 ['Partly paid','Molten glass fills the tile as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.'],
 ['Bottleneck – buy this first','A red tile with a ! in the corner (its name tag is red too): this upgrade fixes what is holding the works back right now.'],null,
 ['Take on a hand','Filled figures are hands you have, pale ones are free places.'],['Build something new','A blue tile with a small works on it: builds a new station or plant.'],
 ['New works','A golden tile with a star. READY when you can start over with a bonus, — when not yet.'],
 ['Restart a mothballed plant','LOCKED: a later furnace needs it first.'],null,['Finished','A small green glass tile with a check mark: nothing more to buy there.'],null];
 W2.forEach((w,i)=>{if(w&&gkPK[i]){gkPK[i][1]=w[0];gkPK[i][2]=w[1]}})}
{const PM0=padKeyMenu;padKeyMenu=function(){PM0();const n=document.querySelector('#mPadList .pknote');if(n)n.textContent='What moves: only a tile you can buy glows and glints, and NEXT blinks softly. A tile that stands still cannot be bought yet.'}
 for(const b of qa('.mtabs button[data-tab="pads"]'))b.addEventListener('click',()=>padKeyMenu())}
Object.assign(EN,{'KART':'PLAN','Kart':'Works Plan'});

/* names on the Works Plan, in the price list and in the figures */
Object.assign(EN,{'kart§MASOVN':'MIXING ROOM','kart§BESSEMER':'POT FURNACE','kart§SM':'TANK FURN.','Skrapplass':'Cullet yard','Blokkstøping':'Lehr','Råjernsovn':'Mixing room','Råjern (flytende)':'Batch','Malm':'Sand','Skrap':'Cullet',
 'Skrap smeltet':'Cullet melted','Charger tappet':'Melts gathered','Støpeblokker':'Bottles','Blokk':'Bottles','Utbytte blokk':'Good bottles',
 'Én flis per stasjon, i samme rekkefølge som stålet går. Stolpen viser hvor mye av kapasiteten som brukes.':'One tile per station, in the order the glass goes. The bar shows how much of its capacity is used.',
 'Hallene ligger der de står i verket. Fargen viser tilstanden, linjene viser hvor stålet går, og prikken er deg.':'The halls are where they stand in the works. The colour shows their state, the lines show where the glass goes, and the dot is you.',
 'Elva er stålet gjennom linja: jo bredere, jo mer går gjennom. Der den blir smal, er flaskehalsen.':'The river is the glass through the line: the wider, the more goes through. Where it narrows is the bottleneck.'});
/* the figures in the first era: only what the works makes then (the engine's list has billets, rebar and CO₂ per tonne of steel) */
function glassStats(K,m,pc,pd,st){return K('Spilletid',m>=60?t_('{0} t {1} min',floor(m/60),m%60):m+' min')+'<br>'+K('Ovn',year()+' · '+t_(E_().n))+'<br>'+K('Råjern',t_('{0} t laget',fmt(S.st.hm||0)))+'<br>'+K('Charger tappet',fmt(S.heats))+' · '+K('Skrap smeltet',fmt(st.scrap)+' t')+'<br>'+K('Støpeblokker',fmt(pd.ingot||0))+' · '+K('Utbytte blokk',pc(Math.round((1-crop(lv('hette')))/(1+RUNNER)*100)))+'<br>'+K('Solgt',fmt(st.sold))+' '+t_('stk')+' · '+K('Inntekt',kr(S.rate*60,'/min'))+'<br>'+K('Tjent totalt',kr(S.life))+'<br>'+K('Nytt verk',S.pres.n)+' · '+K('Ekspertise',S.pres.pts)+' (×'+L1(1+.5*S.pres.pts)+')'+ctStats()}
