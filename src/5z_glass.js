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

/* cullet: broken glass shards in bottle green, clear, amber and blue, with a glint */
drawScrap=function(x,y,s,k,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);const p=SHAPES[k&7],c=GL.tint[k%5];
 poly(p,.3);ctx.fillStyle=mix(c,'#0b0d12',.55);ctx.fill();poly(p,0);ctx.fillStyle=rgba(c,.88);ctx.fill();ctx.lineWidth=.1;ctx.strokeStyle='rgba(255,255,255,.55)';ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(p[0][0]*.6,p[0][1]*.6);ctx.lineTo(p[1][0]*.5,p[1][1]*.5);ctx.lineTo(0,0);ctx.closePath();ctx.fill();ctx.restore()};
/* the scrap chunks in heaps and on the charging box become shards too */
SK.SCRAPC.splice(0,SK.SCRAPC.length,'#6fbfa3','#9fd8c9','#b98d47','#5f9fc8','#c6e3db');
/* sand: a small heap of pale quartz sand */
drawOre=function(x,y,s,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.25)';ell(1,3,11,6);ctx.fill();
 ctx.fillStyle='#cdb98c';ell(0,0,10,6);ctx.fill();ctx.fillStyle='#e6d6a8';ell(-1.5,-1.6,6.5,3.6);ctx.fill();
 for(let i=0;i<9;i++){const a=i*2.4+k,r=2+((i*37)%7);ctx.fillStyle=i%2?'#f3e7c4':'#a99266';ctx.fillRect(Math.cos(a)*r-.4,Math.sin(a)*r*.55-.4,.9,.9)}ctx.restore()};
/* bagged batch: a tied burlap sack */
drawPig=function(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.28)';rr(-11,-3,24,12,5);ctx.fill();
 ctx.fillStyle='#b89a68';rr(-12,-8,22,14,6);ctx.fill();ctx.fillStyle='#d2b888';rr(-11,-7,18,5,3);ctx.fill();
 ctx.fillStyle='#9a7e50';ctx.fillRect(9,-4,4,6);ctx.fillStyle='#6a5232';ctx.fillRect(8,-4.5,1.6,7);
 ctx.strokeStyle='rgba(90,70,40,.5)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-8,-1);ctx.lineTo(4,-2);ctx.moveTo(-9,2);ctx.lineTo(3,3);ctx.stroke();ctx.restore()};
/* blown glass lying down: a green bottle (hot = glowing gold) */
function glassBottle(g,x,y,s,hot,col){g.save();g.translate(x,y);g.scale(s,s);col=col||GL.tint[0];
 g.fillStyle='rgba(0,0,0,.28)';rr(-10,-1,22,9,4.5,g);g.fill();
 const body=hot>0?mix(col,GL.hot,hot):col,hi=hot>0?mix('#ffffff',GL.hi,hot):'#ffffff';
 /* (mix() returns rgb(), which rgba() cannot take: the alpha goes through globalAlpha) */
 const ga=g.globalAlpha,dk=hot>0?mix(col,'#3a1a08',.35*(1-hot)+.15):mix(col,'#000000',.35);
 g.fillStyle=body;g.globalAlpha=ga*.92;rr(-11,-5,15,10,5,g);g.fill();g.beginPath();g.moveTo(3,-3.5);g.lineTo(8,-2);g.lineTo(8,2);g.lineTo(3,3.5);g.closePath();g.fill();
 g.globalAlpha=ga;g.fillRect(8,-2.2,4,4.4);g.fillStyle=dk;g.fillRect(11,-2.4,1.4,4.8);
 g.fillStyle=hi;g.globalAlpha=ga*.55;rr(-9,-4,11,2,1,g);g.fill();g.globalAlpha=ga*.3;g.fillRect(9,-1.6,2,1);g.globalAlpha=ga;g.restore()}
drawIngot=function(x,y,s,hot){glassBottle(ctx,x,y,s,hot)};
{const ing0=SK.ingot;SK.ingot=function(g,x,y,s,k){if(FUT())return ing0(g,x,y,s,k);glassBottle(g,x,y,s/9,k>.05?k:0)}}

/* the glass pot (era 0–2: a fireclay pot in an iron frame; the later steel ladles are left as they are) */
{const L0=SK.ladle;SK.ladle=function(g,x,y,r,t,o){if(FUT()||era()>2||o&&o.lid)return L0(g,x,y,r,t,o);o=o||{};
 SK.shadow(g,x+r*.14,y+r*.22,r*1.08,r*.98,.35);g.save();g.translate(x,y);g.rotate(o.rot||0);
 g.fillStyle='#3a3f46';g.fillRect(-r*1.2,-r*.12,r*.26,r*.24);g.fillRect(r*.94,-r*.12,r*.26,r*.24);
 g.fillStyle='#8a5a3e';SK.circ(g,0,0,r);g.fill();g.strokeStyle='#3a2a20';g.lineWidth=1.5;SK.circ(g,0,0,r);g.stroke();
 g.strokeStyle='#2c2f35';g.lineWidth=r*.1;SK.circ(g,0,0,r*.95);g.stroke();
 g.fillStyle='#5c3a28';SK.circ(g,0,0,r*.84);g.fill();
 const f=o.fill==null?1:o.fill;
 if(f>.02){const gr=g.createRadialGradient(-r*.2,-r*.2,r*.05,0,0,r*.76);gr.addColorStop(0,mix('#7a4a28','#fff3c4',f));gr.addColorStop(.6,mix('#5a3420','#ffb347',f));gr.addColorStop(1,mix('#3a2418','#d9701c',f));g.fillStyle=gr;SK.circ(g,0,0,r*.76);g.fill();
  if(o.eye!==false){const p=RM?.7:.6+.4*Math.sin(t*3.2),gr2=g.createRadialGradient(r*.22,-r*.12,0,r*.22,-r*.12,r*.24*p);gr2.addColorStop(0,'rgba(255,252,230,.95)');gr2.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=gr2;SK.circ(g,r*.22,-r*.12,r*.26);g.fill()}}
 else{g.fillStyle='#3a2a22';SK.circ(g,0,0,r*.76);g.fill();g.fillStyle='rgba(127,207,180,.25)';SK.ell(g,-r*.2,r*.1,r*.35,r*.18,.4);g.fill()}
 g.restore()}}

/* the pot furnace (era 0, and the mothballed one later): a round brick furnace with a domed crown, glory holes all round and a
   fire below. It does not tilt: the engine's tilt only moves the point where the batch goes in (the west working hole) and the
   glass comes out (the east glory hole), see convPt below. */
