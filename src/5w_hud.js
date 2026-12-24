/* ---------- (24.12) the works' own screen ----------
   Top: the enamel nameplate (cash, year, furnace, the campaign as a tube of molten glass), under it the job ticket (folds to a tag)
   and the thermometer (opens the furnace's line). Bottom: the dock, five round buttons: Works (the plan), Orders, Bench, Projects and
   Menu (the works office). The page and the style are in 0_head.html; here: what they show, how they fold, the pictures, the pages of
   the office, the plaque for a new furnace and for the money made while away, and the title card. */
let RAILQ=null;try{RAILQ=matchMedia('(orientation:landscape) and (min-width:560px)')}catch(e){}
const LSG=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
/* ---------- the room the parts take: read from the page twice a second (update) and at once when something opens or folds ---------- */
const HV={};
function hudVar(k,v){if(HV[k]===v)return;HV[k]=v;try{stage.style.setProperty(k,v)}catch(e){}}
function hudBands(){HUDM.t=T;try{const s=stage.getBoundingClientRect(),R=i=>$(i).getBoundingClientRect(),g=R('goal'),p=R('plate'),d=R('dock'),rail=!!(RAILQ&&RAILQ.matches);
  if(!(p.height>0))return;const fold=$('goal').classList.contains('fold'),low=[p,g,R('ord'),R('stat'),R('bxBtn'),R('statx')].reduce((m,r)=>r.height>0?max(m,r.bottom):m,0),ch=ctHudH(),cb=$('craneBtn').hidden?0:R('craneBtn').height;
  HUDM.top=(fold?p.bottom:max(p.bottom,g.bottom))-s.top+10;HUDM.it=low-s.top+10;HUDM.r=rail?s.right-d.left:0;
  const dk=rail?0:s.bottom-d.top;HUDM.bot=dk+8;HUDM.ib=(rail?8:dk+30)+(ch?ch+10:0);if(ch)HUDM.bot=max(HUDM.bot,HUDM.ib);
  HUDM.box=[R('stat'),R('statx'),R('bxBtn'),R('ord'),R('craneBtn')].filter(r=>r.height>0&&r.width>0).map(r=>[r.left-s.left-3,r.top-s.top-3,r.width+6,r.height+6]);if(dk)HUDM.box.push([s.width/2-46,d.top-s.top-28,92,30]);
  hudVar('--cth',ch?ch+10+'px':'0px');hudVar('--lift',(ch?ch+10:0)+(cb?cb+10:0)+'px')}catch(e){}}
/* the office or the order book is open: the ticket and the thermometer make room */
function hudSheet(){stage.classList.toggle('sheet',menu.classList.contains('on')||typeof OB!=='undefined'&&!!OB.open);HUDM.t=-9}
/* ---------- ticket and thermometer ---------- */
function goalFold(on){const g=$('goal');g.classList.toggle('fold',!!on);const b=$('goalFold');b.setAttribute('aria-expanded',on?'false':'true');b.setAttribute('aria-label',on?'Open the job ticket':'Fold the job ticket');LSG('glass.tag',on?'1':'0');HUDM.t=-9}
if(LSG('glass.tag')==='1')goalFold(true);
$('goalFold').addEventListener('click',e=>{e.stopPropagation();initAudio();goalFold(!$('goal').classList.contains('fold'));sfx('tick',260)});
function gaugeOpen(on){$('statx').hidden=!on;$('stat').setAttribute('aria-expanded',on?'true':'false');LSG('glass.gauge',on?'1':'0');HUDM.t=-9}
if(LSG('glass.gauge')==='1')gaugeOpen(true);
$('stat').addEventListener('click',e=>{e.stopPropagation();initAudio();gaugeOpen($('statx').hidden);sfx('tick',200)});
/* ---------- what changes: the year, the tag, the thermometer, the badges ---------- */
const DKB={bn:{open:()=>typeof bnOpen==='function'&&bnOpen,on:()=>typeof bnOn==='function'&&bnOn(),n:()=>typeof bnBadge==='function'?bnBadge():0,no:'The bench is not open yet'},
 gp:{open:()=>typeof gpOpen==='function'&&gpOpen,on:()=>typeof gpOn==='function'&&gpOn(),n:()=>typeof gpBadge==='function'?gpBadge():0,no:'No great project yet'}};
