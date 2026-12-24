/* ======================= 5u_projects – the giga projects on Earth (prefix gp) =======================
   One great building of glass for every era, 1885 → 2070. Five stages each: glass is sent from the sales counter (S.gps.sh is the share),
   the stage then wants a keystone from the bench, and it goes up in a short scene. The last one, the city, is the end of the game.
   1 data · 2 state and rules · 3 small models (yard, placeholder pictures) · 4 scenes · 5 the page (scroll and site) · 6 the film at the
   end · 7 the yard in the world · 8 hooks.
   Other parts: GA/GA_ICO (5v_art_*) paint the scenes, bnOpen/bnShape (5t_bench) make the keystones. Both may be missing.
   Saved: S.gp = {id:{s stages done, t tonnes in this stage, k keystone made, n tonnes this stage needs, v value sent, q quality of the
   keystones added up, w tonnes sent in all}}, S.gps = {a active site, sh share, end ending seen, tip}. Both live through a cold repair. */
var GA=GA||{},GA_ICO=GA_ICO||{};

/* ===== 1. data ===== */
/* t: tonnes at the works' usual pace (see GPC.min); shape and col: what the bench is asked for; im: imagined, not built today */
const GPL=[
 {id:'palm',era:0,yr:1885,n:'The Palm House',fr:'arch',d:'A house of glass for palms from the warm side of the world, on a lawn that is often white with frost.',stages:[
  {n:'The first frames',t:16,shape:'rondel',col:'iron',kn:'Door rondel',x:'Slender iron frames are bolted together on the lawn. The thinner the bars, the more of the winter light reaches the leaves.'},
  {n:'The side walls',t:20,shape:'lantern',col:'clear',kn:'Porch lantern',x:'Sheet glass of the day is blown as a long cylinder, slit open and flattened in a warm oven. Every pane keeps a faint ripple.'},
  {n:'The curved panes',t:24,shape:'cloche',col:'clear',kn:'Seedling cloche',x:'To follow the curve, a pane is warmed until it sags into a mould. The panes overlap like roof tiles, so the rain runs off.'},
  {n:'The great dome',t:28,shape:'globe',col:'copper',kn:'Dome globe',x:'Clear glass can scorch the leaves. Some palm houses are glazed in faint green, coloured with a little copper, to soften the sun.'},
  {n:'The lantern on top',t:34,shape:'finial',col:'gold',kn:'Ruby finial',x:'Warm air climbs out through vents at the very top. Hot-water pipes under the floor gratings keep the palms in summer all year.'}]},
 {id:'lens',era:1,yr:1895,n:'The Great Lens',fr:'port',d:'A lighthouse on the outer rocks, and a lens taller than a man to throw one small flame far out to sea.',stages:[
  {n:'The lamp room',t:40,shape:'chimney',col:'clear',kn:'Lamp chimney',x:'The room at the top of the tower is glazed with thick plate. It must stand up to storms, and to birds drawn in by the light.'},
  {n:'The bull’s eye',t:50,shape:'lens',col:'clear',kn:'Centre lens',x:'In the middle sits a round bull’s eye. A whole lens this wide would be far too thick, so only its curved steps are kept.'},
  {n:'The rings',t:60,shape:'lighthouse',col:'clear',kn:'Stepped ring prism',x:'Rings of glass surround the eye. Each bends the light a little more than the one inside it, until every ray leaves level with the sea.'},
  {n:'The outer prisms',t:72,shape:'prism',col:'clear',kn:'Mirror prism',x:'The outermost prisms are mirrors without any silver. Light meets the inner face at a low angle, and all of it is thrown back.'},
  {n:'The first night',t:84,shape:'lantern',col:'selenium',kn:'Amber lamp globe',x:'The finished lens weighs tonnes, yet it floats in a trough of mercury. A clockwork with a falling weight can turn it with ease.'}]},
 {id:'station',era:2,yr:1905,n:'The Station Hall',fr:'vault',d:'One arched roof over all the platforms, so that people can meet and part in daylight, out of the rain.',stages:[
  {n:'The first bays',t:230,shape:'lantern',col:'clear',kn:'Platform lamp',x:'Smoke needs height. The arched roof lifts it above the passengers, and open slots along the ridge let it out.'},
  {n:'The wired panes',t:300,shape:'glassblock',col:'clear',kn:'Test block',x:'A net of wire is rolled into the hot glass. If a pane cracks high above the platform, the wire holds the pieces together.'},
  {n:'The ribbed roof',t:360,shape:'cloche',col:'iron',kn:'Signal bell',x:'Rolled glass with ribs on one side scatters the light, so there are no hard shadows. It needs no polishing, which makes it cheap.'},
  {n:'The end screens',t:430,shape:'rondel',col:'cobalt',kn:'Blue rondel',x:'The great end walls hang down from the roof and stop just above the trains. They hold back the wind and let the evening sun in.'},
  {n:'The station clock',t:500,shape:'mirror',col:'clear',kn:'Clock glass',x:'The clock face is opal glass, milky white and lit from behind. Tiny crystals inside it scatter the light and hide the lamps.'}]},
 {id:'mirror',era:3,yr:1927,n:'The Observatory Mirror',fr:'dome',d:'High on a dry mountain, the largest single piece of glass anyone has dared to pour will look at the oldest light there is.',stages:[
  {n:'The great mould',t:920,shape:'glassblock',col:'clear',kn:'Core block',x:'The mirror is cast as one giant disc. Blocks in the mould leave hollows in its back, so that it weighs less and cools more evenly.'},
  {n:'The pour',t:1200,shape:'mirror',col:'clear',kn:'Trial disc',x:'The disc is poured in borosilicate glass. It swells less than window glass when it warms, so the stars stay sharp all night.'},
  {n:'The long cooling',t:1400,shape:'flask',col:'clear',kn:'Borosilicate flask',x:'A thick disc must cool for months, only a little each day. Cool it faster, and stress is locked in that can split it in two.'},
  {n:'The polishing',t:1700,shape:'lens',col:'clear',kn:'Test lens',x:'The face is ground with finer and finer grit, then polished with pitch and rouge until it is true to a fraction of a wavelength of light.'},
  {n:'First light',t:2000,shape:'globe',col:'cobalt',kn:'Star globe',x:'The glass only carries the shape. The mirror itself is a film of silver, thinner than a soap bubble, laid on in a chemical bath.'}]},
 {id:'tower',era:4,yr:1955,n:'The Glass Tower',fr:'tall',d:'A whole office block without a single heavy outer wall. The city will see itself in it.',stages:[
  {n:'The lobby',t:2000,shape:'rondel',col:'selenium',kn:'Lobby rondel',x:'Plate glass is cast and rolled, then ground and polished flat on both sides. That is why a wall of it still costs a fortune.'},
  {n:'The curtain wall',t:2500,shape:'glassblock',col:'copper',kn:'Corner block',x:'The frame inside carries the building, so the outer wall can simply hang there like a curtain. All it has to hold back is the wind.'},
  {n:'The double panes',t:3000,shape:'flask',col:'clear',kn:'Drying flask',x:'Two panes with dry air sealed between them lose about half as much heat as one. A drying agent in the edge keeps the mist away.'},
  {n:'The tinted floors',t:3600,shape:'vase',col:'manganese',kn:'Tinted vase',x:'A pinch of metal oxides turns the glass grey or bronze. It drinks up part of the sun’s heat before it reaches the desks.'},
  {n:'The crown',t:4200,shape:'lantern',col:'gold',kn:'Roof beacon',x:'Few of the windows can be opened. The cleaners travel down the wall in a cradle that hangs from the roof.'}]},
 {id:'hall',era:5,yr:1962,n:'The Concert Hall on the Water',fr:'shell',d:'White shells on a pier, with walls of glass between them, so that the harbour is part of every interval.',stages:[
  {n:'The foyer walls',t:3300,shape:'glassblock',col:'clear',kn:'Foyer block',x:'Under each shell hangs a wall of glass that leans out over the water. Leaning panes show the harbour and not the lamps behind you.'},
  {n:'The safe panes',t:4200,shape:'bowl',col:'cobalt',kn:'Harbour bowl',x:'Two sheets are pressed and heated with a clear plastic film between them. If the glass should break, the pieces stay on the film.'},
  {n:'The toughened doors',t:5100,shape:'mirror',col:'clear',kn:'Door disc',x:'Toughened glass is heated, then chilled with jets of air. Its skin is squeezed tight, and that makes it several times stronger.'},
  {n:'The quiet wall',t:6100,shape:'cloche',col:'clear',kn:'Tuning bell',x:'Against noise, two panes of unequal thickness are better than two alike. Each lets a different note through, and the other stops it.'},
  {n:'Opening night',t:7100,shape:'prism',col:'clear',kn:'Chandelier drop',x:'Every drop in the chandelier is cut and polished. Heavy oxides in the glass bend the light more, and split it into its colours.'}]},
 {id:'cable',era:6,yr:'1970s',n:'The Cable under the Ocean',fr:'port',d:'Glass fibre carried its first phone calls in the 1970s. The first one across an ocean followed in 1988. This works was early.',stages:[
  {n:'The glass rod',t:3800,shape:'preform',col:'clear',kn:'First preform',x:'Hot vapour leaves layer upon layer of very pure glass inside a tube. The tube is then collapsed into a solid rod.'},
  {n:'The drawing tower',t:4800,shape:'float',col:'iron',kn:'Marker float',x:'The end of the rod is heated until a thread falls from it, about as thin as a hair. One rod gives many kilometres of fibre.'},
  {n:'The coating',t:5800,shape:'insulator',col:'copper',kn:'Glass insulator',x:'Fresh glass fibre is very strong until something scratches it. So it gets its coat of plastic within moments of being drawn.'},
  {n:'The cable',t:7000,shape:'float',col:'cobalt',kn:'Buoy globe',x:'Only a few hair-thin fibres lie in the middle. All the rest is there to guard them from water, anchors and fishing gear.'},
  {n:'Shore to shore',t:8200,shape:'preform',col:'clear',kn:'Last splice rod',x:'A ship lays it over the stern, day and night. The first real glass cable across an ocean came into use in 1988, with boosters along the sea bed.'}]},
 {id:'pyramid',era:7,yr:1991,n:'The Pyramid and Glass Garden',fr:'gable',d:'Clear pyramids grow into one great crystal in the courtyard of a museum. Around it stands a garden that never needs rain.',stages:[
  {n:'The clear glass',t:3900,shape:'glassblock',col:'clear',kn:'Water-clear block',x:'Ordinary glass looks green at the edge because of iron in the sand. For this one the purest sand is found, to make it clear as water.'},
  {n:'The net behind',t:4900,shape:'insulator',col:'clear',kn:'Glass node',x:'Thin rods and cables behind the panes carry the load. What is pulled tight can be far slimmer than what is pressed together.'},
  {n:'The diamonds',t:6000,shape:'prism',col:'clear',kn:'Cut diamond',x:'The panes are cut as diamonds and set edge to edge. The soft joints between them give a little when the sun warms one side.'},
  {n:'The glass garden',t:7200,shape:'vase',col:'gold',kn:'Ruby flower',x:'Reeds and flowers are blown and pulled by hand. Cobalt gives the blue, copper the green, and a trace of gold the ruby red.'},
  {n:'The tip',t:8400,shape:'finial',col:'clear',kn:'The tip',x:'The tip is the smallest piece and goes on last. All the faces meet in one point there, and it shows if a single one is out of true.'}]},
 {id:'solar',era:8,yr:2024,n:'The Sun Tower in the Desert',fr:'arch',d:'A field of mirrors turns its thousand faces to the sun, and hands all of it to one tower.',stages:[
  {n:'The mirror field',t:4100,shape:'mirror',col:'clear',kn:'Field mirror',x:'Each mirror is thin and very clear glass with silver on the back. The clearer the glass, the less sun is lost on the way through.'},
  {n:'The sun followers',t:5200,shape:'lens',col:'clear',kn:'Sun sensor lens',x:'All day the mirrors turn with the sun. Every one has its own angle, so that they all meet at the same spot on the tower.'},
  {n:'The receiver',t:6300,shape:'tube',col:'clear',kn:'Receiver tube',x:'Molten salt runs through the top of the tower and soaks up the heat. A close relative of that salt strengthens the glass on phones.'},
  {n:'The salt tanks',t:7600,shape:'demijohn',col:'selenium',kn:'Salt demijohn',x:'The hot salt waits in thickly lagged tanks. After sunset it boils water for a turbine, and the lamps burn on today’s sun.'},
  {n:'The clean field',t:8800,shape:'globe',col:'selenium',kn:'Sun globe',x:'Dust is the enemy here. Robots brush the mirrors at night, with as little water as they can, for a dull mirror gives no heat.'}]},
 {id:'valley',era:9,yr:2035,im:1,n:'The Greenhouse Valley',fr:'vault',d:'Imagined: a whole valley under glass, where fresh food grows through the winter on sun, rain and very little else.',stages:[
  {n:'The frosted roofs',t:4300,shape:'glassblock',col:'clear',kn:'Frosted tile',x:'Lightly frosted glass spreads the sun, so that the lower leaves get their share. Growers use such glass today, though not on this scale.'},
  {n:'The vacuum panes',t:5400,shape:'flask',col:'clear',kn:'Vacuum flask',x:'Between two panes there is nothing at all, only tiny pillars that hold them apart. Vacuum panes exist, but not yet by the valley.'},
  {n:'The power roof',t:6600,shape:'growlamp',col:'gold',kn:'Red grow lamp',x:'See-through solar cells take light that the plants can spare and leave them the red and the blue. Trials with such roofs have begun.'},
  {n:'The rain ponds',t:7900,shape:'carafe',col:'copper',kn:'Rain carafe',x:'The roof is the valley’s rain gutter too. Every drop runs to ponds beneath the glass, and is used again and again.'},
  {n:'The winter harvest',t:9200,shape:'bowl',col:'iron',kn:'Harvest bowl',x:'Water that the leaves breathe out can be caught on the cool glass at night. An open field has to give it all to the wind.'}]},
 {id:'archive',era:10,yr:2050,im:1,n:'The Quartz Archive',fr:'gable',d:'Imagined: everything worth keeping, written inside discs of glass and laid to rest in a dry mountain.',stages:[
  {n:'The pure discs',t:4700,shape:'disc',col:'clear',kn:'Blank disc',x:'Fused quartz is silica and nothing else. It melts near 1,700 °C, and shrugs off heat and water that would ruin paper.'},
  {n:'The writing room',t:5900,shape:'lens',col:'manganese',kn:'Laser lens',x:'Extremely short flashes of laser light leave tiny marks inside the glass, layer beneath layer. Laboratories can do this already.'},
  {n:'The reading room',t:7200,shape:'prism',col:'clear',kn:'Reading prism',x:'A microscope with polarised light reads the marks. It is not only where a mark sits that counts, but its size and direction too.'},
  {n:'The vault',t:8600,shape:'lantern',col:'cobalt',kn:'Vault lamp',x:'Imagined: shelves cut into the rock, with no power and no cooling. Glass asks for neither. It only has to be left alone.'},
  {n:'The first page',t:10000,shape:'rondel',col:'gold',kn:'The key disc',x:'Imagined: the outermost disc carries pictures cut large enough for the naked eye. They show whoever finds it how to read the rest.'}]},
 {id:'scope',era:11,yr:2060,im:1,n:'The Giant Telescope',fr:'dome',d:'Imagined: an eye wider than a football field on the driest mountain of all, looking for air around other worlds.',stages:[
  {n:'The six-sided segments',t:6000,shape:'segment',col:'clear',kn:'First segment',x:'One mirror of this size would sag under its own weight. So it is put together from hundreds of six-sided pieces, as large telescopes are today.'},
  {n:'The still glass',t:7600,shape:'mirror',col:'selenium',kn:'Glass-ceramic disc',x:'Glass-ceramic is part glass, part tiny crystals. When it warms one part swells, the other shrinks, and its size hardly changes.'},
  {n:'The nerves',t:9300,shape:'tube',col:'clear',kn:'Sensor tube',x:'Sensors along the edges feel a step far thinner than a hair. Small motors push the pieces back into one smooth curve, all night long.'},
  {n:'The false stars',t:11000,shape:'finial',col:'selenium',kn:'Sodium drop',x:'Lasers make thin sodium high in the sky glow like a star. A mirror that flexes hundreds of times a second takes away the twinkling.'},
  {n:'First light',t:13000,shape:'globe',col:'manganese',kn:'New world globe',x:'Imagined: with this much glass, the light of a distant world can be split into colours, and its air can be read in them.'}]},
 {id:'city',era:12,yr:2070,im:1,n:'The City under Glass',fr:'arch',d:'Imagined: a city that lives under one clear sky of its own. Everything the works has learnt goes into it.',stages:[
  {n:'The ring wall',t:6600,shape:'glassblock',col:'copper',kn:'Foundation block',x:'Imagined: the first ring stands on sliding pads. Glass and frame swell and shrink with the sun, and a shell this wide must be free to breathe.'},
  {n:'The glass beams',t:8400,shape:'segment',col:'clear',kn:'Beam segment',x:'Beams of laminated glass already hold up stairs and roofs. If one layer breaks, the others carry on. Here they would carry streets.'},
  {n:'The clear sky',t:10000,shape:'dome',col:'clear',kn:'City dome',x:'Some panes can darken when a small voltage moves ions into a thin coating. They exist today. Here they would turn noon into shade.'},
  {n:'The hanging gardens',t:12000,shape:'vase',col:'iron',kn:'Garden vase',x:'Glass can be melted again and again and never wears out. Imagined: much of this city was once your bottles and windows.'},
  {n:'The lights',t:14000,shape:'dome',col:'gold',kn:'The last keystone',x:'Imagined: at dusk every pane carries a thread of light. It began with a frosty lawn and a house for palms.'}]}];
const GPM=Object.fromEntries(GPL.map(p=>[p.id,p]));
const GPC={
 min:3,           /* minutes of the works' whole sales in an average stage; at half share about twice that. Five stages ≈ 20–40 min */
 w:[.65,.82,1,1.2,1.4],/* the stages grow */
 len:.16,
 lo:.25,hi:3,     /* the measured need stays within these shares of the table (the table = what a full works of that era sold, measured) */
 stage:.01,whole:.02,/* works bonus. Small on purpose: a stage also gives reputation, and reputation makes the next furnace cheaper (5s_reputation.js) */
 pay:1.05,payQ:.1, /* the builders pay the goods' value × pay, + payQ × the keystone's quality */
 shares:[0,.25,.5],minQ:.45
};
/* the look of the paper scroll at each site: sky wash, land wash, ink */
const GPT=[['#f3dfb4','#a9b27a'],['#dbe3d2','#8aa49c'],['#ecd2b0','#b39a7c'],['#cfd3e2','#8c8fa8'],['#f2dcc0','#c0a084'],['#cfe6e4','#7fb0b0'],['#bfdbe2','#5f94a4'],['#e6e2cf','#a8b28e'],['#f8dca6','#d2a468'],['#d8ecd0','#88b488'],['#dcdcea','#9aa0b8'],['#c4cbe6','#7f86b0'],['#d3eeea','#74b3b6']];