const POTZ=R=>({wall:R*.62,dome:R*.62,rad:R*1.28});
function potFurnace(g,cx,cy,R,t,o){o=o||{};const P=POTZ(R),hot=o.hot||0,run=o.blow||0,tap=!!o.tapping,cold=o.cold;
 SK.shadow(g,cx+6,cy+8,P.rad*1.12,P.rad*.62,.38);
 /* the fire trench in front (stoked from outside) */
 if(!cold){const fl=RM?1:.75+.25*Math.sin(t*9);const gr=g.createRadialGradient(cx,cy+R*.62,2,cx,cy+R*.62,R*.6);gr.addColorStop(0,`rgba(255,200,110,${.55*fl})`);gr.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=gr;SK.circ(g,cx,cy+R*.62,R*.6);g.fill()}
 /* brick wall: a cylinder, then the dome */
 const c0=cold?'#5a4a44':'#8a4b34',c1=cold?'#8a7a70':'#c67a52';
 for(let z=0;z<=P.wall;z+=3)SK2.slice(g,cx,cy-z*OK,P.rad,c0,c1);
 g.strokeStyle='rgba(40,20,14,.45)';g.lineWidth=1;for(let z=6;z<P.wall;z+=7){g.beginPath();g.ellipse(cx,cy-z*OK,P.rad,P.rad*.32,0,0,PI);g.stroke()}
 g.strokeStyle='rgba(40,20,14,.3)';for(let z=6,k=0;z<P.wall;z+=7,k++)for(let i=0;i<9;i++){const a=(i+(k%2)*.5)/9*PI+.12,x=cx+Math.cos(a)*P.rad,y=cy-z*OK+Math.sin(a)*P.rad*.32;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+7*OK);g.stroke()}
 for(let z=0;z<=P.dome;z+=2.5){const r=P.rad*Math.sqrt(max(0,1-Math.pow(z/P.dome,2)))*.98;if(r<P.rad*.22)break;SK2.slice(g,cx,cy-(P.wall+z)*OK,r,c0,c1)}
 /* iron bands round the wall */
 g.strokeStyle='#2c2f35';g.lineWidth=2.4;for(const z of[P.wall*.25,P.wall*.92]){g.beginPath();g.ellipse(cx,cy-z*OK,P.rad*1.005,P.rad*.33,0,0,PI);g.stroke()}
 /* the crown's flue: a short chimney, glowing inside while the glass melts */
 const ty=cy-(P.wall+P.dome*.9)*OK,fr=P.rad*.26;SK2.slice(g,cx,ty,fr*1.15,'#6a3a2a','#a8664a');g.fillStyle='#1a0e0a';SK.circ(g,cx,ty-2,fr*.8);g.fill();
 if(!cold&&hot>0){const k=clamp(hot*(.6+.4*run),0,1),gr=g.createRadialGradient(cx,ty-2,0,cx,ty-2,fr*.8);gr.addColorStop(0,`rgba(255,240,190,${.95*k})`);gr.addColorStop(.7,`rgba(255,150,50,${.7*k})`);gr.addColorStop(1,'rgba(160,60,10,0)');g.fillStyle=gr;SK.circ(g,cx,ty-2,fr*.8);g.fill()}
 /* glory holes on the visible half of the wall, east (gather) and west (charging) at the sides */
 const hz=P.wall*.58;
 for(let i=0;i<7;i++){const a=i/6*PI,x=cx+Math.cos(a)*P.rad*.99,y=cy-hz*OK+Math.sin(a)*P.rad*.32,side=i===0||i===6,w=side?7:5.5,h=side?9:7;
  g.fillStyle='#2a1610';g.beginPath();g.moveTo(x-w,y+h*.6);g.lineTo(x-w,y-h*.2);g.arc(x,y-h*.2,w,PI,TAU);g.lineTo(x+w,y+h*.6);g.closePath();g.fill();
  if(cold)continue;const tp=tap&&i===0?1:0,fl=RM?1:.75+.25*Math.sin(t*(7+i)+i*1.7),k=clamp(.25+.75*hot,0,1)*fl,col=tp?'rgba(255,252,225,':'rgba(255,'+(190+40*hot|0)+','+(90+60*hot|0)+',';
  g.fillStyle=col+(.55+.45*max(k,tp))+')';g.beginPath();g.moveTo(x-w+1.6,y+h*.6-1);g.lineTo(x-w+1.6,y-h*.2);g.arc(x,y-h*.2,w-1.6,PI,TAU);g.lineTo(x+w-1.6,y+h*.6-1);g.closePath();g.fill();
  const gl=g.createRadialGradient(x,y,0,x,y,w*3.2);gl.addColorStop(0,`rgba(255,200,110,${.35*max(k,tp)})`);gl.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gl;SK.circ(g,x,y,w*3.2);g.fill()}
 /* heat shimmer over the crown while it melts */
 if(!cold&&run>0)SK.parts(8,.6,11,t,(f,a)=>{g.fillStyle=`rgba(255,${200+40*a|0},150,${.22*(1-f)*run})`;SK.circ(g,cx+(a-.5)*fr*2,ty-f*R*1.4,fr*(.4+.6*f));g.fill()})}
/* where the batch goes in (tilt < 0: the west working hole) and where the glass comes out (tilt > 0: the east glory hole) */
function potPt(cx,cy,R,tl){const P=POTZ(R),top=[cx,cy-(P.wall+P.dome*.9)*OK],k=clamp(Math.abs(tl)/1.2,0,1),sx=cx+(tl<0?-1:1)*P.rad*1.02,sy=cy-P.wall*.58*OK;return[lerp(top[0],sx,k),lerp(top[1],sy,k)]}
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
function batchFall(x0,y0,x1,y1,w){if(!inView((x0+x1)/2,(y0+y1)/2,120))return;w=w==null?1:w;
 for(let i=0;i<14;i++){const ph=((RM?i/14:T*1.6+i/14)%1),x=lerp(x0,x1,ph)+(hsh(i*3.1)-.5)*6*w,y=lerp(y0,y1,ph)+ph*ph*6;g.fillStyle=i%2?BATCH:BATCH2;g.globalAlpha=.85*(1-ph*.4);SK.circ(g,x,y,1.4+1.2*w);g.fill()}
 g.globalAlpha=1;g.fillStyle='rgba(235,230,215,.18)';SK.circ(g,x1,y1,8*w);g.fill()}
const BH={w:156,d:92,h:64};/* (one storey: the mixing room is a shed with a floor, not a tower) *//* footprint width, depth and wall height (world units; heights are scaled by OK) */
function batchHouse(g,cx,cy,t,o){o=o||{};const run=o.run||0,x0=cx-BH.w/2,x1=cx+BH.w/2,yb=cy+BH.d/2,yt=cy-BH.d/2,H=BH.h*OK;
 SK.shadow(g,cx+10,yb+4,BH.w*.6,22,.32);
 /* front wall: brick, two rows of arched windows, the big chute door on the east */
 const gw=g.createLinearGradient(0,yb-H,0,yb);gw.addColorStop(0,'#a8613f');gw.addColorStop(1,'#7e4630');g.fillStyle=gw;g.fillRect(x0,yb-H,BH.w,H);
 g.fillStyle='rgba(50,24,16,.28)';for(let y=yb-H+5,k=0;y<yb;y+=5,k++){g.fillRect(x0,y,BH.w,.7);for(let x=x0+(k%2?6:0);x<x1;x+=12)g.fillRect(x,y-5,.7,5)}
 for(let r=0;r<1;r++)for(let i=0;i<4;i++){const wx=x0+16+i*27,wy=yb-H*.62;g.fillStyle='#e8dcc4';g.fillRect(wx-6,wy-1,12,12);g.beginPath();g.arc(wx,wy,6,PI,TAU);g.fill();
  g.fillStyle='#2b3138';g.fillRect(wx-4.6,wy,9.2,10);g.beginPath();g.arc(wx,wy,4.6,PI,TAU);g.fill();g.fillStyle='rgba(180,200,210,.25)';g.fillRect(wx-4,wy-2,3,8)}
 const dx=x1-26;g.fillStyle='#e8dcc4';g.fillRect(dx-13,yb-34,26,34);g.fillStyle='#1c1814';g.fillRect(dx-10,yb-31,20,31);
 if(o.tapping){g.fillStyle='rgba(228,221,202,.5)';g.fillRect(dx-10,yb-12,20,12)}
 /* slate roof */
 g.fillStyle='#4f5660';g.fillRect(x0-4,yt-H,BH.w+8,BH.d+4);g.fillStyle='#5d6570';g.fillRect(x0-4,yt-H,BH.w+8,(BH.d+4)/2);
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=.8;for(let y=yt-H+6;y<yb-H+4;y+=6){g.beginPath();g.moveTo(x0-4,y);g.lineTo(x1+4,y);g.stroke()}
 g.fillStyle='#3a4048';g.fillRect(x0-4,yt-H+(BH.d+4)/2-1.5,BH.w+8,3);
 /* a louvred ventilator along the ridge: the dust of the mixing floor goes out here */
 g.fillStyle='#3a4048';g.fillRect(cx-40,yt-H+(BH.d+4)/2-6,80,10);g.fillStyle='#2a2e34';for(let x=cx-36;x<cx+40;x+=6)g.fillRect(x,yt-H+(BH.d+4)/2-5,2.5,8);
 if(run>0)SK.parts(4,.9,23,t,(f,a)=>{g.fillStyle=`rgba(236,230,214,${.22*(1-f)*run})`;SK.circ(g,cx+(a-.5)*70,yt-H+(BH.d+4)/2-8-f*26,3+f*8);g.fill()})}