let _hdT=-9,_hdM='',_hdP='';
{const H0=hud;hud=function(live){H0(live);if(live&&T-_hdT<.25&&T>=_hdT)return;_hdT=T;try{
  setT('yr',''+year());const c=Math.round(gT(F.temp)/5)*5,k=clamp((c-500)/1100,.04,1).toFixed(2);setT('tht',c+'°');if(lastHud.thk!==k){lastHud.thk=k;$('thv').style.transform='scaleY('+k+')'}
  setT('gtag','<small>Next job</small>'+(gCache.p==null?'See':Math.round(clamp(gCache.p,0,1)*100)+' %'),1);
  /* a long furnace name gets smaller letters, never cut */const pv=$('pv'),pk=pv.textContent+cssW;if(_hdP!==pk){_hdP=pk;pv.style.fontSize='';for(let f=13;f>=9.5&&pv.scrollWidth>pv.clientWidth;f-=.5)pv.style.fontSize=f+'px'}
  if(_hdM!==gCache.m){const g=$('goal');if(_hdM&&g.classList.contains('fold')){g.classList.remove('nudge');void g.offsetWidth;g.classList.add('nudge')}_hdM=gCache.m}
  for(const id in DKB){const D=DKB[id],has=!!D.open(),n=has?D.n()|0:0,key=(has?1:0)+':'+n+':'+(D.on()?1:0);if(lastHud['dk'+id]===key)continue;lastHud['dk'+id]=key;const b=$(id+'Btn'),q=$(id+'B');
   b.setAttribute('aria-disabled',has?'false':'true');b.setAttribute('aria-expanded',D.on()?'true':'false');b.classList.toggle('hot',id==='bn'&&n>0);q.hidden=!n;q.textContent=n}}catch(e){}}}
for(const id in DKB)$(id+'Btn').addEventListener('click',e=>{e.stopPropagation();initAudio();if(G.mode!=='play'||G.modal)return;const D=DKB[id],f=D.open();if(!f){toast(D.no);return}
 openMenu(false);if(OB.open)obOpen(false);if(G.mapOn)openMap(false);hideInfo();if(D.on()){(id==='bn'?bnClose:gpClose)()}else id==='bn'?f(null):f();_hdT=-9});

/* ---------- small pictures (SVG): one set of colours for all, light from the upper left ---------- */
try{const d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.setAttribute('aria-hidden','true');
 const L=(id,x,y,...st)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+x+'" y2="'+y+'">'+st.map(([o,c,a])=>'<stop offset="'+o+'" stop-color="'+c+'"'+(a==null?'':' stop-opacity="'+a+'"')+'/>').join('')+'</linearGradient>',
  Q=(id,cx,cy,...st)=>'<radialGradient id="'+id+'" cx="'+cx+'" cy="'+cy+'" r=".75">'+st.map(([o,c,a])=>'<stop offset="'+o+'" stop-color="'+c+'"'+(a==null?'':' stop-opacity="'+a+'"')+'/>').join('')+'</radialGradient>';
 d.innerHTML='<svg width="0" height="0"><defs>'+L('hBrick',.6,1,[0,'#e09a72'],[.5,'#b96a48'],[1,'#7f3f2a'])+L('hIron',.3,1,[0,'#7d9793'],[.5,'#4c6764'],[1,'#2b4142'])+L('hWall',0,1,[0,'#59483b'],[1,'#2f2a28'])+L('hFloor',0,1,[0,'#8a6b4c'],[1,'#4e3b2c'])+
  Q('hGlow',.5,.5,[0,'#ffe9ac'],[.35,'#ffae45',.75],[1,'#ff7a1a',0])+Q('hHot',.4,.35,[0,'#fff8dc'],[.35,'#ffd169'],[.75,'#f08426'],[1,'#c04a14'])+
  L('hTeal',1,.4,[0,'#d9f5ec',.95],[.3,'#7fcfbc',.9],[.75,'#2f8f82',.92],[1,'#1c6a62'])+L('hAmb',1,.4,[0,'#ffeec4'],[.3,'#f0b24a'],[.8,'#b96a17'],[1,'#8a4a0e'])+L('hBlue',1,.4,[0,'#e4f1ff'],[.3,'#7fb2e6'],[.8,'#2f65ad'],[1,'#234b84'])+L('hRose',1,.4,[0,'#ffe9ea'],[.35,'#e2888f'],[1,'#96383f'])+L('hClear',1,.5,[0,'#fff',.95],[.4,'#d5ebe5',.8],[1,'#9cc6bd',.85])+
  L('hWood',0,1,[0,'#c98f58'],[1,'#8a5630'])+L('hPaper',.4,1,[0,'#fffdf3'],[1,'#ecdfbf'])+L('hBrass',.5,1,[0,'#ffeebc'],[.45,'#d9a94e'],[1,'#8a6420'])+L('hDay',0,1,[0,'#b9dcd6'],[1,'#f3ead0'])+L('hNight',0,1,[0,'#14304a'],[.7,'#3c5a72'],[1,'#c98a5a'])+L('hGreen',0,1,[0,'#3b7f78'],[1,'#1c4c4d'])+L('hSkin',.6,1,[0,'#f4c9a4'],[1,'#c98d68'])+'</defs></svg>';stage.appendChild(d)}catch(e){}