/* ===== 2. state and rules ===== */
/* c: share being held back from the sale running now; ev: what the page should show next; v: the wagon in the yard */
const GPS={c:0,S:null,T:0,near:0,cool:0,v:{load:0,off:0,drive:0,cap:12},cine:null};
const gpNum=(v,hi)=>typeof v==='number'&&isFinite(v)&&v>0?min(v,hi||1e15):0;
/* make the saved fields safe (old and broken saves) */
function gpLoad(){const o=S.gp&&typeof S.gp==='object'&&!Array.isArray(S.gp)?S.gp:{},r={};
 for(const p of GPL){const a=o[p.id];if(!a||typeof a!=='object')continue;r[p.id]={s:clamp(a.s|0,0,5),t:gpNum(a.t),k:a.k?1:0,v:gpNum(a.v),q:gpNum(a.q,5),w:gpNum(a.w)};if(gpNum(a.n))r[p.id].n=gpNum(a.n)}
 S.gp=r;const g=S.gps&&typeof S.gps==='object'?S.gps:{};S.gps={a:GPM[g.a]?g.a:null,sh:GPC.shares.indexOf(g.sh)>=0?g.sh:0,mx:clamp(g.mx|0,0,12),end:g.end?1:0,tip:g.tip|0,seen:g.seen|0};GPS.S=S;
 if(S.gps.a&&(!gpIsOpen(S.gps.a)||gpDone(S.gps.a)))S.gps.a=null;gpAway()}
const gpSt=id=>S.gp&&S.gp[id]||{s:0,t:0,k:0,v:0,q:0,w:0};
function gpMk(id){return S.gp[id]||(S.gp[id]={s:0,t:0,k:0,v:0,q:0,w:0})}
const gpDone=id=>gpSt(id).s>=5;
const gpEraMax=()=>max(era(),S.gps?S.gps.mx|0:0);
/* a new works opens its first site when the first bottles are sold */
const gpReady=()=>S.ph>0||S.heats>=3||(S.pres&&S.pres.n>0);
function gpIsOpen(id){const p=GPM[id];return!!p&&gpReady()&&(p.era<=gpEraMax()||gpSt(id).s>0)}
const gpAct=()=>S.gps&&S.gps.a&&GPM[S.gps.a]?S.gps.a:null;
const gpGlass=k=>k&&k!=='slag'&&k!=='pig'&&!!PR[k];
/* all the glass the works sells, tonnes a minute (measured by the order book); 0 = not measured yet */
function gpRate(){try{if(!(CT.seen>=CT_CFG.warm)&&!(S.ob&&S.ob.r&&Object.keys(S.ob.r).length))return 0;const r=obRates();let t=0;for(const k in r)if(gpGlass(k)&&isFinite(r[k]))t+=r[k];return t*60}catch(e){return 0}}
const gpNice=v=>{if(!(v>0))return 1;const p=Math.pow(10,max(0,floor(Math.log10(v))-1)),m=v/p;return max(5,Math.round(m<20?m:Math.round(m/2)*2)*p)};
/* tonnes a stage needs: some minutes of what the works sells now, never far from the table. Settled when its first load arrives */
/* the later sites take longer, so that there is about one site for each furnace all the way */
const gpLen=id=>1+GPM[id].era*GPC.len;
function gpNeed(id,s){const a=gpSt(id);s=s==null?a.s:s;if(s>4)return 1;if(s===a.s&&a.n)return a.n;const t=GPM[id].stages[s].t,r=gpRate(),L=gpLen(id);return gpNice(r>0?clamp(r*GPC.min*GPC.w[s]*L,t*GPC.lo,t*GPC.hi*L):t*L)}
const gpFull=id=>!gpDone(id)&&gpSt(id).t>=gpNeed(id)-1e-6;
/* 0…5 with the tonnes of the running stage as a fraction (never quite a whole stage before the keystone is set) */
const gpFrac=id=>{const a=gpSt(id);return a.s>=5?5:a.s+min(.92,a.t/gpNeed(id)*.92)};
/* the works bonus: a factor on every sale (gm in 1_core.js calls it from the first frame, hence the care) */
function gpBonus(){try{if(!S.gp)return 1;let b=1;for(const p of GPL){const s=S.gp[p.id]&&S.gp[p.id].s|0;if(s>0)b+=min(5,s)*GPC.stage+(s>=5?GPC.whole:0)}return b}catch(e){return 1}}
/* something waits for the player: a keystone to make, or no site chosen while one is open */
function gpBadge(){if(!S.gps||!S.gp||GPS.S!==S)return 0;let n=0;for(const p of GPL)if(gpIsOpen(p.id)&&gpFull(p.id))n++;if(!gpAct()&&GPL.some(p=>gpIsOpen(p.id)&&!gpDone(p.id)))n++;return n}
/* share of a load of t tonnes that goes to the site */
function gpCut(k,t){const id=gpAct();if(!id||!S.gps.sh||!(t>0)||!gpGlass(k)||gpDone(id)||!gpIsOpen(id))return 0;return clamp(min(S.gps.sh,(gpNeed(id)-gpSt(id).t)/t),0,1)}
/* goods for the site. v = what they would have been sold for (the builders pay it back when the stage stands) */
function gpDeliver(t,k,v){const id=gpAct();if(!id||!(t>0)||gpDone(id)||GPS.S!==S)return 0;const a=gpMk(id);if(!a.n)a.n=gpNeed(id);
 const was=gpFull(id);t=min(t,a.n-a.t);if(!(t>0))return 0;a.t+=t;a.w+=t;a.v+=gpNum(v);if(a.t>a.n-1e-6)a.t=a.n;GPS.v.load++;
 if(!was&&gpFull(id)){const st=GPM[id].stages[a.s];toast(GPM[id].n+': all the glass for “'+st.n+'” is there. Now it needs a keystone',true);sfx('mile');buzz([20,30,20]);GPS.k='';try{save()}catch(e){}}
 return t}
/* what the builders pay when the running stage stands */
const gpPay=(id,q)=>{const a=gpSt(id);return Math.round(max(a.v*(GPC.pay+GPC.payQ*(q==null?.6:q)),(+S.rate||0)*45))};
function gpPick(id){if(!gpIsOpen(id)||gpDone(id))return false;S.gps.a=id;if(!S.gps.sh)S.gps.sh=.25;try{save()}catch(e){}return true}
function gpShare(v){if(GPC.shares.indexOf(v)<0)return;S.gps.sh=v;try{save()}catch(e){}}
/* the stage goes up: rewards, the next stage, the next site. Returns what the scene has to tell */
function gpRaise(id,q){const p=GPM[id],a=gpMk(id);if(a.s>=5)return null;q=clamp(+q||0,0,1);const b0=gpBonus(),from=a.s,pay=gpPay(id,q);
 a.s++;a.q+=q;a.t=0;a.k=0;a.v=0;delete a.n;let m=pay;const whole=a.s>=5;if(whole)m+=Math.round((+S.rate||0)*300);S.money+=m;earnAway(m);
 if(whole&&S.gps.a===id){const nx=GPL.filter(o=>o.id!==id&&gpIsOpen(o.id)&&!gpDone(o.id)).pop();S.gps.a=nx?nx.id:null}
 try{kitEv('project',{id,s:a.s,q:Math.round(q*100)})}catch(e){}try{save()}catch(e){}GPS.k='';
 return{id,from,to:a.s,pay:m,b0,b1:gpBonus(),whole,q,name:p.stages[from].n}}
/* the keystone: a job for the bench. When it is delivered the stage goes up in front of the player */
/* the keystone as a job for the bench; null while glass is missing */
function gpJob(id){const a=gpSt(id);if(!gpFull(id))return null;const p=GPM[id],st=p.stages[a.s];let sh=st.shape;
 return{id:'gp:'+id+':'+a.s,shape:sh,color:st.col,min:GPC.minQ,title:st.kn+' for '+p.n,done:q=>{if(gpSt(id).s!==a.s||!gpFull(id))return;gpShow(gpRaise(id,q))}}}
function gpKey(id){const j=typeof bnOpen==='function'&&gpJob(id);if(!j)return false;gpClose();return bnOpen(j)!==false}
function gpShow(r){if(!r)return;gpOpen(r.id);gpCineStart(r)}
/* while the game was closed the wagons kept driving: the same share of the same money away also sent its glass */
function gpAway(sec){const s=sec==null?(G.offline>0?+G.offAway||0:0):sec;if(!(s>60)||GPS.aw===s)return;GPS.aw=s;const id=gpAct();if(!id||!S.gps.sh||gpDone(id)||gpFull(id))return;let r=0;try{for(const k in S.ob.r)if(gpGlass(k))r+=+S.ob.r[k]||0}catch(e){}
 const t=gpDeliver(r*min(s,offCap())*offShare()*S.gps.sh,null,0);if(t>0)toast(fmt(max(1,t))+' t of glass reached '+GPM[id].n+' while you were away')}
const gpDev=()=>{try{const l=window.location,nat=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());return!nat&&!!l&&(l.protocol==='file:'||/^(localhost|127\.0\.0\.1|\[::1\])$/.test(l.hostname||''))}catch(e){return false}};
/* dev: gpSet('palm',3,.5) = three stages done, half the glass of the fourth; gpSet('all',5) */
function gpSet(id,s,f){for(const p of GPL)if(id==='all'||p.id===id){const a=gpMk(p.id);a.s=clamp(s|0,0,5);a.k=0;a.q=a.s*.7;delete a.n;if(a.s<5&&f>0){a.n=gpNeed(p.id);a.t=a.n*min(1,f)}else a.t=0;S.gps.mx=max(S.gps.mx,p.era)}GPS.k='';save()}

/* ===== 3. small models ===== */
/* materials: [light, middle, dark, glass, line]. real = the placeholder pictures, the rest = the model in the yard */
const GPMAT={real:['#fff9ea','#e3dcc8','#8d8f86','rgba(150,222,214,.62)','#3f5a58'],wood:['#f0cf9c','#c2935a','#7a5230','rgba(205,232,220,.6)','#5a3a20'],plaster:['#ffffff','#ebe5d8','#b0a797','rgba(165,214,210,.7)','#857d6d'],
 white:['#ffffff','#e6edf0','#9fb0ba','rgba(140,222,226,.62)','#4f6b78'],holo:['rgba(190,255,250,.55)','rgba(90,225,235,.3)','rgba(40,150,190,.34)','rgba(120,255,245,.26)','#7ff5ee']};
/* the pen: x to the right, y up from the ground, about 100 × 100. g = ghost (a part not built yet: only a thin outline) */
function gpPen(q,m,g){const M=GPMAT[m]||GPMAT.real,o={g,holo:m==='holo',fill(x0,x1,k){if(g){q.strokeStyle=M[4];q.globalAlpha*=.42;q.lineWidth=.8;q.setLineDash([2.4,2.4]);q.stroke();q.setLineDash([]);q.globalAlpha/=.42;return}
   const l=q.createLinearGradient(x0,0,x1,0);if(k==='g'){l.addColorStop(0,'rgba(255,255,255,.8)');l.addColorStop(.16,M[3]);l.addColorStop(.7,M[3]);l.addColorStop(1,'rgba(20,96,100,.5)')}else if(k==='d'){l.addColorStop(0,M[1]);l.addColorStop(1,M[2])}else{l.addColorStop(0,M[0]);l.addColorStop(.45,M[1]);l.addColorStop(1,M[2])}
   q.fillStyle=l;q.fill();q.strokeStyle=k==='g'?rgb2(M[4],.6):rgb2(M[4],.35);q.lineWidth=.8;q.stroke()},
  poly(p,k){let a=1e9,b=-1e9;q.beginPath();p.forEach((c,i)=>{a=min(a,c[0]);b=max(b,c[0]);i?q.lineTo(c[0],-c[1]):q.moveTo(c[0],-c[1])});q.closePath();o.fill(a,b,k)},
  box(x,y,w,h,k,d){d=d==null?4:d;if(d)o.poly([[x,y+h],[x+d,y+h+d],[x+w+d,y+h+d],[x+w,y+h]],k==='g'?'g':'b');if(d&&!g)o.poly([[x+w,y],[x+w+d,y+d],[x+w+d,y+h+d],[x+w,y+h]],'d');o.poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k)},
  arch(x,y,w,h,k,sp){sp=sp||0;q.beginPath();q.moveTo(x,-y);q.lineTo(x,-y-sp);q.ellipse(x+w/2,-y-sp,w/2,max(.1,h-sp),0,PI,TAU);q.lineTo(x+w,-y);q.closePath();o.fill(x,x+w,k)},
  cyl(x,y,r,h,k,r2){r2=r2==null?r:r2;q.beginPath();q.moveTo(x-r,-y);q.lineTo(x-r2,-y-h);q.lineTo(x+r2,-y-h);q.lineTo(x+r,-y);q.ellipse(x,-y,r,r*.24,0,0,PI);q.closePath();o.fill(x-r,x+r,k);q.beginPath();q.ellipse(x,-y-h,r2,r2*.24,0,0,TAU);o.fill(x-r2*1.6,x+r2*1.2,k)},
  ell(x,y,a,b,k){q.beginPath();q.ellipse(x,-y,a,b,0,0,TAU);o.fill(x-a,x+a,k)},
  ln(p,w,c){if(g)return;q.strokeStyle=c||rgb2(M[4],.75);q.lineWidth=w||.9;q.lineJoin=q.lineCap='round';q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],-a[1]):q.moveTo(a[0],-a[1]));q.stroke()},
  ribs(x,y,w,h,n,sp){if(g)return;q.strokeStyle=rgb2(M[4],.6);q.lineWidth=.7;sp=sp||0;for(let i=1;i<n;i++){const k=Math.abs(2*i/n-1);q.beginPath();q.moveTo(x+w/2+(2*i<n?-1:1)*w/2*k,-y);q.lineTo(x+w/2+(2*i<n?-1:1)*w/2*k,-y-sp);q.ellipse(x+w/2,-y-sp,w/2*k,h-sp,0,2*i<n?PI:TAU,1.5*PI,2*i>=n);q.stroke()}for(const f of[.35,.68]){const yy=(h-sp)*f,c=Math.sqrt(1-f*f)*w/2;q.beginPath();q.moveTo(x+w/2-c,-y-sp-yy);q.lineTo(x+w/2+c,-y-sp-yy);q.stroke()}},
  grid(x,y,w,h,nx,ny){for(let i=1;i<nx;i++)o.ln([[x+w*i/nx,y],[x+w*i/nx,y+h]],.6);for(let i=1;i<ny;i++)o.ln([[x,y+h*i/ny],[x+w,y+h*i/ny]],.6)},
  dot(x,y,r,c){if(g)return;q.fillStyle=c;q.beginPath();q.arc(x,-y,r,0,TAU);q.fill()}};return o}