const BHtop=()=>[RJX-46,RJY+BH.d/2-BH.h*OK-30],BHdoor=()=>[RJX+BH.w/2-26,RJY+BH.d/2];
{const BF0=SK2.blastFurnace;SK2.blastFurnace=function(g,cx,cy,t,o){if(!G0())/* glass hook (b) */return BF0(g,cx,cy,t,o);batchHouse(g,cx,cy,t,o)}}
/* sand washers instead of hot-blast stoves: a long wooden trough; water runs through, a man rakes the sand against it so clay and iron wash away */
{const CW0=SK2.cowper;SK2.cowper=function(g,x,y,t,blast,on){if(rjEra()||!G0())/* glass hook (b) */return CW0(g,x,y,t,blast,on);
 SK.shadow(g,x+4,y+6,32,12,.3);g.fillStyle='#4a3526';SK.rr(g,x-29,y-20,58,30,3);g.fill();
 g.fillStyle=on?'#3f6f78':'#4a5a5c';SK.rr(g,x-25,y-16,50,22,2);g.fill();
 for(let i=0;i<9;i++){g.fillStyle=i%2?'#d8c595':'#bba878';g.fillRect(x-22+hsh(i+x)*20,y-12+hsh(i*7+x)*16,2.4,1.6)}/* sand on the bottom */
 if(on){const k=RM?0:(t*26)%10;g.strokeStyle='rgba(220,240,245,.55)';g.lineWidth=1;for(let j=0;j<3;j++){const yy=y-11+j*7;g.beginPath();for(let xx=-22;xx<=22;xx+=2){const w=Math.sin((xx+k+j*3)*.6)*1.1;xx===-22?g.moveTo(x+xx,yy+w):g.lineTo(x+xx,yy+w)}g.stroke()}
  SK.parts(3,.9,3+x,t,(ff,a)=>{g.fillStyle=`rgba(150,120,80,${.5*(1-ff)})`;SK.circ(g,x+30+ff*10,y-2+(a-.5)*6,2+ff*2);g.fill()})}/* muddy water out the end */
 for(const xx of[-29,-10,9,26]){g.fillStyle='#2e2219';g.fillRect(x+xx,y-20,3,30)}/* cross battens */
 g.fillStyle='#5a4a3a';g.fillRect(x-36,y-14,8,4);g.fillStyle='#8a8f94';SK.circ(g,x-34,y-12,3);g.fill()/* inlet pipe */}}
{const DC0=drawCowpers;drawCowpers=function(){if(!gBar())return DC0();const lvC=lv('cowper'),n=lvC?min(4,1+floor(lvC/5)):0,on=rjRun()>0;
 if(!n){for(let i=0;i<22;i++){g.fillStyle=i%2?'#a89268':'#8f7a52';SK.circ(g,-300+hsh(i)*60-30,214+hsh(i*3)*24,3+hsh(i*5)*3);g.fill()}if(!rjClosed())labFix('kaldbl',t_('KALDBLÅST'),-268,254,10,C.uidim)}
 for(let i=0;i<4;i++){const x=-470+i*70;if(i<n)SK2.cowper(g,x,240,T,0,on)}}}
/* the ironworks plot as a whole in era 0: no dust catcher, no gas mains, no glowing runners, no pig-casting machine */
{const RJ0=drawRJ;drawRJ=function(){if(!gBar())return RJ0();if(rjGone()||!inView(-368,570,560))return;const cl=rjClosed(),run=rjRun();
 drawOreTrain();drawCoke();drawCowpers();
 /* the weigh beam: every barrow of sand is weighed, then wheeled in at the west door of the mixing room (PSM 1889) */
 weighBeam(g,POS.skip.x,POS.skip.y-66,S.rj.ore/max(1,skipCap()));
 {const wd=[RJX-BH.w/2-6,RJY+BH.d/2-12],sc=[POS.skip.x+30,POS.skip.y-56];plankWay(g,sc,wd);
  const ph=RM?.3:(RJ.skipT*.25)%2,k=ph<1?ph:2-ph,on=run>0&&S.rj.ore>0;if(on||RM)barrowMan('wh0',lerp(sc[0],wd[0],k),lerp(sc[1],wd[1],k),ph<1?Math.atan2(wd[1]-sc[1],wd[0]-sc[0]):Math.atan2(sc[1]-wd[1],sc[0]-wd[0]),ph<1?BATCH2:null)}
 /* the wooden batch chute from the door to the cart track, and the bagging chute to the sale */
 const d=BHdoor(),ch=[[d[0],d[1]],[-200,604],[-150,640],[-112,668]];
 SK.pipe(g,ch,10,'#6a5238',T,{flow:RJ.tapping&&!RJ.overflow&&!cl?BATCH:null,dash:[3,3],speed:22,cap:'butt'});
 SK.pipe(g,[[-150,640],[-40,640]],8,'#6a5238',T,{flow:RJ.overflow>0&&!cl?BATCH:null,dash:[3,3],speed:22,cap:'butt'});
 SK2.blastFurnace(g,RJX,RJY,T,{run,tapping:RJ.tapping});
 /* bagging: a belt carries filled sacks down to the sale */
 {const x=-40,y0=640,y1=900,mv=RJ.overflow>0&&!cl;plankWay(g,[x,y0],[x,y1]);/* (1885: no belts – a man wheels the sacks down a plank way) */
  if(mv){const ph=RM?.3:(T*.22)%2,k=ph<1?ph:2-ph;barrowMan('wsack',x,lerp(y0,y1,k),ph<1?PI/2:-PI/2,ph<1?'#b89a6a':null)}
  for(let i=0;i<min(6,RJ.pig|0);i++)drawPig(x+24+(i%2)*14,y1-14-floor(i/2)*10,.62)}
 if(cl){g.save();const z0=ZN.rjsup,z1=ZN.rj;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(18,20,24,.42)';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.restore();g.globalAlpha=.85;SK.box(g,RJX-60,RJY-40,120,28,'rgba(16,19,26,.9)','rgba(255,255,255,.2)',8);txt(t_('NEDLAGT'),RJX,RJY-26,14,C.uidim,800);g.globalAlpha=1}
 if(!cl){const t=t_('SKIP')+' '+tf(S.rj.ore)+'/'+skipCap()+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'skip',x:POS.skip.x-w/2,y:POS.skip.y+44,w,h:15,pr:1,ax:POS.skip.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,RJ.starve>1.5?C.danger:C.ui,800,'center',3)})}}}