const hSvg=(b,al)=>'<svg viewBox="0 0 200 110" preserveAspectRatio="'+(al||'xMidYMax')+' slice">'+b+'</svg>',hE=(x,y,a,b,f,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>',hR=(x,y,w,h,f,r,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(r?' rx="'+r+'"':'')+(o?' opacity="'+o+'"':'')+'/>',hP=(d,f,s,w,x)=>'<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(w||1.5)+'" stroke-linecap="round" stroke-linejoin="round"':'')+(x||'')+'/>';
/* the furnace of the age: a domed brick furnace, a long tank furnace, a steel-clad one, the electric melting hall */
function hudFurnace(e){let s=hR(-60,-40,320,150,'url(#hWall)');
 for(let i=0;i<5;i++)s+=hP('M'+(-20+i*60)+' -40V70','','#231d1a',4,' opacity=".55"')+hP('M'+(-20+i*60)+' 10l60 -34','','#231d1a',3,' opacity=".45"');
 s+=hR(-60,84,320,40,'url(#hFloor)')+hE(100,84,130,64,'url(#hGlow)',.75)+hE(100,97,86,9,'#1c120c',.45);
 const hole=(x,y,w,h)=>hP('M'+(x-w)+' '+(y+h)+'v'+(-h)+'a'+w+' '+w+' 0 0 1 '+2*w+' 0v'+h+'z','#3a1a0e')+hP('M'+(x-w+2.5)+' '+(y+h)+'v'+(-h)+'a'+(w-2.5)+' '+(w-2.5)+' 0 0 1 '+2*(w-2.5)+' 0v'+h+'z','url(#hHot)');
 const bricks=(x,y,w,n)=>{let q='';for(let r=0;r<n;r++){q+=hP('M'+x+' '+(y+r*7)+'h'+w,'','#6b3320',.8,' opacity=".5"');for(let i=0;i<w/14;i++)q+=hP('M'+(x+i*14+(r%2?7:0))+' '+(y+r*7)+'v7','','#6b3320',.7,' opacity=".4"')}return q};
 if(e<=0){s+=hP('M88 34V-40h24V34z','url(#hBrick)')+hR(88,-40,5,74,'#f3b48e',0,.4)+hP('M44 97V70C44 40 70 26 100 26s56 14 56 44v27z','url(#hBrick)','#5a2a1a',1.6)+hP('M52 66C56 46 74 34 96 32','','#ffd9ba',3,' opacity=".55"')+bricks(48,70,104,4)+hP('M42 70h116','','#3b4a4a',4)+hP('M42 69h116','','#93aca6',1.2)+hole(70,80,9,8)+hole(100,79,11,10)+hole(130,80,9,8)}
 else if(e<=3){s+=hP('M150 40V-40h18V40z','url(#hBrick)')+hR(150,-40,4,80,'#f3b48e',0,.4)+hP('M22 97V52q78 -26 156 0v45z','url(#hBrick)','#5a2a1a',1.6)+hP('M28 52q70 -22 140 -3','','#ffd9ba',2.5,' opacity=".55"')+bricks(24,58,152,5)+hR(20,60,160,4,'#46605d',1)+hR(20,60,160,1.4,'#a8c0ba');for(const x of[38,82,118,162])s+=hR(x-3,44,6,53,'url(#hIron)',1);for(const x of[60,100,140])s+=hole(x,80,10,9)}
 else if(e<=7){s+=hP('M34 40V-40h13V40zM54 40V-40h13V40z','url(#hIron)')+hR(16,38,168,59,'url(#hIron)',5)+hR(18,39,164,3,'#c4d6d0',2,.8);for(let x=40;x<180;x+=24)s+=hR(x-12,46,2.5,48,'#2b4142',0,.8);for(const x of[52,76,100,124,148])s+=hR(x-8,58,16,20,'#1d1512',3)+hR(x-6,60,12,16,'url(#hHot)',2);s+=hR(16,86,168,4,'#e3a33c')+hP('M100 38V-40','','#d9a94e',6)+hP('M98 38V-40','','#ffeebc',1.4)}
 else{s+=hR(20,30,160,67,'#e6ece8',10)+hR(20,30,160,34,'#fff',10,.7)+hR(30,46,140,30,'#182a30',7)+hR(33,49,134,24,'url(#hHot)',5)+hR(36,51,128,4,'#fffbe6',2,.8);for(const x of[50,75,100,125,150])s+=hR(x-3,-40,6,76,'url(#hBrass)',2)+hR(x-5,26,10,9,'#2f8f82',2);s+=hR(30,82,140,4,'#2f8f82',2)}
 for(const[x,y,r]of[[30,20,1.4],[168,34,1.1],[60,8,1],[140,6,1.5],[184,62,1.2],[12,58,1]])s+=hE(x,y,r,r,'#ffcf6a',.9);return s}