/* a colour with its own alpha: #hex or rgba( */
const rgb2=(c,a)=>c[0]==='#'?rgba(c,a):c;
const gpHex=(o,x,y,r,k)=>o.poly([0,1,2,3,4,5].map(i=>[x+r*Math.cos(i*PI/3),y+r*.8*Math.sin(i*PI/3)]),k);
/* five parts for each project, drawn in this order */
const GPMOD={
 palm:[o=>{o.box(-46,0,92,5,'b');o.ln([[-40,5],[-40,20],[-20,28]],1.4);o.ln([[40,5],[40,20],[20,28]],1.4)},o=>{o.poly([[-44,5],[-18,5],[-18,18],[-44,18]],'g');o.poly([[18,5],[44,5],[44,18],[18,18]],'g');o.grid(-44,5,26,13,5,2);o.grid(18,5,26,13,5,2)},
  o=>{o.arch(-44,18,26,13,'g');o.arch(18,18,26,13,'g');o.ribs(-44,18,26,13,5);o.ribs(18,18,26,13,5)},o=>{o.arch(-22,5,44,58,'g',24);if(!o.g){o.ln([[0,6],[1,30]],2,'#7a5a34');for(const a of[-1,-.5,0,.5,1])o.ln([[1,30],[1+a*8,37-Math.abs(a)*3],[1+a*14,31-Math.abs(a)*6]],1.8,'#3f8f58')}o.ribs(-22,5,44,58,8,24)},
  o=>{o.box(-7,62,14,6,'g',0);o.arch(-8,68,16,9,'g');o.ln([[0,77],[0,87]],1.6);o.dot(0,88,2.2,'#e3a33c')}],
 lens:[o=>{o.ell(0,2,40,6,'d');o.cyl(0,3,17,46,'b',12)},o=>{o.cyl(0,50,16,4,'d');o.cyl(0,54,11,24,'g');o.ell(0,66,5,6,'g')},o=>{for(const r of[8,10])o.ell(0,66,r*.85,r*.95,'g')},
  o=>{for(const s of[-1,1])for(let i=0;i<3;i++)o.poly([[s*(6+i),75+i*1.6-(s<0?0:0)],[s*(2+i),77.5+i*1.6],[s*(9+i*.4),77.5+i*1.6]],'g')},o=>{o.arch(-13,79,26,13,'d');o.dot(0,94,2,'#e3a33c');if(!o.g){o.dot(0,66,2.6,'#fff3c0');o.poly([[4,68],[50,78],[50,58],[4,64]],'g')}}],
 station:[o=>{o.box(-47,0,94,5,'b');for(const x of[-40,-20,20,40])o.ln([[x,5],[x,24]],1.6)},o=>{o.arch(-46,5,30,50,'g',18);o.ribs(-46,5,30,50,5,18)},o=>{o.arch(-31,5,62,60,'g',20);o.ribs(-31,5,62,60,8,20)},o=>{o.arch(-24,5,48,48,'g',18);o.grid(-20,24,40,16,7,3)},
  o=>{o.box(32,0,13,62,'b',4);o.poly([[30,62],[38.5,78],[49,62]],'d');o.ell(38.5,52,5,5,'g');o.ln([[38.5,52],[38.5,55.5]],.9);o.ln([[38.5,52],[41,52]],.9)}],
 mirror:[o=>{o.box(-44,0,88,6,'d');o.cyl(0,6,36,20,'b')},o=>{o.ell(0,30,32,8,'g')},o=>{o.arch(-38,27,76,46,'b');if(!o.g)o.ln([[-20,28],[-14,62]],.7)},o=>{o.poly([[-9,30],[9,30],[7,71],[-3,72]],'d');o.ln([[-9,30],[-3,72]],1)},o=>{o.ln([[-4,40],[4,86]],5);o.ell(5,86,7,3,'g');if(!o.g)o.dot(24,90,1.6,'#e3a33c')}],
 tower:[o=>{o.box(-30,0,58,7,'b');o.box(-22,7,40,8,'g',4)},o=>{o.box(-16,15,30,24,'g',7);o.grid(-16,15,30,24,6,5)},o=>{o.box(-16,39,30,24,'g',7);o.grid(-16,39,30,24,6,5)},o=>{o.box(-16,63,30,22,'g',7);o.grid(-16,63,30,22,6,5)},o=>{o.box(-10,86,18,5,'d',4);o.ln([[0,94],[0,106]],1.3);o.dot(0,107,1.8,'#e84d3a')}],
 hall:[o=>{o.poly([[-50,0],[50,0],[44,8],[-44,8]],'d');o.box(-34,8,66,4,'b',3)},o=>{o.poly([[-34,12],[-28,30],[-6,12]],'g');o.poly([[-2,12],[4,38],[26,12]],'g')},o=>{o.poly([[-40,12],[-35,34],[-22,42],[-8,12]],'b')},o=>{o.poly([[-14,12],[-6,48],[12,62],[24,12]],'b');o.ln([[-6,48],[8,12]],.7)},o=>{o.poly([[20,12],[27,34],[44,40],[45,12]],'b');for(let i=-3;i<4;i++)o.dot(i*8,9.5,1.1,'#ffc65a')}],
 cable:[o=>{o.poly([[-50,0],[50,0],[50,9],[20,13],[-10,8],[-50,12]],'d')},o=>{o.poly([[-34,36],[30,36],[40,50],[-42,50]],'b')},o=>{o.box(-34,50,18,14,'b',3);o.box(-31,64,10,6,'g',2);o.ln([[-10,50],[-10,76]],1.3)},o=>{o.ell(12,57,12,12,'d');o.ell(12,57,7,7,'g');for(let i=0;i<3;i++)if(!o.g)o.ln([[3+i*3,49],[3+i*3,65]],.7)},o=>{o.ln([[24,58],[42,54],[47,30],[34,16],[4,11],[-30,12],[-50,13]],2.6,'#e3a33c');if(!o.g)for(const x of[-24,6,30])o.dot(x,x>10?14:11.5,2.6,'#fff0b0')}],
 pyramid:[o=>{o.poly([[-50,0],[50,0],[42,8],[-42,8]],'b')},o=>{o.ln([[-34,8],[0,74],[34,8]],1.4);o.ln([[0,74],[8,8]],1)},o=>{o.poly([[-34,8],[0,74],[8,8]],'g');o.poly([[8,8],[0,74],[34,8]],'g');for(let i=1;i<6;i++){const u=i/6;o.ln([[-34+34*u,8+66*u],[8-8*u,8+66*u]],.55);o.ln([[8-8*u,8+66*u],[34-34*u,8+66*u]],.55);o.ln([[-34+42*u,8],[-34+42*u-(-34+42*u)*(1-0)*.5,41]],.5)}},
  o=>{for(const[x,c]of[[-46,'#3f7fd0'],[-40,'#c23a58'],[40,'#2f9f86'],[46,'#e3a33c'],[-43,'#7a58b8'],[43,'#c23a58']]){o.ln([[x,5],[x,20]],1.1,'#3f8f58');o.dot(x,22,3.1,c);o.dot(x-1,23,1,'rgba(255,255,255,.8)')}},o=>{o.poly([[-5,64],[0,74],[5,64]],'g');if(!o.g)o.dot(0,75,2.2,'#fff3c0')}],
 solar:[o=>{for(let i=0;i<9;i++){const x=-46+i*11.5;if(Math.abs(x)<6)continue;o.poly([[x-4,6],[x+3,3],[x+5,8],[x-2,11]],'g')}},o=>{for(let i=0;i<7;i++){const x=-38+i*12.6;if(Math.abs(x)<6)continue;o.ln([[x,14],[x,18]],1);o.poly([[x-3.6,18],[x+2.6,16],[x+4,20],[x-2,22]],'g')}},o=>{o.cyl(0,8,6,60,'b',4);o.cyl(0,68,6.4,13,'g')},o=>{o.cyl(-17,8,8,15,'d');o.cyl(17,8,8,15,'b')},o=>{o.box(-4,82,8,4,'d',0);if(!o.g){o.dot(0,75,5,'rgba(255,240,180,.95)');for(const x of[-40,-24,24,40])o.ln([[x,14],[0,75]],.6,'rgba(255,214,110,.75)')}}],
 valley:[o=>{o.poly([[-50,0],[50,0],[50,18],[26,10],[-4,8],[-30,12],[-50,26]],'d')},o=>{for(let i=0;i<3;i++){const x=-34+i*23;o.poly([[x,6],[x+21,6],[x+21,14],[x+10.5,20],[x,14]],'g');o.grid(x,6,21,8,5,1)}},o=>{for(let i=0;i<3;i++){const x=-28+i*20;o.poly([[x,20],[x+18,20],[x+18,27],[x+9,33],[x,27]],'g');o.grid(x,20,18,7,5,1)}},o=>{o.ell(34,8,13,3.4,'g')},o=>{o.arch(-24,33,48,24,'g');o.ribs(-24,33,48,24,7);if(!o.g)for(let i=-2;i<3;i++)o.dot(i*8,37,3,'#4fa86a')}],
 archive:[o=>{o.poly([[-50,0],[50,0],[36,30],[20,48],[6,70],[-12,54],[-34,28]],'d')},o=>{o.arch(-17,0,34,38,'b',16)},o=>{o.arch(-12,0,24,32,'g',14)},o=>{for(let i=0;i<4;i++)o.ell(0,7+i*6,8.5,2.4,'g')},o=>{o.ell(0,82,12,12,'g');o.ell(0,82,3,3,'b');if(!o.g)for(const r of[6,8,10]){o.ln([0,1,2,3,4,5,6].map(i=>[Math.cos(i*.5+.4)*r,82+Math.sin(i*.5+.4)*r]),.6)}}],
 scope:[o=>{o.box(-40,0,80,6,'d');o.cyl(0,6,34,9,'b')},o=>{for(const[x,y]of[[0,34],[13,41],[-13,41],[13,27],[-13,27]])gpHex(o,x,y,8.4,'g')},o=>{for(const[x,y]of[[0,48],[0,20],[26,34],[-26,34],[26,48],[-26,48],[26,20],[-26,20]])gpHex(o,x,y,8.4,'g')},o=>{for(const x of[-34,34])o.ln([[x,14],[x*.9,54],[0,88]],1.8);o.box(-5,84,10,6,'b',2)},o=>{o.arch(-46,6,16,74,'b',20);o.arch(30,6,16,74,'b',20);if(!o.g){o.ln([[0,34],[22,108]],1.4,'#ffb84a');o.dot(22,108,2.4,'#fff3c0')}}],
 city:[o=>{o.ell(0,6,49,9,'d');o.ell(0,8,46,8,'b')},o=>{o.ln([[-44,9],[-32,40],[0,56],[32,40],[44,9]],1.4);for(const[x,h]of[[-20,22],[-9,34],[4,28],[15,38],[25,18]])o.box(x-4,8,8,h,'b',2.5)},o=>{o.arch(-46,8,92,56,'g');o.ribs(-46,8,92,56,10)},o=>{for(const x of[-32,-14,-2,10,31])o.dot(x,10,4,'#4fa86a');for(const x of[-9,15])o.dot(x,x<0?44:48,3,'#6cc07e')},o=>{if(!o.g)for(let i=0;i<22;i++)o.dot(-26+hsh(i)*52,11+hsh(i+40)*24,1,'#ffd56a');o.dot(0,65,2.6,'#ffe9a8');o.ln([[0,64],[0,74]],1.3)}]};
/* the model at (0,0) = the middle of its foot; m = material; st 0…5; ghost = show what is still missing as an outline */
function gpModel(q,id,st,m,ghost){const P=GPMOD[id];if(!P)return;const n=floor(st),f=st-n;for(let i=0;i<5;i++){q.save();if(i<n)P[i](gpPen(q,m,0));else{if(ghost)P[i](gpPen(q,m,1));if(i===n&&f>.02){q.globalAlpha*=f;P[i](gpPen(q,m,0))}}q.restore()}}

/* ===== 4. scenes ===== */
/* the placeholder until the painted scene is there: a sky, hills, water or sand, and the model standing big */
function gpHolder(q,p,w,h,st,t){const T0=GPT[p.era],s=q.createLinearGradient(0,0,0,h);s.addColorStop(0,lkL(T0[0],-.16));s.addColorStop(.62,lkL(T0[0],.35));q.fillStyle=s;q.fillRect(0,0,w,h);const g0=h*.76;
 const sx=w*.24,sy=h*.24,r=max(w,h)*.5,g=q.createRadialGradient(sx,sy,2,sx,sy,r);g.addColorStop(0,'rgba(255,250,225,.95)');g.addColorStop(.12,'rgba(255,244,205,.55)');g.addColorStop(1,'rgba(255,244,205,0)');q.fillStyle=g;q.fillRect(0,0,w,h);
 for(let k=0;k<3;k++){q.fillStyle=lkL(T0[1],.5-.22*k);q.beginPath();q.moveTo(0,h);for(let x=0;x<=w+20;x+=20)q.lineTo(x,g0-h*(.12-.05*k)-Math.sin(x*.012*(k+1)+p.era+k*2)*h*.035);q.lineTo(w,h);q.fill()}
 const gr=q.createLinearGradient(0,g0,0,h);gr.addColorStop(0,lkL(T0[1],-.05));gr.addColorStop(1,lkL(T0[1],-.4));q.fillStyle=gr;q.beginPath();q.ellipse(w/2,h*1.02,w*.85,h*.3,0,0,TAU);q.fill();
 const k=min(w/116,h*.72/104);q.save();q.translate(w/2,h*.86);q.fillStyle='rgba(20,34,36,.26)';q.beginPath();q.ellipse(6*k,1*k,50*k,7*k,0,0,TAU);q.fill();q.scale(k,k);gpModel(q,p.id,st,'real',st<5);q.restore()}
const GPERR={};
function gpScene(q,id,w,h,st,t){const p=GPM[id],f=typeof GA==='object'&&GA&&GA[id];if(typeof f==='function'&&!GPERR[id]){q.save();try{f(q,w,h,clamp(st,0,5),t);q.restore();return}catch(e){GPERR[id]=1;console.error(e);q.restore()}}q.save();try{gpHolder(q,p,w,h,st,t)}catch(e){}q.restore()}
/* paints the layers of a scene ahead, ms at a time, on a canvas nobody sees; true when the scene can be shown without a long wait. sc = the
   scale it will be drawn at. Asked again for a scene that was shown within the last second it says yes at once. */
const GPR={cv:null,q:null,m:new Map(),n:0};
function gpMade(id,w,h,st,t,sc,ms){const f=typeof GA==='object'&&GA&&GA[id];if(typeof f!=='function'||GPERR[id]||typeof GA_STEP==='undefined')return true;const k=[id,w,h,sc,Math.round(st*200)].join(),n0=performance.now();if(n0-(GPR.m.get(k)||-1e9)<1000){GPR.m.set(k,n0);return true}
 if(!GPR.cv){GPR.cv=document.createElement('canvas');GPR.q=GPR.cv.getContext('2d')}const q=GPR.q;if(!q)return true;GPR.cv.width=GPR.cv.height=1;q.setTransform(sc,0,0,sc,0,0);GA_STEP.on=1;GA_STEP.end=n0+(ms||8);let ok=true;
 try{f(q,w,h,clamp(st,0,5),t)}catch(e){ok=e!==GA_STEP||++GPR.n>80}GA_STEP.on=0;if(ok){GPR.n=0;if(GPR.m.size>40)GPR.m.clear();GPR.m.set(k,performance.now())}return ok}
const gpT=()=>RM?12:performance.now()/1000;
const gpEase=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};

/* ===== 5. the page ===== */
/* pg: 'roll' = the paper scroll with all the sites, 'site' = one site, 'film' = the end */
const GPU={on:false,pg:'roll',id:null,sel:null,ui:null,W:0,H:0,rows:[],hot:0};
const gpOn=()=>GPU.on;
/* the outline of a picture: every building has a window frame of its own */
function gpShape(q,fr,x,y,w,h){const r=min(w,h)*.09,P=(...a)=>a;q.beginPath();
 if(fr==='arch'){const k=h*.2;q.moveTo(x,y+h-r);q.lineTo(x,y+k);q.bezierCurveTo(x,y+k*.35,x+w*.28,y,x+w/2,y);q.bezierCurveTo(x+w*.72,y,x+w,y+k*.35,x+w,y+k);q.lineTo(x+w,y+h-r)}
 else if(fr==='port'){const k=min(w,h)*.36;q.moveTo(x,y+h-k);q.lineTo(x,y+k);q.quadraticCurveTo(x,y,x+k,y);q.lineTo(x+w-k,y);q.quadraticCurveTo(x+w,y,x+w,y+k);q.lineTo(x+w,y+h-k);q.quadraticCurveTo(x+w,y+h,x+w-k,y+h);q.lineTo(x+k,y+h);q.quadraticCurveTo(x,y+h,x,y+h-k);q.closePath();return}
 else if(fr==='vault'){q.moveTo(x,y+h-r);q.lineTo(x,y+h*.13);q.quadraticCurveTo(x+w/2,y-h*.13,x+w,y+h*.13);q.lineTo(x+w,y+h-r)}
 else if(fr==='dome'){const k=h*.17,s=w*.13;q.moveTo(x,y+h-r);q.lineTo(x,y+k);q.lineTo(x+s*.7,y+k);q.quadraticCurveTo(x+w*.24,y,x+w/2,y);q.quadraticCurveTo(x+w*.76,y,x+w-s*.7,y+k);q.lineTo(x+w,y+k);q.lineTo(x+w,y+h-r)}
 else if(fr==='gable'){q.moveTo(x,y+h-r);q.lineTo(x,y+h*.18);q.lineTo(x+w/2-6,y+3);q.quadraticCurveTo(x+w/2,y,x+w/2+6,y+3);q.lineTo(x+w,y+h*.18);q.lineTo(x+w,y+h-r)}
 else if(fr==='shell'){q.moveTo(x,y+h-r);q.lineTo(x,y+h*.2);q.quadraticCurveTo(x+w*.2,y+h*.02,x+w*.62,y);q.quadraticCurveTo(x+w*.98,y+h*.03,x+w,y+h*.24);q.lineTo(x+w,y+h-r)}
 else{const k=r*.6;q.moveTo(x,y+h-r);q.lineTo(x,y+k*2);q.lineTo(x+k,y+k*2);q.lineTo(x+k,y+k);q.lineTo(x+k*2,y+k);q.lineTo(x+k*2,y);q.lineTo(x+w-k*2,y);q.lineTo(x+w-k*2,y+k);q.lineTo(x+w-k,y+k);q.lineTo(x+w-k,y+k*2);q.lineTo(x+w,y+k*2);q.lineTo(x+w,y+h-r)}
 q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.closePath()}
/* the frame round a picture: brass, then cream enamel, then white, at last clear glass */
function gpFrame(q,p,x,y,w,h,shut){const e=p.era,c=shut?['#ddd2b8','#b9ab8c','#8f8267']:e<3?['#ffe2a0','#c08a35','#6d4715']:e<6?['#fffdf2','#e4d9bd','#9c8e6c']:e<9?['#ffffff','#cfe0de','#5f8784']:['#ffffff','#a9ddda','#3b8f95'],S=()=>gpShape(q,p.fr,x,y,w,h);
 q.lineJoin='round';q.save();q.shadowColor='rgba(40,28,10,.4)';q.shadowBlur=9;q.shadowOffsetX=2;q.shadowOffsetY=5;const l=q.createLinearGradient(x,y,x+w,y+h);l.addColorStop(0,c[0]);l.addColorStop(.42,c[1]);l.addColorStop(.6,c[0]);l.addColorStop(1,c[2]);S();q.strokeStyle=l;q.lineWidth=9;q.stroke();q.restore();
 q.save();S();q.clip();q.translate(0,0);S();q.shadowColor='rgba(0,0,0,.6)';q.shadowBlur=8;q.shadowOffsetX=2;q.shadowOffsetY=4;q.strokeStyle=c[2];q.lineWidth=9;q.stroke();q.restore();S();q.strokeStyle=l;q.lineWidth=8;q.stroke();q.save();q.translate(-1.5,-1.6);S();q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=1.4;q.stroke();q.restore();
 if(e<3&&!shut)for(const a of[[x,y+h*.45],[x+w,y+h*.45],[x,y+h*.8],[x+w,y+h*.8],[x+w*.3,y+h],[x+w*.7,y+h]]){q.fillStyle='#5d3c12';q.beginPath();q.arc(a[0]+.5,a[1]+.8,2,0,TAU);q.fill();q.fillStyle='#ffe9b4';q.beginPath();q.arc(a[0]-.3,a[1]-.3,1.4,0,TAU);q.fill()}}
