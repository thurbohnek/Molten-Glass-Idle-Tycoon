/* ---------- Molten Glass: the glass layer over the Molten Mill engine (GLASS-PLAN.md) ----------
   The engine, the tables and the Norwegian dictionary keys are kept as they were. This file (loaded after 5b_info.js, before the
   money and main files) puts the glassworks on top:
     · English texts: EN values for the dictionary keys, IX (tap-to-explain) texts, the route-choice options;
     · drawings: the pot furnace, the frit kiln (glass cone), wood kilns, soda ash, cullet, sand, frit, blown glass, the glass pot.
   Done so far: era 0 (the pot furnace, 1880) and everything seen before the first build. The later eras still show the steel
   content until they are converted, era by era. */

/* ===== texts: era 0 and the general ones ===== */
Object.assign(EN,{
 /* start card, phases, the works */
 '{0}. Du overtar et lite jernverk: en koksmasovn og en Bessemer-konverter.':'{0}. You take over a small glassworks: a frit kiln and a pot furnace where glassblowers gather the glass on their pipes.',
 'Bær malm og skrap, stå på rutene for å kjøpe oppgraderinger og ansette hjelpere.':'Carry sand and cullet, stand on the pads to buy upgrades and hire helpers.',
 'Bygg verket ut gjennom over to hundre år med stålproduksjon – fra 1880 til Månen og asteroidene.':'Grow the works through more than two centuries of glassmaking – from the glassblower’s pipe to fibre optics, screen glass and space.',
 'fase§Masovn og Bessemer':'Frit & Pot Furnace','Masovn og Bessemer':'Frit kiln & pot furnace','Fase 1: Masovn og Bessemer-konverter':'Phase 1: Frit kiln and pot furnace',
 'Verksnivå {0}! Bonus +{1}':'Works level {0}! Bonus +{1}',
 'Mens du var borte tjente verket <b>{0}</b>.<br>Se en kort video for å doble det?':'While you were away the glassworks earned <b>{0}</b>.<br>Watch a short video to double it?',
 'Charger':'Melts','Stål støpt':'Glass made','Verk nr. {0}':'Glassworks no. {0}','Ditt stålverk':'Your glassworks',
 'Nytt verk':'New Works','Nytt verk! Inntekt ×{0}':'New Works! Income ×{0}','Startbonus fra forrige verk: +{0}':'Starting bonus from your previous works: +{0}',
 'Nytt verk! Nå starter du helt fra malmen: masovn, torpedovogner og Bessemer-konverter.':'New Works! You start again from the sand: frit kiln, frit carts and a pot furnace.',
 'Start et nytt verk og få <b>+{0} ekspertise</b>: all inntekt blir ×{1}.':'Start a new works and get <b>+{0} expertise</b>: all income becomes ×{1}.',
 'Tjen {0} totalt for å starte et nytt verk.':'Earn {0} in total to start a new works.',
 'Mål: <span>Nytt verk</span> er klart':'Goal: <span>New Works</span> is ready','Mål: tjen {0} → <span>Nytt verk</span>':'Goal: earn {0} → <span>New Works</span>',
 'Start nytt verk?':'Start a New Works?','Start nytt verk':'Start New Works',
 'Du bygger et nytt stålverk fra bunnen. Du får <b>+{0} ekspertise</b> – all inntekt blir <b>×{1}</b> for alltid.<br>Penger, stasjoner og oppgraderinger nullstilles.':'You build a new glassworks from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.',
 'Du trenger mer inntekt i dette verket. Tjen <b>{0}</b> totalt for første ekspertisepoeng.':'You need more income in this works. Earn <b>{0}</b> in total for your first expertise point.',
 'Molten Mill spillområde. Dra eller bruk piltaster for å gå. Gå på rutene for å kjøpe. Trykk på ting for en forklaring.':'Molten Glass play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.',
 'Oppgrader ovnen for å lage mer stål.':'Upgrade the furnace to make more glass.','Flytende stål':'Liquid glass','{0} t/min stål':'{0} t/min of glass',
 /* zones */
 'FORSYNING · RÅJERN':'SUPPLY · FRIT','RÅJERNSVERK':'FRIT WORKS','MASOVN':'FRIT KILN','SKRAPPLASS':'CULLET YARD','SMELTEVERK':'FURNACE HALL','STÅLVERK':'FURNACE HALL',
 'BLOKKSTØPING':'GLASSBLOWING','ØSEOVN':'COLOUR ROOM','SM-OVN':'TANK FURNACE','BESSEMER':'POT FURNACE',
 'Stålverk':'Furnace hall','Koksmasovn':'Frit kiln','Bessemer-konverter':'Pot furnace','Siemens-Martin-ovn':'Coal-fired tank furnace','SM-ovn':'Tank furnace','Øseovn':'Colour room',
 /* the frit works (sand + soda ash → frit) */
 'MALM':'SAND','SKIP':'HOPPER','KOKS KJØPES INN':'SODA ASH IS BOUGHT IN','KALDBLÅST':'NO FIRE','RÅJERN':'FRIT','RÅJERN?':'FRIT?',
 'malm':'sand','koks':'soda ash','cowpere':'firewood','Råjern':'Frit','Masseljern':'Glaze frit','masseljern':'glaze frit','Malmlager':'Sand pit',
 'Koksverk':'Soda works','Cowpere':'Wood kilns','Sinterverk':'Sand washer','Pelletverk':'Batch mixer','{0} → {1} % jern':'{0} → {1}% glass',
 'Større masovn':'Bigger frit kiln','Malmtilførsel':'Sand carts','Malmkran':'Sand crane','Større skip':'Bigger hopper','Malmhjelper':'Sand helper',
 'Større torpedovogn':'Bigger frit cart','Ekstra torpedovogn':'Extra frit cart','Torpedovogner':'Frit carts','+{0} % råjern':'+{0}% frit','+{0} % malm':'+{0}% sand',
 'skipet':'the hopper','Hent {0} fra malmlageret':'Fetch {0} from the sand pit','Hent malm i <span>malmlageret</span>':'Fetch sand from the <span>sand pit</span>',
 'Legg malmen i <span>skipet</span> – den går opp i masovnen':'Put the sand in the <span>hopper</span> – it goes up into the frit kiln',
 'Venter på <span>råjern</span> fra masovnen ({0} t klart)':'Waiting for <span>frit</span> from the frit kiln ({0} t ready)',
 '{0} t/min råjern':'{0} t/min frit','råjern {0} t':'frit {0} t','Venter på råjern':'Waiting for frit','Venter på torpedovogn':'Waiting for a frit cart',
 'Torpedovogna kommer':'The frit cart is on its way','Overskudd støpes til masseljern':'Surplus becomes glaze frit','Råjern → stålverket':'Frit → furnace hall',
 'Masovnen mangler malm':'The frit kiln is out of sand','Venter på malm':'Waiting for sand','Flaskehals: masovnen':'Bottleneck: the frit kiln','Flaskehals: malm til ovnen':'Bottleneck: sand to the kiln',
 /* the cullet yard */
 'SKRAP':'CULLET','SKRAPHAUG 2':'CULLET HEAP 2','skrap':'cullet','skrapkassa':'cullet box','Legg skrapet i <span>{0}</span>':'Put the cullet in the <span>{0}</span>',
 'Hent {0} fra skraphaugen':'Fetch {0} from the cullet heap','Skrapkassa er full (litt kjøleskrap)':'Cullet box full – little cullet needed',
 'Skraptilførsel':'Cullet deliveries','Skrapkran':'Cullet crane','Større skrapkasse':'Bigger cullet box','Skraphaug 2':'Cullet heap 2','Skraphjelper':'Cullet helper','+{0} % skrap':'+{0}% cullet',
 /* the furnace hall: melt → fine → gather */
 'Konverteren tippes: skrap og <span>råjern</span> chargeres':'The pot furnace is charged: cullet and <span>frit</span> go in',
 'Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The batch melts in the pots … <span>{0} °C</span>',
 'Blåser':'Melting','blåser {0} %':'melting {0}%','BLÅSER':'MELTING','s blåsing':'s melt','Sterkere blåsemaskin':'Stronger draught','Større konverter':'Bigger pots',
 'Prøvetaking …':'Fining …','PRØVE':'FINING',
 '1625 °C – KLAR!':'1450 °C – READY!','TAPP':'GATHER','Klar for tapping! Gå på TAPP':'Ready to gather! Step on GATHER','Gå på <span>TAPP</span> for å tappe ovnen':'Step on <span>GATHER</span> to take the glass out',
 'Klar – gå på TAPP':'Ready – step on GATHER','Ovnen er klar – gå på TAPP':'The furnace is ready – step on GATHER',
 'Tapper snart':'Gathering soon','tapper snart':'gathering soon','Tapper stål i øsa!':'Gathering glass into the pot!','v§Tapper':'Gathering','tapper':'gathering','v§TAPPER':'GATHERING',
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
 'Råjern og skrap i kasser – større charger, men trenger kalk.':'A coal-fired regenerative tank furnace: bigger melts, but the batch needs limestone.',
 'Legeringer og temperatur i øsa gir bedre kvalitet og høyere pris.':'Colourants and fining agents in the pot give better glass and a higher price.',
 'Chargen: {0}–{1} % råjern, resten skrap':'The batch: {0}–{1}% frit, the rest cullet'});