function hudMan(x,y,k,w,pipe){/* a blower at work: k = scale, w = 0 flat cap, 1 a woman with a tied-up braid and safety glasses */
 let s='<g transform="translate('+x+' '+y+') scale('+k+')">'+hP('M-27 60C-27 26 -16 16 0 16s27 10 27 44z',w?'#d98a3a':'#f1ead8','#3a4a48',1.2)+hP('M-14 60V24q14 7 28 0v36z',w?'#24605c':'#7a4a2c')+hP('M-14 24q14 7 28 0','','#3a2a1c',1.6)+hR(-5,6,10,13,'url(#hSkin)',4)+hE(0,-3,11.5,13,'url(#hSkin)');
 s+=w?hP('M-12 -3C-14 -19 14 -20 12 -3 9 -11 -5 -12 -12 -3z','#6b3a20')+hE(11,-13,5.5,5.5,'#6b3a20')+hP('M-9 -4h18','','#2b4142',1)+hR(-9,-6.5,7.5,5,'#bfe3da',2)+hR(1.5,-6.5,7.5,5,'#bfe3da',2)+hP('M-3 5q3 2 6 0','','#8a3f2a',1.4):hP('M-14 -8c2 -14 26 -15 28 -2 3 0 6 2 6 4 -10 -3 -24 -3 -34 -2z','#54616a')+hP('M-10 -13c4 -5 14 -6 19 -2','','#8c9aa2',1.6)+hP('M-6 3c3 -3 9 -3 12 0 -3 2 -9 2 -12 0z','#5a3a22')+hE(-4,-4,1.3,1.5,'#2a1c14')+hE(5,-4,1.3,1.5,'#2a1c14');
 if(pipe)s+=hP('M6 8L58 34','','#59483b',3.4)+hP('M6 7.300L58 33.300','','#cfd9d2',1.2)+hE(67,38,13,11,'url(#hHot)')+hE(62,34,3.5,2.2,'#fff',.9)+hE(67,38,26,22,'url(#hGlow)',.5)+hP('M-18 40Q-4 34 12 12M22 40q10 -4 14 -16','',w?'#d98a3a':'#e6dcc4',9)+hE(13,12,4.5,4.5,'url(#hSkin)')+hE(36,23,4.5,4.5,'url(#hSkin)');return s+'</g>'}
/* a piece of glassware on a shelf: kind, x, foot y, scale */
function hudWare(k,x,y,s){const W=(d,f,hi)=>hP(d,f,'rgba(20,60,60,.55)',1)+hP(hi,'','#fff',2,' opacity=".85"');let b=hE(0,0,14,2.6,'#1c0c04',.4);
 b+={bottle:()=>W('M-4 -46h8v13c0 5 8 8 8 17v13q0 3 -3 3h-18q-3 0 -3 -3v-13c0 -9 8 -12 8 -17z','url(#hTeal)','M-7.500 -14v9')+hR(-5,-48,10,4,'#2f8f82',1.5),
  vase:()=>W('M-6 -40q6 3 12 0c0 10 -3 12 3 18 8 8 5 22 -4 22h-10c-9 0 -12 -14 -4 -22 6 -6 3 -8 3 -18z','url(#hRose)','M-7 -15q1 -5 4 -7'),
  bowl:()=>W('M-19 -20h38c0 11 -6 17 -13 18l2 2h-16l2 -2c-7 -1 -13 -7 -13 -18z','url(#hAmb)','M-14 -15q1 6 6 9')+hE(0,-20,19,3,'#ffe3a4',.9),
  jar:()=>W('M-11 -30h22v27q0 3 -3 3h-16q-3 0 -3 -3z','url(#hBlue)','M-7 -24v15')+hR(-12,-35,24,6,'url(#hBrass)',2),
  glass:()=>W('M-9 -40h18c1 12 -3 18 -7 19v17l7 3v1h-18v-1l7 -3v-17c-4 -1 -8 -7 -7 -19z','url(#hClear)','M-5 -35q0 6 2 9'),
  ball:()=>W('M0 -30a15 15 0 1 0 .1 0z','url(#hAmb)','M-9 -19q2 -5 6 -6.500'),
  sheet:()=>W('M-17 -42l26 -5v44l-26 3z','url(#hClear)','M-12 -34l8 -1.500M-12 -27l14 -2.500')+hP('M9 -47l3 1.500v43l-3 -.5z','#3f9a8c'),
  plate:()=>W('M-19 -43h32v41h-32z','url(#hTeal)','M-13 -36l10 0M-13 -29h18')+hP('M13 -43l5 2.500v41l-5 -2.500z','#1c6a62')+hP('M-19 -2h32l5 2.500h-32z','#8fd8ca'),
  tough:()=>W('M-20 -36q20 -14 40 0l-3 34h-34z','url(#hClear)','M-13 -31q8 -5 16 -5')+hP('M-14 -12h28','','#2f8f82',1.4),
  fibre:()=>{let q='';for(let i=0;i<6;i++)q+=hP('M-15 '+(-7-i*5)+'q15 7 30 0','',i%2?'#d9f0e8':'#9fd2c4',3.6);return hR(-18,-40,36,5,'url(#hWood)',2)+hR(-13,-36,26,32,'#6fae9f')+q+hR(-18,-5,36,5,'url(#hWood)',2)},
  mat:()=>hP('M-19 -14q0 -10 10 -10h26v24h-26q-10 0 -10 -10z','#f0e7b8','#a8924a',1)+hE(-9,-12,9,11,'#e6d88f')+hP('M-9 -19a7 7 0 1 0 .1 0M-9 -15.500a3.600 3.600 0 1 0 .1 0','','#a8924a',1.2),
  unit:()=>hR(-18,-45,36,44,'#c9d5d2',2)+hR(-15,-42,30,38,'url(#hClear)',1)+hP('M-10 -36l8 -4M-10 -28l18 -9','','#fff',2.200)+hR(-18,-5,36,4,'#6d8583',1),
  screen:()=>hR(-19,-38,38,26,'#1d3438',3)+hR(-17,-36,34,22,'url(#hBlue)',1.5)+hP('M-13 -31l9 -3M-13 -26l18 -7','','#fff',1.800,' opacity=".85"')+hP('M-3 -12h6v8h-6zM-10 -2h20','#4c6764','#4c6764',3),
  cover:()=>W('M-11 -44h17q4 0 4 4v35q0 4 -4 4h-17q-4 0 -4 -4v-35q0 -4 4 -4z','url(#hBlue)','M-10 -37l10 -3M-10 -29l14 -5')+hE(-2,-6,2,2,'#e4f1ff'),
  sand:()=>hP('M-20 0C-14 -4 -10 -24 0 -24s14 20 20 24z','#efe0b4','#b89a5a',1)+hP('M-9 -12q4 -8 8 -9','','#fffbe8',2.200)}[k]();
 return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+b+'</g>'}