/* a watercolour wash: soft blots of a colour inside a box */
function gpWash(q,x,y,w,h,c,n,a,sd){for(let i=0;i<n;i++){const X=x+hsh(sd+i*3.1)*w,Y=y+hsh(sd+i*7.7)*h,r=(.16+.3*hsh(sd+i*5.3))*min(w,h*1.6),g=q.createRadialGradient(X,Y,r*.1,X,Y,r);g.addColorStop(0,rgba(c,a*(.4+.6*hsh(sd+i))));g.addColorStop(.78,rgba(c,a*.5));g.addColorStop(.93,rgba(c,a*.62));g.addColorStop(1,rgba(c,0));q.fillStyle=g;q.beginPath();q.arc(X,Y,r,0,TAU);q.fill()}}
/* little ink drawings along the horizon of each site */
function gpInk(q,i,W,y,sd){const ink=lkL(GPT[i][1],-.45),X=k=>W*hsh(sd+k*9.7),L=(...p)=>{q.beginPath();p.forEach((a,j)=>j?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.stroke()};q.save();q.globalAlpha=.34;q.strokeStyle=q.fillStyle=ink;q.lineWidth=1.3;q.lineCap='round';
 const tree=(x,y,s)=>{L([x,y],[x,y-s*.7]);q.beginPath();q.ellipse(x,y-s,s*.42,s*.55,0,0,TAU);q.fill()},gull=(x,y,s)=>{q.beginPath();q.arc(x-s,y,s,-2.6,-.3);q.stroke();q.beginPath();q.arc(x+s,y,s,-2.85,-.5);q.stroke()};
 if(i===0||i===9)for(let k=0;k<9;k++)tree(X(k),y+6*hsh(k),12+12*hsh(k+3));
 else if(i===1||i===5||i===6){for(let k=0;k<14;k++){const x=X(k),yy=y+4+40*hsh(k+.5);q.beginPath();q.arc(x,yy,6,-2.6,-.5);q.arc(x+11,yy,6,-2.6,-.5);q.stroke()}for(let k=0;k<4;k++)gull(X(k+30),y-60+36*hsh(k+31),5)}
 else if(i===2)for(let k=0;k<6;k++){const x=W*(k+.4)/6,yy=y-4+6*Math.sin(k);L([x,yy],[x,yy-34]);L([x-6,yy-29],[x+6,yy-29]);q.beginPath();q.moveTo(x,yy-29);q.quadraticCurveTo(x+W/12,yy-18,x+W/6,yy-29+2*Math.sin(k+1));q.stroke()}
 else if(i===3||i===10||i===11){for(let k=0;k<5;k++){const x=W*(k+.2)/5,s=30+34*hsh(sd+k);q.beginPath();q.moveTo(x-s,y+8);q.lineTo(x,y-s*.8);q.lineTo(x+s*1.1,y+8);q.closePath();q.globalAlpha=.16;q.fill();q.globalAlpha=.34;L([x-s,y+8],[x,y-s*.8],[x+s*1.1,y+8])}for(let k=0;k<16;k++){const x=X(k+50),yy=y-70-60*hsh(k+51),s=1.5+2*hsh(k+52);L([x-s,yy],[x+s,yy]);L([x,yy-s],[x,yy+s])}}
 else if(i===4||i===12)for(let k=0;k<12;k++){const w=W/15,x=W*k/12+3,h=18+46*hsh(sd+k*2.2);q.globalAlpha=.14;q.fillRect(x,y+8-h,w,h);q.globalAlpha=.34;q.strokeRect(x,y+8-h,w,h);for(let a=0;a<h/9-1;a++)L([x+4,y+4-h+a*9+8],[x+w-4,y+4-h+a*9+8])}
 else if(i===7)for(let k=0;k<22;k++){const x=X(k),h=12+22*hsh(k+.7);q.beginPath();q.moveTo(x,y+8);q.quadraticCurveTo(x+4,y-h*.4,x+7*(hsh(k)-.4),y-h);q.stroke();if(k%3===0){q.beginPath();q.arc(x+7*(hsh(k)-.4),y-h-3,3,0,TAU);q.fill()}}
 else if(i===8)for(let k=0;k<5;k++){const yy=y+k*7;q.beginPath();q.moveTo(0,yy);for(let x=0;x<=W;x+=W/6)q.quadraticCurveTo(x+W/12,yy-9*Math.sin(k+x),x+W/6,yy+3*Math.cos(k*2+x));q.stroke()}
 q.restore()}
/* the ribbon of glass that runs down the scroll from site to site */
/* it hides behind the pictures and never runs under the words. L: the picture is on the left */
function gpRibPts(w,H,L,wide,i){const c=wide?(L?[[.5,0],[.48,9],[.36,20],[.24,60],[.24,H-60],[.36,H-20],[.48,H-9],[.5,H]]:[[.5,0],[.52,9],[.64,20],[.76,60],[.76,H-60],[.64,H-20],[.52,H-9],[.5,H]]):L?[[.6,0],[.56,24],[.5,130],[.62,196],[.9,246],[.93,300],[.9,H]]:[[.9,0],[.86,40],[.7,130],[.8,220],[.93,262],[.9,310],[.6,H]];
 if(i===0)c[0][0]=c[1][0]=wide?.3:.5;const o=[],n=c.length-1,g=k=>c[clamp(k,0,n)];for(let j=0;j<=48;j++){const u=j/48*n,k=min(n-1,floor(u)),t=u-k,f=d=>{const a=g(k-1)[d],b=g(k)[d],m=g(k+1)[d],z=g(k+2)[d];return .5*(2*b+(m-a)*t+(2*a-5*b+4*m-z)*t*t+(3*b-a-3*m+z)*t*t*t)};o.push([f(0)*w,f(1)])}
 /* a little past both edges, so the ends of two rows meet */const E=(a,b)=>{const d=hyp(a[0]-b[0],a[1]-b[1])||1;return[a[0]+(a[0]-b[0])/d*14,a[1]+(a[1]-b[1])/d*14]};o.unshift(E(o[0],o[1]));o.push(E(o[o.length-1],o[o.length-2]));return o}
function gpRib(q,p,f,shut){const n=p.length-1,k=f*n,S=(a,b,w,c,dx)=>{q.beginPath();const i0=floor(a),i1=min(n,Math.ceil(b));for(let i=i0;i<=i1;i++){let c0=p[i];if(i>b&&i>0){const u=b-(i-1);c0=[lerp(p[i-1][0],p[i][0],u),lerp(p[i-1][1],p[i][1],u)]}i===i0?q.moveTo(c0[0]+(dx||0),c0[1]):q.lineTo(c0[0]+(dx||0),c0[1])}q.lineWidth=w;q.strokeStyle=c;q.stroke()};
 q.save();q.lineCap='butt';q.lineJoin='round';
 if(f<1){q.setLineDash([2,8]);q.lineCap='round';S(0,n,3,shut?'rgba(90,70,40,.28)':'rgba(160,84,26,.45)');q.setLineDash([]);q.lineCap='butt'}
 if(f>0){q.save();q.translate(3,4);S(0,k,13,'rgba(60,40,14,.2)');q.restore();if(f>=1){S(0,k,14,'#1f6f69');S(0,k,11,'#7fd0c1');S(0,k,6,'#b6ece0',1);S(0,k,2.4,'rgba(255,255,255,.95)',-3.4)}
  else{q.save();q.shadowColor='#ff8a2a';q.shadowBlur=14;S(0,k,14,'#c94f17');q.restore();S(0,k,10.5,'#ff9330');S(0,k,5,'#ffd77a');S(0,k,2,'rgba(255,255,240,.95)',-2.6);const e=p[min(n,Math.round(k))];q.fillStyle='#ffb347';q.shadowColor='#ff8a2a';q.shadowBlur=18;q.beginPath();q.ellipse(e[0],e[1]+3,10,13,0,0,TAU);q.fill();q.shadowBlur=0;q.fillStyle='rgba(255,250,220,.9)';q.beginPath();q.ellipse(e[0]-3,e[1]-2,3,4.5,.3,0,TAU);q.fill()}}
 q.restore()}
/* the painted paper behind one site */
const gpMix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+[0,1,2].map(i=>Math.round(lerp(A[i],B[i],t)).toString(16).padStart(2,'0')).join('')};
function gpPaper(q,i,W,H,o){const T0=GPT[i],P0=GPT[max(0,i-1)],N0=GPT[min(12,i+1)],s=q.createLinearGradient(0,0,0,H),pa=c=>gpMix(c,'#fbf3dd',.42);s.addColorStop(0,pa(gpMix(P0[0],T0[0],.5)));s.addColorStop(.35,pa(T0[0]));s.addColorStop(.7,pa(T0[0]));s.addColorStop(1,pa(gpMix(T0[0],N0[0],.5)));q.fillStyle=s;q.fillRect(0,0,W,H);
 gpWash(q,0,H*.04,W,H*.42,T0[0],7,.5,i*31+5);const yh=H*o.hz;
 for(let k=0;k<3;k++){const y=yh+k*H*.07,g=q.createLinearGradient(0,y-H*.08,0,y+H*.3);g.addColorStop(0,rgba(T0[1],.34+.08*k));g.addColorStop(1,rgba(T0[1],0));q.fillStyle=g;q.beginPath();q.moveTo(-4,H);for(let x=-4;x<=W+12;x+=12)q.lineTo(x,y+Math.sin(x*.011*(1+k*.6)+i*1.7+k*2.1)*H*.035+Math.sin(x*.05+k)*1.6);q.lineTo(W+4,H);q.fill()}
 gpWash(q,0,yh,W,H*.2,T0[1],5,.2,i*17+2);gpInk(q,i,W,yh,i*13+1);
 if(o.sun!==0){const x=o.sun*W,y=H*.17,g=q.createRadialGradient(x,y,3,x,y,W*.2);g.addColorStop(0,'rgba(255,248,215,.95)');g.addColorStop(.2,'rgba(255,238,180,.5)');g.addColorStop(1,'rgba(255,238,180,0)');q.fillStyle=g;q.fillRect(0,0,W,H)}
 for(let k=0;k<W*H/420;k++){q.fillStyle=k%2?'rgba(110,80,30,.075)':'rgba(255,255,255,.16)';q.fillRect(hsh(k+i*999)*W,hsh(k*1.7+i*333)*H,1.3,1.3)}
 /* the edges take the colour both neighbours share: no seam */
 for(const[y,d,c]of[[0,34,i?gpMix(P0[0],T0[0],.5):T0[0]],[H,-34,i<12?gpMix(T0[0],N0[0],.5):T0[0]]]){const g=q.createLinearGradient(0,y,0,y+d);g.addColorStop(0,pa(c));g.addColorStop(1,rgba(pa(c),0));q.fillStyle=g;q.fillRect(0,min(y,y+d),W,34)}
 gpRib(q,o.rib,o.f,o.shut);
 for(const[a,b]of[[0,18],[W,W-18]]){const g=q.createLinearGradient(a,0,b,0);g.addColorStop(0,'rgba(104,70,24,.36)');g.addColorStop(.3,'rgba(120,84,34,.13)');g.addColorStop(1,'rgba(120,84,34,0)');q.fillStyle=g;q.fillRect(min(a,b),0,18,H)}}

/* pictures of the keystones for the buttons: a few outlines in the colour of the glass */
const GPK={rondel:'M32 8a24 24 0 1 0 .1 0zM32 20a12 12 0 1 0 .1 0zM32 28a4 4 0 1 0 .1 0z',lantern:'M24 10h16l3 8c8 5 11 12 11 18 0 10-9 18-22 18S10 46 10 36c0-6 3-13 11-18z',cloche:'M30 6h4v6c12 2 18 12 18 24v16H12V36c0-12 6-22 18-24z',globe:'M32 6a25 25 0 1 0 .1 0z',finial:'M32 3c3 9 6 12 6 17 0 3-1 5-3 6 9 3 14 9 14 16 0 9-8 13-12 14v5H27v-5c-4-1-12-5-12-14 0-7 5-13 14-16-2-1-3-3-3-6 0-5 3-8 6-17z',
 chimney:'M25 4h14v16c8 5 9 10 9 15 0 8-5 11-7 15v10H23V50c-2-4-7-7-7-15 0-5 1-10 9-15z',lens:'M32 4c12 14 12 42 0 56C20 46 20 18 32 4z',lighthouse:'M14 56l3-12h-3l5-10h-3l6-12h20l6 12h-3l5 10h-3l3 12z',prism:'M32 3l14 16-5 32-9 10-9-10-5-32zM18 19h28M32 3v58',glassblock:'M10 14h44v40H10zM17 21h30v26H17z',mirror:'M32 12c16 0 27 8 27 17S48 46 32 46 5 38 5 29s11-17 27-17zM5 29v8c0 9 11 17 27 17s27-8 27-17v-8',
 flask:'M26 5h12v18l15 28c2 5-1 9-6 9H17c-5 0-8-4-6-9l15-28z',bowl:'M6 24h52c0 18-10 28-20 29v5H26v-5C16 52 6 42 6 24z',float:'M32 8a24 24 0 1 0 .1 0zM10 24l44 20M54 24L10 44',insulator:'M26 6h12v8h10v10h-6v6h12v12h-7v8h-6v10H23V50h-6v-8h-7V30h12v-6h-6V14h10z',preform:'M24 5h16v44l-6 8-2 6-2-6-6-8z',vase:'M22 5h20c0 8-5 9-5 14 0 6 13 10 13 24 0 9-6 15-10 17H24c-4-2-10-8-10-17 0-14 13-18 13-24 0-5-5-6-5-14z',
 tube:'M24 5h16v54H24zM29 5v54',demijohn:'M27 4h10v13c13 3 20 12 20 24 0 10-6 18-12 19H19C13 59 7 51 7 41c0-12 7-21 20-24z',growlamp:'M25 60h14v-9h-14zM32 4c13 0 21 9 21 19 0 12-12 17-13 27H24c-1-10-13-15-13-27C11 13 19 4 32 4z',carafe:'M22 5h20l-4 16c10 6 15 13 15 23 0 9-5 16-11 16H22c-6 0-11-7-11-16 0-10 5-17 15-23z',disc:'M32 10a22 22 0 1 0 .1 0zM32 27a5 5 0 1 0 .1 0z',segment:'M18 10h28l14 21-14 21H18L4 31zM18 10v0M4 31v6l14 21h28l14-21v-6',dome:'M4 50C4 28 16 12 32 12s28 16 28 38zM18 50c0-22 6-34 14-38 8 4 14 16 14 38M7 36h50'};