/* the soda works: white soda ash instead of black coke */
drawCoke=function(){const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,u=rjSupCap('koks')>0?clamp(rate('s:koks')/(rjSupCap('koks')*60),0,1):0;
 if(!n){for(let i=0;i<26;i++){g.fillStyle=i%2?'#e9e6dc':'#cfcabd';SK.circ(g,-660+hsh(i)*90,170+hsh(i*3)*44,3+hsh(i*5)*3);g.fill()}if(!rjClosed())labFix('koks',t_('KOKS KJØPES INN'),-616,232,10,C.uidim)}
 if(G0()){/* 1885: soda ash comes in casks and is kept in a wooden shed; a man wheels it to the mixing room (no belts yet) */
  for(let i=0;i<3;i++){if(i>=n)continue;const x=-690+i*52,y=214;SK.shadow(g,x+3,y+14,26,9,.3);g.fillStyle='#6a5238';SK.rr(g,x-24,y-22,48,40,2);g.fill();g.fillStyle='#4f5660';g.fillRect(x-26,y-30,52,14);
   g.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<5;k++)g.fillRect(x-24+k*10,y-16,.8,34);for(let k=0;k<3;k++){g.fillStyle='#8a6a48';SK.circ(g,x-14+k*14,y+4,6);g.fill();g.fillStyle='#e9e6dc';SK.circ(g,x-14+k*14,y+4,4);g.fill()}}
  if(n&&u>.01&&!rjClosed()){const a=[-616,262],b=[RJX-BH.w/2-6,RJY+BH.d/2-30];plankWay(g,a,b);const ph=RM?.3:(T*.18)%2,k=ph<1?ph:2-ph;barrowMan('wsoda',lerp(a[0],b[0],k),lerp(a[1],b[1],k),ph<1?Math.atan2(b[1]-a[1],b[0]-a[0]):Math.atan2(a[1]-b[1],a[0]-b[0]),ph<1?'#efece2':null)}
  return}
 for(let i=0;i<3;i++){if(i>=n)continue;const x=-690+i*52;SK2.cyl(g,x,214,22,0,80,'#bdb8ab','#f2efe6',26);SK2.cap(g,x,214-80*OK,22,'#d9d5ca')}
 const items=(g2,L,w2,tt)=>{if(!n||u<.01)return;const nn=max(6,floor(L/16));for(let i=0;i<nn;i++){const p=((RM?i/nn:tt*.08*(.4+u)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#f4f1e8':'#cfcabd';SK.circ(g2,p,(hsh(i)-.5)*w2*.5,2.2);g2.fill()}};
 const cs=rjRun()>0?16+50*u:0;SK.belt(g,-540,224,-540,640,10,T,{trestle:true,speed:cs,items});SK.belt(g,-540,640,-500,664,10,T,{speed:cs,items})};

/* the batch cart (era 0): an iron tipping tub on a four-wheeled frame, the cold batch heaped in it; it tips sideways to empty */
{const TP0=SK2.torpedo;SK2.torpedo=function(g,x,y,L,load,t,o){if(FUT()||era()!==0)return TP0(g,x,y,L,load,t,o);o=o||{};const yy=y-12*OK,w=L*.7,h=30,ro=o.tilt||0;
 SK.shadow(g,x+4,y+6,L*.48,12,.3);g.fillStyle='#1b1d21';g.fillRect(x-L*.38,y-3,L*.76,6);
 for(const s of[-1,1]){const bx=x+s*L*.26;g.fillStyle='#121316';SK.rr(g,bx-6,y+1.6,12,4.6,1.5);g.fill();g.fillStyle='#3a3f46';SK.circ(g,bx,y+4,2.4);g.fill()}
 g.save();g.translate(x,yy);g.rotate(ro*.25);
 g.fillStyle='#2c2f35';SK.rr(g,-w/2-3,-h/2-3,w+6,h+6,6);g.fill();g.fillStyle='#4a5058';SK.rr(g,-w/2,-h/2,w,h,5);g.fill();
 g.strokeStyle='#2c2f35';g.lineWidth=1.6;for(const k of[-.33,0,.33]){g.beginPath();g.moveTo(k*w,-h/2);g.lineTo(k*w,h/2);g.stroke()}
 const iw=w*.86,ih=h*.66;g.fillStyle='#24272c';SK.rr(g,-iw/2,-ih/2,iw,ih,4);g.fill();
 if(load>0){const f=clamp(load,0,1);g.fillStyle=BATCH2;SK.rr(g,-iw/2+2,-ih/2+2,iw-4,ih-4,3);g.fill();g.fillStyle=BATCH;g.beginPath();g.ellipse(0,0,iw*.42*(.5+.5*f),ih*.36*(.5+.5*f),0,0,TAU);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-iw*.1,-ih*.08,iw*.2*f,ih*.1,0,0,TAU);g.fill()}
 g.restore()}}
{const TO0=drawTorps;drawTorps=function(){if(!gBar())return TO0();G.torpPour=null;if(rjClosed()||!inView(220,700,700))return;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring;SK2.torpedo(g,t.x,y,130,k,T,{tilt:pour?.9:0});
  if(pour)G.torpPour=[t.x+20,y-12*OK-6];
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-48,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow)batchFall(-112,668,tc.x,POS.torpA-12*OK-6,1)}}
/* the batch box at the furnace: the carts tip into it; it is pushed to the working hole and the batch is shovelled in */
{const HS0=drawHMStation,HP0=drawHMPour,CC0=drawConvCharge;
 drawHMStation=function(){if(!gBar())return HS0();if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const p=hmLadlePos(),hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1);
  g.fillStyle='#2a2d31';g.fillRect(hp.x-34,hp.y-3,68,6);/* the floor plates it runs on */
  SK.shadow(g,p.x+3,p.y+5,28,18,.3);g.fillStyle='#2c2f35';SK.rr(g,p.x-26,p.y-18,52,36,4);g.fill();g.fillStyle='#4a5058';SK.rr(g,p.x-23,p.y-15,46,30,3);g.fill();
  g.fillStyle='#24272c';SK.rr(g,p.x-19,p.y-11,38,22,2);g.fill();if(S.hm>.05){g.fillStyle=BATCH2;SK.rr(g,p.x-18,p.y-10,36,20,2);g.fill();g.fillStyle=BATCH;g.beginPath();g.ellipse(p.x,p.y,16*(.5+.5*f),8*(.5+.5*f),0,0,TAU);g.fill()}
  for(const s of[-1,1]){g.fillStyle='#3a3d43';g.fillRect(p.x+s*28-2,p.y-10,4,20)}/* push handles */
  const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;
  LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.ui,800,'center',3)})};
 drawHMPour=function(){if(!gBar())return HP0();if(!usesHM())return;if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220)){const p=hmLadlePos();batchFall(G.torpPour[0],G.torpPour[1],p.x,p.y-4,1)}
  const p=hmLadlePos();if(!p.pour||!p.to)return;batchFall(p.x+18,p.y-6,p.to[0],p.to[1],.8)};
 /* the cullet goes in the same way: a box pushed to the hole, no crane */
 drawConvCharge=function(){if(!gBar())return CC0();const c=F.ch;if(!c||ET()!=='conv')return;const k=c.t/c.dur,[mx,my]=convMouth();
  if(c.s>0&&k>.1&&k<.5){const kk=(k-.1)/.4,mv=ease(min(1,kk*2)),bx=lerp(POS.drop.x+84,mx-36,mv),by=lerp(POS.drop.y,my+10,mv);
   const an=Math.atan2(my+10-POS.drop.y,mx-36-POS.drop.x-84);barrowMan('wcull',bx-14,by,an,null,mv>=1);cullBarrow(bx-14+Math.cos(an)*14,by+Math.sin(an)*14,an,kk<.7?1:0);
   if(kk>.55)SK.parts(10,2.5,5,T,(ff,a)=>SK.chunk(g,lerp(bx+20,mx,ff)+(a-.5)*10,lerp(by,my,ff),3,a,SK.SCRAPC[floor(a*4.99)%5]))}}}