const hShelf=y=>hR(-60,y,320,6,'url(#hWood)')+hR(-60,y,320,1.4,'#f3c793')+hR(-60,y+6,320,6,'#2a1408',0,.4);
const HUDART={pads:()=>hudFurnace(era()),
 staff:()=>hR(-60,-40,320,160,'url(#hGreen)')+hR(-60,70,320,50,'#123a3b',0,.55)+hE(140,60,70,60,'url(#hGlow)',.45)+hudMan(52,48,.92,era()>=5?1:0)+hudMan(98,42,1.08,0,1),
 prod:()=>hR(-60,-40,320,160,'url(#hDay)')+hP('M-60 74C0 58 60 70 110 62s100 -4 150 4v50h-320z','#a9b98a')+hR(-60,88,320,30,'#b99a6a')+hE(92,95,74,6,'#3a2a16',.35)+hudWare('bottle',52,62,.8)+hudWare('jar',72,62,.9)+hudWare('bottle',92,62,.8)+hudWare('sheet',118,62,.9)+hR(28,56,112,26,'url(#hWood)',2)+hP('M30 64h108M30 73h108M58 56v26M86 56v26M114 56v26','','#6b4022',1.4)+hP('M140 78l34 -12','','#6b4022',4)+[48,120].map(x=>hE(x,86,12,12,'#6b4022')+hE(x,86,8.500,8.500,'#c98f58')+hP('M'+(x-9)+' 86h18M'+x+' 77v18','','#6b4022',2)+hE(x,86,2.500,2.500,'#ffeebc')).join(''),
 stat:()=>hR(-60,-40,320,160,'#6b4a30')+hR(-60,-40,320,160,'url(#hWood)',0,.45)+hE(102,95,84,9,'#1c0c04',.4)+hP('M22 90l10 -62q36 -9 68 4 34 -13 68 -4l10 62q-42 -9 -78 3 -38 -12 -78 -3z','#1d5f5c')+hP('M28 86l9 -60q34 -8 63 5v60q-34 -12 -72 -5z','url(#hPaper)')+hP('M172 86l-9 -60q-34 -8 -63 5v60q34 -12 72 -5z','url(#hPaper)')+[0,1,2,3].map(i=>hP('M'+(43-i*1.500)+' '+(39+i*10)+'q24 -5 48 3','','#2f5f94',1.300,' opacity=".65"')).join('')+hP('M110 78V'+66+'M121 75V56M132 73V60M143 72V46M154 72V36','','#d9701c',6)+hP('M107 60l14 -10 11 4 11 -14 12 -9','','#1f7a72',2.200)+hP('M176 22C160 40 150 58 146 72c12 -10 28 -26 30 -50z','#fdf9ec','#a8936a',1)+hP('M146 72l-3 7','','#2a2a2a',2),
 coll:()=>hR(-60,-40,320,160,'#6b4022')+hR(-60,-40,320,160,'#1c0c04',0,.35)+hShelf(44)+hShelf(99)+hudWare('ball',20,44,.9)+hudWare('jar',56,44,.95)+hudWare('vase',94,44,.98)+hudWare('bowl',134,44,.9)+hudWare('glass',174,44,.9)+hudWare('bottle',28,99,1)+hudWare('bowl',72,99,1.05)+hudWare('glass',112,99,1.05)+hudWare('bottle',146,99,.95)+hudWare('vase',180,99,1.05),
 set:()=>hR(-60,-40,320,160,'url(#hGreen)')+hP('M-60 82H60q14 0 14 -14V-40M260 88H146q-14 0 -14 -14V-40','','#8a6420',12)+hP('M-60 79H60q11 0 11 -11V-40M260 85H146q-11 0 -11 -11V-40','','#ffe3a0',2.600)+hE(75,60,33,33,'#123a3b',.45)+hE(72,56,32,32,'url(#hBrass)')+hE(72,56,26,26,'url(#hPaper)')+[0,1,2,3,4,5,6].map(i=>{const a=(-210+i*40)*Math.PI/180;return hP('M'+(72+20*Math.cos(a)).toFixed(1)+' '+(56+20*Math.sin(a)).toFixed(1)+'L'+(72+24*Math.cos(a)).toFixed(1)+' '+(56+24*Math.sin(a)).toFixed(1),'',i>4?'#b8402c':'#1f3236',2)}).join('')+hP('M72 56l13 -14','','#b8402c',3)+hE(72,56,3.500,3.500,'#1f3236')+hE(136,58,22,22,'none')+hP('M136 36a22 22 0 1 0 .1 0M136 37v42M115 58h42','','#8c2c1c',6)+hP('M118 50a20 20 0 0 1 13 -12','','#f0a08a',2.400)+hE(136,58,6,6,'url(#hBrass)'),
 help:()=>hR(-60,-40,320,160,'#24484a')+hE(76,34,88,74,'url(#hGlow)',.62)+hR(-60,88,320,30,'url(#hWood)')+hE(80,91,30,4,'#1c0c04',.4)+hP('M60 91q0 -9 13 -11h12q13 2 13 11z','url(#hBrass)')+hR(74,66,10,16,'url(#hBrass)',2)+hP('M64 68c-9 -14 -3 -24 5 -31V20h20v17c8 7 14 17 5 31z','url(#hClear)','#5a8a82',1)+hP('M79 64c-8 -7 -3 -14 0 -21 3 7 8 14 0 21z','url(#hHot)')+hP('M70 32q-7 9 -5 20','','#fff',2.200)+hP('M112 88l8 -40q18 -4 32 3 16 -7 32 -3l6 40q-20 -5 -38 2 -20 -7 -40 -2z','url(#hPaper)','#8a6a34',1.4)+hP('M152 51v39','','#8a6a34',1.200)+hP('M124 60q12 -3 22 1M122 70q12 -3 24 1M121 79q12 -3 25 1','','#8a7a5a',1.4)+'<text x="170" y="80" font-family="Georgia,serif" font-weight="700" font-size="30" text-anchor="middle" fill="#1f7a72">?</text>',
 inc:()=>hR(-60,-40,320,160,'url(#hGreen)')+hE(100,56,70,60,'url(#hGlow)',.6)+hP('M76 14h48M76 98h48','','#8a6420',8)+hP('M76 12.500h48M76 96.500h48','','#ffe3a0',2)+hP('M80 18h40c0 20 -13 27 -16 38 3 11 16 18 16 38h-40c0 -20 13 -27 16 -38 -3 -11 -16 -18 -16 -38z','url(#hClear)','#2f7a72',1.6)+hP('M86 34h28c-3 9 -11 15 -13 22h-2c-2 -7 -10 -13 -13 -22z','url(#hHot)')+hP('M84 92c1 -12 10 -16 16 -16s15 4 16 16z','url(#hHot)')+hP('M100 56v20','','#ffb347',2)+'<text x="146" y="68" font-family="Georgia,serif" font-weight="700" font-size="34" text-anchor="middle" fill="#fff3d2">2×</text>',
 /* the first page: a bubble of glass on the pipe over the pot furnace */
 start:()=>hudFurnace(0)+hP('M260 -28L118 40','','#4a3a2c',5)+hP('M260 -29.500L118 38.500','','#e3ddc8',1.6)+hE(104,50,44,40,'url(#hGlow)',.8)+hE(104,50,24,22,'url(#hHot)')+hP('M88 45q3 -11 14 -14','','#fff',3.200)+hE(114,64,7,3,'#fff3c4',.8),
 /* the works at night, all the windows lit */
 night:()=>{let s=hR(-60,-40,320,160,'url(#hNight)');for(let i=0;i<22;i++)s+=hE((i*47)%300-40,(i*29)%62-30,i%3?.9:1.4,i%3?.9:1.4,'#fff6d8',.8);s+=hE(158,18,12,12,'#fff3c9')+hE(153,15,11,11,'#1d3a55',.9)+hP('M-60 80C-20 66 30 74 70 70s120 2 190 -6v50h-320z','#1f3b3c');
  const smoke=(x,y)=>hE(x+4,y-8,7,5,'#c9d2d0',.35)+hE(x+13,y-18,10,7,'#c9d2d0',.25)+hE(x+27,y-28,13,8,'#c9d2d0',.16);
  s+=smoke(62,14)+smoke(128,24)+hP('M56 86L58 16h9l2 70zM122 86l2 -60h8l2 60z','#5a3428')+hP('M56 86L58 16h3v70z','#94604a')+hP('M14 92V58l24 -13v13l24 -13v13l24 -13v13l24 -13v13l24 -13v13h34v34z','#16282b')+hE(90,80,86,26,'url(#hGlow)',.55);for(let i=0;i<9;i++)s+=hR(22+i*16,70,9,13,'#ffcf6a',1.5)+hP('M'+(26.5+i*16)+' 70v13','','#8a4a14',1);return s+hR(-60,92,320,30,'#132123')+hE(90,94,90,6,'#ffb347',.35)}};