const GPCOL={clear:['#ffffff','#a8ddd6','#3f8f89'],cobalt:['#dfeaff','#5b8fe0','#1f3f94'],copper:['#dffcf6','#4cc4b8','#12716c'],iron:['#ecfbdc','#86bf72','#35692f'],manganese:['#f6e6ff','#a478d0','#54308a'],gold:['#ffe4e4','#dd4a5e','#86152c'],selenium:['#fff3cc','#f0a83c','#97520c']};
let gpUid=0;const gpKeySvg=st=>{const c=GPCOL[st.col]||GPCOL.clear,i='gpg'+(++gpUid);return'<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".45" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient></defs><path d="'+(GPK[st.shape]||GPK.globe)+'" fill="url(#'+i+')" fill-rule="evenodd" stroke="'+c[2]+'" stroke-width="2" stroke-linejoin="round"/><path d="M22 24c1-5 4-8 7-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".9"/></svg>'};
const gpTon=v=>v>=1e4?L1(v/1e3)+' kt':v>=10?fmt(Math.round(v))+' t':L1(v)+' t';
/* the five stages as a small leaded window: one pane for each, the running one fills with hot glass */
function gpPanes(id,big){const a=gpSt(id),f=clamp(a.t/gpNeed(id),0,1),open=gpIsOpen(id);let h='';for(let i=0;i<5;i++){const k=i<a.s?'d':i===a.s&&open?(f>=1?'c f':'c'):'';h+=big?'<button type="button" data-a="st" data-n="'+i+'" class="'+k+(GPU.sel===i?' sel':'')+'" aria-label="Stage '+(i+1)+': '+GPM[id].stages[i].n+'"><i style="height:'+(i===a.s?Math.round(f*100):0)+'%"></i><b>'+(i<a.s?'✓':i+1)+'</b></button>':'<i class="'+k+'"><u style="height:'+(i===a.s?Math.round(f*100):0)+'%"></u></i>'}return h}
function gpCss(){return'#gpP{--ink:#1f3236;--dim:#5a6a62;--teal:#1f7a72;--amb:#e3a33c;--cream:#fbf8ec;--line:rgba(31,50,54,.17);--ser:Georgia,"Iowan Old Style","Palatino Linotype","Noto Serif",serif;position:absolute;inset:0;z-index:8;display:none;color:var(--ink);font-size:13px;line-height:1.38;font-weight:500;background:radial-gradient(120% 60% at 50% 0,#2f5552,#17302f 70%);overflow:hidden}'
+'#gpP.on{display:block}#gpP canvas{position:absolute;inset:auto;touch-action:auto;width:auto;height:auto}#gpP button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}#gpP button:focus-visible{outline:3px solid #e3a33c;outline-offset:2px}#gpP [hidden]{display:none!important}'
+'#gpP .hd{position:absolute;left:0;right:0;top:0;z-index:5;padding:calc(env(safe-area-inset-top,0px) + 8px) 8px 8px 16px;display:flex;align-items:center;gap:10px;background:linear-gradient(#fdfaf0,#efe6cf);box-shadow:0 3px 14px rgba(10,20,20,.4),inset 0 -1px 0 rgba(120,90,40,.3)}#gpP .hd h2{margin:0;font:700 21px/1.1 var(--ser)}#gpP .hd p{margin:1px 0 0;font-size:11.5px;color:var(--dim);font-weight:600}#gpP .hd p b{color:#17675f}#gpP .hd>div{flex:1;min-width:0}'
+'#gpP .x{width:44px;height:44px;border:0;border-radius:50%;background:none;font-size:25px;line-height:1;flex:none;padding:0}'
+'#gpP .sc{position:absolute;inset:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-top:calc(env(safe-area-inset-top,0px) + 60px);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 26px + var(--dock,0px));box-sizing:border-box}'
+'#gpP .roll{position:relative;margin:0 auto;box-shadow:0 0 34px rgba(0,0,0,.5)}#gpP .rod{position:relative;height:26px;margin:0 -8px;border-radius:13px;background:linear-gradient(#f0cf98,#a9743a 45%,#6b431c);box-shadow:0 7px 12px rgba(0,0,0,.4);z-index:2}#gpP .rod:before,#gpP .rod:after{content:"";position:absolute;top:-4px;width:17px;height:34px;border-radius:8px;background:linear-gradient(#ffe6ad,#c08a35 45%,#6d4715)}#gpP .rod:before{left:-7px}#gpP .rod:after{right:-7px}'
+'#gpP .row{position:relative;overflow:hidden;cursor:pointer}#gpP .row .bg{left:0;top:0}#gpP .tx{position:absolute;box-sizing:border-box}#gpP .yr{font:italic 700 33px/1 var(--ser);color:#6d4a1a;letter-spacing:-.5px;text-shadow:0 1px 0 rgba(255,255,255,.7)}#gpP .row.shut .yr{color:#9a8a68}#gpP h3{margin:0;font:700 18px/1.15 var(--ser)}'
+'#gpP .pn{display:inline-flex;gap:3px;padding:4px;border-radius:7px;background:linear-gradient(145deg,#6b7a78,#39494a);box-shadow:0 2px 5px rgba(40,28,10,.35)}#gpP .pn.v{flex-direction:column-reverse}#gpP .pn i{position:relative;display:block;width:18px;height:18px;border-radius:2.5px;background:linear-gradient(145deg,#f6efda,#d8cfb4);overflow:hidden}#gpP .pn i u{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#ffd77a,#f0822a)}#gpP .pn i.d{background:linear-gradient(145deg,#d6fbf0 8%,#5cc0b0 45%,#1f7a72)}#gpP .pn i.f{box-shadow:0 0 7px 2px #ffb347}#gpP .shut .pn{opacity:.5}'
+'#gpP .tube{position:relative;height:13px;border-radius:7px;background:linear-gradient(rgba(60,80,78,.32),rgba(255,255,255,.65));box-shadow:inset 0 1px 3px rgba(20,40,40,.45),0 1px 0 rgba(255,255,255,.8);overflow:hidden}#gpP .tube i{display:block;height:100%;border-radius:7px;background:linear-gradient(#ffe49a,#ff9a35 45%,#cf5a1c);min-width:0}#gpP .tube.full i{background:linear-gradient(#d9fbf1,#53b9a8 45%,#1f7a72)}#gpP .tube:after{content:"";position:absolute;left:5px;right:5px;top:2px;height:3px;border-radius:2px;background:rgba(255,255,255,.65)}'
+'#gpP .go{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border:0;border-radius:14px;padding:5px 15px 5px 9px;font-weight:800;font-size:14px;color:#3a2406;background:linear-gradient(#ffd884,#eda337 60%,#d98a22);box-shadow:0 3px 0 #a5661a,0 6px 13px rgba(80,46,8,.35),inset 0 1px 0 rgba(255,255,255,.75)}#gpP .go:active{transform:translateY(2px);box-shadow:0 1px 0 #a5661a}#gpP .go svg{width:32px;height:32px;flex:none}#gpP .go.t{color:#fff;background:linear-gradient(#3fa396,#1f7a72 60%,#17625c);box-shadow:0 3px 0 #0f4844,0 6px 13px rgba(8,50,48,.35),inset 0 1px 0 rgba(255,255,255,.4);padding:5px 17px}#gpP .go[disabled]{filter:grayscale(.6);opacity:.55}'
+'#gpP .row small{display:block;font-size:12px;font-weight:600;color:#4d5a50;margin:4px 0 0}#gpP .flag{display:inline-block;font-size:10.5px;font-weight:800;color:#fff;background:#c9641d;border-radius:4px 9px 9px 4px;padding:2px 9px 2px 7px;margin:0 0 4px}'
+'#gpP .big{left:0;top:0}#gpP .site{position:absolute;inset:0;background:var(--cream)}#gpP .cap{position:absolute;color:#fff;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.65)}#gpP .cap .yr{color:#ffe3a6;text-shadow:0 1px 4px rgba(0,0,0,.65);font-size:30px}#gpP .cap h3{font-size:24px}'
+'#gpP .rb{position:absolute;z-index:4;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.9);background:linear-gradient(170deg,rgba(255,255,252,.96),rgba(233,238,226,.9));box-shadow:0 4px 12px rgba(8,14,14,.35);font-size:23px!important;line-height:1;padding:0;top:calc(env(safe-area-inset-top,0px) + 10px)}'
+'#gpP .pl{position:absolute;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;background:linear-gradient(#fdfaf0,#f3ebd6);padding:13px 16px calc(env(safe-area-inset-bottom,0px) + 14px + var(--dock,0px))}#gpP .pl.por{border-radius:22px 22px 0 0;box-shadow:0 -5px 18px rgba(20,30,28,.3),inset 0 1px 0 #fff}'
+'#gpP .win{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:5px;border-radius:12px;background:linear-gradient(145deg,#6b7a78,#34464a);box-shadow:0 3px 8px rgba(40,28,10,.3),inset 0 1px 0 rgba(255,255,255,.35)}#gpP .win button{position:relative;height:46px;border:0;padding:0;overflow:hidden;background:linear-gradient(145deg,#f8f2e0,#d5ccb2);border-radius:3px}#gpP .win button:first-child{border-radius:9px 3px 3px 9px}#gpP .win button:last-child{border-radius:3px 9px 9px 3px}#gpP .win button i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#ffdf8e,#f28a2c 70%,#cf5a1c)}#gpP .win button b{position:relative;font:700 18px/1 var(--ser);color:#7a6f55}#gpP .win .d{background:linear-gradient(145deg,#dffcf3 5%,#62c5b4 45%,#1f7a72)}#gpP .win .d b{color:#fff;text-shadow:0 1px 2px #0c4540;font-family:inherit}#gpP .win .c b{color:#6b3208}#gpP .win .sel:after{content:"";position:absolute;inset:0;border:3px solid #fff;border-radius:inherit;box-shadow:inset 0 0 0 1.5px rgba(31,50,54,.55)}'
+'#gpP .fact{margin:10px 0 0;min-height:92px}#gpP .fact h4{margin:0 0 2px;font:700 17px/1.2 var(--ser)}#gpP .fact h4 em{font-style:normal;font:700 11px/1 Rubik,system-ui,sans-serif;color:#17675f;margin-left:7px;white-space:nowrap}#gpP .fact p{margin:0;font-size:13.5px;line-height:1.42;color:#33474a}'
+'#gpP .rowl{display:flex;justify-content:space-between;gap:8px;align-items:baseline;font-weight:700;font-size:13px;margin:9px 0 4px;font-variant-numeric:tabular-nums}#gpP .rowl span{color:var(--dim);font-size:12px;font-weight:600}'
+'#gpP .lev{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:5px;border-radius:14px;padding:4px;background:linear-gradient(#cfc5a8,#e9e0c6);box-shadow:inset 0 2px 5px rgba(80,56,20,.4),0 1px 0 #fff}#gpP .lev button{min-height:52px;border:0;border-radius:11px;background:none;font-weight:800;font-size:12.5px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#5b5a48;padding:2px}#gpP .lev svg{width:44px;height:22px}#gpP .lev [aria-checked=true]{background:linear-gradient(#fffef8,#efe6cd);box-shadow:0 2px 6px rgba(70,46,12,.4),inset 0 1px 0 #fff;color:var(--ink)}'
+'#gpP .key{display:flex;align-items:center;gap:11px;margin-top:11px;padding:8px 10px;border-radius:14px;border:1px solid var(--line);background:rgba(255,255,255,.6)}#gpP .key>svg{width:44px;height:44px;flex:none}#gpP .key div{flex:1;min-width:0}#gpP .key b{display:block;font-size:14px}#gpP .key span{display:block;font-size:12px;color:var(--dim);line-height:1.3}#gpP .key.rdy{border-color:#e3a33c;background:linear-gradient(#fff6dc,#ffe9b8);box-shadow:0 0 0 3px rgba(227,163,60,.25)}#gpP .key .go{padding:5px 14px}'
+'#gpP .pay{margin:9px 0 0;font-size:12px;color:var(--dim)}#gpP .pay b{color:#8a5608}#gpP .dev{margin-top:8px;font-size:11px;opacity:.55}#gpP .dev button{border:1px dashed #888;background:none;border-radius:6px;min-height:26px;margin-right:4px}'
+'#gpP .ov{position:absolute;left:0;right:0;bottom:0;padding:70px 20px calc(env(safe-area-inset-bottom,0px) + 24px);text-align:center;color:#fff;background:linear-gradient(rgba(12,20,22,0),rgba(12,20,22,.72) 45%,rgba(12,20,22,.9));opacity:0;transition:opacity .6s;pointer-events:none}#gpP .ov.on{opacity:1}#gpP .ov small{display:block;font:italic 700 16px/1.2 var(--ser);color:#ffd98e}#gpP .ov b.h{display:block;font:700 26px/1.15 var(--ser);margin:3px 0 6px}#gpP .ov p{margin:0 auto 5px;max-width:420px;font-size:14px;color:#dfe9e2;line-height:1.42}#gpP .ov .go{margin-top:9px;pointer-events:auto;min-width:150px}'
+'#gpP .skip{position:absolute;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:4;min-height:44px;border-radius:22px;border:1px solid rgba(255,255,255,.45);background:rgba(16,30,32,.55);color:#fff;font-weight:700;padding:0 17px}'
+'#gpP .fin{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,440px);max-height:calc(100% - 20px);overflow-y:auto;box-sizing:border-box;padding:18px 20px;border-radius:20px;background:linear-gradient(rgba(253,250,240,.96),rgba(240,231,208,.95));box-shadow:0 16px 50px rgba(0,0,0,.55),inset 0 1px 0 #fff;text-align:center;opacity:0;transition:opacity 1.2s;pointer-events:none}#gpP .fin.on{opacity:1;pointer-events:auto}#gpP .fin h3{font-size:25px;margin:2px 0 5px}#gpP .fin .yr{font-size:18px}#gpP .fin p{margin:0 0 9px;font-size:13.5px}#gpP .fin dl{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:0 0 11px;text-align:left;font-size:13px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:8px 2px}#gpP .fin dt{color:var(--dim)}#gpP .fin dd{margin:0;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}#gpP .fin .cr{font:italic 13px/1.5 var(--ser);color:#6d5a36;margin:0 0 12px}'
+'@media (max-width:380px){#gpP .cap h3{font-size:20px}#gpP .cap .yr{font-size:24px}}@media (max-height:520px){#gpP .hd{padding-top:calc(env(safe-area-inset-top,0px) + 3px);padding-bottom:3px}#gpP .sc{padding-top:calc(env(safe-area-inset-top,0px) + 50px)}#gpP .pl{padding-top:9px}#gpP .win button{height:38px}#gpP .fact{margin-top:7px;min-height:78px}#gpP .fin{width:min(94%,680px);padding:12px 18px}#gpP .fin dl{grid-template-columns:1fr auto 1fr auto;font-size:12px;margin-bottom:7px;padding:5px 2px}#gpP .fin p{margin-bottom:6px;font-size:12.5px}#gpP .fin .cr{margin-bottom:7px}#gpP .fin h3{font-size:20px}#gpP .ov{padding-top:50px;padding-bottom:12px}#gpP .ov b.h{font-size:22px;margin-bottom:3px}#gpP .ov p{font-size:13px;max-width:640px}#gpP .lev button{min-height:46px}}'}
function gpBuild(){if(GPU.ui!==null)return GPU.ui;GPU.ui=false;try{const s=document.createElement('style');s.textContent=gpCss();document.head.appendChild(s);const p=document.createElement('div');p.id='gpP';p.setAttribute('role','dialog');p.setAttribute('aria-label','Projects');stage.appendChild(p);
 for(const t of['pointerdown','touchstart','wheel'])p.addEventListener(t,e=>{e.stopPropagation();lastIn=performance.now()},{passive:true});
 p.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(!b||b.disabled){return}initAudio();gpDo(b.dataset.a,b.dataset.site,+b.dataset.n)});
 addEventListener('keydown',e=>{if(!GPU.on)return;if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();gpBack()}else if(e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' '&&!/^(Arrow|Page|Home|End)/.test(e.key))e.stopImmediatePropagation();else e.stopImmediatePropagation()},true);
 GPU.ui=p}catch(e){}return GPU.ui}
function gpBack(){if(GPS.cine)return gpCineTap();if(GPU.pg==='film')return gpFilmStop();if(GPU.pg==='site')return gpPage('roll');gpClose()}
function gpDo(a,id,n){if(a==='x')gpClose();else if(a==='back')gpPage('roll');else if(a==='site'){sfx('tick',300);gpPage('site',id)}else if(a==='st'){GPU.sel=n;GPS.k=''}else if(a==='sh'){gpShare(GPC.shares[n]);sfx('tick',300+n*60);GPS.k=''}else if(a==='pick'){if(gpPick(id||GPU.id)){sfx('buy');buzz(12)}GPS.k=''}else if(a==='key'){sfx('tick',400);if(!gpKey(id||GPU.id)&&gpDev())gpShow(gpRaise(id||GPU.id,.8))}
 else if(a==='cine')gpCineTap();else if(a==='film')gpFilm();else if(a==='fend')gpFilmStop();else if(a==='fout'){gpFilmEnd()}
 else if(a==='dfill'){const o=gpMk(GPU.id);o.n=o.n||gpNeed(GPU.id);o.t=o.n;o.v=o.v||S.rate*60;GPS.k=''}else if(a==='dup'){gpShow(gpRaise(GPU.id,.8))}}
function gpOpen(id){if(!gpBuild()||G.mode!=='play')return false;if(GPS.S!==S)gpLoad();hideInfo();if(ctMenuOn())openMenu(false);if(G.mapOn)openMap(false);if(typeof obOpen==='function')obOpen(false);J.on=false;G.go=null;if(!GPU.on){GPU.on=true;GPU.ui.classList.add('on');stage.classList.add('gpon')}G.modal=G.modal||gpClose;S.gps.tip|=1;gpPage(id&&GPM[id]?'site':'roll',id);return true}
function gpClose(){if(!GPU.on)return;GPU.on=false;GPS.cine=null;GPU.film=null;GPU.ui.classList.remove('on');stage.classList.remove('gpon');GPU.ui.innerHTML='';GPU.rows=[];GPU.pg='';if(G.modal===gpClose)G.modal=null;gpFree();try{cv.focus({preventScroll:true})}catch(e){}}
/* the painted scenes keep layers of their own: let them go with the page */
function gpFree(){GPR.m.clear();GPR.n=0;try{if(typeof GA_FREE!=='undefined')for(const f of GA_FREE)f()}catch(e){}}
function gpPage(pg,id){GPU.pg=pg;if(id)GPU.id=id;GPU.sel=null;GPS.k='';GPU.W=0;gpLay()}
const gpCv=(q0,w,h,x,y,D)=>{q0.width=Math.round(w*D);q0.height=Math.round(h*D);const s=q0.style;s.width=w+'px';s.height=h+'px';s.left=x+'px';s.top=y+'px'};
/* the pictures follow the quality the phone has shown it can keep up with (5q); GPU.lo = steps down because these pages themselves were slow */
const gpD=()=>min(qCap(),[2,1.6,1.3][GPU.lo|0],window.devicePixelRatio||1);
function gpPace(){const n=performance.now(),d=n-(GPU.tp||0);GPU.tp=n;if(d>400||QSV.on||GPS.cine||GPU.pg==='film')return;GPU.pn=(GPU.pn|0)+1;if(d>46)GPU.ps=(GPU.ps|0)+1;if(GPU.pn<90)return;const s=GPU.ps|0;GPU.pn=GPU.ps=0;if(s>45&&(GPU.lo|0)<2){GPU.lo=(GPU.lo|0)+1;for(const r of GPU.rows){r.sz=0;r.kb=r.kp=''}if(GPU.pg==='site'&&!GPS.cine&&GPU.big){const c=GPU.big;c.width=c.height=1;GPU.rz=1}}}
/* build the page for the size of the screen */
function gpLay(){const u=GPU.ui,r=stage.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height);if(!u||W===GPU.W&&H===GPU.H)return;GPU.W=W;GPU.H=H;GPS.k='';u.innerHTML='';u.classList.toggle('wide',W>=560);GPU.rows=[];if(GPU.pg==='roll')gpLayRoll(u,W,H);else if(GPU.pg==='site')gpLaySite(u,W,H);else gpLayFilm(u,W,H)}
function gpLayRoll(u,W,H){const wide=W>=560,w=wide?min(820,W-56):W-16,rh=wide?270:366;
 let h='<div class="sc"><div class="roll" style="width:'+w+'px"><div class="rod"></div>';GPL.forEach((p,i)=>{h+='<div class="row" data-a="site" data-site="'+p.id+'" style="height:'+rh+'px"><canvas class="bg"></canvas><canvas class="pc"></canvas><div class="tx a"></div><div class="tx b"></div></div>'});
 u.innerHTML=h+'<div class="rod"></div></div></div><div class="hd"><div><h2>Projects</h2><p></p></div><button class="x" type="button" data-a="x" aria-label="Close">×</button></div>';
 const rows=u.querySelectorAll('.row');GPU.sc=u.querySelector('.sc');GPU.sub=u.querySelector('.hd p');
 GPL.forEach((p,i)=>{const L=i%2===0,pw=wide?Math.round(w*.52):Math.round(w*.69),ph=wide?rh-44:228,px=L?14:w-14-pw,py=wide?20:16,e=rows[i],a=e.querySelector('.a'),b=e.querySelector('.b'),q={p,i,e,y:0,h:rh,w,pw,ph,L,wide,bg:e.querySelector('.bg'),pc:e.querySelector('.pc'),a,b,kb:'',kp:'',kt:''};
  q.pcx=px;q.pcy=py;
  if(wide){a.style.cssText='left:'+(L?px+pw+26:18)+'px;width:'+(w-pw-58)+'px;top:22px';b.style.cssText='display:none'}
  else{a.style.cssText='top:20px;width:'+(w-pw-26)+'px;left:'+(L?px+pw+6:6)+'px;text-align:center';b.style.cssText='left:16px;right:16px;top:'+(py+ph+11)+'px;'}
  GPU.rows.push(q)});
 const act=gpAct()||(GPU.id&&gpIsOpen(GPU.id)?GPU.id:null)||(GPL.find(p=>gpIsOpen(p.id)&&!gpDone(p.id))||GPL[0]).id,ix=GPU.id&&gpIsOpen(GPU.id)?GPM[GPU.id].era:GPM[act].era;GPU.sc.scrollTop=max(0,26+ix*rh-(H-60-rh)*.35)}