/* ===== sparks: glass does not spark =====
   In era 0 the only sparks are a few embers out of the coal fire, up the furnace's flue while it melts. Later eras keep the
   engine's sparks until they are made glass. */
{const ES0=emSparks;emSparks=function(){if(FUT()||era()!==0)return ES0();if(RM||F.stop||!(F.state==='melt'||F.state==='refine'))return;
 const P=POTZ(convR()),x=F.x,y=F.y-(P.wall+P.dome*.9)*OK;if(!inView(x,y,120))return;ctx.lineCap='round';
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
/* the bottle tray: a wooden tray on an iron frame, bottles laid in two rows; hot ones glow */
function glassTray(g,x,y,f,hot){g.fillStyle='rgba(0,0,0,.3)';SK.rr(g,x-27,y-15,58,36,4);g.fill();g.fillStyle='#2c2f35';SK.rr(g,x-30,y-19,60,36,4);g.fill();
 g.fillStyle='#8a6a48';SK.rr(g,x-27,y-16,54,30,3);g.fill();g.fillStyle='rgba(60,38,20,.35)';for(let i=1;i<5;i++)g.fillRect(x-27,y-16+i*6,54,.8);
 const n=Math.round(clamp(f,0,1)*12);for(let i=0;i<n;i++)glassBottle(g,x-19+(i%6)*7.6,y-9+floor(i/6)*13,.42,hot)}
{const DL0=drawLadle;drawLadle=function(L){if(!G0())return DL0(L);if(!inView(L.x,L.y,80))return;const f=L.sm>0?clamp(L.steel/L.sm,0,1):0,car=L.state==='carried',hot=L.state==='filling'||L.state==='await'||car?.55:.15;
 if(car){const c=CRm.ose,mv=c&&c.state&&c.state!=='idle'&&c.state!=='down'&&c.state!=='up',sw=mv&&!RM?Math.sin(T*11)*3:0,bob=mv&&!RM?Math.abs(Math.sin(T*11))*1.5:0;
  for(const s of[-1,1]){const a=gPer('tb'+(s<0?'a':'bb'),s<0?'r':'l',1);a.moving=false;drawPerson(a,L.x+s*38,L.y+16,bob,sw,'#7a6a58',false)}}
 else{g.fillStyle='#3a2a1c';g.fillRect(L.x-28,L.y+12,5,10);g.fillRect(L.x+23,L.y+12,5,10)}
 glassTray(g,L.x,L.y-(car?10:0),f,hot);
 if(L.steel>.05&&L.state!=='filling'){const t=tf(L.steel)+' t';ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:L.x-w/2,y:L.y-50,w,h:16,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,11,C.ui,800,'center',3)})}}}

/* the bottle shop ("chair") at the east glory hole: a gatherer at the hole, the blower over the mould, a carrier taking the bottles to
   the tray. They work while the glass is being taken out (the engine's tap) and stand by otherwise. */
function bottleShop(){if(!G0()||F.stop||!inView(F.x+130,F.y,160))return;const R=convR(),P=POTZ(R),hx=F.x+P.rad*1.02,hy=F.y-P.wall*.58*OK,work=F.state==='tapping',t=RM?0:T;
 const cyc=work?(t*.5)%1:0;
 /* the gatherer at the hole: his pipe into the glory hole, the gather glowing at its end when it comes out */
 const gx=hx+44,gy=F.y+4;const out=work?clamp((cyc-.3)/.2,0,1)*(cyc<.75?1:0):0,tipx=lerp(hx+4,hx+16,out),tipy=hy+2;
 SK.line(g,gx-10,gy-16,tipx,tipy,'#9aa0a8',2.2);if(work&&cyc>.25&&cyc<.8){g.fillStyle=heat(.9);SK.circ(g,tipx,tipy,3.6);g.fill();g.fillStyle='rgba(255,250,220,.8)';SK.circ(g,tipx-1,tipy-1,1.4);g.fill()}
 drawPerson(gPer('gath','l',0),gx,gy,0,0,'#6a5a4a',false);
 /* the blower on his step over the mould, the pipe straight down into it */
 const bx=hx+62,by=F.y+58,mx=bx+18,my=by+6;g.fillStyle='#5a4632';SK.rr(g,bx-16,by-2,32,10,2);g.fill();
 SK.mould(g,mx,my,8,work&&cyc>.55?min(1,(cyc-.55)/.3):0,work?.9:0);
 SK.line(g,bx+4,by-22,mx,my-2,'#9aa0a8',2.2);
 drawPerson(gPer('blow','d',0),bx,by,work&&!RM?Math.abs(Math.sin(t*3))*1:0,0,'#4a5a6a',false);
 /* the marver: a flat iron slab by the chair */
 g.fillStyle='#2a2d31';SK.rr(g,hx+16,F.y+40,26,14,2);g.fill();g.fillStyle='#8a9098';SK.rr(g,hx+17,F.y+41,24,11,2);g.fill()}
{const C1=SK2.converter;SK2.converter=function(g,cx,cy,R,t,o){C1(g,cx,cy,R,t,o);if(cx===F.x&&cy===F.y&&G0()&&!(o&&o.ld))bottleShop()}}

/* the glass cone: the furnace stands in the middle of a tall brick cone that is its chimney and the workshop round it. Seen from
   above with the cone cut away: its foot (a ring of brick wall) and the dim floor inside. Baked into the floor so nothing is covered. */
{const BK0=crnRunway;/* (placed in the floor bake through crnRunway(f,'skrap'), which bakeFloor always calls first) */
 crnRunway=function(f,id,st){if(G0()&&id==='skrap'&&!st&&F&&!F.stop){const cx=F.x,cy=F.y,Rc=232;
   const gr=f.createRadialGradient(cx,cy,40,cx,cy,Rc);gr.addColorStop(0,'rgba(20,14,10,.0)');gr.addColorStop(.75,'rgba(20,14,10,.16)');gr.addColorStop(1,'rgba(20,14,10,.28)');f.fillStyle=gr;f.beginPath();f.arc(cx,cy,Rc,0,TAU);f.fill();
   /* the foot of the cone: brick wall with arched openings east (to the lehr) and west (charging) */
   f.lineWidth=16;f.lineCap='butt';for(const[a0,a1]of[[-PI+.32,-.32],[.32,PI-.32]]){f.strokeStyle='#7e4630';f.beginPath();f.arc(cx,cy,Rc,a0,a1);f.stroke();f.strokeStyle='#a8613f';f.lineWidth=6;f.beginPath();f.arc(cx,cy,Rc+4,a0,a1);f.stroke();f.lineWidth=16;
    f.strokeStyle='rgba(50,24,16,.35)';f.lineWidth=1;for(let a=a0;a<a1;a+=.06){f.beginPath();f.moveTo(cx+Math.cos(a)*(Rc-8),cy+Math.sin(a)*(Rc-8));f.lineTo(cx+Math.cos(a)*(Rc+8),cy+Math.sin(a)*(Rc+8));f.stroke()}f.lineWidth=16}}
  return BK0(f,id,st)}}