const hudArt=(k,al)=>{try{return hSvg(HUDART[k](),al)}catch(e){return''}};

/* ---------- the works office: pictures on the cards and the pages that are filled when they open ---------- */
let _hoE=-1;
function hudPage(t){try{if(t==='home'){if(_hoE!==era()){_hoE=era();for(const b of qa('.mtabs button'))b.querySelector('.pic').innerHTML=hudArt(b.dataset.tab)}}
  else if(t==='pads')hwBook();else if(t==='staff')hwBook('crew');else if(t==='coll')hudCab()}catch(e){}}
/* the figures as lines in a ledger: every 'name: <b>value</b>' on its own line */
{const X0=syncMenu;syncMenu=function(...a){const r=X0(...a);try{const e=$('stats'),h=e.innerHTML;if(h&&h.indexOf('class="lg"')<0){const L=h.split(/<br\s*\/?>| · (?=[^<·]*: ?<b>)/).map(x=>{const i=x.indexOf(': <b>');return i<0?'<div class="lg"><span>'+x+'</span></div>':'<div class="lg"><span>'+x.slice(0,i)+'</span><span>'+x.slice(i+2)+'</span></div>'});e.innerHTML=L.join('')}}catch(e){}return r}}
/* the glass cabinet: one piece of everything the works has made so far; what is still to come is a faint outline without a name */
const HWARE={pig:'sand',ingot:'bottle',billet:'sheet',rebar:'plate',tcore:'tough',coil:'fibre',mesh:'mat',bent:'unit',ebar:'screen',cage:'cover'};
function hudCab(){const pd=S.st.prod||{},L=PRK.map(k=>({k,n:pd[k]||0})),rail=!!(RAILQ&&RAILQ.matches),per=rail?6:3;let kn=[];
 /* master pieces from the bench that stand in the great projects (5u_projects.js) */
 try{if(typeof GPL!=='undefined'&&S.gp)for(const p of GPL){const s=S.gp[p.id];if(s&&s.s>0)kn.push({t:p.n,d:s.s>=5?'Finished':s.s+' of 5 stages'})}}catch(e){}
 const C=L.sort((a,b)=>(b.n>0)-(a.n>0)).map(o=>'<div class="gl'+(o.n>0?'':' no')+'"><svg viewBox="-24 -52 48 55" aria-hidden="true">'+hudWare(HWARE[o.k]||'bottle',0,0,1)+'</svg><span>'+(o.n>0?t_(PR[o.k].n).replace(/\u00AD/g,'')+'<small>'+fmt(o.n)+' made</small>':'<small>Still to come</small>')+'</span></div>');
 let h='';for(let i=0;i<C.length;i+=per)h+='<div class="sh">'+C.slice(i,i+per).join('')+'</div>';$('cab').innerHTML=h;
 let y='';for(let i=0;i<=era();i++)y+='<div'+(i===era()?' class="now"':'')+'><i>'+ERA[i].yr+'</i>'+t_(ERA[i].n)+'</div>';$('yrs').innerHTML=y+(kn.length?kn.map(p=>'<div><i>'+p.d+'</i>'+p.t+'</div>').join(''):'')}