const gpWag=n=>'<svg viewBox="0 0 44 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M2 14h34l4-4"/><circle cx="10" cy="17.500" r="3"/><circle cx="29" cy="17.500" r="3"/>'+[0,1,2,3].slice(0,n).map(i=>'<path d="M'+(6+i*7.4)+' 13l2-9h4l-2 9z" fill="#7fd0c1" stroke="#1f7a72"/>').join('')+'</svg>';
function gpLaySite(u,W,H){const id=GPU.id,land=W>H*1.15||W>=700&&H<620,cw=land?Math.round(W*(gpDone(id)?.62:.52)):W,ch=land?H:Math.round(gpDone(id)?clamp(H-290,H*.5,H*.68):clamp(H-478,H*.36,H*.5));/* a finished building gets the larger picture */
 u.innerHTML='<div class="site"><canvas class="big"></canvas><div class="cap"></div><button class="rb" style="left:10px" type="button" data-a="back" aria-label="All projects">‹</button><div class="pl'+(land?'':' por')+'"></div><button class="rb" style="right:10px" type="button" data-a="x" aria-label="Close">×</button><div class="ov"></div></div>';
 GPU.big=u.querySelector('.big');GPU.pl=u.querySelector('.pl');GPU.cap=u.querySelector('.cap');GPU.ov=u.querySelector('.ov');GPU.cw=cw;GPU.ch=ch;GPU.land=land;const cin=!!GPS.cine;
 gpCv(GPU.big,cin?W:cw,cin?H:land?H:ch+22,0,0,gpD());GPU.pl.style.cssText=land?'left:'+cw+'px;right:0;top:0;bottom:0;padding-right:62px':'left:0;right:0;top:'+ch+'px;bottom:0';GPU.cap.style.cssText='left:18px;right:'+(land?W-cw+18:60)+'px;bottom:'+(land?16:H-ch+12)+'px';
 const p=GPM[id];GPU.cap.innerHTML='<div class="yr">'+p.yr+'</div><h3>'+p.n+'</h3>';for(const e of[GPU.pl,GPU.cap])e.hidden=cin;for(const e of u.querySelectorAll('.rb'))e.hidden=cin;if(cin)gpCineCap()}
/* the words: only written again when something changed */
function gpWords(){const u=GPU.ui;if(GPU.pg==='roll'){const nd=GPL.filter(p=>gpDone(p.id)).length,sub='Works bonus <b>+'+Math.round((gpBonus()-1)*100)+' %</b> on every sale · Reputation <b>'+(S.rep|0)+'</b> · '+nd+' of 13 built';if(GPU.ks!==sub||!GPU.sub.innerHTML){GPU.ks=sub;GPU.sub.innerHTML=sub}
  for(const r of GPU.rows){const p=r.p,id=p.id,o=gpIsOpen(id),a=gpSt(id),n=gpNeed(id),full=o&&gpFull(id),act=gpAct()===id,k=[o,a.s,Math.round(a.t/n*200),full,act,S.gps.sh,Math.round(n)].join();if(k===r.kt)continue;r.kt=k;r.e.classList.toggle('shut',!o);
   const st=p.stages[min(4,a.s)],yr='<div class="yr">'+p.yr+'</div>',pan='<div class="pn'+(r.wide?'':' v')+'" style="margin:'+(r.wide?'8px 0 6px':'10px auto 0')+'">'+gpPanes(id)+'</div>';
   let t='<h3>'+p.n+'</h3>',bt='';if(!o)t+='<small>'+(gpReady()||p.era>0?'Drawn, but not begun. The site opens in '+(p.era===6?'the ':'')+p.yr+(p.era>0&&p.era<=gpEraMax()+1?', with your next furnace.':'.'):'The site opens when the works has sold its first bottles.')+'</small>';
   else if(a.s>=5)t+='<small>Standing, five stages of five'+(a.w>0?' · '+gpTon(a.w)+' of your glass':'')+'</small>'+(id==='city'?'<button class="go" type="button" data-a="film" style="margin-top:7px;padding-left:15px">Watch the journey again</button>':'');
   else{t=(act?'<div><span class="flag">'+(S.gps.sh?Math.round(S.gps.sh*100)+' % of sales':'Deliveries paused')+'</span></div>':'')+t+'<small style="margin-bottom:4px">'+(full?'Keystone wanted: <b>'+st.kn+'</b>':'Stage '+(a.s+1)+' · '+st.n+' · <b>'+(a.t?gpTon(a.t)+'</b> of ':'</b>')+gpTon(n))+'</small>'+(full||!act&&!a.t?'':'<div class="tube"><i style="width:'+Math.round(a.t/n*100)+'%"></i></div>');
    bt=full?'<button class="go" type="button" data-a="key" data-site="'+id+'">'+gpKeySvg(st)+'Make it</button>':act?'':'<button class="go t" type="button" data-a="pick" data-site="'+id+'">Build here</button>'}
   if(r.wide)r.a.innerHTML=yr+pan+t+(bt?'<div style="margin-top:9px">'+bt+'</div>':'');else{r.a.innerHTML=yr+pan;r.b.innerHTML=bt?'<div style="display:flex;gap:10px;align-items:center"><div style="flex:1;min-width:0">'+t+'</div>'+bt+'</div>':t}}
  return}
 if(GPU.pg!=='site'||GPS.cine)return;const id=GPU.id,p=GPM[id],o=gpIsOpen(id),a=gpSt(id),done=a.s>=5,n=gpNeed(id),full=o&&gpFull(id),act=gpAct()===id,sel=GPU.sel==null?(done?null:a.s):GPU.sel,rt=gpRate()*S.gps.sh,mn=act&&rt>0?Math.ceil((n-a.t)/rt):0;
 const k=[id,o,a.s,Math.round(a.t*10),n,act,S.gps.sh,sel,mn].join();if(k===GPS.k)return;GPS.k=k;GPU.sel=sel;let h='<div class="win">'+gpPanes(id,1)+'</div>';GPU.sel=GPU.sel==null?null:sel;
 if(sel==null)h+='<div class="fact"><h4>All five stages stand</h4><p>'+p.d+'</p></div>';else{const s=p.stages[sel];h+='<div class="fact"><h4>'+(sel+1)+' · '+s.n+'<em>'+(sel<a.s?'STANDING':sel===a.s&&o?'NOW':'LATER')+'</em></h4><p>'+s.x+'</p></div>'}
 if(!o)h+='<div class="key"><div><b>The site opens in '+(p.era===6?'the ':'')+p.yr+'</b><span>'+(gpReady()?'Rebuild the furnace to move the works on in time.':'Sell the first bottles, then the town will come to you.')+'</span></div></div>';
 else if(!done){const st=p.stages[a.s];h+='<div class="rowl"><b>'+gpTon(a.t)+' of '+gpTon(n)+' delivered</b><span>'+(full?'all here':act?(!S.gps.sh?'paused':mn>0?'about '+mn+' min':''):'')+'</span></div><div class="tube'+(full?' full':'')+'"><i style="width:'+Math.round(a.t/n*100)+'%"></i></div>';
  if(!full){if(act)h+='<div class="rowl" style="margin-top:12px"><b>Share of the glass you sell</b><span>the rest is paid as usual</span></div><div class="lev" role="radiogroup" aria-label="Share of the glass sent to this site">'+GPC.shares.map((v,i)=>'<button type="button" role="radio" aria-checked="'+(S.gps.sh===v)+'" data-a="sh" data-n="'+i+'">'+gpWag(i*2)+(v?Math.round(v*100)+' %':'Nothing')+'</button>').join('')+'</div>';
   else h+='<div style="margin-top:12px"><button class="go t" type="button" data-a="pick" style="width:100%">Send the glass here'+(gpAct()?' instead of '+GPM[gpAct()].n:'')+'</button></div>'}
  h+='<div class="key'+(full?' rdy':'')+'">'+gpKeySvg(st)+'<div><b>'+st.kn+'</b><span>'+(full?'The last piece of the stage. Made by hand at the bench.':'The keystone, made at the bench when all the glass is there')+'</span></div>'+(full&&(typeof bnOpen==='function'||gpDev())?'<button class="go" type="button" data-a="key" style="padding-left:14px">Make it</button>':'')+'</div>';
  h+='<p class="pay">When the stage stands, the builders pay <b>'+(a.v>0||S.rate>0?'about '+kr(gpPay(id)):'more than the glass would have sold for')+'</b>, and every sale earns <b>+'+Math.round((GPC.stage+(a.s===4?GPC.whole:0))*100)+' %</b> for good. It also gives <b>+'+rpGain(a.s===4)+' reputation</b>'+(rpNext()&&!rpHas(rpNext())?', and at '+rpNext().rep+' the next furnace costs '+rpPct()+' less':'')+'.</p>'}
 else h+='<p class="pay">'+(a.w>0?'<b>'+gpTon(a.w)+'</b> of your glass stands here. ':'')+'It earns the works <b>+'+Math.round((GPC.stage*5+GPC.whole)*100)+' %</b> on every sale, for good.</p>'+(id==='city'?'<div style="margin-top:10px"><button class="go" type="button" data-a="film" style="width:100%">Watch the journey again</button></div>':'');
 if(gpDev()&&o&&!done)h+='<div class="dev">dev: <button type="button" data-a="dfill">fill</button><button type="button" data-a="dup">next stage</button></div>';
 const y=GPU.pl.scrollTop;GPU.pl.innerHTML=h;GPU.pl.scrollTop=y}
/* one site on the scroll: paper once, the picture again and again while it is in view (one picture each frame) */
function gpRowPaper(r){const a=gpSt(r.p.id),o=gpIsOpen(r.p.id),f=a.s>=5?1:o&&gpFrac(r.p.id)>0?max(.13,gpFrac(r.p.id)/5):0,k=[o,Math.round(f*40)].join();if(r.kb===k)return false;r.kb=k;const D=gpD();gpCv(r.bg,r.w,r.h,0,0,D);const q=r.bg.getContext('2d');q.scale(D,D);gpPaper(q,r.i,r.w,r.h,{hz:r.wide?.62:.5,sun:r.L?.86:.13,rib:gpRibPts(r.w,r.h,r.L,r.wide,r.i),f,shut:!o});return true}
function gpRowPic(r,t){const o=gpIsOpen(r.p.id),M=10,D=gpD();if(!r.sz){r.sz=1;gpCv(r.pc,r.pw+M*2,r.ph+M*2,r.pcx-M,r.pcy-M,D)}const q=r.pc.getContext('2d');q.setTransform(D,0,0,D,0,0);q.clearRect(0,0,r.pw+M*2,r.ph+M*2);q.save();gpShape(q,r.p.fr,M,M,r.pw,r.ph);q.clip();q.translate(M,M);gpScene(q,r.p.id,r.pw,r.ph,o?gpFrac(r.p.id):0,t);q.restore();
 if(!o){q.save();gpShape(q,r.p.fr,M,M,r.pw,r.ph);q.clip();q.fillStyle='rgba(247,238,214,.78)';q.fillRect(M,M,r.pw,r.ph);const k=min(r.pw/140,r.ph/130);q.translate(M+r.pw/2,M+r.ph*.84);q.scale(k,k);q.globalAlpha=.9;gpModel(q,r.p.id,0,'wood',1);q.restore()}
 gpFrame(q,r.p,M,M,r.pw,r.ph,!o)}
/* called in the place of the world's picture while the page is open */
function gpDraw(){gpLay();gpPace();const t=gpT();if(!G.modal)G.modal=gpClose;if(GPU.pg==='film')return gpFilmDraw(t);gpWords();
 if(GPU.pg==='roll'){const y0=GPU.sc.scrollTop-60,y1=y0+GPU.H+60,vis=GPU.rows.filter((r,i)=>{const y=26+i*r.h;return y+r.h>y0&&y<y1});let nb=0;for(const r of vis){if(gpRowPaper(r)){r.kp='';if(++nb>2)break}}
  for(const r of vis){const k=[gpIsOpen(r.p.id),Math.round(gpFrac(r.p.id)*50)].join();if(r.kp!==k){if(!gpMade(r.p.id,r.pw,r.ph,gpIsOpen(r.p.id)?gpFrac(r.p.id):0,t,gpD()))return;r.kp=k;gpRowPic(r,t);if(r.n==null){r.n=1}return}}
  /* free what is far away */
  for(const r of GPU.rows)if(r.sz&&vis.indexOf(r)<0&&Math.abs(GPU.rows.indexOf(r)-GPU.rows.indexOf(vis[0]))>4){r.pc.width=r.bg.width=1;r.sz=0;r.kb=r.kp=''}
  if(!RM){const op=vis.filter(r=>gpIsOpen(r.p.id));if(op.length){const r=op[GPU.hot++%op.length];if(gpMade(r.p.id,r.pw,r.ph,gpFrac(r.p.id),t,gpD()))gpRowPic(r,t)}}return}
 const q=GPU.big.getContext('2d'),D=gpD();if(GPS.cine)return gpCineDraw(q,D,t);const k=GPU.id+Math.round(gpFrac(GPU.id)*100)+GPU.W;if(RM&&GPU.kbig===k&&GPU.big.kd===k)return;if(GPU.rz){GPU.rz=0;gpCv(GPU.big,GPU.land?GPU.cw:GPU.W,GPU.land?GPU.H:GPU.ch+22,0,0,D)}const w=GPU.big.width/D,h=GPU.big.height/D,o=gpIsOpen(GPU.id);if(!gpMade(GPU.id,w,h,o?gpFrac(GPU.id):0,t,D)){if(!GPU.big.kd)GPU.big.style.opacity=0;return}if(!GPU.big.kd){GPU.big.style.transition='opacity .25s';GPU.big.style.opacity=1}GPU.kbig=k;GPU.big.kd=k;q.setTransform(D,0,0,D,0,0);gpScene(q,GPU.id,w,h,o?gpFrac(GPU.id):0,t);
 if(!o){q.fillStyle='rgba(247,238,214,.6)';q.fillRect(0,0,w,h)}const g=q.createLinearGradient(0,h*.6,0,h);g.addColorStop(0,'rgba(14,24,26,0)');g.addColorStop(1,'rgba(14,24,26,.66)');q.fillStyle=g;q.fillRect(0,h*.6,w,h*.4)}

/* ----- a stage goes up ----- */
const GPCI={dur:5.2};
function gpCineStart(r){GPS.cine=Object.assign({t0:gpClock(),end:0},r);GPU.W=0;gpLay();sfx('mile');buzz([20,40,20])}
const gpClock=()=>performance.now()/1000;
function gpCineCap(){const c=GPS.cine,p=GPM[c.id];GPU.ov.innerHTML='<small>'+p.n+' · '+p.yr+'</small><b class="h">'+(c.whole?p.n+' stands':c.name)+'</b><p>'+(c.whole?p.d:'Stage '+c.to+' of 5 stands.')+'</p><p>The builders pay <b style="color:#ffd98e">+'+kr(c.pay)+'</b> · works bonus now <b style="color:#ffd98e">+'+Math.round((c.b1-1)*100)+' %</b>'+(c.rep?' · <b style="color:#ffd98e">+'+c.rep+'</b> reputation':'')+'</p><button class="go" type="button" data-a="cine" style="padding:5px 18px">'+(c.whole&&c.id==='city'?'See what you have built':'Go on')+'</button>';GPU.ov.classList.toggle('on',c.end>0)}
function gpCineTap(){const c=GPS.cine;if(!c)return;if(!c.end){c.t0=-1e6;return}GPS.cine=null;if(c.whole&&c.id==='city'){gpFilm();return}GPU.W=0;GPU.sel=null;GPS.k='';gpLay()}
/* bright four-point stars on the new glass */
function gpStar(q,x,y,r,a){if(a<=0)return;q.save();q.globalAlpha=a;q.translate(x,y);const g=q.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.2,'rgba(255,240,190,.45)');g.addColorStop(1,'rgba(255,240,190,0)');q.fillStyle=g;q.beginPath();q.arc(0,0,r,0,TAU);q.fill();q.fillStyle='#fff';for(let i=0;i<2;i++){q.beginPath();q.moveTo(-r*1.5,0);q.quadraticCurveTo(0,0,0,-r*.12);q.quadraticCurveTo(0,0,r*1.5,0);q.quadraticCurveTo(0,0,0,r*.12);q.quadraticCurveTo(0,0,-r*1.5,0);q.fill();q.rotate(PI/2)}q.restore()}
function gpCineDraw(q,D,t){const c=GPS.cine,w=GPU.big.width/D,h=GPU.big.height/D;/* both stages are made ready before the clock starts */if(!c.rd&&!RM&&c.t0>0){if(!gpMade(c.id,w,h,min(5,c.from+.5),t,D*1.05,12)){c.t0=gpClock();return}c.rd=1;c.t0=gpClock()}const u=RM?1:clamp((gpClock()-c.t0)/GPCI.dur,0,1),e=gpEase(clamp(u*1.12,0,1));q.setTransform(D,0,0,D,0,0);q.save();const z=1.1-.1*e;q.translate(w/2,h*.55);q.scale(z,z);q.translate(-w/2,-h*.55);gpScene(q,c.id,w,h,c.from+e,t);q.restore();
 if(!RM&&u>.05){for(let i=0;i<18;i++){const a=.08+.8*hsh(i*3.3+c.from),k=(u-a)/.14;if(k>0&&k<1)gpStar(q,w*(.18+.64*hsh(i*7.1+c.from)),h*(.22+.5*hsh(i*5.9)),9+15*hsh(i),Math.sin(k*PI)*.9)}
  /* a band of light crosses the finished work */const s=(u-.8)/.2;if(s>0&&s<1){const x=lerp(-w*.4,w*1.4,s),g=q.createLinearGradient(x-w*.18,0,x+w*.18,h*.12);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,252,232,.4)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,w,h)}}
 if(u>=1&&!c.end){c.end=1;sfx('coin');GPU.ov.classList.add('on')}}

