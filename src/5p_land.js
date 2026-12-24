/* ================= 5p_land – the land round the works: paving, meadow, water, roads, houses and what grows =================
   Visual only, except glSolids() (ponds, houses, turbines), which rebuildSolids() in 3_sim adds to the obstacles.
   glSync() works out, from what is built now, the paved ground LND.R (halls and yards with a margin, and the lanes between them), its edge
   LND.E and the things that stand on the land LND.D. Everything is painted per rectangle (glLand, glPave, glUp), so the floor cells (5q) can
   ask for any piece of the land, also far outside the world; nothing is ever empty.
   What grows is drawn upright with gup() (the floor is painted square and slanted afterwards). glScat() finds the trees of a piece from
   its place alone, so nothing is stored. glOcc() draws the tree, wall or house again in front of somebody who walks behind it. */
var GLOK;/* set at the end of the file: the first obstacles are made while the later files are still loading */
const LND={key:'',R:[],E:[],D:[],Z:[],t:0};
const gup=(f,x,fn)=>{f.save();f.transform(1,-VSL,0,1,0,VSL*x);fn(f);f.restore()};
const glN=(x,y,s)=>gnoise(x/s*5,y/s*5);/* smooth noise 0…1, s = size of a patch */
/* ---------- the shore ---------- */
const glSX=y=>y<QY+120?QX:QX+min(1,(y-QY-120)/160)*(16+62*glN(y,3,230))+(y>WHMAX?(y-WHMAX)*.12+120*glN(y,9,700):0);
const glSY=x=>x<=WW?QY:QY-min(1,(x-WW)/180)*(14+74*glN(x,5,280))-(x>5400?90*glN(x,8,900):0);
const glSea=(x,y,m)=>{m=m||0;return x>glSX(y)-m&&y>glSY(x)-m};
const GLC=(()=>{let o=null;return()=>{if(o)return o;const w=[],e=[];for(let y=12000;y>=QY+120;y-=y>4400?120:36)w.push([glSX(y),y]);w.push([QX,QY+110],[QX,QY]);for(let x=WW;x<=14000;x+=x<5200?44:160)e.push([x,glSY(x)]);return o=w.concat(e)}})();
function glShore(f){const P=GLC();f.beginPath();f.moveTo(P[0][0],6e4);for(const p of P)f.lineTo(p[0],p[1]);f.lineTo(6e4,P[P.length-1][1]);f.lineTo(6e4,6e4);f.closePath()}
const GLW=[['#3f6a70','#31565f'],['#44798a','#34636f'],['#4490a4','#35788e'],['#58adbd','#4295aa']];
function lfWater(f,X0,Y0,X1,Y1){const t=wgTier(),W=GLW[t];if(X1<QX-140||Y1<1700)return;const b=f.createLinearGradient(QX,0,QX+1500,0);b.addColorStop(0,W[0]);b.addColorStop(1,W[1]);
 f.lineJoin='round';glShore(f);f.strokeStyle=['#a08f66','#a99a78','#d3c9a4','#e6dfc2'][t];f.lineWidth=26;f.stroke();f.strokeStyle=['#7d6f4c','#85785a','#b3a986','#cdc6a8'][t];f.lineWidth=9;f.stroke();
 f.save();glShore(f);f.clip();f.fillStyle=b;f.fillRect(X0,Y0,X1-X0,Y1-Y0);for(const[w,a]of[[190,.07],[100,.1],[44,.16]]){f.strokeStyle=`rgba(196,236,222,${a})`;f.lineWidth=w;f.stroke()}glShore(f);f.strokeStyle='rgba(244,255,250,.5)';f.lineWidth=5;f.stroke();
 for(let j=floor(Y0/70);j<=floor(Y1/70);j++)for(let i=floor(X0/90)-1;i<=floor(X1/90);i++){const h=hsh(i*17.3+j*5.7);if(h>.62)continue;const x=i*90+hsh(i*3.1+j*9.7)*80,y=j*70+hsh(i*7.9+j*2.3)*60,s=12+h*34;f.strokeStyle=`rgba(226,248,246,${.1+h*.22})`;f.lineWidth=1.8;f.beginPath();f.moveTo(x,y);f.quadraticCurveTo(x+s/2,y-4,x+s,y);f.stroke()}
 f.restore();f.lineJoin='miter'}

/* ---------- what is paved ---------- */
const glIn=(r,x,y,m)=>x>r[0]-m&&x<r[2]+m&&y>r[1]-m&&y<r[3]+m;
const glPav=(x,y,m)=>{m=m||0;for(const r of LND.R)if(glIn(r,x,y,m))return true;return false};
const GLRD={x0:1862,x1:1934};/* the works' road, from the public road in the north to the first despatch */
function glSync(){try{flowSync()}catch(e){}const t=wgTier(),st=ZONES.map(z=>!zoneShown(z)?0:zoneClr(z)?3:zoneBuilt(z)&&!zoneBare(z)||z.rj||z.mbu&&mbOn(z.mbu)?2:1),key=t+'|'+era()+'|'+WXL+'|'+WH+'|'+st.join('')+'|'+FLOW.key;if(LND.key===key)return false;LND.key=key;LND.t=t;
 const R=LND.R=[],L=(x0,y0,x1,y1,r)=>R.push([min(x0,x1),min(y0,y1),max(x0,x1),max(y0,y1),r||16]);
 LND.Z=ZONES.filter((z,i)=>st[i]);LND.X=[];/* the workshop's plot, while it is not in ZONES (5t_bench) */try{if(!ZN.bench&&bnZoneOn()){LND.X.push(BNZ);L(BNZ.x0-26,BNZ.y0-26,BNZ.x1+34,BNZ.y1+30,18)}}catch(e){}
 ZONES.forEach((z,i)=>{if(st[i]!==2)return;const m=k=>(WGYARD[z.id]?26:30)+floor(hsh(z.x0*.13+z.y1*.7+k*3.3)*4)*9;L(max(WXL-20,z.x0-m(0)),max(-6,z.y0-m(1)),z.x1+m(2),z.id==='utlast'?QY:z.y1+m(3),22)});
 /* lanes under the way of the glass and the batch, the roads, and short links between neighbours */
 const way=(p,w)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=Math.abs(a[0]-b[0]),dy=Math.abs(a[1]-b[1]);if(dx<3||dy<3)L(min(a[0],b[0])-w,min(a[1],b[1])-w,max(a[0],b[0])+w,max(a[1],b[1])+w,12);else{const n=Math.ceil(hyp(dx,dy)/40);for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),y=lerp(a[1],b[1],k/n);if(!glPav(x,y,-8))L(x-w,y-w,x+w,y+w,w)}}}};
 for(const f of FLOW.paths)way(f.p,34);if(era()!==5&&era()!==6)way(TL.A,38);
 L(GLRD.x0-16,-70,GLRD.x1+16,330,8);if(st[ZONES.indexOf(ZN.salg1)]===2)L(1776,900,2024,1112,22);/* the wagon and the lorry turn south of the bay */
 for(let i=0,n=R.length;i<n;i++)for(let j=0;j<n;j++){const a=R[i],b=R[j],g=b[0]-a[2],y0=max(a[1],b[1]),y1=min(a[3],b[3]);if(g>0&&g<90&&y1-y0>90)L(a[2]-24,y0+14,b[0]+24,y1-14,10);const h=b[1]-a[3],x0=max(a[0],b[0]),x1=min(a[2],b[2]);if(h>0&&h<90&&x1-x0>90)L(x0+14,a[3]-24,x1-14,b[1]+24,10)}
 /* the outer edge as points with their outward direction */
 const E=LND.E=[];for(const r of R){const P=(x,y,a,b)=>{let c=0;for(const q of R)if(q!==r&&glIn(q,x+a*2,y+b*2,0)){c=1;break}if(!c)E.push([x,y,a,b])},k=r[4]*.4;for(let x=r[0]+k;x<=r[2]-k;x+=15){P(x,r[1],0,-1);P(x,r[3],0,1)}for(let y=r[1]+k;y<=r[3]-k;y+=15){P(r[0],y,-1,0);P(r[2],y,1,0)}}
 /* planted beds along the edge of the late yards: [x, y, along x?, kind] */
 LND.B=[];if(t>1)try{const K=clrKO();for(const e of E){const[x,y,a,b]=e,X=x-a*13,Y=y-b*13,h=b?34:7,v=b?7:34;if(hsh(x*.37+y*.61)>.5)continue;if(![[-h,-v],[h,-v],[h,v],[-h,v]].every(q=>glPav(X+q[0],Y+q[1],-1))||LND.Z.concat(LND.X).some(z=>X+h>z.x0-3&&X-h<z.x1+3&&Y+v>z.y0-3&&Y-v<z.y1+3))continue;if(X>GLRD.x0-50&&X<GLRD.x1+50&&Y<340||LND.B.some(q=>hyp(q[0]-X,q[1]-Y)<104)||!lfFree(K,X,Y,30,20))continue;LND.B.push([X,Y,b?1:0,LND.B.length])}}catch(e){LND.key=''}
 glPlan(t);return true}