/* ---------- cards ---------- */
/* the big question / message card: a picture only on the first page and on the money made while away */
{const X0=showModal;showModal=function(...a){$('modal').classList.remove('away');$('mdArt').classList.remove('on');return X0(...a)}}
function hudModalArt(k){const e=$('mdArt');e.innerHTML=hudArt(k,'xMidYMid');e.classList.add('on')}
{const X0=showStart;showStart=function(){X0();hudModalArt('start')}}
function hudAwayModal(){$('modal').classList.add('away');hudModalArt('night');$('mdNo').textContent='No, thanks'}
/* the plaque for a new furnace: its picture and the year in big figures */
{const X0=eraCard;eraCard=function(...a){$('eracard').classList.remove('away');X0(...a);$('ecN').textContent=E_().yr;$('ecS').innerHTML=hudArt('pads')}}
/* the same plaque for the money made while away (ten minutes or more): it does not stop the game, any touch closes it */
function awayCard(add,sec){if(!(sec>=OFF_MIN)||G.modal||ecT>0||kitAds()||!S.introSeen)return false;const h=floor(sec/3600),m=floor(sec%3600/60),e=$('eracard');
 $('ecS').innerHTML=hudArt('night','xMidYMid');$('ecN').textContent='';$('ecY').textContent='While you were away';$('ecT').textContent='+'+kr(add);$('ecP').textContent='The night shift kept the furnace hot for '+(h?h+' h ':'')+(m||!h?m+' min':'')+'.';
 $('ecQ').textContent=sec>offCap()+60?'It is paid for up to '+Math.round(offCap()/3600)+' hours.':'';$('ecD').textContent='Tap to carry on.';e.classList.add('away','on');ecT=12;tOn=0;$('toast').classList.remove('on');return true}