/* ===== 6. the film: the end of the game, and to watch again ===== */
/* over every project the player has built, 1885 → 2070, while one long day turns to night and the glass lights up */
const GPF={in:4,tot:44,lo:3.4,hi:7,out:5.5};
function gpFilm(){if(!GPU.on&&!gpOpen())return false;GPS.cine=null;const sh=GPL.filter(p=>gpSt(p.id).s>0).map(p=>p.id);if(!sh.length)return false;const d=clamp(GPF.tot/sh.length,GPF.lo,GPF.hi);GPU.film={t0:0,rd:0,sh,d,end:GPF.in+d*sh.length,card:0,cap:-2,L:{}};GPU.pg='film';GPU.W=0;gpLay();if(!S.gps.end){S.gps.end=1;try{kitEv('ending',{min:Math.round((S.st.play||0)/60),works:(S.pres&&S.pres.n||0)+1})}catch(e){}save()}sfx('mile');return true}
function gpLayFilm(u,W,H){u.innerHTML='<div class="site" style="background:#0d1618"><canvas class="big"></canvas><div class="ov on" style="transition:opacity .5s"></div><button class="skip" type="button" data-a="fout">To the end</button><div class="fin"></div></div>';GPU.big=u.querySelector('.big');GPU.ov=u.querySelector('.ov');GPU.fin=u.querySelector('.fin');gpCv(GPU.big,W,H,0,0,min(gpD(),W*H>5e5?1.5:2));GPU.film.cap=-2;GPU.film.L={};GPU.film.rd=GPU.film.go=0;GPU.film.A=null;if(GPU.film.card){GPU.film.card=0;gpFilmCard()}}
const gpHalf=(id,w,h,st,t)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*.5);c.height=Math.ceil(h*.5);const q=c.getContext('2d');q.scale(.5,.5);gpScene(q,id,w,h,st,t);return c};
/* what glows at night: only what the works has added (the scene minus the empty site), warm */
function gpLit(id,w,h,st,t,A){const F=GPU.film;if(F.L[id])return F.L[id];const k=.5,cw=Math.ceil(w*k),ch=Math.ceil(h*k),mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};A=A||gpHalf(id,w,h,st,t);const B=mk(cw,ch),a=A.getContext('2d'),b=B.getContext('2d');
 b.scale(k,k);gpScene(b,id,w,h,0,t);let dk=0;try{const I=a.getImageData(0,0,cw,ch),J=b.getImageData(0,0,cw,ch),X=I.data,Y=J.data;let sum=0;
  for(let i=0;i<X.length;i+=4){const l=X[i]*.3+X[i+1]*.59+X[i+2]*.11,d=(Math.abs(X[i]-Y[i])+Math.abs(X[i+1]-Y[i+1])+Math.abs(X[i+2]-Y[i+2]))/3,m=clamp((d-22)/50,0,1)*l/255;sum+=l;Y[i]=255*m;Y[i+1]=205*m;Y[i+2]=124*m;Y[i+3]=255}
  b.putImageData(J,0,0);/* some pictures are painted as evening already: those need no night of ours */dk=clamp((128-sum/(X.length/4))/38,0,1)}catch(e){b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,cw,ch)}
 const C1=mk(Math.ceil(cw/10),Math.ceil(ch/10)),c=C1.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(B,0,0,C1.width,C1.height);A.width=A.height=1;return F.L[id]={B,C1,dk}}
function gpShot(q,id,w,h,t,u,n,dir){const st=gpSt(id).s,z=1.16+.1*(dir>0?u:1-u),px=dir*(u-.5)*w*.09;q.save();q.translate(w/2+px,h*.52);q.scale(z,z);q.translate(-w/2,-h*.52);gpScene(q,id,w,h,st,t);
 const L=gpLit(id,w,h,st,t),day=1-L.dk,dusk=clamp(1-Math.abs(n-.42)/.34,0,1)*day;if(dusk>0){const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(70,40,110,'+.34*dusk+')');g.addColorStop(.6,'rgba(255,120,50,'+.36*dusk+')');g.addColorStop(1,'rgba(120,40,40,'+.3*dusk+')');q.fillStyle=g;q.fillRect(-w*.1,-h*.1,w*1.2,h*1.2)}
 if(n>.25){const k=gpEase(min(1,(n-.25)/.5))*(.12+.88*day);q.save();q.globalCompositeOperation='multiply';const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0e1a3c');g.addColorStop(.62,'#31406c');g.addColorStop(1,'#141c38');q.globalAlpha=k*.94;q.fillStyle=g;q.fillRect(-w*.1,-h*.1,w*1.2,h*1.2);q.restore();
  q.save();q.globalCompositeOperation='lighter';q.globalAlpha=k*.75;q.drawImage(L.B,0,0,w,h);q.globalAlpha=k*.55;q.imageSmoothingQuality='high';q.drawImage(L.C1,0,0,w,h);q.restore();
  if(!RM)for(let i=0;i<9;i++){const tw=Math.sin(t*(1+hsh(i))+i*2.4);if(tw>.5)gpStar(q,w*(.25+.5*hsh(i*4.7+st)),h*(.3+.4*hsh(i*8.9)),6+6*hsh(i),(tw-.5)*k)}}
 q.restore()}
/* first the glow of every picture is made ready, one each frame, behind the title */
function gpFilmLoad(F,t){const q=GPU.big.getContext('2d'),W=GPU.W,H=GPU.H,D=GPU.big.width/W,n=F.sh.length;if(F.cap!==-1){F.cap=-1;GPU.ov.innerHTML=gpFilmTitle(F)}q.setTransform(D,0,0,D,0,0);const g=q.createRadialGradient(W/2,H*.42,4,W/2,H*.42,max(W,H)*.6);g.addColorStop(0,'#2c4a48');g.addColorStop(1,'#0d1618');q.fillStyle=g;q.fillRect(0,0,W,H);
 const s=min(W*.8,520)/n;for(let i=0;i<n;i++){const x=W/2+(i-n/2)*s+s*.08,y=H*.42-s*.9,k=i<=F.rd;q.fillStyle=k?'#ffc56e':'rgba(255,255,255,.1)';if(k){q.shadowColor='#ff9a35';q.shadowBlur=14}lkRR(q,x,y,s*.84,s*1.8,s*.4);q.fill();q.shadowBlur=0;if(k){q.fillStyle='rgba(255,255,255,.6)';lkRR(q,x+s*.14,y+s*.3,s*.12,s*1.1,s*.06);q.fill()}}
 /* a few ms a frame: the scene, then its empty site, last the first picture of the film */if(F.rd>=n){if(gpMade(F.sh[0],W,H,gpSt(F.sh[0]).s,t,D*1.2,12)){F.go=1;F.t0=gpClock()}return}
 const id=F.sh[F.rd],st=gpSt(id).s;try{if(!F.A){if(!gpMade(id,W,H,st,t,.5,12))return;F.A=gpHalf(id,W,H,st,t);return}if(!gpMade(id,W,H,0,t,.5,12))return;const A=F.A;F.A=null;gpLit(id,W,H,st,t,A)}catch(e){console.error(e)}F.rd++}
const gpFilmTitle=F=>'<small>'+GPM[F.sh[0]].yr+' – '+GPM[F.sh[F.sh.length-1]].yr+'</small><b class="h">What the glass became</b><p>One long day, over everything the works has built</p>';
function gpFilmDraw(t){const F=GPU.film;if(!F)return gpPage('roll');if(!F.go&&F.rd<=F.sh.length)return gpFilmLoad(F,t);const el=gpClock()-F.t0,q=GPU.big.getContext('2d'),W=GPU.W,H=GPU.H,D=GPU.big.width/W,n=F.sh.length;q.setTransform(D,0,0,D,0,0);
 const x=clamp((el-GPF.in)/F.d,0,n-.001),i=F.card?n-1:floor(x),u=F.card?.5+.5*Math.sin((el-F.end)*.06):x-i,ng=k=>n===1?1:k/(n-1)*1.02,night=F.card?1:clamp(ng(x),0,1);
 gpShot(q,F.sh[i],W,H,t,i===0&&el<GPF.in?0:u,F.card?1:clamp(ng(i+u*.6),0,1),i%2?-1:1);
 if(!F.card&&i<n-1)gpMade(F.sh[i+1],W,H,gpSt(F.sh[i+1]).s,t,D*1.2,6);/* made ready while this one is shown */
 /* the next picture slides in like a pane of glass being set, along the slant of the works */
 const sw=.85/F.d;if(!F.card&&i<n-1&&u>1-sw){const k=gpEase((u-1+sw)/sw);if(RM){q.save();q.globalAlpha=k;gpShot(q,F.sh[i+1],W,H,t,0,clamp(ng(i+1),0,1),i%2?1:-1);q.restore()}else{const sl=W*VSL,y=lerp(H+20,-sl-20,k);q.save();q.beginPath();q.moveTo(0,y);q.lineTo(W,y+sl);q.lineTo(W,H+sl+60);q.lineTo(0,H+sl+60);q.closePath();q.save();q.clip();gpShot(q,F.sh[i+1],W,H,t,0,clamp(ng(i+1),0,1),i%2?1:-1);q.restore();const g=q.createLinearGradient(0,y,-VSL*18,y+44);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.12,'rgba(170,240,228,.75)');g.addColorStop(.3,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.beginPath();q.moveTo(0,y);q.lineTo(W,y+sl);q.lineTo(W,y+sl+46);q.lineTo(0,y+46);q.fill();q.restore()}}
 if(el<.9&&!F.card){q.fillStyle='rgba(13,22,24,'+(1-el/.9)+')';q.fillRect(0,0,W,H)}if(F.card){q.fillStyle='rgba(8,14,20,.2)';q.fillRect(0,0,W,H)}
 const c=F.card?99:el<GPF.in?-1:i;if(c!==F.cap){F.cap=c;if(c===99)GPU.ov.classList.remove('on');else if(c<0)GPU.ov.innerHTML=gpFilmTitle(F);
  else{const p=GPM[F.sh[c]],a=gpSt(p.id);GPU.ov.innerHTML='<small>'+p.yr+'</small><b class="h">'+p.n+'</b><p>'+(a.w>0?gpTon(a.w)+' of your glass':a.s>=5?'Five stages of five':'Stage '+a.s+' of 5')+(a.s<5&&a.w>0?' · stage '+a.s+' of 5':'')+'</p><span class="pn" style="margin-top:6px">'+F.sh.map((s,j)=>'<i class="'+(j<=c?'d':'')+'" style="width:'+(n>9?13:18)+'px;height:13px"></i>').join('')+'</span>'}}
 if(!F.card&&el>F.end+GPF.out-3)gpFilmCard()}
/* hours and minutes, for the last card */
function durTxt(s){const h=floor(s/3600),m=floor(s%3600/60);return h?h+' h '+m+' min':m+' min'}
function gpFilmCard(){const F=GPU.film;if(!F||F.card)return;F.card=1;F.cap=-3;const st=S.st,sum=GPL.reduce((a,p)=>a+gpSt(p.id).w,0),ks=GPL.reduce((a,p)=>a+gpSt(p.id).s,0),qs=GPL.reduce((a,p)=>a+gpSt(p.id).q,0),all=GPL.every(p=>gpDone(p.id)),d=(a,b)=>'<dt>'+a+'</dt><dd>'+b+'</dd>';
 let h='<div class="yr">1885 – '+GPM[F.sh[F.sh.length-1]].yr+'</div><h3>The works lives on in the glass</h3><p>'+(all?'Thirteen buildings, and not one of them would stand without your furnace.':'From a yard with one pot furnace to a sky of glass. Some sites are still waiting for you.')+'</p><dl>'+d('Projects finished',GPL.filter(p=>gpDone(p.id)).length+' of 13')+d('Glass sent to the sites',gpTon(sum))+d('Keystones from the bench',ks+(ks&&qs?' · '+Math.round(qs/ks*100)+' % fine':''))+d('Melts worked',fmt(st.heats||S.heats||0))+d('Goods sold',fmt(st.sold||0))+d('Earned in all',kr(S.life||0))+d('Time at the works',durTxt(st.play||0));if(S.pres&&S.pres.n)h+=d('Cold repairs',S.pres.n);
 GPU.fin.innerHTML=h+'</dl><p class="cr">Molten Glass · a game by Studio.grane<br>Thank you for keeping the fire lit</p><button class="go" type="button" data-a="fend" style="padding:5px 22px">Back to the works</button>';GPU.fin.classList.add('on');GPU.ov.classList.remove('on');const s=GPU.ui.querySelector('.skip');if(s)s.hidden=true;try{sfx('mile')}catch(e){}}
function gpFilmEnd(){const F=GPU.film;if(!F)return;F.rd=99;if(gpClock()-F.t0<F.end)F.t0=gpClock()-F.end;gpFilmCard()}
function gpFilmStop(){const F=GPU.film;if(F&&!F.card)return gpFilmEnd();GPU.film=null;gpClose()}

/* ===== 7. the yard in the world ===== */
/* the plot: the map's own zone 'yard2p' decides where it lies and when it is open. Without that zone the yard is not drawn (GPS.force
   shows it at the planned spot, for pictures) */
const GPZ0={x0:556,y0:1552,x1:1044,y1:2216};
const gpZ=()=>{try{const z=ZN.yard2p;if(z)return!z.on||z.on()?z:null}catch(e){}return GPS.force?GPZ0:null};
/* the site the yard works for: the active one, else the last one touched */
const gpYardId=()=>{const a=gpAct();if(a)return a;const d=GPL.filter(p=>gpSt(p.id).s>0);return d.length?d[d.length-1].id:'palm'};
const gpLook=()=>{const e=era();return e<=2?0:e<=5?1:e<=7?2:3};/* wood, plaster, white, hologram */
const gpRing=()=>{const z=gpZ();return z?{x:(z.x0+z.x1)/2,y:z.y0+452}:null};
/* an upright still picture (baked once), foot at x,y */
function gpPut(key,x,y,w,h,fn){if(!inView(x,y-h/2,max(w,h)))return;const c=lkCache('gp'+key,w+20,h+30,w/2+10,h+14,fn);up(x,()=>{ctx.drawImage(c.e,x-c.ax,y-c.ay,c.w,c.h)})}
const gpShd=(q,x,y,a,b,k)=>{q.fillStyle='rgba(16,22,20,'+(k||.26)+')';q.beginPath();q.ellipse(x,y,a,b,0,0,TAU);q.fill()};
/* a pane of glass standing up: thin, clear, with an edge that shines green */
function gpPaneQ(q,x,y,w,h,sk,a){const P=()=>{q.beginPath();q.moveTo(x,y);q.lineTo(x+sk,y-h);q.lineTo(x+sk+w,y-h);q.lineTo(x+w,y);q.closePath()},g=q.createLinearGradient(x,y-h,x+w,y);g.addColorStop(0,'rgba(236,255,250,.72)');g.addColorStop(.35,'rgba(150,218,206,.42)');g.addColorStop(1,'rgba(60,140,132,.5)');q.globalAlpha=a||1;P();q.fillStyle=g;q.fill();q.strokeStyle='#2c8f82';q.lineWidth=1.6;q.stroke();q.save();P();q.clip();q.fillStyle='rgba(255,255,255,.42)';q.beginPath();q.moveTo(x+w*.12,y);q.lineTo(x+w*.12+h*.5,y-h);q.lineTo(x+w*.3+h*.5,y-h);q.lineTo(x+w*.3,y);q.fill();q.fillStyle='rgba(255,255,255,.25)';q.beginPath();q.moveTo(x+w*.38,y);q.lineTo(x+w*.38+h*.5,y-h);q.lineTo(x+w*.43+h*.5,y-h);q.lineTo(x+w*.43,y);q.fill();q.restore();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1;q.beginPath();q.moveTo(x+.8,y-1);q.lineTo(x+sk+.8,y-h+1);q.lineTo(x+sk+w-1,y-h+1);q.stroke();q.globalAlpha=1}
const GPYC=[['#b98a52','#8a6034','#5b3d20'],['#5f8f86','#3f6d66','#284844'],['#f2f4f0','#cdd6d4','#7f9490'],['#ffffff','#dcecee','#8fb4ba']];
/* the A-frame with the big panes for the site */
function gpAFrame(q,e,n){const c=GPYC[e];gpShd(q,8,2,86,13);for(const s of[-62,58]){q.strokeStyle=c[2];q.lineWidth=8;q.lineCap='round';q.beginPath();q.moveTo(s-20,0);q.lineTo(s+4,-92);q.lineTo(s+24,-2);q.stroke();q.strokeStyle=c[0];q.lineWidth=4.5;q.beginPath();q.moveTo(s-20,-1);q.lineTo(s+4,-92);q.lineTo(s+24,-3);q.stroke()}
 lkBox(q,-84,-6,160,12,8,c[1],{r:2});for(let i=0;i<n;i++)gpPaneQ(q,-74+i*6,-7+i*1.7,124,80-i*2,13-i*1.4);q.strokeStyle=c[2];q.lineWidth=5;q.beginPath();q.moveTo(-60,-93);q.lineTo(64,-93);q.stroke();q.strokeStyle=c[0];q.lineWidth=2;q.beginPath();q.moveTo(-60,-94.500);q.lineTo(64,-94.500);q.stroke()}
function gpCrate(q,x,y,w,h,e,full){const c=GPYC[e];gpShd(q,x+w/2+5,y+2,w*.58,7);const g=q.createLinearGradient(x,0,x+w,0);g.addColorStop(0,c[0]);g.addColorStop(.5,c[1]);g.addColorStop(1,c[2]);q.fillStyle='rgba(70,48,20,.95)';lkRR(q,x+3,y-h-13,w-6,16,2);q.fill();
 if(full){for(let i=0;i<5;i++)gpPaneQ(q,x+7+i*2,y-h-3+i*1.6,w-22,13,4);q.strokeStyle='#d9c27c';q.lineWidth=1.1;for(let i=0;i<16;i++){const a=x+4+hsh(i+x)*(w-10);q.beginPath();q.moveTo(a,y-h+2);q.quadraticCurveTo(a+3,y-h-7,a+8*(hsh(i*3)-.4),y-h-5-5*hsh(i*7));q.stroke()}}
 q.fillStyle=g;lkRR(q,x,y-h,w,h,e>1?5:2);q.fill();if(e<2){q.strokeStyle='rgba(40,24,8,.45)';q.lineWidth=1.2;for(let i=1;i<4;i++){q.beginPath();q.moveTo(x,y-h+h*i/4);q.lineTo(x+w,y-h+h*i/4);q.stroke()}for(const a of[.1,.84]){q.fillStyle=c[0];q.fillRect(x+w*a,y-h,w*.07,h);q.fillStyle='#4a341b';for(const b of[.12,.5,.86]){q.beginPath();q.arc(x+w*a+w*.035,y-h+h*b,1,0,TAU);q.fill()}}}else{q.fillStyle='#1f7a72';q.fillRect(x+4,y-h*.42,w-8,4);q.fillStyle='rgba(255,255,255,.8)';q.fillRect(x+5,y-h+2,w-10,1.4)}
 /* the glass mark: fragile */q.strokeStyle=e<2?'rgba(50,30,10,.7)':'#1f7a72';q.lineWidth=1.5;const a=x+w/2,b=y-h*.56;q.beginPath();q.moveTo(a-5,b-9);q.lineTo(a+5,b-9);q.quadraticCurveTo(a+5,b,a,b);q.quadraticCurveTo(a-5,b,a-5,b-9);q.moveTo(a,b);q.lineTo(a,b+6);q.moveTo(a-4,b+6);q.lineTo(a+4,b+6);q.stroke()}
/* the gantry that lifts the crates: two legs and a beam */
function gpGantry(q,e,W,H){const c=[['#c89a5e','#9a6c3a','#5b3d20'],['#f0c65a','#d39a2c','#7d5616'],['#f3b43f','#d98d1c','#8a540c'],['#ffffff','#d6e8ea','#7fa9b0']][e];for(const s of[-1,1]){const x=s*W/2;gpShd(q,x+6,3,24,6);for(const d of[-13,13]){const g=q.createLinearGradient(x-14,0,x+14,0);g.addColorStop(0,c[0]);g.addColorStop(1,c[2]);q.strokeStyle=g;q.lineWidth=7;q.lineCap='round';q.beginPath();q.moveTo(x+d,0);q.lineTo(x+d*.25,-H+8);q.stroke();q.strokeStyle='rgba(255,255,255,.45)';q.lineWidth=1.5;q.beginPath();q.moveTo(x+d-2,-2);q.lineTo(x+d*.25-2,-H+10);q.stroke()}q.strokeStyle=c[1];q.lineWidth=4;q.beginPath();q.moveTo(x-9,-H*.35);q.lineTo(x+9,-H*.35);q.stroke();if(e>0){q.fillStyle='#2a3233';for(const d of[-13,13]){q.beginPath();q.arc(x+d,2,5,0,TAU);q.fill()}}}
 const g=q.createLinearGradient(0,-H-9,0,-H+9);g.addColorStop(0,c[0]);g.addColorStop(.5,c[1]);g.addColorStop(1,c[2]);q.fillStyle=g;lkRR(q,-W/2-14,-H-9,W+28,17,e?4:2);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(-W/2-11,-H-7.5,W+22,1.6);if(e===3){q.fillStyle='#57dfe6';q.fillRect(-W/2-6,-H+1,W+12,2.4)}}
/* the ground of the yard, slanted like the works */
function gpGround(z,e){const w=z.x1-z.x0,h=z.y1-z.y0,c=lkCache('gpgr'+e,w,h,0,0,q=>{const P=[['#b7a27a','#8f7c58'],['#b4b3a6','#8d9087'],['#cfd3cc','#aab3ae'],['#e6eeee','#c5d5d6']][e],g=q.createLinearGradient(0,0,w,h);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);lkRR(q,4,4,w-8,h-8,18);q.fillStyle=g;q.fill();q.save();q.clip();
  if(e===0){for(let y=0;y<h;y+=15)for(let x=(y/15%2)*11;x<w;x+=22){const k=hsh(x*3.1+y*7.7);q.fillStyle=k>.5?'rgba(255,240,205,'+(.05+.14*k)+')':'rgba(60,40,16,'+(.05+.12*(1-k))+')';lkRR(q,x+1,y+1,20,13,5);q.fill();q.strokeStyle='rgba(70,50,22,.24)';q.lineWidth=1;q.stroke()}for(let i=0;i<60;i++){q.fillStyle='rgba(226,200,120,.4)';q.fillRect(hsh(i)*w,hsh(i*9.1)*h,6,1.2)}}
  else{q.strokeStyle=e===3?'rgba(60,150,160,.24)':'rgba(40,54,52,.2)';q.lineWidth=1.6;const s=e===3?81:122;for(let x=s;x<w;x+=s){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke()}for(let y=s;y<h;y+=s){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke()}for(let i=0;i<14;i++){const x=hsh(i*3.3)*w,y=hsh(i*5.7)*h,r=20+50*hsh(i),k=q.createRadialGradient(x,y,2,x,y,r);k.addColorStop(0,'rgba(40,50,46,'+(e===3?.03:.1)+')');k.addColorStop(1,'rgba(40,50,46,0)');q.fillStyle=k;q.fillRect(x-r,y-r,r*2,r*2)}}
  for(let i=0;i<5;i++){q.strokeStyle='rgba(50,38,20,'+(e?.05:.12)+')';q.lineWidth=7;q.beginPath();q.moveTo(0,h-88+i*22);q.bezierCurveTo(w*.3,h-94+i*24,w*.7,h-80+i*18,w,h-92+i*24);q.stroke()}
  /* the marked bay for the wagon */q.strokeStyle=e===0?'rgba(255,248,220,.35)':e===3?'#3fc4cc':'rgba(255,255,255,.75)';q.lineWidth=4;q.setLineDash([20,11]);lkRR(q,26,h-138,w-52,104,12);q.stroke();q.setLineDash([]);q.restore();q.strokeStyle='rgba(60,46,20,.5)';q.lineWidth=5;lkRR(q,5,5,w-10,h-10,17);q.stroke();q.strokeStyle='rgba(255,250,230,.55)';q.lineWidth=1.6;lkRR(q,3,2.5,w-9,h-9,17);q.stroke()});ctx.drawImage(c.e,z.x0,z.y0,w,h)}