/* the furnace era's melt-to-melt time (real life) */
ERA[0].tt='≈16 t';

/* tap-to-explain: [Norwegian, English] or [Norwegian title, Norwegian text, English title, English text] – only the English side is set */
{const e=(o,k,v)=>{if(o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o[k]){o[k][2]=t;o[k][3]=d}};
 const U=IX.up;
 e(U,'yard','More cullet deliveries to the cullet heap: it refills faster and holds more.');
 e(U,'kran','An overhead crane with a grab moves cullet from the heap to the charging box by itself. Each level lifts more and moves faster.');
 e(U,'charge','More room for cullet at the furnace: a bigger cullet box now, more charging boxes and faster conveyors later.');
 e(U,'yard2','A second cullet heap with its own deliveries – twice as much cullet to pick from.');
 e(U,'furnace','Bigger pots in the furnace: more glass per melt. It also needs more cullet, frit and supplies.');
 e(U,'power','Faster melting: a stronger draught for the fire now, stronger burners and more power in the later furnaces.');
 e(U,'refine','Less time from a melted batch to glass that is ready to gather: the bubbles rise out (fining) faster.');
 e(U,'operator','A gatherer at the bench next to GATHER. They gather every melt for you, so you don’t have to walk there.');
 e(U,'ladle','One more glass pot in circulation. While one pot is at the blowing bench, the next can wait under the furnace.');
 e(U,'rjsize','A bigger frit kiln fuses more sand and soda ash into frit per minute.');
 e(U,'malmtog','More sand carts to the sand pit: it refills faster and holds more.');
 e(U,'malmkran','A grab crane moves sand from the sand pit to the hopper by itself. Each level gives a bigger grab and a faster crane.');
 e(U,'skip','The hopper lifts the sand up into the frit kiln. A bigger hopper holds more sand.');
 e(U,'torp','Frit carts carry hot frit from the frit kiln to the furnace hall. A bigger cart takes more per trip and runs a little faster.');
 e(U,'torpn','One more frit cart, so one can fill while another empties at the furnace hall.');
 e(U,'koks','Soda ash makes the sand melt at a much lower heat. The soda works buys it in and mixes it into the batch.');
 e(U,'cowper','Wood kilns dry the firewood that heats the frit kiln. Dry wood burns hotter and gives more frit.');
 e(U,'sinter','A sand washer, and later a batch mixer, cleans the sand and mixes the batch evenly. The kiln runs smoother and gets more glass out of every tonne of sand.');
 e(U,'kokup','More moulds on the blowing bench, so a full pot can be blown in one go.');
 e(U,'kokbig','Bigger moulds: every piece holds more glass.');
 e(U,'solid','The glass cools faster in the moulds, so the bench is free sooner.');
 e(U,'kran2','The mould crane moves empty and hot moulds faster by itself.');
 e(U,'kanal','A rack of ready-heated blowpipes: the set-up at the bench goes much faster.');
 e(U,'hette','Mould paste coats the inside of each mould so the glass comes out smooth – fewer cracked pieces, more good glass per pot.');
 const H=IX.hire;
 e(H,'rj','Sand helpers carry sand from the sand pit to the hopper, and glaze frit to sale.');
 e(H,'skrap','Cullet helpers carry cullet from the heap to the charging box.');
 e(H,'blokk','Glassblowers set moulds on the bench, carry blowpipes, mould paste and hot moulds, and sell the blown glass.');
 const Z=IX.zone;
 e(Z,'rjsup','Supplies for the frit kiln: the soda works and the wood kilns. The kiln can’t run faster than its supplies.');
 e(Z,'rj','The frit works: sand and soda ash are fused into frit – rough, half-made glass – which goes by cart to the furnace hall. Any surplus is quenched into glaze frit and sold.');
 e(Z,'skrap','The cullet yard: broken glass is taken from the heaps to the charging box next to the furnace. Cullet melts easier than raw sand.');
 e(Z,'sup','Supply plants for the glass furnace: limestone, and later oxygen and gas. The furnace never melts faster than the weakest plant delivers.');
 e(Z,'ovn','The furnace hall: frit and cullet melt into glowing liquid glass at about 1450 °C. The furnace type changes through the game.');
 e(Z,'lf','The colour room adds colourants and fining agents to the glass in the pot. Better glass gives a higher price.');
 e(Z,'blokk','Glassblowing: the glassblowers blow the hot glass into moulds on the bench. When the glass has cooled, the moulds open.');
 const K=IX.kind;
 e(K,'scrap','Cullet: broken glass to be melted again. It melts easier than raw sand and saves fuel.');
 e(K,'ore','Sand: clean quartz sand, the main raw material of glass.');
 e(K,'pig','Glaze frit: frit quenched in water and crushed. Potteries buy it for their glazes when the furnace hall doesn’t need it.');
 e(K,'kokk','Blow moulds: thick cast-iron moulds that the glass is blown into.');
 e(K,'kokv','Hot moulds straight from the bench. They must cool in the mould store before they can be used again.');
 e(K,'kanal','Blowpipes: long iron pipes that the glassblower gathers the glass on and blows through.');
 e(K,'hette','Mould paste: a coating that lets the glass come out of the mould smooth.');
 e(K,'ingot','Blown glass: jugs, bottles and bowls blown by hand. Once the bottle machine is built, hand-blown pieces become art glass with a higher price.');
 IX.era[0][1]='The pot furnace: a round brick furnace with clay pots of glass inside and a fire below. Glassblowers gather the glass through the openings (glory holes) on their pipes. Here: frit and a little cullet go in, it melts and fines, then the glass is gathered.';
 IX.rje[0][1]='The frit kiln: a tall brick cone where sand and soda ash are fused into frit – rough, half-made glass – over a wood fire. The hot frit goes by cart to the furnace hall.';
 e(IX.drop,'conv','Cullet box: broken glass for the furnace. The pot furnace takes only a little cullet; later furnaces take much more.');
 const R=IX.ring;
 e4(R,'tap','GATHER','Stand here when the furnace is ready and the glass is gathered into the pot.');
 e4(R,'skip','Hopper','The hopper lifts the sand up into the frit kiln. Drop sand here.');
 e4(R,'rjsale','Sale at the frit works','Glaze frit is sold here.');
 e4(R,'plate','Blowing bench','Put moulds here, plus blowpipes and mould paste. The glassblowers blow the glass into the moulds.');
 e4(R,'koklag','Mould store','Cold moulds are taken from here to the bench. Hot moulds come back here to cool.');
 e4(R,'y0','Cullet heap','Refilled by cullet deliveries. Pick up cullet here.');
 e4(R,'y1','Cullet heap 2','Refilled by cullet deliveries. Pick up cullet here.');
 e4(R,'ore','Sand pit','The sand train tips sand here. Take sand to the hopper.');
 e4(R,'st_kanal','Blowpipe rack','Ready-heated blowpipes. Carry them to the blowing bench.');
 e4(R,'st_hette','Mould paste','Tubs of mould paste. Carry them to the blowing bench.');
 e4(R,'kokv','Hot moulds','Moulds straight from the bench. Carry them to the mould store to cool.');
 e(IX.sw,'rjsw','Switch: the frit goes to the furnace hall, or it is quenched into glaze frit for sale. Stand on it to flip.');
 const M=IX.misc;
 e4(M,'torp','Frit cart','An insulated cart that carries hot frit from the frit kiln to the furnace hall.');
 e4(M,'ladle','Glass pot','A fireclay pot in an iron frame. It takes the glass from the furnace, and the crane carries it to the blowing bench.');
 e4(M,'hmL','Frit bucket','The frit cart tips its frit into this bucket, which then charges it into the furnace.');
 e4(M,'pigm','Frit quench','Hot frit that the furnace hall does not need is quenched in water here and becomes glaze frit.');
 e4(M,'train','Sand train','The sand train tips quartz sand into the sand pit.');
 e4(M,'tapdesk','Gatherer’s bench','The gatherer sits here and gathers the glass for you when it is ready.');
 e4(M,'prestige','New Works','Start a new glassworks from scratch and earn expertise that raises all income for good.');
 const CR=IX.crane;
 e(CR,'skrap','An overhead crane with a grab that fetches cullet by itself.');
 e(CR,'malm','A grab crane that moves sand to the hopper by itself.');
 e(CR,'ose','The pot crane lifts full glass pots from the furnace to the blowing bench, and empty ones back.')}
