// Glass words (node): collects every English text a player can meet in every era and lists those that still speak of a steelworks,
// name Norway or a real company, or leak Norwegian. usage: node glasswordtest.js [file] [--json out.json]
process.env.GLANG='en';
const H=require('./harness6.js');const fs=require('fs'),path=require('path');
const args=process.argv.slice(2),jx=args.indexOf('--json'),JOUT=jx>=0?args.splice(jx,2)[1]:null;
const FILE=args[0]||path.join(__dirname,'../index.html');const html=fs.readFileSync(FILE,'utf8');
if(args[0])console.log('note: the running game is always the built index.html; the file argument is only used for the page text');
// ---------- the rules ----------
/* fine uses, taken out before the words are looked for: iron tools and frames of the glass trade, iron as a colouring impurity in sand, and strands of glass fibre */
const FINE=/\b(?:cast[- ]|wrought[- ])?iron (?:moulds?|pans?|pipes?|frames?|rods?|rollers?|tables?|doors?|wheels?|sheds?|roofs?|content)\b|\b(?:low|less|little|no) iron\b|\biron in the sand\b|\b(?:glass|fibre) strands?\b/gi;
const BAD=[/\bsteel\w*/i,/\biron\w*/i,/\bingots?\b/i,/\bbillets?\b/i,/\bscrap\b|\bscrapyard\b/i,/\bladles?\b/i,/\bslag\w*/i,/\brebars?\b/i,/\bwire[- ]rods?\b/i,/\bconverters?\b/i,/\bBessemer\b/i,/\bcasters?\b/i,/\bhelpers?\b/i,/\bphases?\b/i,/\bskips?\b/i,/\btorpedo\w*/i,/\bhot[- ]metal\b/i,/\bores?\b/i,
 /* other words that only belong to a steelworks (or to the old game) */
 /\bblast[- ]furnaces?\b/i,/\bpig iron\b/i,/\bcowpers?\b/i,/\bcoke\b/i,/\bsinter plant\b/i,/\bpellets?\b/i,/\bmelt shop\b/i,/\bopen[- ]hearth\b/i,/\b(?:LD|BOF|EAF|UHP|DRI|SAF)\b/,/\barc furnaces?\b/i,/\bthe arc\b/i,/\btundish\w*/i,
 /\bstrands?\b/i,/\bmills?\b/i,/\brolling (?:line|stands?|speed)\b/i,/\bheats\b(?= per)/i,/\belectrowinning\b/i,/\bcasting (?:speed|tech|ladles?)\b/i,/\bmesh weld\w*/i,/\bcut (?:&|and) bend\b/i,/\bplasma\b/i,/\bsparks?\b/i,/\basteroids?\b/i,/\breheating furnace\b/i,/\bquench line\b/i,/\bteeming\b/i];
/* real names (countries, people, companies) are kept encoded so that they do not appear in the game's repo as plain text */
const NAMES=Buffer.from('Tm9yd2F5Ck5vcndlZ2lhbgpQaWxraW5ndG9uCkNvcm5pbmcKT3dlbnMKU2llbWVucwpTYWludC1Hb2JhaW4KTGliYmV5CkZvdXJjYXVsdApDb2xidXJuCkhhcnRmb3JkCkVtaGFydApBc2FoaQpTY2hvdHQKR29yaWxsYQpEcmFnb250cmFpbApaZWlzcwpWZXJhbGxpYQpBcmRhZ2gKR3VhcmRpYW4KUFBHCkJvdWNoZXIKQXNobGV5Ck1vbHRlbiBNaWxsCkNhcmxzYmVyZwpMeWN1cmd1cwpNYWdub3gKTWFnbmVsaQpMdXhmZXIKSWxsaW5vaXMKQnJlZW4KVHVzdGVydmF0bg==','base64').toString('utf8').split('\n').map(w=>new RegExp('\\b'+w+'\\b','i'));
const NOR=/[æøåÆØÅ]|\b(?:og|ikke|på|til|fra|som|eller|går|blir|venter|mangler|stål|ovn|ruter|hjelpere?|skrap|malm|råjern|blokk|verket)\b/;
const clean=s=>(''+s).replace(/­/g,'').replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
function why(s){const t=clean(s).replace(FINE,' ');for(const r of BAD){const m=t.match(r);if(m)return m[0]}for(const r of NAMES){const m=t.match(r);if(m)return 'name: '+m[0]}const n=t.match(NOR);return n?'Norwegian: '+n[0]:null}
// ---------- the collector ----------
const found=new Map();let seen=0;const all=new Set();const area={};
function put(ar,s,e,key){if(s==null)return;s=clean(s);if(!/[A-Za-zÆØÅæøå]{2}/.test(s))return;const id=ar+'|'+s;area[ar]=area[ar]||{n:0,bad:0};if(!all.has(id)){all.add(id);area[ar].n++;const w=why(s);if(w){area[ar].bad++;found.set(id,{ar,s,w,eras:new Set(),key})}}const f=found.get(id);if(f)f.eras.add(e)}
/* record everything written on a canvas and everything put into the page */
const drawn=new Set(),EL=new Set();
{const wrap=o=>{if(o&&!o.__w){o.__w=1;EL.add(o);const g0=o.getContext;o.getContext=(...a)=>{const c=g0(...a),f=s=>{drawn.add(''+s)};c.fillText=f;return c};const at={};o.setAttribute=(k,v)=>{at[k]=v};o.getAttribute=k=>at[k]==null?null:at[k];if(!o.querySelectorAll)o.querySelectorAll=()=>[];if(!o.appendChild)o.appendChild=x=>x;o.__at=at}return o};
 const G0=document.getElementById,C0=document.createElement;document.getElementById=i=>wrap(G0(i));document.createElement=t=>wrap(C0(t))}