/* ---------- what stands on the land: {y, b:[x0,y0,x1,y1] on the floor picture, f(q), s:[obstacles], k:[x0,y0,x1,y1] ground nothing grows on} ---------- */
function glFree(x0,y0,x1,y1){for(const r of LND.R)if(x0<r[2]&&x1>r[0]&&y0<r[3]&&y1>r[1])return false;for(const z of LND.Z.concat(LND.X||[]))if(x0<z.x1+14&&x1>z.x0-14&&y0<z.y1+14&&y1>z.y0-14)return false;for(const d of LND.D)if(d.k&&x0<d.k[2]&&x1>d.k[0]&&y0<d.k[3]&&y1>d.k[1])return false;return true}
function glPlan(t){const D=LND.D=[],e=era(),west=WXL===WX0,H_=t<2;
 const add=(k,y,b,f,s,must)=>{if(!must&&!glFree(...k))return 0;D.push({k,y,b:b||[k[0]-30,k[1]-90,k[2]+60,k[3]+20],f,s:s||[]});return 1};
 /* a flat piece of ground first (y −1e6), then what stands on it */const flat=(k,f,s,must)=>add(k,-1e6+k[1],[k[0]-20,k[1]-30,k[2]+20,k[3]+20],f,s,must);
 /* the gate */add([1954,20,2012,112],100,[1950,0,2030,112],q=>glLodge(q,1960,100,46,t),[{x:1958,y:66,w:50,h:38}]);
 add([1850,0,1948,14],14,[1840,-50,1960,30],q=>glGate(q,1852,1944,12,t),0,1);
 if(t===1||t===2)add([1956,130,2010,290],-1e5,0,q=>glCycles(q,1962,140,42,t===1?6:4,t));
 /* the east: workers' terraces and allotments, later houses, a car park */
 const X=2986;if(H_){for(const[y,x,n]of[[196,X,5],[196,X+330,4],[430,X,5],[430,X+330,4],[664,X+110,6]]){const w=n*56;add([x-10,y-62,x+w+10,y+66],y,[x-12,y-92,x+w+70,y+70],q=>glRow(q,x,y,n,t),[{x,y:y-24,w,h:24}])}
  for(let j=0;j<2;j++)for(let i=0;i<7;i++){const x=X+i*80,y=790+j*150;flat([x,y,x+70,y+130],q=>glAllot(q,x,y,70,130,i*3+j,t))}}
 else{for(let i=0;i<4;i++){const x=X+i*146,y=214+(i&1)*16;add([x-8,y-74,x+118,y+60],y,[x-10,y-100,x+150,y+64],q=>glVilla(q,x,y,t,i),[{x,y:y-26,w:84,h:26}])}
  for(let i=0;i<4;i++){const x=X+20+i*146,y=450+(i&1)*12;add([x-8,y-74,x+118,y+60],y,[x-10,y-100,x+150,y+64],q=>glVilla(q,x,y,t,i+4),[{x,y:y-26,w:84,h:26}])}
  flat([X-10,620,X+570,1010],q=>glPark(q,X,630,560,370,t));if(t===2)add([X,1040,X+150,1120],1090,0,q=>glCycles(q,X+6,1056,140,1,t))}
 /* the west */
 if(!west)flat([-262,520,-34,760],q=>glPond(q,-150,640,94,54,t,1),[{x:-196,y:640,r:40},{x:-150,y:640,r:47},{x:-104,y:640,r:40}]);
 else{flat([-900,1470,-420,1690],q=>{glStream(q,t);glPond(q,-600,1566,150,74,t,2)},[{x:-700,y:1566,r:48},{x:-640,y:1566,r:66},{x:-560,y:1566,r:66},{x:-500,y:1566,r:48},{x:-900,y:1586,w:200,h:36}]);
  add([-880,2480,-320,2900],-1e5,0,q=>glOrchard(q,-850,2530,8,6,t));
  if(t===3){flat([-870,1190,-330,1440],q=>glSolar(q,-850,1230,500,190));flat([-870,3420,-330,3700],q=>glSolar(q,-850,3460,500,220));add([-870,3760,-330,4000],3960,[-880,3700,-300,4000],q=>glGlass(q,-850,3950,3,t),[{x:-850,y:3850,w:500,h:100}])}}
 /* the sand pit west of the batch house; when the works makes no batch here any more it is a bathing lake */
 {const px=-560,py=2150;flat([px-210,py-140,px+190,py+130],q=>t<2?glPit(q,px,py,180,108,t):glPond(q,px,py,170,96,t,3),west?[{x:px-100,y:py,r:66},{x:px,y:py,r:92},{x:px+94,y:py,r:62}]:0)}
 /* the south: hay, a football pitch, the slipway */
 if(t===0)for(const[x,y]of[[1190,2210],[1330,2300],[1560,2240],[1420,2160],[760,2330]])add([x-30,y-26,x+30,y+20],y,[x-40,y-60,x+60,y+24],q=>glHay(q,x,y),[{x,y:y-4,r:20}]);
 if(t===1)flat([1090,1830,1580,2100],q=>glPitch(q,1110,1850,450,230));
 if(t===2)flat([-230,2300,240,2560],q=>glPitch(q,-210,2320,430,220));
 for(const y of[2560,3060,3860]){if(y<WH+300&&add([QX-150,y-60,QX+40,y+70],-1e5+y,[QX-160,y-90,QX+230,y+90],q=>glSlip(q,QX-30,y,t)))break}
 /* wind turbines (tower here, blades in glLive) */
 LND.W=[];if(e>=7)for(const[x,y,s]of[[4050,380,1],[4420,980,1.05],[3980,-760,.95],[-1420,900,1],[-1560,2300,1.05],[-1300,3500,1]].concat(e>=8&&west?[[-420,2380,.9],[-760,3180,.95],[1880,3800,1],[1130,2740,.9]]:[]))if(add([x-34,y-30,x+34,y+30],y,[x-40,y-260*s,x+60,y+30],q=>glMast(q,x,y,s),[{x,y,r:15}]))LND.W.push([x,y,s]);
 D.sort((a,b)=>a.y-b.y)}
/* the obstacles of the land (3_sim rebuildSolids) */
function glSolids(){if(!GLOK)return[];try{glSync();const o=[];for(const d of LND.D)for(const s of d.s)o.push(s);return o}catch(e){console.error('land',e);return[]}}