/* no rails under the bottle shop: the trays stand on the stone floor (the engine lays ladle-park rails there) */
{const RV0=SK.railV;SK.railV=function(f,x,y0,y1,w){if(G0()&&x===POS.tap.x){f.fillStyle='rgba(120,110,96,.35)';f.fillRect(x-30,y0,60,y1-y0);f.strokeStyle='rgba(40,34,28,.35)';f.lineWidth=1;for(let y=y0;y<y1;y+=20){f.beginPath();f.moveTo(x-30,y);f.lineTo(x+30,y);f.stroke()}return}return RV0(f,x,y0,y1,w)}}


/* ===== the lehr (era 0, the ingot pit's place) =====
   Every bottle must be cooled slowly or it cracks. From the 1880s the bottles went on iron pans through a lehr: a long brick tunnel
   fired at one end, the pans pushed slowly from the hot end to the cold end. The engine's ingot pit drives it: 'prep' fires the
   lehr, 'pour' sets the bottles from the tray onto the pans at the hot end, 'solid' the pans move through, 'strip' the bottles are
   taken off at the cold end. The moulds are the pans; the mould store is the pan rack. (GLASS-REALISME.md) */
const LH={x0:-116,x1:116,y0:-44,y1:44,fb:28,col:[-66,-36,-6,24],lane:[-26,0,26],run:60};
/* a lehr pan: a shallow iron tray; S is the half-width; fill > 0 puts bottles on it, hot tints them */
function lehrPan(g,x,y,S,fill,hot,o){o=o||{};const w=S*2,h=S*1.5;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-w/2+2,y-h/2+2,w,h);
 g.fillStyle='#2a2d31';g.fillRect(x-w/2,y-h/2,w,h);g.fillStyle='#4a4f56';g.fillRect(x-w/2+1.2,y-h/2+1.2,w-2.4,h-2.4);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x-w/2+1.2,y-h/2+1.2,w-2.4,h*.22);
 if(fill>0){const n=max(1,Math.round(3*clamp(fill,0,1)));for(let i=0;i<n;i++)glassBottle(g,x-S*.2+(i%2)*S*.15,y-h*.3+i*h*.3,S/24,clamp(hot,0,1))}}
{const M0=SK.mould;SK.mould=function(g,x,y,S,fill,hot,o){if(!G0())return M0(g,x,y,S,fill,hot,o);lehrPan(g,x,y,S*.9,fill,hot,o)}}
{const DM0=drawMould;drawMould=function(x,y,sc,hot){if(!G0())return DM0(x,y,sc,hot);lehrPan(ctx,x,y,9*sc,0,0)}}
/* lehr coal (the runner-brick store) and packing straw (the hot-top store) */
{const DB0=drawBrick;drawBrick=function(x,y,s,hole){if(!G0()||hole!==1)return DB0(x,y,s,hole);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle='#5a4632';ctx.beginPath();ctx.ellipse(0,2,10,6,0,0,TAU);ctx.fill();for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#1a1a1d':'#2e2e33';ctx.beginPath();ctx.arc(-6+(i%4)*4,-1+floor(i/4)*3.5-(i%2),2.8,0,TAU);ctx.fill()}ctx.restore()}}
{const DS0=drawSack;drawSack=function(x,y,sc,kk,col){if(!G0()||col!==C.hette)return DS0(x,y,sc,kk,col);ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-10,-3,22,11);ctx.fillStyle='#d9bf6a';ctx.fillRect(-11,-7,22,12);ctx.strokeStyle='rgba(140,110,40,.6)';ctx.lineWidth=.6;for(let i=-9;i<11;i+=2.2){ctx.beginPath();ctx.moveTo(i,-7);ctx.lineTo(i+.8,5);ctx.stroke()}
 ctx.fillStyle='#7a5a2a';ctx.fillRect(-5,-7,1.6,12);ctx.fillRect(4,-7,1.6,12);ctx.restore()}}
{const P0=drawPit;drawPit=function(){if(!G0())return P0();const p=POS.pit;if(!inView(p.x,p.y,200))return;const x0=p.x+LH.x0,x1=p.x+LH.x1,y0=p.y+LH.y0,y1=p.y+LH.y1;
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),solidK=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0;
 const hotK=pour?1:st==='solid'?1-solidK*.8:st==='strip'?.15:0,fire=st==='prep'?clamp(PIT.t/max(.01,PIT.dur),0,1):1,travel=st==='solid'?ease(clamp(solidK,0,1))*LH.run:st==='strip'?LH.run:0,take=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 /* the stone apron and the tunnel's floor */
 SK.shadow(g,p.x+4,p.y+8,(x1-x0)*.54,(y1-y0)*.75,.3);g.fillStyle='#6e675c';SK.rr(g,x0-8,y0-14,x1-x0+16,y1-y0+28,5);g.fill();
 const fl=g.createLinearGradient(x0,0,x1,0);fl.addColorStop(0,`rgba(120,48,20,${.95})`);fl.addColorStop(.35,'#3a2a22');fl.addColorStop(1,'#2a2622');g.fillStyle=fl;g.fillRect(x0,y0,x1-x0,y1-y0);
 g.strokeStyle='rgba(150,150,150,.35)';g.lineWidth=1.2;for(const ly of LH.lane)for(const d of[-7,7]){g.beginPath();g.moveTo(x0+LH.fb,p.y+ly+d);g.lineTo(x1,p.y+ly+d);g.stroke()}
 /* the firebox at the hot (west) end */
 g.fillStyle='#7e4630';g.fillRect(x0-6,y0-6,LH.fb+6,y1-y0+12);g.fillStyle='#1c1410';g.fillRect(x0+4,p.y-10,LH.fb-12,20);
 {const fk=RM?1:.75+.25*Math.sin(T*7);g.fillStyle=`rgba(255,${150+60*fire|0},60,${(.35+.55*fire)*fk})`;g.fillRect(x0+6,p.y-8,LH.fb-16,16)}
 g.fillStyle='#3a3d43';g.fillRect(x0+4,y0-18,10,14);g.fillStyle='#22252a';g.fillRect(x0+3,y0-20,12,3);
 /* the pans: placed empty ones wait at the hot end; filled ones travel to the cold end */
 for(let i=0;i<12&&i<slotsMax();i++){const cx=p.x+LH.col[i%4],cy=p.y+LH.lane[floor(i/4)];
  if(i<n){const k=i<n?1:0,x=cx+travel*k;if(take>0){g.save();g.globalAlpha=1;lehrPan(g,x,cy,13,0,0);g.restore();g.globalAlpha=1-take;lehrPan(g,x,cy-take*10,13,1,hotK*.5);g.globalAlpha=1}
   else lehrPan(g,x,cy,13,pour?min(1,f*1.4):st==='idle'||st==='prep'?0:1,hotK*.9)}
  else if(i<n+S.kok.slots)lehrPan(g,cx,cy,13,0,0);
  else{g.strokeStyle='rgba(244,241,234,.18)';g.setLineDash([3,3]);g.lineWidth=1.2;g.strokeRect(cx-13,cy-10,26,20);g.setLineDash([])}}
 /* brick side walls (the roof is cut away) and the cold end open */
 for(const[yy,hh]of[[y0-6,8],[y1-2,8]]){g.fillStyle='#8a4b34';g.fillRect(x0,yy,x1-x0,hh);g.fillStyle='rgba(50,24,16,.35)';for(let x=x0;x<x1;x+=9)g.fillRect(x,yy,.8,hh);g.fillStyle='#a8613f';g.fillRect(x0,yy,x1-x0,2)}
 for(let x=x0+LH.fb+20;x<x1-10;x+=40){g.fillStyle='#2c2f35';g.fillRect(x,y0-6,3,y1-y0+12)}/* iron tie bars across the cut-away roof */
 /* loading: bottles hop from the tray onto the pans at the hot end */
 if(pour&&PIT.L){const L=PIT.L;SK.parts(6,1.1,3,T,(ff,a)=>{const tx=p.x+LH.col[floor(a*3.99)],ty=p.y+LH.lane[0];glassBottle(g,lerp(L.x,tx,ff),lerp(L.y,ty,ff)-Math.sin(ff*PI)*10,.4,.55)})}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y1+22,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y1+30,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,y1+30,60*k,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y1+22,11,C.danger,800,'center',3)}}