/* the crane and the ladle get their titles from the dictionary */
Object.assign(EN,{'Øsekran':'Pot crane','Støpeøse':'Glass pot','Malmtog':'Sand train','Lastebil':'Truck'});

/* route choice: where the frit goes */
RTS.rjsw.opts=[[1,'Furnace hall','The frit goes to the pot furnace and becomes glass.'],[0,'Sale','The frit is quenched into glaze frit and sold.']];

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
/* glaze frit: a pale glassy cake, crazed from the quench */
drawPig=function(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.28)';rr(-11,-2,24,9,3);ctx.fill();ctx.fillStyle='#6f9f95';rr(-12,-6,24,10,3);ctx.fill();
 ctx.fillStyle='#bfe3d9';rr(-12,-6,24,4,2);ctx.fill();ctx.strokeStyle='rgba(30,60,55,.55)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-8,-5);ctx.lineTo(-4,0);ctx.lineTo(-7,3);ctx.moveTo(2,-6);ctx.lineTo(4,-1);ctx.lineTo(9,1);ctx.stroke();ctx.restore()};
/* blown glass lying down: a green bottle (hot = glowing gold) */
function glassBottle(g,x,y,s,hot,col){g.save();g.translate(x,y);g.scale(s,s);col=col||GL.tint[0];
 g.fillStyle='rgba(0,0,0,.28)';rr(-10,-1,22,9,4.5,g);g.fill();
 const body=hot>0?mix(col,GL.hot,hot):col,hi=hot>0?mix('#ffffff',GL.hi,hot):'#ffffff';
 g.fillStyle=rgba(body,.92);rr(-11,-5,15,10,5,g);g.fill();g.beginPath();g.moveTo(3,-3.5);g.lineTo(8,-2);g.lineTo(8,2);g.lineTo(3,3.5);g.closePath();g.fill();
 g.fillStyle=rgba(body,1);g.fillRect(8,-2.2,4,4.4);g.fillStyle=mix(body,'#000000',.35);g.fillRect(11,-2.4,1.4,4.8);
 g.fillStyle=rgba(hi,.55);rr(-9,-4,11,2,1,g);g.fill();g.fillStyle=rgba(hi,.3);g.fillRect(9,-1.6,2,1);g.restore()}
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