/* ---------- things ---------- */
const GLRF=['#6a5e54','#6d5b50','#8a5a48','#7f949b'];
function glLodge(q,x,y,w,t){lfHouse(q,x,y,w,30,['#a87358','#a87058','#f0ebdf','#f4f8f6'][t],['#5c5650','#55504a','#66757a','#7f949b'][t],t,1);q.fillStyle=t<2?'#f3e2b0':'#dff2ee';q.fillRect(x+5,y-20,w*.36,9);q.fillStyle='#2b3a3a';q.fillRect(x+5+w*.18,y-20,1,9)}
/* the gate: two pillars, open leaves, an arch with the name of the place */
function glGate(q,x0,x1,y,t){const c=['#9a6048','#96584a','#eceee7','#f6fbfa'][t],m=['#33302b','#2f4a43','#5d8f86','#9fc8c2'][t];for(const x of[x0-7,x1-7]){q.fillStyle='rgba(16,16,8,.28)';q.beginPath();q.ellipse(x+18,y+4,20,6,0,0,TAU);q.fill();lkBox(q,x,y-6,14,12,58,c,{r:1.5,top:['#c9a184','#cba58a','#fff','#fff'][t]});if(t<3)gup(q,x+7,f=>lkBallT(f,x+7,y-2,70,6,['#c9b79a','#d9cdb4','#fff'][t]||'#fff'))}
 q.strokeStyle=m;q.lineWidth=2.6;const h=62*OK;q.beginPath();q.moveTo(x0+6,y-h);q.quadraticCurveTo((x0+x1)/2,y-h-30,x1-6,y-h);q.stroke();q.lineWidth=1.4;q.beginPath();q.moveTo(x0+6,y-h+9);q.quadraticCurveTo((x0+x1)/2,y-h-20,x1-6,y-h+9);q.stroke();
 q.fillStyle=t<2?'#f0dfae':'#1f7a72';q.font=`800 9px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillText('GLASSWORKS',(x0+x1)/2,y-h-14)}
function glCar(q,x,y,c,t){q.fillStyle='rgba(10,12,10,.28)';lkRR(q,x+2,y-24,24,46,6);q.fill();lkBox(q,x,y-22,22,42,8,c,{r:6});q.fillStyle='#2f4650';lkRR(q,x+3,y-20,16,24,4);q.fill();q.fillStyle=lkL(c,.2);lkRR(q,x+4,y-13,14,13,3);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x+4,y-19,14,2);if(t<3){q.fillStyle='#ffe9a8';q.fillRect(x+2.5,y+12,4,3);q.fillRect(x+15.5,y+12,4,3)}else{q.fillStyle='#dff';q.fillRect(x+3,y+12,16,2)}}
/* a car park: bays, cars, a strip of trees; in the future charging posts under a roof of solar cells */
function glPark(q,x,y,w,h,t){q.fillStyle='rgba(20,24,20,.2)';lkRR(q,x-4,y-2,w+12,h+10,14);q.fill();q.fillStyle=t===2?'#c3c8c0':'#e6ece8';lkRR(q,x-5,y-5,w+10,h+10,14);q.fill();q.fillStyle=t===2?'#8a9290':'#b9c5c3';lkRR(q,x,y,w,h,10);q.fill();const r=seeded(91+t);for(let i=0;i<26;i++)lfSpot(q,x+20+r()*(w-40),y+20+r()*(h-40),30+r()*40,14+r()*20,i&1?'#fff':'#4a5452',.07);
 const C2=t===2?['#d9d6cc','#3f7a86','#b8553a','#e2c24a','#5f7f5a','#8d99a6','#f2f0e8']:['#f4f7f6','#9fd6cc','#dfe6ea','#f0dcae'];q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1.6;
 for(const y0 of[y+14,y+h*.5-58,y+h*.5+10,y+h-62]){for(let i=0;i<=15;i++){const X=x+16+i*35;q.beginPath();q.moveTo(X,y0);q.lineTo(X,y0+50);q.stroke();if(i<15&&r()<(t===2?.72:.5))glCar(q,X+7,y0+28,C2[floor(r()*C2.length)],t)}}
 if(t===3)for(const y0 of[y+20,y+h-70]){for(let a=x+30;a<x+w;a+=130)lkBox(q,a,y0+20,4,4,44,'#e6eeec',{r:1});q.globalAlpha=.9;for(let a=x+18;a<x+w-60;a+=66){lkBox(q,a,y0-4,62,34,3,'#3a78a8',{z:46,r:2,top:'#4a8cc0'});q.strokeStyle='rgba(200,235,255,.6)';q.lineWidth=.8;q.beginPath();for(let k=1;k<4;k++){q.moveTo(a+k*15.5,y0-33);q.lineTo(a+k*15.5,y0+1)}q.stroke()}q.globalAlpha=1}
 for(let i=0;i<5;i++){const X=x+60+i*110;q.fillStyle='#7f9a62';lkRR(q,X-30,y+h*.5-7,60,14,7);q.fill();gup(q,X,f=>glTree(f,X,y+h*.5+3,17,t,i&1))}}
/* bicycles under a low roof */
function glCycles(q,x,y,w,n,t){for(let j=0;j<n;j++){const Y=y+j*24;q.fillStyle='rgba(30,28,20,.22)';lkRR(q,x-2,Y-8,w+6,20,3);q.fill();for(let i=0;i<w/9-1;i++){const X=x+4+i*9;q.strokeStyle=['#22282a','#3a4b46','#5c3a30','#2f5a7a','#9a4a34'][floor(hsh(i*3+j)*4.9)];q.lineWidth=1.2;for(const d of[-1,8]){q.beginPath();q.ellipse(X,Y+d,2,4,0,0,TAU);q.stroke()}q.beginPath();q.moveTo(X,Y-1);q.lineTo(X+1,Y-6);q.lineTo(X,Y+8);q.stroke()}}
 if(n===1){const c=t===2?'#5d8f86':'#9fc8c2';for(const X of[x,x+w-4])lkBox(q,X,y-10,4,4,34,'#e4eae4',{r:1});lkBox(q,x-6,y-14,w+12,16,4,c,{z:36,r:2})}}
/* a terrace: houses side by side, a strip of garden in front of each */
function glRow(q,x,y,n,t){q.fillStyle='rgba(214,196,150,.55)';q.fillRect(x-4,y+56,n*56+8,9);for(let i=0;i<n;i++){const X=x+i*56;q.fillStyle=lkL(LFG[t][0],.1);q.fillRect(X+1,y+4,54,50);glBeds(q,X+3,y+8,50,42,i+floor(y));q.fillStyle='#8a6a48';q.fillRect(X+54.6,y+2,1.5,52);q.fillRect(X,y+53,56,1.8);lfHouse(q,X,y,56,28,['#a9705a','#a2694f','#b07c62'][(i+floor(x))%3],i%5===3?'#6e5b50':'#5c5650',t,i)}
 /* washing on a line */const X=x+20;q.strokeStyle='rgba(240,236,220,.7)';q.lineWidth=.8;q.beginPath();q.moveTo(X,y+20);q.quadraticCurveTo(X+30,y+25,X+60,y+20);q.stroke();['#f4efe2','#c9d6da','#e3c9b0','#f4efe2'].forEach((c,i)=>{q.fillStyle=c;q.fillRect(X+8+i*12,y+22,8,10)})}
function glBeds(q,x,y,w,h,s){for(let j=0;j<h-6;j+=10){q.fillStyle='rgba(74,52,30,.55)';q.fillRect(x,y+j,w,6.4);const k=floor(hsh(j*.7+s)*4);for(let i=3;i<w-2;i+=6.5){if(k===0)lkBallT(q,x+i,y+j+2,0,2.7,'#7c9a52');else if(k===1){q.fillStyle='#6d8a3e';q.fillRect(x+i-.6,y+j-4,1.2,8);q.fillStyle='#a8bd62';q.fillRect(x+i-2,y+j-4,4,2)}else if(k===2){q.fillStyle=['#d9604a','#f0c24a','#f4eee0'][i%3|0]||'#f0c24a';q.fillRect(x+i-1,y+j,2.6,2.6);q.fillStyle='#64803e';q.fillRect(x+i-.4,y+j+2,1,3)}else{q.fillStyle='#8aa552';q.fillRect(x+i-1.6,y+j,3.4,3.4)}}}}
function glAllot(q,x,y,w,h,s,t){q.fillStyle='rgba(196,176,120,.4)';q.fillRect(x-4,y-4,w+8,h+8);q.fillStyle=lkL(LFG[t][0],-.04);q.fillRect(x,y,w,h);glBeds(q,x+4,y+(s%3===0?34:6),w-8,h-(s%3===0?38:12),s);if(s%3===0){lkBox(q,x+6,y+8,26,18,24,['#7d6244','#8a5a44','#5f7466'][s%2+(s>9?1:0)],{r:1,top:'#5c5650'});q.fillStyle='#3a2a1c';q.fillRect(x+14,y+15,7,11)}if(s%4===1)gup(q,x+w-12,f=>glTree(f,x+w-12,y+h-8,11,t,3))}
/* a small house with a garden and a hedge */
function glVilla(q,x,y,t,i){q.fillStyle=lkL(LFG[t][1],.06);lkRR(q,x-6,y-10,120,68,6);q.fill();q.fillStyle='#d8d2be';q.fillRect(x+36,y,12,56);lfHouse(q,x,y,84,34,['#efe8da','#c98f6e','#dfe6e0','#b9cfcb'][i%4],['#8a5a48','#66757a','#9a6a4c'][i%3],t,i);
 for(let a=x-2;a<x+112;a+=9)if(Math.abs(a-x-42)>9)lkBallT(q,a,y+55,2,5.4,LFTR[t]);glBeds(q,x+56,y+16,40,20,i*3+2);gup(q,x+100,f=>glTree(f,x+100,y+6,17,t,i&1?3:0))}
/* a pond: k 1 = village pond with ducks, 2 = reeds and lilies, 3 = the old sand pit, now a lake with a beach */
function glPond(q,x,y,rx,ry,t,k){const W=GLW[t],sh=(a,b)=>{q.beginPath();for(let i=0;i<=40;i++){const u=i/40*TAU,r=1+.1*Math.sin(u*3+x)+.06*Math.sin(u*5+y);const X=x+Math.cos(u)*(rx*r+a),Y=y+Math.sin(u)*(ry*r+b);i?q.lineTo(X,Y):q.moveTo(X,Y)}q.closePath()};
 if(k===3){sh(26,20);q.fillStyle='#e2d3a4';q.fill()}sh(10,7);q.fillStyle=['#8a7c50','#8d8a5c','#a8ad78','#c3cda0'][t];q.fill();sh(3,2);q.fillStyle='rgba(50,52,30,.5)';q.fill();sh(0,0);const g1=q.createRadialGradient(x,y,ry*.2,x,y,rx);g1.addColorStop(0,W[1]);g1.addColorStop(.7,W[0]);g1.addColorStop(1,lkL(W[0],.22));q.fillStyle=g1;q.fill();
 q.save();q.clip();q.fillStyle='rgba(235,250,248,.16)';q.beginPath();q.ellipse(x-rx*.3,y-ry*.35,rx*.45,ry*.22,-.15,0,TAU);q.fill();for(let i=0;i<14;i++){const a=hsh(i+x)*TAU,d=Math.sqrt(hsh(i*3+y)),X=x+Math.cos(a)*d*rx*.8,Y=y+Math.sin(a)*d*ry*.75;q.strokeStyle='rgba(232,250,246,.3)';q.lineWidth=1.3;q.beginPath();q.moveTo(X-9,Y);q.quadraticCurveTo(X,Y-3,X+9,Y);q.stroke()}
 if(k===2)for(let i=0;i<22;i++){const a=hsh(i*5)*1.6+2.2,d=.6+hsh(i*3)*.32,X=x+Math.cos(a)*d*rx,Y=y+Math.sin(a)*d*ry;q.fillStyle=i%3?'#6f9a58':'#86ad66';q.beginPath();q.ellipse(X,Y,6,3.4,0,.3,TAU);q.fill();if(i%4===0){q.fillStyle='#f6e8ee';SK.circ(q,X,Y-1.4,2.2);q.fill()}}q.restore();
 if(k!==3)for(let i=0;i<46;i++){const a=i*.137*TAU%(TAU*.62)-.4,X=x+Math.cos(a)*(rx+3),Y=y+Math.sin(a)*(ry+2);glReed(q,X+hsh(i)*8,Y+hsh(i*3)*4,i,t)}
 if(k===1&&t<2)for(const[a,b,c]of[[-20,-8,'#f4f0e4'],[4,2,'#f4f0e4'],[30,-14,'#7a6a4c']])gup(q,x+a,f=>{f.fillStyle=c;f.beginPath();f.ellipse(x+a,y+b,6,3.2,0,0,TAU);f.fill();SK.circ(f,x+a+5,y+b-4.5,2.2);f.fill();f.fillStyle='#e39a3c';f.fillRect(x+a+7,y+b-4.6,2.6,1.2)});
 if(k===3){lkBox(q,x-14,y+ry*.3,16,ry*.9,3,'#a87c50',{r:1});for(const[a,c]of[[60,'#d9604a'],[96,'#2f8f86'],[-70,'#e3a33c']])gup(q,x+a,f=>{const Y=y+ry+16;f.fillStyle='rgba(40,34,14,.22)';f.beginPath();f.ellipse(x+a+8,Y+2,15,5,0,0,TAU);f.fill();f.strokeStyle='#efe8da';f.lineWidth=1.6;f.beginPath();f.moveTo(x+a,Y);f.lineTo(x+a,Y-22);f.stroke();f.fillStyle=c;f.beginPath();f.moveTo(x+a-14,Y-18);f.quadraticCurveTo(x+a,Y-36,x+a+14,Y-18);f.fill();f.fillStyle='rgba(255,255,255,.6)';f.beginPath();f.moveTo(x+a-5,Y-18);f.quadraticCurveTo(x+a-3,Y-28,x+a,Y-28);f.quadraticCurveTo(x+a+3,Y-28,x+a+5,Y-18);f.fill()})}}
function glReed(q,x,y,i,t){const h=11+hsh(i*7)*13,c=['#8a8b46','#829a52','#8fb062','#a3c47c'][t];q.strokeStyle=i&1?c:lkL(c,-.2);q.lineWidth=1.5;q.beginPath();for(const o of[-3,0,3]){q.moveTo(x+o*.5,y);q.quadraticCurveTo(x+o*.6,y-h*.6,x+o*1.7,y-h)}q.stroke();if(i%4===0){q.fillStyle='#6a4526';q.fillRect(x-1.1,y-h-5,2.4,7)}}
function glStream(q,t){const W=GLW[t],P=()=>{q.beginPath();q.moveTo(-730,1586);q.bezierCurveTo(-800,1610,-840,1580,-905,1602);q.bezierCurveTo(-1100,1660,-1200,1560,-1420,1640);q.bezierCurveTo(-1800,1760,-2100,1640,-2600,1720)};q.lineCap='round';for(const[w,c]of[[38,['#8a7c50','#8d8a5c','#a8ad78','#c3cda0'][t]],[25,lkL(W[0],-.12)],[19,W[0]],[4,'rgba(230,248,246,.35)']]){q.strokeStyle=c;q.lineWidth=w;P();q.stroke()}q.lineCap='butt'}
/* the sand pit: steps cut down in pale sand, a ramp, barrows or a small digger */
function glPit(q,x,y,rx,ry,t){const E=(k,dy,c)=>{q.fillStyle=c;q.beginPath();for(let i=0;i<=36;i++){const u=i/36*TAU,r=k*(1+.07*Math.sin(u*4+1)+.05*Math.sin(u*7));const X=x+Math.cos(u)*rx*r,Y=y+dy+Math.sin(u)*ry*r;i?q.lineTo(X,Y):q.moveTo(X,Y)}q.fill()};
 E(1.08,0,'rgba(222,200,142,.55)');E(1,0,'#a88f58');E(.97,5,'#e6d29a');E(.72,2,'#a48a54');E(.69,8,'#dcc68c');E(.42,5,'#98804e');E(.39,11,'#cfb87e');for(let i=0;i<150;i++){const a=hsh(i)*TAU,d=Math.sqrt(hsh(i*3))*.94;q.fillStyle=i&1?'rgba(255,246,210,.55)':'rgba(120,92,48,.35)';q.fillRect(x+Math.cos(a)*d*rx,y+4+Math.sin(a)*d*ry,2.6,1.6)}
 q.fillStyle='#dcc68c';q.beginPath();q.moveTo(x+rx*.3,y+12);q.lineTo(x+rx*1.06,y+30);q.lineTo(x+rx*1.06,y+54);q.lineTo(x+rx*.2,y+30);q.fill();q.strokeStyle='rgba(110,84,44,.5)';q.lineWidth=2;for(const o of[0,10]){q.beginPath();q.moveTo(x+rx*.3,y+18+o);q.lineTo(x+rx*1.05,y+36+o);q.stroke()}
 if(t===0)for(const[a,b]of[[-40,10],[10,16]]){lkBox(q,x+a,y+b,26,14,14,'#7d5c3c',{r:1.5,z:5,top:'#e6d29a'});q.fillStyle='#3a2a1c';SK.circ(q,x+a+13,y+b+13,6);q.fill()}
 else gup(q,x-20,f=>{lkBox(f,x-44,y+2,40,20,20,'#c98a2a',{r:3,z:8});lkBox(f,x-44,y+18,40,8,9,'#3a3f3c',{r:4});lkPipe(f,[[x-6,y+10,24],[x+22,y+6,54],[x+44,y+14,16]],6,'#c98a2a');lkBox(f,x+38,y+10,14,10,12,'#4a4f4c',{r:2})})}
function glOrchard(q,x,y,nx,ny,t){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const X=x+i*68+(hsh(i*3+j)-.5)*10,Y=y+j*64+(hsh(i+j*7)-.5)*8;lfSpot(q,X,Y,26,13,'#3c4a1e',.22);gup(q,X,f=>glTree(f,X,Y,15,t,3))}}
function glSolar(q,x,y,w,h){for(let j=0;j<h-20;j+=46)for(let i=0;i<w-60;i+=74){const X=x+i,Y=y+j;q.fillStyle='rgba(40,60,50,.22)';q.fillRect(X+6,Y+8,68,24);lkBox(q,X,Y,68,24,3,'#2f6a98',{z:9,r:1,top:'#3f82b4'});q.fillStyle='rgba(190,232,252,.35)';q.beginPath();q.moveTo(X+10,Y-7);q.lineTo(X+26,Y-7);q.lineTo(X+14,Y+17);q.lineTo(X,Y+17);q.fill();q.strokeStyle='rgba(210,240,255,.6)';q.lineWidth=.8;q.beginPath();for(let k=1;k<4;k++){q.moveTo(X+k*17,Y-7);q.lineTo(X+k*17,Y+16)}q.moveTo(X,Y+5);q.lineTo(X+68,Y+5);q.stroke()}}
/* glasshouses of the works' own glass */
function glGlass(q,x,y,n,t){for(let i=0;i<n;i++){const X=x+i*170,w=156,d=96,h=30;q.fillStyle='rgba(30,50,46,.2)';q.fillRect(X+8,y-d+8,w+14,d);q.fillStyle='#8a7a58';q.fillRect(X,y-d,w,d);for(let j=0;j<6;j++)for(let a=0;a<12;a++)lkBallT(q,X+9+a*12.6,y-d+12+j*15,4,4.6,j&1?'#6fae5c':'#8cc06a');
  q.fillStyle='rgba(214,244,240,.42)';q.fillRect(X,y-h,w,h);q.beginPath();q.moveTo(X,y-h);q.lineTo(X+10,y-d-22);q.lineTo(X+w-10,y-d-22);q.lineTo(X+w,y-h);q.fill();q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.6;q.beginPath();for(let a=0;a<=8;a++){q.moveTo(X+a*w/8,y);q.lineTo(X+a*w/8,y-h);q.lineTo(X+10+a*(w-20)/8,y-d-22)}q.moveTo(X,y-h);q.lineTo(X+w,y-h);q.moveTo(X,y);q.lineTo(X+w,y);q.moveTo(X+10,y-d-22);q.lineTo(X+w-10,y-d-22);q.stroke();q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(X+30,y-h);q.lineTo(X+44,y-d-22);q.lineTo(X+62,y-d-22);q.lineTo(X+52,y-h);q.fill()}}
function glHay(q,x,y){q.fillStyle='rgba(30,26,8,.28)';q.beginPath();q.ellipse(x+13,y+2,30,9,0,0,TAU);q.fill();gup(q,x,f=>{const g1=f.createRadialGradient(x-9,y-24,3,x,y-12,34);g1.addColorStop(0,'#f0d890');g1.addColorStop(.5,'#c9a552');g1.addColorStop(1,'#86692e');f.fillStyle=g1;f.beginPath();f.moveTo(x-22,y);f.bezierCurveTo(x-28,y-24,x-9,y-44,x,y-46);f.bezierCurveTo(x+9,y-44,x+28,y-24,x+22,y);f.quadraticCurveTo(x,y+9,x-22,y);f.fill();f.lineWidth=1;for(let i=0;i<26;i++){const a=hsh(i+x)*30-15,b=hsh(i*3+y)*34;f.strokeStyle=i&1?'rgba(255,238,170,.6)':'rgba(110,80,30,.4)';f.beginPath();f.moveTo(x+a,y-b);f.lineTo(x+a*1.2,y-b+6);f.stroke()}})}
function glPitch(q,x,y,w,h){for(let i=0;i<9;i++){q.fillStyle=i&1?'rgba(176,206,120,.35)':'rgba(110,146,70,.28)';q.fillRect(x+i*w/9,y,w/9,h)}q.strokeStyle='rgba(255,255,245,.8)';q.lineWidth=2.4;q.strokeRect(x,y,w,h);q.beginPath();q.moveTo(x+w/2,y);q.lineTo(x+w/2,y+h);q.moveTo(x+w/2+34,y+h/2);q.arc(x+w/2,y+h/2,34,0,TAU);q.rect(x,y+h*.24,w*.14,h*.52);q.rect(x+w*.86,y+h*.24,w*.14,h*.52);q.stroke();for(const X of[x,x+w]){q.strokeStyle='#fff';q.lineWidth=2.6;q.beginPath();q.moveTo(X,y+h*.42);q.lineTo(X,y+h*.42-20);q.lineTo(X,y+h*.58-20);q.lineTo(X,y+h*.58);q.stroke()}}
/* a slipway of planks down into the water and a rowing boat */
function glSlip(q,x,y,t){const c=['#7d6244','#82694c','#a38a68','#c9bda2'][t];for(let i=0;i<13;i++){q.fillStyle='rgba(20,20,10,.3)';q.fillRect(x-60+i*13,y-13+2,12,34);q.globalAlpha=i>8?.75-(i-8)*.13:1;q.fillStyle=lkL(c,(hsh(i*3)-.5)*.24);q.fillRect(x-60+i*13,y-14,12,34);q.globalAlpha=1}
 for(const[a,b,k]of[[-104,22,'#2f6a5e'],[132,-18,'#b8553a']])gup(q,x+a,f=>{const X=x+a,Y=y+b;f.fillStyle='rgba(14,22,18,.3)';f.beginPath();f.ellipse(X+5,Y+5,32,8,0,0,TAU);f.fill();f.fillStyle=k;f.beginPath();f.moveTo(X-32,Y-7);f.quadraticCurveTo(X,Y-1,X+30,Y-10);f.quadraticCurveTo(X+24,Y+9,X-10,Y+8);f.quadraticCurveTo(X-28,Y+6,X-32,Y-7);f.fill();f.fillStyle='#caa67a';f.beginPath();f.moveTo(X-28,Y-6);f.quadraticCurveTo(X,Y+1,X+26,Y-8);f.quadraticCurveTo(X,Y-12,X-28,Y-6);f.fill();f.fillStyle='#7a5a3c';f.fillRect(X-10,Y-8,4,8);f.fillRect(X+7,Y-9,4,8)})}
/* a wind turbine: foot and tower */
function glMast(q,x,y,s){q.fillStyle='rgba(20,34,20,.22)';q.beginPath();q.ellipse(x+34,y+8,60*s,7,.16,0,TAU);q.fill();gup(q,x,f=>{f.fillStyle='#d8ddd6';f.beginPath();f.ellipse(x,y+3,17,7,0,0,TAU);f.fill();const g1=f.createLinearGradient(x-7,0,x+7,0);g1.addColorStop(0,'#ffffff');g1.addColorStop(.5,'#e6ecec');g1.addColorStop(1,'#a9b8bc');f.fillStyle=g1;f.beginPath();f.moveTo(x-7*s,y+3);f.lineTo(x-3*s,y-196*s);f.lineTo(x+3*s,y-196*s);f.lineTo(x+7*s,y+3);f.fill();f.fillStyle='#2f9384';f.fillRect(x-6.4*s,y-16,12.8*s,4)})}

/* ---------- trees ---------- */
const GLTR=[['#6c7a3e','#7d7a3a','#5a6a38'],['#648544','#7a8e46','#4f7440'],['#6c9f54','#86ac58','#558a50'],['#86b878','#a0c880','#6ea87a']];
/* kinds: 0 round, 1 tall, 2 birch, 3 fruit tree, 4 bush, 5 fir. The picture is made once and drawn at any size */
function glTreeS(t,k){return lkCache('gltr'+t+k,120,170,52,152,q=>{const r=seeded(17+k*31),s=32,c0=GLTR[t],x=0,y=0;
 if(k===5){q.fillStyle='#5c4430';q.fillRect(-3,-22,6,23);for(let i=0;i<6;i++){const Y=-16-i*19,w=30-i*4.4,g1=q.createLinearGradient(-w,0,w,0),c=lkL(c0[2],-.12);g1.addColorStop(0,lkL(c,.28));g1.addColorStop(.5,c);g1.addColorStop(1,lkL(c,-.42));q.fillStyle=g1;q.beginPath();q.moveTo(-w,Y);for(let a=-w;a<w;a+=8)q.quadraticCurveTo(a+4,Y+5,a+8,Y);q.lineTo(0,Y-32);q.fill()}return}
 if(k!==4){const bw=k===2?3:5.4,h=k===1?34:40,g1=q.createLinearGradient(-bw,0,bw,0);const c=k===2?'#e6e2d4':'#76563a';g1.addColorStop(0,lkL(c,.25));g1.addColorStop(1,lkL(c,-.4));q.fillStyle=g1;q.beginPath();q.moveTo(-bw*1.5,2);q.quadraticCurveTo(-bw*.8,-8,-bw*.7,-h);q.lineTo(bw*.7,-h);q.quadraticCurveTo(bw*.8,-8,bw*1.6,2);q.fill();if(k===2){q.fillStyle='#4a463e';for(let i=0;i<7;i++)q.fillRect(-2+r()*2,-4-i*5,2.6,1.2)}}
 const B=[],put=(X,Y,R,i)=>B.push([X,Y,R,c0[i]]);if(k===0)for(let i=0;i<15;i++){const a=r()*TAU,d=Math.sqrt(r())*27;put(Math.cos(a)*d,-72+Math.sin(a)*d*.92,13+r()*8,i%3)}else if(k===1)for(let i=0;i<14;i++){const u=i/13;put((r()-.5)*20*(1.1-u*.7),-34-u*88,16-u*8,i%3)}
 else if(k===2)for(let i=0;i<16;i++){const u=r();put((r()-.5)*44*(1-u*.5),-40-u*62,9+r()*5,1)}else if(k===3)for(let i=0;i<13;i++){const a=r()*TAU,d=Math.sqrt(r())*27;put(Math.cos(a)*d*1.1,-58+Math.sin(a)*d*.62,11+r()*5,i%2)}else for(let i=0;i<9;i++)put((r()-.5)*48,-9-r()*17,10+r()*6,i%3);
 B.sort((a,b)=>b[1]-a[1]);/* the dark foot of the crown, then the balls from below and up */for(const b of B){q.fillStyle=lkL(b[3],-.42);SK.circ(q,b[0]+2.5,b[1]+4,b[2]);q.fill()}for(const b of B)lkBallT(q,b[0],b[1],0,b[2],b[3]);
 /* leaves in the light */for(const b of B)for(let i=0;i<9;i++){const a=PI*(.9+r()*.75),d=b[2]*(.3+r()*.6),X=b[0]+Math.cos(a)*d,Y=b[1]+Math.sin(a)*d;q.fillStyle=rgba(lkL(b[3],.5),.5);q.beginPath();q.ellipse(X,Y,2,1.2,r()*3,0,TAU);q.fill()}
 if(k===3)for(let i=0;i<26;i++){const b=B[i%B.length],a=r()*TAU,d=b[2]*.7;q.fillStyle=t===0?'#c8452e':t===1?'#e2703a':'#fbe3ea';SK.circ(q,b[0]+Math.cos(a)*d,b[1]+Math.sin(a)*d,t<2?1.9:2.4);q.fill()}})}
/* a tree with its foot at x, y; s = 32 is full size. In an upright system */
function glTree(f,x,y,s,t,k){const c=glTreeS(t,k||0),m=s/32;f.fillStyle='rgba(24,30,10,.24)';f.beginPath();f.ellipse(x+17*m,y+2*m,30*m,9*m,.08,0,TAU);f.fill();f.drawImage(c.e,x-c.ax*m,y-c.ay*m,c.w*m,c.h*m)}
/* the trees and bushes of a piece of land, from its place alone: [x, y, size, kind] */
const GLS=92;function glScat(X0,Y0,X1,Y1){const o=[];for(let j=floor(Y0/GLS);j<=floor(Y1/GLS);j++)for(let i=floor(X0/GLS);i<=floor(X1/GLS);i++){const h=hsh(i*12.99+j*78.23),x=(i+.12+.76*hsh(i*3.7+j*11.3))*GLS,y=(j+.12+.76*hsh(i*9.1+j*4.7))*GLS,n=glN(x,y+4000,560),wood=clamp((n-.56)*5,0,1);if(h>.07+wood*.72)continue;
  if(x<X0||x>X1||y<Y0||y>Y1||glSea(x,y,34)||glPav(x,y,34))continue;let bad=y>-316&&y<14||y<10&&x>GLRD.x0-60&&x<GLRD.x1+60||y>1500&&y<1620&&x>WW-60;for(const z of LND.Z)if(x>z.x0-24&&x<z.x1+24&&y>z.y0-24&&y<z.y1+24)bad=true;if(!bad)for(const d of LND.D)if(d.k&&x>d.k[0]-16&&x<d.k[2]+16&&y>d.k[1]-8&&y<d.k[3]+22){bad=true;break}if(!bad&&glField(x,y))bad=true;if(bad)continue;
  const u=hsh(i*5.1+j*2.9),k=glPav(x,y-84,8)?4:u<.42?0:u<.56?1:u<.7?2:u<.9?4:5;/* close in front of the works only bushes, or they would hide it */o.push([x,y,k===4?20+h*60:24+hsh(i+j*3)*13,k])}return o.sort((a,b)=>a[1]-b[1])}
/* the farmland far outside: blocks of fields. → [x0,y0,x1,y1,kind] or null */
const GLFW=820,GLFH=560,glFO=j=>hsh(j*4.7+2)*GLFW;/* every row of fields starts at another place */
function glBlock(i,j){const h=hsh(i*31.7+j*17.9),k=n=>hsh(i*7.3+j*13.1+n),x0=i*GLFW+glFO(j),y0=j*GLFH,x1=x0+GLFW,y1=y0+GLFH;if(x1>-1160&&x0<3900&&y1>-420&&y0<WHMAX+260)return null;if(h<.42||glSea(x1+60,y1+60,0)||glSea(x1,y0,60))return null;if(x1>WW&&y0<1640&&y1>1480)return null;return[x0+20+k(1)*150,y0+18+k(2)*110,x1-20-k(3)*150,y1-18-k(4)*110,floor((h-.42)/.58*5.99)]}
const glField=(x,y)=>{const b=glBlock(floor((x-glFO(floor(y/GLFH)))/GLFW),floor(y/GLFH));return b&&x>b[0]-20&&x<b[2]+20&&y>b[1]-20&&y<b[3]+20};

/* ---------- painting a piece of land: X0…Y1 in the world, s = pixels per unit ---------- */
const GLT=[];function glPat(t,lv){const k=t*4+lv;if(GLT[k])return GLT[k];const m=1<<lv,c=document.createElement('canvas');c.width=c.height=512/m;const q=c.getContext('2d');if(!q)return LFG[t][0];q.scale(1/m,1/m);lfLandG(q,t,512,512,90+t);const p=ctx.createPattern(c,'repeat');try{p.setTransform(new DOMMatrix([m,0,0,m,0,0]))}catch(e){return GLT[k]=LFG[t][0]}return GLT[k]=p||LFG[t][0]}
function glLand(f,t,X0,Y0,X1,Y1,s){const W=X1-X0,H=Y1-Y0,lo=s<.5,lv=s>=.9?0:s>=.4?1:s>=.2?2:3;f.fillStyle=glPat(t,lv);f.fillRect(X0,Y0,W,H);
 /* broad light and shade, and patches of long grass and flowers */
 for(let j=floor(Y0/260)-1;j<=floor(Y1/260)+1;j++)for(let i=floor(X0/300)-1;i<=floor(X1/300)+1;i++){const h=hsh(i*7.7+j*3.1),x=(i+hsh(i+j*5.3))*300,y=(j+hsh(i*2.7+j))*260;lfSpot(f,x,y,190+h*130,100+h*60,h<.34?['#cfc07a','#cdd482','#dcecae','#eef8d6'][t]:h<.7?['#4d5426','#4a6a34','#5f8f50','#86b67a'][t]:['#a89a4e','#a8b866','#b7d790','#d0ebb8'][t],h<.7?.2:.16)}
 if(!lo){const Q=64;for(let j=floor(Y0/Q)-1;j<=floor(Y1/Q)+1;j++)for(let i=floor(X0/Q)-1;i<=floor(X1/Q)+1;i++){const h=hsh(i*5.9+j*8.3),n=glN(i*Q,j*Q+900,420);if(h>.1+max(0,n-.5)*1.1)continue;const x=(i+hsh(i*4.1+j))*Q,y=(j+hsh(i+j*6.1))*Q,c=[['#f4ead0','#e6c04c'],['#f6f2e2','#d8604a'],['#ffffff','#f0c84a'],['#ffffff','#c9a0dc']][t][h*1e3&1];for(let k=0;k<11;k++){const X=x+(hsh(k+i*3)-.5)*56,Y=y+(hsh(k*3+j)-.5)*34;f.fillStyle='rgba(60,80,34,.5)';f.fillRect(X+.3,Y+1.6,1,3);f.fillStyle=c;f.fillRect(X-.6,Y,2.4,2.1)}}}
 /* fields */for(let j=floor(Y0/GLFH);j<=floor(Y1/GLFH);j++)for(let i=floor((X0-glFO(j))/GLFW);i<=floor((X1-glFO(j))/GLFW);i++){const b=glBlock(i,j);if(b)glFieldP(f,t,b,lo)}
 /* the canal or the public road along the north side, 1200 units long, repeated */if(Y1>-300&&Y0<0)for(let i=floor((X0-WX0)/1200);WX0+i*1200<X1;i++)f.drawImage(lfStrip('n',t),WX0+i*1200,-300);
 /* the cart road to the sand pit */if(t<2&&X0<-200&&Y1>2140&&Y0<2240){const ty=POS.oreTrainY;f.fillStyle='rgba(206,184,132,.75)';f.fillRect(-420,ty-24,130,50);for(const o of[-15,13]){f.fillStyle='rgba(84,62,32,.4)';f.fillRect(-420,ty+o,140,4)}}
 lfWater(f,X0,Y0,X1,Y1)}
function glFieldP(f,t,b,lo){const[x0,y0,x1,y1,k]=b,w=x1-x0,h=y1-y0,C2=[[['#a99548','#c0ac5c'],['#6d5a38','#7e6844'],['#7d8a44','#8f9a50'],['#8a8a4a','#98964e'],['#74803e','#808c46']],[['#c2ac54','#d2be68'],['#7a6440','#8a724c'],['#7f9a4c','#91aa5a'],['#93a058','#a0ac62'],['#7a9448','#86a050']],[['#dcc868','#e8d67e'],['#94b45c','#a6c46c'],['#86b060','#98be70'],['#b8cc78','#c4d686'],['#7fae62','#8cba6e']],[['#e8dc96','#f0e6ac'],['#a8cc84','#b8d894'],['#9cc88c','#aed49c'],['#c6dea0','#d2e6b0'],['#98c890','#a6d29e']]][t],c=C2[min(k,4)];
 f.fillStyle=c[0];f.fillRect(x0,y0,w,h);f.fillStyle=c[1];const n=lo?28:14;if(k===1||k===2||k===4)for(let a=y0;a<y1;a+=n)f.fillRect(x0,a,w,n*.45);else for(let a=x0;a<x1;a+=n*1.4)f.fillRect(a,y0,n*.6,h);
 if(k===5&&t===3){for(let a=y0+30;a<y1-30;a+=62){f.fillStyle='#3a78a8';f.fillRect(x0+30,a,w-60,30);f.fillStyle='rgba(200,236,252,.4)';f.fillRect(x0+30,a,w-60,6)}}else if(k===5)for(let i=0;i<9;i++){const X=x0+60+hsh(i+x0)*(w-120),Y=y0+60+hsh(i*3+y0)*(h-120);if(t===0)glHay(f,X,Y);else gup(f,X,q=>{q.fillStyle='#f4f0e6';q.beginPath();q.ellipse(X,Y-7,9,6,0,0,TAU);q.fill();q.fillStyle='#3a3228';q.fillRect(X+7,Y-11,5,5);q.fillRect(X-6,Y-2,2,5);q.fillRect(X+4,Y-2,2,5)})}
 /* a hedge round it */const c2=LFTR[t],B=(x,y)=>{f.fillStyle=lkL(c2,-.35);SK.circ(f,x+2,y+3,lo?12:9);f.fill();f.fillStyle=lkL(c2,hsh(x+y)*.18-.02);SK.circ(f,x,y-2,lo?11:8.6);f.fill()},st=lo?20:13;for(let a=x0-10;a<=x1+10;a+=st)B(a,y0-10);for(let a=y0-10;a<=y1+10;a+=st){B(x0-10,a);B(x1+10,a)}for(let a=x0-10;a<=x1+10;a+=st)if(Math.abs(a-(x0+x1)/2)>26)B(a,y1+10)}
/* the paved ground: one outline round everything, a kerb (or a trodden edge), the material inside */
function glPath(f,L){f.beginPath();for(const r of L){const[x0,y0,x1,y1]=r,q=min(r[4],(x1-x0)/2,(y1-y0)/2);f.moveTo(x0+q,y0);f.arcTo(x1,y0,x1,y1,q);f.arcTo(x1,y1,x0,y1,q);f.arcTo(x0,y1,x0,y0,q);f.arcTo(x0,y0,x1,y0,q);f.closePath()}}
function glPave(f,t,X0,Y0,X1,Y1,s){const L=LND.R.filter(r=>r[0]<X1+30&&r[2]>X0-30&&r[1]<Y1+30&&r[3]>Y0-30);if(!L.length)return;const K=WGC[t],E=LND.E.filter(e=>e[0]>X0-40&&e[0]<X1+40&&e[1]>Y0-40&&e[1]<Y1+40),S=(c,w)=>{f.strokeStyle=c;f.lineWidth=w;f.stroke()};f.lineJoin='round';
 if(t===0){glPath(f,L);S('rgba(150,130,84,.35)',44);S('rgba(150,130,90,.6)',22);f.fillStyle='#93825f';for(const e of E){const h=hsh(e[0]*.31+e[1]*.17);if(h<.6){f.beginPath();f.ellipse(e[0]+e[2]*h*16,e[1]+e[3]*h*16,13+h*14,9+h*9,h*3,0,TAU);f.fill()}}}
 else{f.save();f.translate(3,5);glPath(f,L);S('rgba(24,26,14,.26)',18);f.restore();glPath(f,L);S(lkL(K.kerb,-.32),14);S(K.kerb,10.5)}
 glPath(f,L);f.save();f.clip();lfGround(f,t,X0,X1,Y0,Y1,s);f.restore();
 /* the road: asphalt or rolled gravel, up to the first despatch */
 if(X1>1820&&X0<1980&&Y1>-80&&Y0<330){const a=GLRD.x0,w=GLRD.x1-a;f.fillStyle=['rgba(196,176,130,.8)','#77746b','#8b9391','#c3cfcc'][t];f.fillRect(a,-70,w,386);f.fillStyle='rgba(255,255,255,.3)';f.fillRect(a,-70,1.4,386);f.fillStyle='rgba(20,20,14,.25)';f.fillRect(a+w-1.4,-70,2,386);if(t<2)for(const o of[16,50]){f.fillStyle='rgba(60,48,28,.32)';f.fillRect(a+o,-70,5,386)}else for(let y=-60;y<300;y+=34){f.fillStyle='rgba(255,255,255,.75)';f.fillRect(a+w/2-1,y,2.4,16)}}
 /* grass over the edge */if(s>=.5){for(const e of E){const h=hsh(e[0]*.7+e[1]*1.3);if(h>[.75,.4,.16,.1][t])continue;f.strokeStyle=h<.2?lkL(LFG[t][2],-.12):lkL(LFG[t][0],.12);f.lineWidth=1.4;const x=e[0]+e[2]*(6-h*12),y=e[1]+e[3]*(6-h*12)+2;f.beginPath();for(const o of[-4,-1.4,1.4,4]){f.moveTo(x+o*.6,y);f.lineTo(x+o*1.5,y-5-h*6)}f.stroke()}}f.lineJoin='miter'}
/* the front wall along the road by the gate, and thickets here and there where the land one can walk on ends (never a straight line) */
function glEdge(f,t,X0,Y0,X1,Y1,s,U){const P=(x,y,i)=>{if(glN(x+y,i*9,300)<.5||x<X0-60||x>X1+60||y<Y0-40||y>Y1+60||glPav(x,y,20)||glSea(x,y,20)||!glFree(x-20,y-20,x+20,y+20))return;for(let k=0;k<3;k++){const X=x+(hsh(i*3+k)-.5)*46,Y=y+(hsh(i*5+k)-.5)*40,r=8+hsh(i*7+k)*8;U.push([Y,()=>gup(f,X,q=>glTree(q,X,Y,r*1.7,t,4))])}};
 for(let y=60,i=0;y<WH;y+=34,i++){if(X0<WXL+80&&X1>WXL-80&&!(y>2100&&y<2270)&&!(y>1540&&y<1660))P(WXL-6+(hsh(i)-.5)*40,y,i);if(X1>WW-80&&y<QY-60&&(y<1490||y>1630))P(WW+6+(hsh(i+9)-.5)*40,y,i+400)}
 for(let x=WXL+20,i=0;x<QX-120;x+=34,i++)if(Y1>WH-90&&Y0<WH+90)P(x,WH+(hsh(i+5)-.5)*46,i+900);
 if(Y0<60&&Y1>-40){const w=t<2?96:120;for(let x=520;x<2040;x+=w){for(const[a,b]of x+w>1846&&x<1950?[[x,1846],[1950,x+w]]:[[x,x+w]])if(b-a>8&&b>X0-20&&a<X1+20)U.push([12,()=>{f.fillStyle='rgba(20,18,12,.28)';f.fillRect(a+3,7,b-a,12);lfWall(f,a,3,b-a,9,t,[26,24,16,12][t])}])}}}
/* a bed with a stone kerb: clipped shrubs and flowers, a small tree in every second one */
function glBed(q,b,t){const[x,y,v,n]=b,w=v?68:13,h=v?13:68,x0=x-w/2,y0=y-h/2;q.fillStyle='rgba(24,34,26,.24)';lkRR(q,x0+2.5,y0+3,w,h,4);q.fill();lkBox(q,x0,y0,w,h,4,t===2?'#d3d9d0':'#f2f7f5',{r:3});q.fillStyle='#5d4a34';lkRR(q,x0+2,y0-.4,w-4,h-4,2.5);q.fill();for(let i=0;i<9;i++){const X=v?x0+5+i*7.2:x+(i&1?2:-2),Y=v?y-1+(i&1?1.6:-1.6):y0+5+i*7,k=(i+n)%3;if(k)lkBallT(q,X,Y-2,0,4.3,LFTR[t]);else{for(const o of[-2.4,0,2.4]){q.fillStyle=['#e7796a','#f3cf5c','#ffffff','#b58ad0'][(n+i)%4];SK.circ(q,X+o,Y-2+Math.abs(o)*.6,1.7);q.fill()}}}
 if(n&1)gup(q,x,f=>glTree(f,x,y,13,t,n%4===1?0:1))}
/* everything that stands up, from the back to the front */
function glUp(f,t,X0,Y0,X1,Y1,s){const U=[];for(const d of LND.D)if(d.b[0]<X1&&d.b[2]>X0&&d.b[1]<Y1&&d.b[3]>Y0)d.y<-9e5?d.f(f):U.push([d.y,()=>d.f(f)]);
 for(const a of glScat(X0-80,Y0-70,X1+80,Y1+170))U.push([a[1],()=>gup(f,a[0],q=>glTree(q,a[0],a[1],a[2],t,a[3]))]);glEdge(f,t,X0,Y0,X1,Y1,s,U);for(const b of LND.B||[])if(b[0]>X0-60&&b[0]<X1+60&&b[1]>Y0-40&&b[1]<Y1+90)U.push([b[1]+6,()=>glBed(f,b,t)]);
 /* reeds along the natural shore */if(s>=.25&&X1>QX-20&&X0<QX+240&&Y1>QY+110)for(let y=max(QY+130,floor((Y0-10)/7)*7),i;y<Y1+40;y+=7){i=floor(y/7);if(glN(y,70,190)<.45)continue;const x=glSX(y)+(hsh(i)-.35)*22;U.push([y,()=>glReed(f,x,y,i,t)])}
 U.sort((a,b)=>a[0]-b[0]);for(const u of U)u[1]()}

/* ---------- live: turbine blades, and what stands in front of somebody ---------- */
function glLive(){if(!LND.W||!LND.W.length)return;for(const[x,y,s]of LND.W){if(!inView(x,y-190*s,140))continue;const a0=RM?.4:T*.7+x;lkTall(y-1,null,()=>up(x,()=>{const Y=y-197*s;ctx.save();ctx.translate(x,Y);for(let i=0;i<3;i++){ctx.save();ctx.rotate(a0+i*TAU/3);ctx.fillStyle='#f7fafa';ctx.beginPath();ctx.moveTo(-2.4*s,0);ctx.quadraticCurveTo(-6*s,-24*s,-1*s,-92*s);ctx.lineTo(1.4*s,-92*s);ctx.quadraticCurveTo(3*s,-30*s,2.4*s,0);ctx.fill();ctx.fillStyle='rgba(110,136,146,.35)';ctx.beginPath();ctx.moveTo(.4*s,-4*s);ctx.lineTo(1.4*s,-92*s);ctx.quadraticCurveTo(3*s,-30*s,2.4*s,0);ctx.fill();ctx.restore()}ctx.fillStyle='#dfe8e8';circ(0,0,5*s);ctx.fill();ctx.fillStyle='#fff';circ(-1,-1,2.6*s);ctx.fill();ctx.restore()}))}}
const GLOC={t:-1,L:[]};
function glOcc(){if(zoom<.3)return;const t=wgTier(),seen=new Set(),A=[P];for(const h of helpers)if(!h.agv&&inView(h.x,h.y,40))A.push(h);for(const w of WALK)if(inView(w.x,w.y,40))A.push(w);
 for(const a of A)for(const z of LND.Z)if(a.y<z.y0+4&&a.y>z.y0-40&&a.x>z.x0-10&&a.x<z.x1+10&&wgIsHall(z)){const o=lfHall(z);for(const b of o.n)if(b[0]<a.x+14&&b[0]+b[1]>a.x-14&&!seen.has(b)){seen.add(b);lkTall(z.y0+6,null,()=>lkPut(lfBayS(t,b[1],b[2]),b[0],z.y0+8))}}
 /* trees only for the player, looked up a few times a second */
 if(Math.abs(T-GLOC.t)>.12||T<GLOC.t){GLOC.t=T;GLOC.L=glPav(P.x,P.y,-30)?[]:glScat(P.x-70,P.y+1,P.x+70,P.y+150)}
 for(const a of GLOC.L)if(a[1]>P.y&&a[1]-a[2]*4.4<P.y&&Math.abs(a[0]-P.x)<a[2]*1.3)lkTall(a[1],null,()=>up(a[0],()=>{ctx.globalAlpha=.8;const c=glTreeS(t,a[3]),m=a[2]/32;ctx.drawImage(c.e,a[0]-c.ax*m,a[1]-c.ay*m,c.w*m,c.h*m);ctx.globalAlpha=1}));
 for(const d of LND.D)if(d.s.length&&d.y>0&&P.y<d.y-6&&P.y>d.b[1]&&P.x>d.b[0]&&P.x<d.b[2])lkTall(d.y,null,()=>{ctx.save();ctx.globalAlpha=.75;d.f(ctx);ctx.restore()})}
GLOK=1;