/* the pan store: a wooden rack */
{const K0=drawKok;drawKok=function(){if(!G0())return K0();const p=POS.koklag;if(inView(p.x,p.y,90)){const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  SK.shadow(g,p.x+3,p.y+5,64,34,.3);g.fillStyle='#5a3e26';SK.rr(g,p.x-60,p.y-30,120,64,5);g.fill();g.fillStyle='#8a6a48';SK.rr(g,p.x-57,p.y-27,114,58,4);g.fill();
  g.fillStyle='rgba(60,38,20,.4)';g.fillRect(p.x-57,p.y+2,114,2);for(let x=p.x-40;x<p.x+57;x+=38)g.fillRect(x,p.y-27,1.4,58);
  for(let i=0;i<nr;i++)lehrPan(g,p.x-46+(i%6)*18.4,p.y-16+floor(i/6)*12,7,0,0);
  for(let i=0;i<nc;i++)lehrPan(g,p.x-46+(i%6)*18.4,p.y+18,7,0,clamp(cool[i]/coolT(),0,1)*.5);
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);for(let i=0;i<n;i++)lehrPan(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*14,7,0,.5);labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.ui)}}}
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
/* crates of bottles instead of billets on the sale wagon */
function bottleCrate(g,x,y,w,h){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+2,y+2,w,h);g.fillStyle='#9a7a50';g.fillRect(x,y,w,h);g.fillStyle='#7a5a38';g.fillRect(x,y,w,2);g.fillRect(x,y+h-2,w,2);g.fillRect(x+w/2-1,y,2,h);
 for(let i=0;i<4;i++){g.fillStyle=GL.tint[i%2?0:2];SK.circ(g,x+w*(.17+.22*i),y+h/2,h*.22);g.fill()}}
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
function plankWay(g,a,b){const L=hyp(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0],a[1]);g.rotate(an);
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,-8,L,18);for(let x=0;x<L;x+=26){g.fillStyle=(x/26)%2?'#8a6a48':'#7d5e3e';g.fillRect(x,-9,25,16);g.fillStyle='rgba(40,26,14,.4)';g.fillRect(x+24,-9,1,16);g.fillRect(x,-3,25,.6);g.fillRect(x,3,25,.6)}g.restore()}
function weighBeam(g,x,y,fill){SK.shadow(g,x+3,y+16,30,10,.28);
 g.fillStyle='#5a4a3a';SK.rr(g,x-28,y-8,56,30,2);g.fill();g.fillStyle='#4a3c2e';for(let i=0;i<5;i++)g.fillRect(x-26+i*11,y-6,10,26);/* the platform */
 g.fillStyle='#2a2d33';g.fillRect(x+22,y-30,5,40);g.fillRect(x-4,y-30,34,4);/* post and beam */
 const tilt=(RM?.5:fill)*4-2;g.save();g.translate(x+24,y-28);g.rotate(tilt*.04);g.fillStyle='#3a3d43';g.fillRect(-30,-1.5,40,3);g.fillStyle='#22252a';SK.circ(g,-24,2,3);g.fill();g.restore();
 g.fillStyle='#c9a35a';SK.circ(g,x+24,y-28,2);g.fill();
 if(fill>0){g.fillStyle=BATCH2;for(let i=0;i<min(9,Math.ceil(fill*9));i++){SK.circ(g,x-16+(i%3)*9,y+2+floor(i/3)*6,4);g.fill()}}}