/* the frit kiln (era 0 ironworks plot): a brick glass cone over the kiln, arched fire holes at the foot, smoke from the top.
   It keeps the blast furnace's outline (bfProfile), so the hopper, the tap and the frit carts sit where they always did. */
{const BF0=SK2.blastFurnace,CW0=SK2.cowper,bfProfile=z=>z<40?54:z<80?lerp(54,64,(z-40)/40):z<250?lerp(64,44,(z-80)/170):z<275?lerp(44,30,(z-250)/25):26;
 SK2.blastFurnace=function(g,cx,cy,t,o){if(FUT())return BF0(g,cx,cy,t,o);o=o||{};const run=o.run||0;
  SK.shadow(g,cx+8,cy+10,92,70,.35);
  for(let z=0;z<=300;z+=5){const r=bfProfile(z)*(z<80?1.06:1),c0=z<80?'#7a4430':'#8f5038',c1=z<80?'#b86e4c':'#cf8a62';SK2.slice(g,cx,cy-z*OK,r,c0,c1)}
  g.strokeStyle='rgba(50,24,16,.35)';g.lineWidth=1;for(let z=24;z<285;z+=12){const r=bfProfile(z)*(z<80?1.06:1);g.beginPath();g.ellipse(cx,cy-z*OK,r,r*.3,0,0,PI);g.stroke()}
  g.strokeStyle='#2c2f35';g.lineWidth=2.4;for(const z of[90,170,240]){const r=bfProfile(z);g.beginPath();g.ellipse(cx,cy-z*OK,r*1.01,r*.31,0,0,PI);g.stroke()}
  /* open top, smoking */
  SK2.cap(g,cx,cy-300*OK,28,'#6a3a2a');g.fillStyle='#1a0e0a';SK.circ(g,cx,cy-300*OK,19);g.fill();
  if(run>0){const gr=g.createRadialGradient(cx,cy-300*OK,0,cx,cy-300*OK,19);gr.addColorStop(0,`rgba(255,210,140,${.7*run})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;SK.circ(g,cx,cy-300*OK,19);g.fill();
   SK.parts(7,.3,17,t,(f,a)=>{g.fillStyle=`rgba(150,140,135,${.28*(1-f)*run})`;SK.circ(g,cx+(a-.5)*30+f*20,cy-300*OK-12-f*90,10+f*22);g.fill()})}
  /* arched fire holes round the foot */
  for(let i=0;i<5;i++){const a=.2+i/4*(PI-.4),x=cx+Math.cos(a)*60,y=cy-14*OK+Math.sin(a)*60*.32;g.fillStyle='#2a1610';g.beginPath();g.moveTo(x-7,y+6);g.lineTo(x-7,y-3);g.arc(x,y-3,7,PI,TAU);g.lineTo(x+7,y+6);g.closePath();g.fill();
   if(run>0){const fl=RM?1:.7+.3*Math.sin(t*8+i*2);g.fillStyle=`rgba(255,${170+50*fl|0},80,${.5+.5*run*fl})`;g.beginPath();g.moveTo(x-5,y+5);g.lineTo(x-5,y-3);g.arc(x,y-3,5,PI,TAU);g.lineTo(x+5,y+5);g.closePath();g.fill()}}
  const th=SK2.bfTap(cx,cy);g.fillStyle=o.tapping?heat(.95):'#3a2018';SK.circ(g,th[0],th[1],5);g.fill()};
 /* wood kilns instead of hot-blast stoves: brick drums with a domed top, a fire door glowing while they burn */
 SK2.cowper=function(g,x,y,t,blast,on){if(FUT()||rjEra())return CW0(g,x,y,t,blast,on);
  SK2.cyl(g,x,y,24,0,118,on?'#8a4b34':'#5a4a44',on?'#c67a52':'#8a7a70',24);g.fillStyle=on?'#a85c40':'#6a5a52';g.beginPath();g.arc(x,y-118*OK,24,PI,TAU);g.fill();SK2.cap(g,x,y-118*OK-4,19,on?'#b86a4a':'#7a6a62');
  /* a stack of logs beside it */for(let i=0;i<6;i++){g.fillStyle=i%2?'#7a5232':'#9a6a40';SK.circ(g,x-30+(i%3)*7,y+10-floor(i/3)*6,3.4);g.fill();g.fillStyle='#c99a62';SK.circ(g,x-30+(i%3)*7,y+10-floor(i/3)*6,1.3);g.fill()}
  if(!on)return;const f=RM?1:.7+.3*Math.sin(t*(blast?6:11)+x);g.fillStyle=`rgba(255,${blast?150:200},80,${.6*f})`;g.fillRect(x-6,y-24*OK,12,9)}}

/* the soda works: white soda ash instead of black coke */
drawCoke=function(){const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,u=rjSupCap('koks')>0?clamp(rate('s:koks')/(rjSupCap('koks')*60),0,1):0;
 if(!n){for(let i=0;i<26;i++){g.fillStyle=i%2?'#e9e6dc':'#cfcabd';SK.circ(g,-660+hsh(i)*90,170+hsh(i*3)*44,3+hsh(i*5)*3);g.fill()}if(!rjClosed())labFix('koks',t_('KOKS KJØPES INN'),-616,232,8.5,C.uidim)}
 for(let i=0;i<3;i++){if(i>=n)continue;const x=-690+i*52;SK2.cyl(g,x,214,22,0,80,'#bdb8ab','#f2efe6',26);SK2.cap(g,x,214-80*OK,22,'#d9d5ca')}
 const items=(g2,L,w2,tt)=>{if(!n||u<.01)return;const nn=max(6,floor(L/16));for(let i=0;i<nn;i++){const p=((RM?i/nn:tt*.08*(.4+u)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#f4f1e8':'#cfcabd';SK.circ(g2,p,(hsh(i)-.5)*w2*.5,2.2);g2.fill()}};
 const cs=rjRun()>0?16+50*u:0;SK.belt(g,-540,224,-540,640,10,T,{trestle:true,speed:cs,items});SK.belt(g,-540,640,-500,664,10,T,{speed:cs,items})};

/* the frit cart (eras 0–2): an iron tub lined with fireclay on two bogies, the frit glowing inside; it tips sideways to pour */
{const TP0=SK2.torpedo;SK2.torpedo=function(g,x,y,L,load,t,o){if(FUT()||era()>2)return TP0(g,x,y,L,load,t,o);o=o||{};const yy=y-16*OK,w=L*.82,h=30,ro=o.tilt||0;
 SK.shadow(g,x+4,y+6,L*.55,12,.3);g.fillStyle='#1b1d21';g.fillRect(x-L*.42,y-3,L*.84,6);
 for(const s of[-1,1]){const bx=x+s*L*.32;g.fillStyle='#22252a';SK.rr(g,bx-19,y-6,38,12,3);g.fill();for(const a of[-10,10]){g.fillStyle='#121316';SK.rr(g,bx+a-5,y+1.6,10,4.6,1.5);g.fill();g.fillStyle='#3a3f46';SK.circ(g,bx+a,y+4,2.2);g.fill()}}
 g.save();g.translate(x,yy);g.rotate(ro*.15);
 g.fillStyle='#2c2f35';SK.rr(g,-w/2-3,-h/2-3,w+6,h+6,8);g.fill();g.fillStyle='#9a5a3e';SK.rr(g,-w/2,-h/2,w,h,7);g.fill();
 g.strokeStyle='#2c2f35';g.lineWidth=2;for(const k of[-.3,0,.3]){g.beginPath();g.moveTo(k*w,-h/2);g.lineTo(k*w,h/2);g.stroke()}
 const iw=w*.8,ih=h*.56;g.fillStyle='#3a2418';SK.rr(g,-iw/2,-ih/2,iw,ih,5);g.fill();
 if(load>0){const gr=g.createLinearGradient(0,-ih/2,0,ih/2);gr.addColorStop(0,heat(clamp(.75+.25*load,0,1)));gr.addColorStop(1,heat(clamp(.5+.3*load,0,1)));g.fillStyle=gr;SK.rr(g,-iw/2+2,-ih/2+2,iw-4,ih-4,4);g.fill();
  g.fillStyle=rgba('#fff3c4',.35*load);SK.rr(g,-iw/2+5,-ih/2+3,iw*.5,2.4,1);g.fill()}
 g.restore()}}

/* ===== the blowing bench (era 0–2, the ingot pit's place) =====
   A wooden floor with a polished iron marver in the middle (where the gathers are rolled), blowpipes lying out to the blowing
   moulds, and hinged iron bottle moulds in the twelve mould places. The engine's ingot-pit states drive it: 'prep' heats the pipes,
   'pour' carries gathers out along the pipes, 'solid' the glass sets in the moulds, 'strip' the moulds open and the bottles come out. */
const GLB=()=>!FUT()&&era()<=2;
{const M0=SK.mould;SK.mould=function(g,x,y,S,fill,hot,o){if(!GLB())return M0(g,x,y,S,fill,hot,o);o=o||{};
 SK.shadow(g,x+3,y+4,S*1.05,S*.95,.32);
 /* two cast-iron halves with a parting line, a hinge pin on one side and a handle on the other */
 const gap=o.top===false?.6:1.4;g.fillStyle='#3a3d43';SK.rr(g,x-S,y-S,S-gap/2,S*2,S*.35);g.fill();SK.rr(g,x+gap/2,y-S,S-gap/2,S*2,S*.35);g.fill();
 g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x-S+2,y-S+1.5,S*2-4,S*.22);
 g.fillStyle='#22252a';SK.circ(g,x,y-S*.95,S*.16);g.fill();SK.circ(g,x,y+S*.95,S*.16);g.fill();
 if(o.top!==false){g.strokeStyle='#6a4a2c';g.lineWidth=S*.18;g.lineCap='round';g.beginPath();g.moveTo(x-S*.55,y+S);g.lineTo(x-S*.65,y+S*1.45);g.moveTo(x+S*.55,y+S);g.lineTo(x+S*.65,y+S*1.45);g.stroke();g.lineCap='butt'}
 /* the round bottle cavity, dark when empty; glowing gold as the gather is blown into it */
 const cr=S*.58;g.fillStyle='#14110f';SK.circ(g,x,y,cr);g.fill();g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;SK.circ(g,x,y,cr);g.stroke();
 if(fill>0){const k=clamp(hot,0,1),r=cr*(.4+.6*fill);const gr=g.createRadialGradient(x-r*.25,y-r*.25,0,x,y,r);gr.addColorStop(0,mix('#d8efe8',GL.hi,k));gr.addColorStop(.7,mix(GL.tint[0],GL.hot,k));gr.addColorStop(1,mix('#3f7a68','#d9701c',k));
  g.globalAlpha=.45+.55*fill;g.fillStyle=gr;SK.circ(g,x,y,r);g.fill();g.globalAlpha=1}}}
{const P0=drawPit;drawPit=function(){if(!GLB())return P0();const p=POS.pit;if(!inView(p.x,p.y,200))return;const PW_=240,PH=168,x0=p.x-PW_/2,y0=p.y-PH/2;
 /* floor: a stone kerb round a planked wooden floor */
 SK.shadow(g,p.x+4,p.y+6,PW_*.52,PH*.52,.3);g.fillStyle='#5a544c';SK.rr(g,x0-4,y0-4,PW_+8,PH+8,7);g.fill();
 g.fillStyle='#8a6a48';SK.rr(g,x0,y0,PW_,PH,5);g.fill();
 for(let y=y0+12,k=0;y<y0+PH;y+=12,k++){g.fillStyle='rgba(60,38,20,.35)';g.fillRect(x0+2,y,PW_-4,1.2);g.fillStyle='rgba(60,38,20,.25)';for(let x=x0+((k*37)%60)+20;x<x0+PW_-4;x+=60)g.fillRect(x,y-12,1.2,12)}
 g.fillStyle='rgba(255,230,190,.07)';g.fillRect(x0,y0,PW_,PH*.3);
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),solidK=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0;
 const hotK=pour?1:st==='solid'?1-solidK*.5:st==='strip'?.5-.3*min(1,PIT.t/pt.strip):0,open=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 /* blowpipes from the marver out to the moulds; the gather glows at the far end while it is carried and blown */
 for(let i=0;i<n;i++){const m=MOULD[i],d=hyp(m[0],m[1]),ux=m[0]/d,uy=m[1]/d,sx=p.x+ux*18,sy=p.y+uy*18,ex=p.x+m[0]-ux*14,ey=p.y+m[1]-uy*14;
  g.strokeStyle='#2a2b2f';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(sx+1.5,sy+2);g.lineTo(ex+1.5,ey+2);g.stroke();
  g.strokeStyle='#9aa0a8';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();g.lineCap='butt';
  if(pour){const u=min(1,f*3),gx=lerp(sx,ex,u),gy=lerp(sy,ey,u);g.fillStyle=heat(.92);SK.circ(g,gx,gy,4.5);g.fill();g.fillStyle='rgba(255,250,220,.85)';SK.circ(g,gx-1,gy-1,1.8);g.fill()}}
 /* the marver: a round polished iron table */
 g.fillStyle='#2a2d31';SK.circ(g,p.x,p.y,15);g.fill();const mg=g.createRadialGradient(p.x-5,p.y-5,1,p.x,p.y,13);mg.addColorStop(0,'#c9ced6');mg.addColorStop(1,'#5f656e');g.fillStyle=mg;SK.circ(g,p.x,p.y,13);g.fill();
 if(pour){g.fillStyle=heat(.95);SK.circ(g,p.x,p.y,5.5);g.fill()}
 for(let i=0;i<MOULD.length&&i<slotsMax();i++){const m=MOULD[i],mx=p.x+m[0],my=p.y+m[1];
  if(i<n){if(open>0){/* the halves swing open and the bottle is lifted out */g.save();g.globalAlpha=1-open*.85;SK.mould(g,mx-open*9,my,17,0,0,{top:false});SK.mould(g,mx+open*9,my,17,0,0,{top:false});g.restore();SK.ingot(g,mx,my-open*6,11,hotK*.9)}
   else SK.mould(g,mx,my,17,pour?f:st==='idle'||st==='prep'?0:1,hotK);
   if(st==='solid')glowC(mx,my,22,C.molten,.25*(1-solidK))}
  else if(i<n+S.kok.slots)SK.mould(g,mx,my,17,0,0);
  else{g.strokeStyle='rgba(244,241,234,.22)';g.setLineDash([3,3]);g.lineWidth=1.5;g.strokeRect(mx-15,my-15,30,30);g.setLineDash([])}}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y0+PH+12,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y0+PH+20,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,y0+PH+20,60*k,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y0+PH+12,11,C.danger,800,'center',3)}}
Object.assign(EN,{'Kanalstein klar':'Pipes ready','Mangler kokiller!':'No moulds!'});

/* ===== sparks: glass does not throw a spark shower =====
   In the glass eras (0 so far) only a few slow embers drift up from the glory holes while the pot furnace melts, and a few from
   the gather, the bench and the frit kiln's taphole. Later eras keep the engine's sparks until they are made glass. */
{const ES0=emSparks;emSparks=function(){if(FUT()||era()!==0)return ES0();if(RM)return;
 const ember=(x,y,n,R,seed,spr)=>{if(n<1||!inView(x,y,R*1.6))return;ctx.lineCap='round';
  for(let i=0;i<n;i++){const u=T*.55+i*.618+seed,ph=u%1,h=hsh(i*7+seed*13+floor(u)),a=-PI/2+(h-.5)*(spr||1.2),sp=R*(.5+.7*hsh(i*3+floor(u))),
   hx=x+Math.cos(a)*sp*ph+Math.sin(T*2+i)*4*ph,hy=y+Math.sin(a)*sp*ph,tx=hx-Math.cos(a)*3,ty=hy-Math.sin(a)*3;
   ctx.strokeStyle=h<.5?'#ffcf7a':'#ff9a3c';ctx.globalAlpha=(1-ph)*(ph<.1?ph/.1:1)*.8;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(hx,hy);ctx.stroke()}
  ctx.globalAlpha=1};
 const P=POTZ(convR()),hy=F.y-P.wall*.58*OK;
 if(!F.stop&&(F.state==='melt'||F.state==='refine')){ember(F.x-P.rad,hy,3,70,1);ember(F.x+P.rad,hy,3,70,2);ember(F.x,F.y-(P.wall+P.dome)*OK,4,90,3,.8)}
 if(F.state==='tapping'&&F.L&&F.tapT>tapA(tapDur()))ember(F.L.x,F.L.y-6,6,60,4,1.6);
 if(PIT.state==='pour')ember(POS.pit.x,POS.pit.y-4,5,50,5,1.8);
 if(typeof RJ!=='undefined'&&RJ.tapping&&!rjGone()){const tc=castTorp();if(tc&&!RJ.overflow)ember(tc.x,POS.torpA-16*OK-9,6,60,6,1.4)}}}

/* ===== the sand train (eras 0–1 wooden wagons): no rust streaks or red ore dust, pale sand dust instead; a fine sand load ===== */
{const OW0=oreWagonBake;oreWagonBake=function(q,s,A,seed){if(FUT()||s!==0)return OW0(q,s,A,seed);OW0(q,s,0,seed);
 vGrime(q,-44,-20,92,44,A,seed,{dust:1.6,dc:[214,196,148],dark:[70,58,40],chip:[220,205,165],film:[[-40,-15,80,30]],box:[[-40,-15,80,30]]})}}
{const OH0=oreHeapBake;oreHeapBake=function(q,seed){if(FUT())return OH0(q,seed);const R=dbRng(seed);
 const gr=q.createRadialGradient(-4,-3,2,0,0,36);gr.addColorStop(0,'#eadcae');gr.addColorStop(.7,'#cdb987');gr.addColorStop(1,'#a8925f');q.fillStyle=gr;q.beginPath();q.ellipse(0,0,35,10,0,0,TAU);q.fill();
 /* a soft ridge along the load and fine grains */
 q.fillStyle='rgba(255,248,225,.35)';q.beginPath();q.ellipse(-3,-2.5,24,3.2,0,0,TAU);q.fill();
 for(let i=0;i<220;i++){const a=R()*TAU,rr=Math.sqrt(R()),x=Math.cos(a)*rr*33,y=Math.sin(a)*rr*9;q.fillStyle=['#f3e7c4','#d8c595','#b8a478','#e6d6a8'][floor(R()*4)];q.fillRect(x,y,.7,.7)}}}

/* ===== the mould store (era 0–2): a wooden rack instead of the steel bay, so it takes no rust ===== */
{const K0=drawKok;drawKok=function(){if(!GLB())return K0();const p=POS.koklag;if(inView(p.x,p.y,90)){const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  SK.shadow(g,p.x+3,p.y+5,64,34,.3);g.fillStyle='#5a3e26';SK.rr(g,p.x-60,p.y-30,120,64,5);g.fill();g.fillStyle='#8a6a48';SK.rr(g,p.x-57,p.y-27,114,58,4);g.fill();
  g.fillStyle='rgba(60,38,20,.4)';g.fillRect(p.x-57,p.y+2,114,2);for(let x=p.x-40;x<p.x+57;x+=38)g.fillRect(x,p.y-27,1.4,58);
  for(let i=0;i<nr;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y-16+floor(i/6)*18,7.5,0,0,{top:false});
  for(let i=0;i<nc;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y+20,7.5,.8,clamp(cool[i]/coolT(),0,1)*.7,{top:false});
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);for(let i=0;i<n;i++)SK.mould(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*16,7.5,.8,.75,{top:false});labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.molten)}}}