/* the show shelf: a small model for every project that stands, the prize of the yard */
/* three glass cases, each on its own foot, so they step down with the slope */
const GPCASE=[[[0,1,2],[3,4]],[[5,6],[7,8]],[[9,10],[11,12]]];
function gpShelf(q,e,ids,n){const c=GPYC[e],W=138,H=134,R=GPCASE[n];gpShd(q,7,3,W/2,8);lkBox(q,-W/2,-14,W,14,12,c[1],{r:3});const g=q.createLinearGradient(0,-H,0,-18);g.addColorStop(0,e===3?'#e9f8f8':'#fbf3dc');g.addColorStop(1,e===3?'#bfe0e2':'#d7c69c');q.fillStyle=g;lkRR(q,-W/2+3,-H,W-6,H-20,5);q.fill();
 R.forEach((row,j)=>{const y=j?-24:-79,dx=(W-14)/row.length;const l=q.createLinearGradient(0,y,0,y+6);l.addColorStop(0,c[0]);l.addColorStop(1,c[2]);q.fillStyle='rgba(60,40,14,.16)';q.fillRect(-W/2+5,y+5,W-10,5);q.fillStyle=l;q.fillRect(-W/2+5,y,W-10,5);
  row.forEach((i,m)=>{const x=-W/2+7+dx*(m+.5),id=GPL[i].id,on=ids.indexOf(id)>=0;q.fillStyle='rgba(60,40,14,'+(on?.3:.12)+')';q.beginPath();q.ellipse(x+2,y+1,dx*.38,2.4,0,0,TAU);q.fill();q.save();q.translate(x,y);const k=id==='tower'||id==='scope'?.42:row.length>2?.4:.5;q.scale(k,k);if(on)gpModel(q,id,5,'real',0);else{q.globalAlpha=.8;gpModel(q,id,0,'wood',1)}q.restore()})});
 q.strokeStyle=c[2];q.lineWidth=5;lkRR(q,-W/2+3,-H,W-6,H-20,5);q.stroke();q.strokeStyle=c[0];q.lineWidth=2;lkRR(q,-W/2+2,-H-1,W-5,H-19,5);q.stroke();
 q.fillStyle='rgba(255,255,255,.18)';for(const[x,w]of[[-56,26],[-22,7]]){q.beginPath();q.moveTo(x,-21);q.lineTo(x+56,-H+2);q.lineTo(x+56+w,-H+2);q.lineTo(x+w,-21);q.fill()}const l=q.createLinearGradient(0,-H-13,0,-H+1);l.addColorStop(0,c[0]);l.addColorStop(1,c[2]);q.fillStyle=l;lkRR(q,-W/2-5,-H-12,W+10,13,4);q.fill()}
/* the table under the model */
function gpTable(q,e){const c=GPYC[e];gpShd(q,8,6,104,20);if(e===3){lkCyl(q,0,2,64,20,'#e4eef0');q.fillStyle='#0f2a30';q.beginPath();q.ellipse(0,-10.400,52,17,0,0,TAU);q.fill();const g=q.createRadialGradient(0,-10,4,0,-10,52);g.addColorStop(0,'rgba(120,255,245,.95)');g.addColorStop(1,'rgba(40,160,180,.1)');q.fillStyle=g;q.beginPath();q.ellipse(0,-10.400,48,15,0,0,TAU);q.fill();return}for(const x of[-84,70]){lkBox(q,x,-14,13,12,36,c[2],{r:2})}lkBox(q,-100,-36,200,46,8,c[1],{r:4});q.fillStyle=e?'rgba(255,255,255,.35)':'rgba(255,240,205,.3)';lkRR(q,-92,-37,184,36,3);q.fill()}
/* the whole yard: called every frame with the world's transform on (it lies on the slant, everything on it stands upright) */
function gpDrawYard(){const z=gpZ();if(!z||!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,480))return;const e=gpLook(),X=z.x0,Y=z.y0,id=gpYardId(),a=gpSt(id),fr=gpFrac(id),n=gpDone(id)?1:clamp(a.t/gpNeed(id),0,1),ids=GPL.filter(p=>gpDone(p.id)).map(p=>p.id);gpGround(z,e);
 for(let i=0;i<3;i++)gpPut('sh'+i+e+ids.join(''),X+88+i*156,Y+160,154,150,q=>gpShelf(q,e,ids,i));
 /* more panes wait on the frame the more glass has come */
 const pn=1+Math.round(n*5);gpPut('af'+e+pn,X+98,Y+334,190,100,q=>gpAFrame(q,e,pn));
 /* the model of the site */{const mx=X+302,my=Y+286,mk=GPMAT[['wood','plaster','white','holo'][e]]&&['wood','plaster','white','holo'][e],k=Math.round(fr*20)/20;gpPut('tb'+e,mx,my,220,60,q=>gpTable(q,e));const mh=e===3?my-14:my-26;
  if(e===3){if(inView(mx,mh-60,140))up(mx,()=>{const w=RM?0:Math.sin(T*1.3);ctx.save();ctx.globalAlpha=.3;const g=ctx.createLinearGradient(0,mh,0,mh-150);g.addColorStop(0,'rgba(110,250,240,.8)');g.addColorStop(1,'rgba(110,250,240,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(mx-46,mh);ctx.lineTo(mx-88,mh-150);ctx.lineTo(mx+88,mh-150);ctx.lineTo(mx+46,mh);ctx.fill();ctx.restore();ctx.globalAlpha=.86+.08*w});
   gpPut('md'+id+e+k,mx,mh-8-(RM?0:2*Math.sin(T*1.3)),200,190,q=>{q.scale(1.5,1.5);gpModel(q,id,fr,'holo',1)})}
  else gpPut('md'+id+e+k,mx,mh,210,200,q=>{gpShd(q,6,0,80,9,.2);q.scale(1.5,1.5);gpModel(q,id,fr,['wood','plaster','white'][e],1)});ctx.globalAlpha=1}
 /* crates and the gantry with a crate on its hook */
 gpPut('cr'+e,X+92,Y+430,150,62,q=>{gpCrate(q,-66,-12,62,34,e,1);gpCrate(q,4,-6,56,30,e,1)});
 const wag=GPS.v,wy=Y+572,gx=X+392,gy=Y+508;/* the wagon in the bay (the lorry of the time) */drawTruckH(X+206,wy,wag);
 {const u=RM||wag.drive>0||!gpAct()||!S.gps.sh?0:(T*.11)%1,lift=u<.2?u/.2:u<.5?1:u<.7?1-(u-.5)/.2*.55:u<.76?.45:max(0,.45-(u-.76)*3),tr=u<.2?0:u<.5?gpEase((u-.2)/.3):u<.76?1:1-gpEase((u-.76)/.24),hx=gx+42-tr*92,H=118,cy=gy-6-lift*58,load=u<.74;
  if(inView(gx,gy-50,170))up(gx,()=>{ctx.strokeStyle='#39413f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hx,gy-H+6);ctx.lineTo(hx,cy-(load?38:26));ctx.stroke();ctx.fillStyle='#4a4f4a';lkRR(ctx,hx-9,gy-H-3,18,12,3);ctx.fill();ctx.fillStyle='#e3a33c';ctx.fillRect(hx-6,gy-H,12,2);if(load){ctx.beginPath();ctx.moveTo(hx,cy-38);ctx.lineTo(hx-20,cy-27);ctx.moveTo(hx,cy-38);ctx.lineTo(hx+20,cy-27);ctx.stroke();ctx.save();ctx.translate(hx,cy);const c=lkCache('gpck'+e,70,60,35,50,q=>gpCrate(q,-24,0,48,24,e,1));ctx.drawImage(c.e,-c.ax,-c.ay,c.w,c.h);ctx.restore()}else{ctx.strokeStyle='#39413f';ctx.beginPath();ctx.arc(hx,cy-22,4,-1.2,3);ctx.stroke()}});
  gpPut('ga'+e,gx,gy,170,130,q=>gpGantry(q,e,150,H))}
 /* the ring and the sign over the model */
 const r=gpRing();padRing(r.x-62,r.y,38,'PROJECTS',gpBadge()&&!RM?.5+.5*Math.sin(T*5):0,gpDone(id)?null:n,'#1f7a72');
 if(zoom>=PLAY_ZMIN)up(X+302,()=>{const x=X+302,y=Y+314,t=GPM[id].n;ctx.font='700 14px Georgia,serif';const w=max(130,ctx.measureText(t).width+26);ctx.fillStyle='rgba(20,30,28,.28)';lkRR(ctx,x-w/2+2,y+3,w,39,8);ctx.fill();ctx.fillStyle='#a87a34';lkRR(ctx,x-w/2,y,w,39,8);ctx.fill();ctx.fillStyle='#fbf6e4';lkRR(ctx,x-w/2+2,y+2,w-4,35,6.5);ctx.fill();ctx.fillStyle='#1f3236';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+13);for(let i=0;i<5;i++){const px=x-42+i*17.4;ctx.fillStyle='#4b5d5c';ctx.fillRect(px-1,y+22,16.4,11);ctx.fillStyle=i<a.s?'#4db3a2':'#e9e0c8';ctx.fillRect(px,y+23,14.4,9);if(i===a.s&&n>0){ctx.fillStyle='#f0932f';ctx.fillRect(px,y+32-9*n,14.4,9*n)}if(i<a.s){ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(px+1,y+24,4,3)}}})}
/* a tap on the ring, the model or the shelf */
function gpTap(wx,wy){const z=gpZ();if(!z||G.crane||wx<z.x0||wx>z.x1||wy<z.y0||wy>z.y1)return false;const r=gpRing(),x=wx-z.x0,y=wy-z.y0;if(hyp(wx-r.x+62,wy-r.y)<46||x>190&&x<420&&y>120&&y<365||y<180&&y>10){return gpOpen(gpFull(gpYardId())&&gpIsOpen(gpYardId())?gpYardId():null)}return false}
/* what cannot be walked through */
const gpSolids=()=>{const z=gpZ();if(!z)return[];const X=z.x0,Y=z.y0;return[{x:X+18,y:Y+136,w:452,h:26},{x:X+16,y:Y+314,w:166,h:26},{x:X+198,y:Y+246,w:210,h:50},{x:X+24,y:Y+394,w:140,h:32},{x:X+300,y:Y+494,w:26,h:20},{x:X+456,y:Y+494,w:26,h:20},{x:X+60,y:Y+538,w:290,h:66}]};

/* ===== 8. hooks ===== */
/* a load at the counter: the site's share is not paid for now, it goes on the wagon */
{const V0=sellVal;sellVal=function(it,z){return V0(it,z)*(1-GPS.c)};
 const S0=sell;sell=function(a,it,z){const c=it?gpCut(it.k,it.t):0;if(!c)return S0(a,it,z);const v=V0(it,z)/adMul()*c;GPS.c=c;try{S0(a,it,z)}finally{GPS.c=0}const t=gpDeliver(it.t*c,it.k,v);if(a===P&&t>0)ftext(gpTon(t)+' → '+GPM[gpAct()||gpYardId()].n,a.x,a.y-84,'#7fe0cf')}}
if(typeof neSell==='function'){const N0=neSell;neSell=function(k,t,src,x,y){const c=gpCut(k,t);if(!c)return N0(k,t,src,x,y);const pr=N0(k,t*(1-c),src,x,y);gpDeliver(t*c,k,c<1?pr/adMul()/(1-c)*c:0);return pr}}
{const C0=ctTick;ctTick=function(dt){if(GPS.S!==S)gpLoad();C0(dt);if(GPS.S!==S)gpLoad();gpTick(dt)}}
function gpTick(dt){const e=era();if(e>S.gps.mx)S.gps.mx=e;updVeh(GPS.v,dt,760);
 GPS.T+=dt;if(GPS.T<.5)return;GPS.T=0;
 /* tell once when a site opens */
 if(G.mode==='play'&&!G.modal&&gpReady()){let m=S.gps.seen|0;for(const p of GPL)if(!(m>>p.era&1)&&gpIsOpen(p.id)){m|=1<<p.era;if(p.era===gpEraMax())toast('New project: '+p.n+'. See Projects',true)}S.gps.seen=m}
 /* standing on the ring with empty hands opens the page */
 const r=gpRing();if(r){const at=near(P,r.x-62,r.y,40)&&!P.moving&&!P.stack.length&&!J.on&&!G.modal&&!G.mapOn&&G.mode==='play';GPS.near=at?GPS.near+.5:near(P,r.x-62,r.y,70)?min(GPS.near,99):0;if(GPS.near>=1&&GPS.near<90){GPS.near=99;gpOpen()}}}
{const D0=draw;draw=function(){if(GPU.on)return gpDraw();D0()}}
/* gpDrawYard() itself is called by the world's ground pass in 5_draw.js */
{const K0=deskTap;deskTap=function(wx,wy){return gpTap(wx,wy)||K0(wx,wy)}}
{const R0=rebuildSolids;rebuildSolids=function(){R0();const a=gpSolids();if(a.length){SOLIDS.push(...a);navDirty=true}}}
/* the sites live through a cold repair */
{const P0=doPrestige;doPrestige=function(){const a=S.gp,b=S.gps,o=S;P0();if(S!==o){S.gp=a;S.gps=b;GPS.S=null;gpLoad();save()}}}
{const B1=backPay;backPay=function(){const t0=G.hidAt;B1();if(t0&&G.mode==='play'){const s=(Date.now()-t0)/1000;if(s>60&&helpers.length>=2&&GPS.S===S){GPS.aw=0;gpAway(s)}}}}
/* the plan's road to the yard ends at the ring */
if(typeof mvGoZone==='function'){const M0=mvGoZone;mvGoZone=function(z){const r=z&&z.id==='yard2p'&&gpRing();return r&&goTo(r.x-62,r.y+52)?true:M0(z)}}
Object.assign(CTAPI,{gp:{GPL,GPM,GPC,GPS,GPU,GPMOD,gpLoad,gpOpen,gpClose,gpOn,gpBadge,gpJob,gpDeliver,gpBonus,gpNeed,gpRate,gpFull,gpCut,gpPick,gpShare,gpRaise,gpShow,gpKey,gpSet,gpFilm,gpFilmEnd,gpIsOpen,gpAway,gpDrawYard,gpPage,gpModel,gpTap,gpSolids,gpPay,gpFrac}});