function page(ar,e){for(const o of EL){for(const pr of['innerHTML','textContent']){let v=o[pr];if(!v||o['__'+pr]===v)continue;o['__'+pr]=v;v=''+v;for(const m of v.split(/<[^>]+>/))put(ar,m,e);for(const m of v.matchAll(/(?:aria-label|title|alt)="([^"]+)"/g))put(ar,m[1],e)}if(o.__at&&o.__at['aria-label'])put(ar,o.__at['aria-label'],e)}}
function ix(o,p,fn){if(!o||typeof o!=='object')return;if(Array.isArray(o)&&o.every(x=>typeof x==='string')){if(o.length===2||o.length===3)fn(p,o[1]);else if(o.length>=4){fn(p,o[2]);fn(p,o[3])}return}for(const k in o)ix(o[k],p+'.'+k,fn)}
// ---------- the page itself ----------
{const body=html.slice(0,html.lastIndexOf('<div id="info"')).replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<!--[\s\S]*?-->/g,'');
 for(const m of body.matchAll(/<title>([^<]+)<\/title>/g))put('page',m[1],-1);for(const m of body.matchAll(/<meta[^>]*(?:description|title)[^>]*content="([^"]+)"/g))put('page',m[1],-1);
 for(const m of body.matchAll(/<([a-z0-9]+)([^>]*)>([^<]+)/g))if(!/data-i=|id="(?:pv|cv|d_\w+|mSound|mAmb|mVib|mStats|craneBtn)"/.test(m[2]))put('page',m[3],-1);
 for(const m of body.matchAll(/<[a-z0-9]+([^>]*)>/g)){const a=m[1].match(/aria-label="([^"]+)"/);if(a&&!/data-ia=/.test(m[1]))put('page',a[1],-1)}}
// ---------- the game, era by era ----------
const NE=15;
for(let e=0;e<NE;e++){EL.clear();const W=H.boot(),S=W.S;S.heats=99;if(e)W.toEra(e);W.hud();
 for(const k in W.EN)put('dictionary',W.EN[k],e,k);
 ix(W.IX,'IX',(p,v)=>put('tap info',v,e,p));
 W.layoutPads();
 for(const u of W.UP)put('pads',W.padTitle(u),e,u.id);for(const d of W.PADS){try{put('pads',W.padName(d),e,d.id);put('pads',W.padSub(d),e,d.id)}catch(q){}}
 for(const z of W.ZONES){put('zones',W.t_(z.n),e,z.id);try{const s=W.status(z.id);put('status',s&&(s.t||s[0]||s),e,z.id)}catch(q){}}
 const hs=[];for(const d of W.PADS)hs.push({type:'pad',d});for(const s of W.SW)hs.push({type:'sw',s});for(const z of W.TG)hs.push({type:z.id==='drop'?'drop':'ring',o:z});
 for(const s of W.SRC)hs.push({type:s.pile?'pile':'src',o:s});hs.push({type:'tap'},{type:'furnace'},{type:'rjf'},{type:'lcar'});for(const z of W.ZONES)hs.push({type:'zone',z});for(const c of W.CRANES)hs.push({type:'crane',c});
 for(const L of W.LADLES)for(const st of['park','filling','await','carried','lf','pit','tur','cast','car'])hs.push({type:'ladle',L:Object.assign({},L,{state:st,steel:5,q:1.1})});for(const tp of W.TORPS)hs.push({type:'torp',t:tp});
 for(const k of['hmL','pigm','train','desk','ltcar','pwag','rstdri','rebuilddri','ctl_moe','ctl_pls','ctl_ew'])hs.push({type:'misc',id:k,r:'skrap'});for(const g of['p3','p4','p5','ne'])for(const k in W.IX[g]||{})hs.push({type:g,id:k});
 for(const h of hs){if(h.type==='pad'&&h.d.kind==='build'&&!W.nextBuild())continue;let r;try{r=W.infoFor(h)}catch(q){continue}if(r){const id=h.type+' '+((h.d||h.o||h.z||h.s||h.c||{}).id||h.id||'');for(const q of[r.t,r.d,r.n])put('bubbles',q,e,id)}}
 /* goal line, HUD, menu, how to play, statistics, prices, the map in both modes, cold repair, era card */
 for(let i=0;i<300;i++){S.chg=W.chgCap();W.update(1/30)}
 for(const n of[0,5e5,1e12]){S.money=n;W.hud();page('hud and goals',e);W.syncMenu();page('menus',e)}
 try{W.eraCard&&W.eraCard()}catch(q){}page('era card',e);
 try{W.showStart()}catch(q){}page('start card',e);try{W.closeModal();W.openPresModal()}catch(q){}page('cold repair',e);try{W.closeModal()}catch(q){}
 S.mapView=['simple','tiles','layout','line','width','load'][e%6];/* one view per era: the texts of a view are the same in every era */
 W.openMap(true);for(const m of['prod','money']){W.mapMode(m);for(const id in W.MN){W.mapSel(id);W.renderMap();page('map',e)}}W.openMap(false);
 /* everything painted on the floor, walls, plates and labels */
 drawn.clear();const b=[W.WX0,Math.max(W.WW,3600),0,Math.max(W.WHMAX||0,2400)];for(let x=b[0];x<=b[1];x+=520)for(let y=300;y<=b[3];y+=620){W.cam.x=x;W.cam.y=y;W.G.t=(W.G.t||0)+1;try{W.draw()}catch(q){}}
 if(W.bakeFloor)try{W.bakeFloor()}catch(q){}for(const s of drawn)put('painted',s,e);
 if(e===NE-1){try{W.startEnding()}catch(q){}for(let i=0;i<4000&&W.END&&W.END.on;i++){W.update(1/20);if(i%20===0){try{W.draw()}catch(q){}page('ending',e)}}page('ending',e)}
 for(const k of W.I18N_MISS){area['missing keys']=area['missing keys']||{n:0,bad:0};const id='miss|'+k;if(!found.has(id)){area['missing keys'].n++;area['missing keys'].bad++;found.set(id,{ar:'missing keys',s:k,w:'no English text',eras:new Set([e])})}}}
// ---------- Mars: the city of glass ----------
{const W=H.boot(),S=W.S,strs=o=>{const L=[];(function f(x,d){if(typeof x==='string')L.push(x);else if(x&&typeof x==='object'&&d<4)for(const k in x)f(x[k],d+1)})(o,0);return L},E='Mars';EL.clear();S.heats=99;W.toEra(14);S.endSeen=1;W.mrSwap(true);
 for(const b of W.MRB){put('mars data',b.n,E);put('mars data',b.d,E)}for(const u of W.MRU){put('mars data',u.n,E);put('mars data',u.d,E)}for(const x of W.MRSITES){put('mars data',x.n,E);put('mars data',x.d,E)}for(const t of W.MRTECH)put('mars data',t.n,E);for(const t of W.MRSTAGE){put('mars data',t.n,E);if(t.t)put('mars data',t.t,E)}
 const M=W.MR_,go=n=>{for(let i=0;i<n;i++){try{W.update(1/20)}catch(q){}if(i%8===0){try{W.hud()}catch(q){}page('mars screen',E)}}},see=()=>{for(const r of[0,1]){const g=W.mrGoal();for(const x of strs(g))if(/[a-z]{3}/i.test(x))put('mars goals',x,E)}
  for(const id of['crate','ore','fe','ice','food','land','earth','store','hop','icew','eat','hab','sol','furn','mine','field','wat','green','gar','lab','gas','port','mir','shl','met','rover','ship','carry']){let r;try{r=W.mrInfo({type:'mr',id,o:{}})}catch(q){}if(r)for(const x of[r.t,r.d,r.n])put('mars bubbles',x,E)}
  for(const d of W.mrPadList()){let r;try{r=W.mrInfo({type:'mr',id:'pad:'+d.id,o:d})}catch(q){}if(r)for(const x of[r.t,r.d,r.n])put('mars bubbles',x,E)}for(const o of W.MRSITES){let r;try{r=W.mrInfo({type:'mr',id:'place:'+o.id,o})}catch(q){}if(r)for(const x of[r.t,r.d,r.n])put('mars bubbles',x,E)}
  drawn.clear();for(let x=300;x<3200;x+=420)for(let y=300;y<2400;y+=520){W.cam.x=M.cam.x=x;W.cam.y=M.cam.y=y;try{W.draw()}catch(q){}}for(const x of drawn)put('mars painted',x,E)};
 go(40);for(let b=0;b<=11;b++){const m=W.mrS();if(b)try{m.b=b-1;W.mrBuilt()}catch(q){}m.b=b;m.bank=b%2?5:1e6;m.rare=b*9;m.pop=[0,4,9,60,300,5e3,2e4,9e4,3e5,9e5,3e6,9e6][b];m.stage=Math.min(6,b>>1);m.stage=Math.max(0,m.stage);for(const u of W.MRU)if(b>2)m.lv[u.id]=u.max?Math.min(u.max,b):u.costs?Math.min(5,b-2):b*3;
  if(b>5)for(const x of W.MRSITES.slice(0,b-5))m.ex[x.id]=1;m.lab=b;for(const k of['ore','fe','ice','food'])m[k]=b*40;m.gas=(W.MRSTAGE[m.stage]||{g:0}).g*1.5;
  for(const k of['ore','fe','ice','food']){M.P.stack=[{k,u:1,age:9}];see();break}M.P.stack=[];see();go(60);if(b===6){for(const id of[W.MRSITES[7].id,'rare'])try{W.mrRoverGo(id);see();go(30);m.rov.t=m.rov.d;go(30);m.rov=null}catch(q){}m.met={x:900,y:1300,t:3,r:3};see();go(20)}
  try{for(const x of strs(W.mrAway(7200)))if(/[a-z]{3} /i.test(x))put('mars screen',x,E)}catch(q){}try{W.closeModal()}catch(q){}}
 /* every toast of the files, read from the page source: the game shows some of them only after hours */
 const src=['5n_mars','5n_mars_life','5n_mars_build','5n_mars_world'].map(f=>fs.readFileSync(path.join(__dirname,'..','src',f+'.js'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'')).join('\n');for(const m of src.matchAll(/'((?:[^'\\\n]|\\.)*)'/g))if(/[a-z]{2} [a-z]|^[ ·]*[a-z]+ [a-z]+$/i.test(m[1])&&!/[{};=<>]|rgba|^ln_|px /.test(m[1]))put('mars texts',m[1],E)}
// ---------- report ----------
for(const a in area)console.log((a+' '.repeat(16)).slice(0,16),'texts',String(area[a].n).padStart(5),' with wrong words',String(area[a].bad).padStart(4));
const uniq=new Map();for(const f of found.values()){const u=uniq.get(f.s);if(u){u.ar.add(f.ar);f.eras.forEach(e=>u.eras.add(e))}else uniq.set(f.s,{s:f.s,w:f.w,ar:new Set([f.ar]),eras:new Set(f.eras),key:f.key})}
if(JOUT)fs.writeFileSync(JOUT,JSON.stringify([...uniq.values()].map(u=>({s:u.s,w:u.w,ar:[...u.ar],eras:[...u.eras],key:u.key})),null,1));
for(const u of uniq.values())console.log(' ['+u.w+'] ('+[...u.ar].join(', ')+'; era '+(u.eras.size===NE?'all':[...u.eras].join(','))+') '+u.s.slice(0,220));
console.log(uniq.size?'FAIL '+uniq.size+' texts':'PASS');process.exitCode=uniq.size?1:0;