/* ---------- the title card: a gather on the pipe that is blown up to a bubble ---------- */
function drawTitle(t){const W=cssW,H=cssH,cx=W/2,cy=H/2,a=clamp(t/.3,0,1)*(1-clamp((t-1.3)/.3,0,1)),fs=min(58,W*.142,H*.15),R=min(W*.2,H*.13)*(RM?1:.55+.45*ease(clamp(t/1.1,0,1))),by=cy-fs*1.1-min(W*.2,H*.13)*.6;
 let q=ctx.createLinearGradient(0,0,W*.35,H);q.addColorStop(0,'#1d5456');q.addColorStop(.55,'#113439');q.addColorStop(1,'#0a2226');ctx.globalAlpha=1;ctx.fillStyle=q;ctx.fillRect(0,0,W,H);ctx.globalAlpha=a;
 q=ctx.createRadialGradient(cx,by,R*.3,cx,by,R*4.200);q.addColorStop(0,'rgba(255,176,80,.6)');q.addColorStop(.4,'rgba(255,130,40,.2)');q.addColorStop(1,'rgba(255,130,40,0)');ctx.fillStyle=q;ctx.fillRect(0,0,W,H);
 /* the blowpipe */ctx.lineCap='round';for(const[w,c,d]of[[9,'#33281e',0],[6.500,'#9b8d70',0],[2,'#f3ead2',-1.600]]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(cx+R*.62,by-R*.62+d);ctx.lineTo(cx+R*.62+W,by-R*.62-W*.72+d);ctx.stroke()}ctx.lineCap='butt';
 /* the bubble: hot at the rim, clear in the middle, light from the upper left */
 q=ctx.createRadialGradient(cx-R*.18,by-R*.2,R*.1,cx,by,R);q.addColorStop(0,'rgba(255,248,214,.92)');q.addColorStop(.5,'rgba(255,205,110,.9)');q.addColorStop(.82,'#f08a2a');q.addColorStop(1,'#b8420f');ctx.fillStyle=q;circ(cx,by,R);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=R*.1;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,by,R*.76,PI*1.080,PI*1.420);ctx.stroke();ctx.lineCap='butt';ctx.fillStyle='rgba(255,240,190,.7)';ctx.beginPath();ctx.ellipse(cx+R*.32,by+R*.62,R*.34,R*.13,-.45,0,TAU);ctx.fill();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 ${fs}px Georgia,serif`;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText('Molten Glass',cx+1.500,cy+fs*.32+3);ctx.fillStyle='#fdf4dc';ctx.fillText('Molten Glass',cx,cy+fs*.32);
 ctx.fillStyle='#cfa85a';ctx.fillRect(cx-fs*1.300,cy+fs*1.050,fs*2.600,2);ctx.font=`italic 400 ${max(15,fs*.34)}px Georgia,serif`;ctx.fillStyle='#bfe3da';ctx.fillText('A glassworks through the ages',cx,cy+fs*1.500);txt('© 2026 Studio.grane',cx,H-30,11,'#9cc0b9',500);ctx.globalAlpha=1}