function barrowTop(g,x,y,an,load){g.save();g.translate(x,y);g.rotate(an);
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(2,4,16,9,0,0,TAU);g.fill();
 g.strokeStyle='#5a4028';g.lineWidth=2;g.beginPath();g.moveTo(-18,-6);g.lineTo(10,-4);g.moveTo(-18,6);g.lineTo(10,4);g.stroke();/* handles */
 g.fillStyle='#8a6a48';g.beginPath();g.moveTo(-10,-8);g.lineTo(8,-6);g.lineTo(13,0);g.lineTo(8,6);g.lineTo(-10,8);g.closePath();g.fill();
 g.strokeStyle='#5a4028';g.lineWidth=1;g.stroke();if(load){g.fillStyle=load;g.beginPath();g.ellipse(0,0,8,5.5,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.25)';SK.circ(g,-2,-2,2.5);g.fill()}
 g.fillStyle='#2a2d33';g.fillRect(13,-1.6,6,3.2);g.restore()}
const BARP={};
function barrowMan(k,x,y,an,load,still){const c=Math.cos(an),sn=Math.sin(an),face=Math.abs(c)>Math.abs(sn)?(c>0?'r':'l'):(sn>0?'d':'u');
 barrowTop(g,x+c*14,y+sn*14,an,load);const a=gPer(k,face,0);still=still||RM;a.moving=false;drawPerson(a,x-c*19,y+3-sn*(sn>0?14:20),still?0:Math.abs(Math.sin(T*8))*1.2,still?0:Math.sin(T*8)*3,'#5a4a3a',false)}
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
function sandCart(q,x,y,dir,load,tip){q.save();q.translate(x,y);q.scale(dir,1);
 SK.shadow(q,2,5,44,12,.28);q.strokeStyle='#5a4028';q.lineWidth=2;for(const s of[-1,1]){q.beginPath();q.moveTo(6,s*8);q.lineTo(40,s*6);q.stroke()}
 horseTop(q,12,0,46,'#6b4a32');
 for(const s of[-1,1]){q.fillStyle='#2a2019';SK.rr(q,-27,s*15-2,22,4,2);q.fill();q.fillStyle='#8a6a48';q.fillRect(-18,s*15-1,4,2)}
 q.save();q.translate(-tip*9,0);q.fillStyle='#6f5236';SK.rr(q,-36,-13,40,26,2);q.fill();q.fillStyle='#8a6a48';q.fillRect(-33,-10,34,20);q.fillStyle='rgba(40,26,14,.4)';for(let i=1;i<4;i++)q.fillRect(-33,-10+i*5,34,.8);
 if(load>0){q.fillStyle='#c9b383';q.beginPath();q.ellipse(-16-tip*6,0,15*(.4+.6*load),8.5*(.4+.6*load),0,0,TAU);q.fill();q.fillStyle='#e2d2a6';q.beginPath();q.ellipse(-18-tip*6,-2,8*load,4*load,0,0,TAU);q.fill()}q.restore();q.restore()}
{const OT0=drawOreTrain;drawOreTrain=function(){if(!G0())return OT0();const y=POS.oreTrainY,cl=rjClosed(),full=yardT(SRCm.ore)>=oreYardCap()-1,x0=WXL0+40,x1=POS.ore.x+36;if(!inView((x0+x1)/2,y,(x1-x0)/2+80))return;
 if(cl)return;
 for(let i=0;i<2;i++){/* 12 s a round: in along the upper lane, tip, turn, back along the lower lane; they wait loaded when the heap is full */
  const c=full?(i?.2:.4):((RJ.trainT/12+i*.5)%1);let x,yy,dir,load=1,tip=0;
  if(c<.4){const k=c/.4;x=lerp(x0,x1,k);yy=y-9;dir=1}
  else if(c<.58){x=x1;yy=y-9;dir=1;const k=(c-.4)/.18;tip=full?0:Math.sin(PI*k);load=full?1:1-k}
  else{const k=(c-.58)/.42;x=lerp(x1,x0,ease(k));yy=y+12;dir=-1;load=0}
  if(tip>.15){const sx=x-40;SK.parts(10,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#d8c595':'#b8a478';SK.circ(g,sx+(a-.5)*26,lerp(yy,POS.ore.y+(POS.ore.y>y?-90:90),ff),2.6);g.fill()})}
  sandCart(g,x,yy,dir,load,tip);
  /* the carter walks at the horse's head */
  const m=gPer('cart'+i,dir>0?'r':'l',0),go=!RM&&!full&&tip<=0;m.moving=false;drawPerson(m,x+dir*68,yy+12,go?Math.abs(Math.sin(T*7))*1.2:0,go?Math.sin(T*7)*3:0,'#7a5a3a',false)}}}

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
function cullBarrow(x,y,an,f){barrowTop(g,x,y,an,null);const c=Math.cos(an),s=Math.sin(an);for(let q=0,n=Math.round(f*9);q<n;q++){const a=(q%3-1)*5.2,b=(floor(q/3)-1)*3.6;SK.chunk(g,x+a*c-b*s,y+a*s+b*c,2.8,hsh(q),['#5fae93','#a9d6c4','#6f9fb8','#b98240'][q%4])}}

/* names of the trade instead of the engine's words */
Object.assign(EN,{'Fase {0} · Nivå {1}':'Furnace {0} · Campaign {1}','Fase {0} · ny stasjon':'Stage {0} · new station','Fase 1: Masovn og Bessemer-konverter':'Furnace 1: Mixing room and pot furnace',
 'SALG':'DESPATCH','SALG 2':'DESPATCH 2','Malmhjelper':'Sand carrier','Skraphjelper':'Cullet carrier','Ovnshjelper':'Furnace man',
 'Hjelpere {0} av {1}':'Hands {0} of {1}','Hjelpere':'Hands','Hjelperfart':'Pace of the hands','Hjelperkapasitet':'Load per man','Hjelpere leverer til':'The hands deliver to',
 'Malmhjelperne får nye jobber · +{0} tilbake':'The sand carriers get new jobs · +{0} refunded',
 'Bær malm og skrap, stå på rutene for å kjøpe oppgraderinger og ansette hjelpere.':'Carry sand and cullet, stand on the pads to buy upgrades and take on hands.'});

/* ===== heaps: sand and cullet lie in a real heap, not as loose dots (eras 0–7) ===== */
{const HPC={},DY0=drawYard;drawYard=function(s){if(FUT())return DY0(s);if(!s.open()||!inView(s.x,s.y,170))return;const ore=s.kind==='ore',t=yardT(s),q=t<=.05?0:Math.max(1,Math.round(26*Math.sqrt(min(1,t/90))));
 let c=HPC[s.id];if(!c){c=HPC[s.id]={cv:document.createElement('canvas'),q:-1};c.cv.width=440;c.cv.height=520}
 if(c.q!==q){c.q=q;const f=c.cv.getContext('2d');f.setTransform(2,0,0,2,0,0);f.clearRect(0,0,220,260);if(q){const k=q/26,rx=30+60*k,ry=26+58*k,ox=110,oy=146,top=oy-ry*.55;
  SK.shadow(f,ox+5,oy+8,rx*1.05,ry*.95,.35);
  const edge=n=>{f.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=n*(1+.07*Math.sin(a*3+s.x)+.05*Math.sin(a*7+s.y));f.lineTo(ox+Math.cos(a)*rx*r,lerp(oy,top,1-n)+Math.sin(a)*ry*r)}f.closePath()};
  const C5=ore?['#8f7a50','#a89062','#c2aa78','#d8c495','#eadbb4']:['#2f5a4c','#3d7462','#4f8f78','#69aa92','#8cc6b0'];
  for(let i=0;i<5;i++){f.fillStyle=C5[i];edge(1-i*.2);f.fill()}
  /* light from the upper left, shade on the lower right */
  f.save();edge(1);f.clip();const gr=f.createLinearGradient(ox-rx,oy-ry,ox+rx,oy+ry);gr.addColorStop(0,'rgba(255,245,215,.22)');gr.addColorStop(.5,'rgba(255,245,215,0)');gr.addColorStop(1,'rgba(20,12,6,.42)');f.fillStyle=gr;f.fillRect(0,0,220,260);
  const n=Math.round((ore?420:230)*(.3+.7*k));for(let i=0;i<n;i++){const a=hsh(i*2.1+s.x)*TAU,r=Math.sqrt(hsh(i*5.3+s.y)),px=ox+Math.cos(a)*rx*r,py=oy+Math.sin(a)*ry*r-ry*.28*(1-r),h=hsh(i*1.7);
   if(ore){f.fillStyle=h>.5?'rgba(255,240,200,.35)':'rgba(90,68,36,.35)';f.fillRect(px,py,1.3,1)}
   else SK.chunk(f,px,py,2.4+h*2.6,hsh(i*3.1),h<.62?'#5fae93':h<.8?'#a9d6c4':h<.92?'#b98240':'#6f9fb8')}
  f.restore();
  if(ore){f.strokeStyle='rgba(90,68,36,.28)';f.lineWidth=1;for(let i=0;i<6;i++){const a=.35+i*.45;f.beginPath();f.moveTo(ox+Math.cos(a)*rx*.25,top+ry*.2+Math.sin(a)*ry*.2);f.lineTo(ox+Math.cos(a)*rx*.8,oy+Math.sin(a)*ry*.8);f.stroke()}}}}
 g.drawImage(c.cv,s.x-110,s.y-130,220,260);
 txt(tf(t)+' t',s.x,s.y+112,10,C.ui,800,'center',3);LOBS.push({x:s.x-26,y:s.y+105,w:52,h:14})}}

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
 W2.forEach((w,i)=>{if(w&&PK[i]){PK[i][1]=w[0];PK[i][2]=w[1]}})}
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
