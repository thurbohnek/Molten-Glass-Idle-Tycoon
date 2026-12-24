/* ---------- Molten Glass: stores and kept places (loaded after 5zi_byprod.js) ----------
   What stands in the wide halls between the machines: silos and skips in the late cullet yard, rolls of glass and racks of plates in the
   ribbon hall, crates in the freight hall, taped places for machines not bought yet, and the live model in the control room.
   Everything that stands on the floor is in stSolids(). */
/* a place kept for a machine that is not bought yet: taped corners, a dashed line and pale stripes on the floor */
siteBox=function(x,y,w,h){const t=wgTier(),c=t>1?'#2f8f83':'#f0dfae';g.save();g.fillStyle=t>1?'rgba(47,143,131,.07)':'rgba(240,223,174,.06)';SK.rr(g,x,y,w,h,5);g.fill();g.clip();g.strokeStyle=rgba(c,.13);g.lineWidth=5;g.beginPath();for(let a=-h;a<w;a+=22){g.moveTo(x+a,y+h);g.lineTo(x+a+h,y)}g.stroke();g.restore();
 g.strokeStyle=rgba(c,.5);g.lineWidth=1.4;g.setLineDash([7,6]);g.strokeRect(x,y,w,h);g.setLineDash([]);const k=min(14,w/4,h/4);g.strokeStyle=rgba(t>1?'#d99a2b':c,.85);g.lineWidth=3;g.beginPath();for(const[X,Y,a,b]of[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){g.moveTo(X+a*k,Y);g.lineTo(X,Y);g.lineTo(X,Y+b*k)}g.stroke()};
{const f0=drawEndless;drawEndless=function(){if(!lv('endless')&&zoneBuilt(ZN.endl)&&inView(1768,2204,760)){const E=ELG,y=E.y;siteBox(ELF.x-34,ELF.y-34,68,68);siteBox(E.loop0,y-40,E.heat1-E.loop0,80);siteBox(E.st0-14,y-40,E.stN*E.stD-8,80);siteBox(E.q0,y-30,E.shear+12-E.q0,60);siteBox(1800,y-22,E.bund0-1812,44);siteBox(E.bund0,y-34,E.end-E.bund0,68)}return f0()}}

/* the late cullet yard: four silos with sorted glass on the second heap's place, and three skips beside them */
const STSI=[[-40,-50,1],[40,-50,2],[-40,50,0],[40,50,2]],STSK=[[240,985,2],[316,985,0],[392,985,1]];
function stSilos(){const p=POS.y1;for(const[dx,dy,c]of STSI){const x=p.x+dx,y=p.y+dy,r=27,H=54,yt=leTop(y,r,H),k=Math.round((.35+.6*hsh(dx+dy*3+lv('sort')))*8)/8;
  if(inView(x,y,110))up(x,()=>{ldS('stsi'+c+k,[34,H+50,34,34],x,y,q=>{const yt=leTop(0,r,H);q.fillStyle='rgba(30,44,50,.2)';q.beginPath();q.ellipse(8,15,32,13,0,0,TAU);q.fill();leCan(q,0,0,r,H,'#e6ebec',{bands:[[4,6,LEG[c],.6],[66,5,LEG[c],.8]]});leMouth(q,0,yt,r-3,k,[c]);leGauge(q,0,yt+16,30)});leLevel(x,yt+16,30,k,LEG[c])})}
 for(const[x,y,c]of STSK)if(inView(x+30,y,90))ldB('stsk'+c,x-6,y-44,x+72,y+34,(q,P)=>{q.fillStyle='rgba(30,44,50,.2)';lkRR(q,x+4,y+4,62,34,4);q.fill();ldBx(q,P,x,y,62,30,18,P.b,{r:3,ac:LEG[c]});q.fillStyle='#29343a';lkRR(q,x+5,y-14,52,22,3);q.fill();leMound(q,x+31,y-1,25,9,15,46,[c])})}
/* a roll of thin glass on a cradle; the end shows the layers */
function stRoll(q,P,x,y,l,r,c){q.fillStyle='rgba(24,44,48,.22)';q.beginPath();q.ellipse(x+l/2+5,y+7,l*.56,9,0,0,TAU);q.fill();for(const a of[8,l-16])ldBx(q,P,x+a,y-4,8,12,9,P.r,{r:1.5});
 const Y=y-r-3;ldLie(q,x-7,x+l+7,Y,4,'#8b98a0',{face:1});ldLie(q,x,x+l,Y,r,c);q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x+3,Y-r*.62,l-6,2.2);q.fillStyle='rgba(255,255,255,.2)';q.fillRect(x+3,Y+r*.2,l-6,1.6);
 q.fillStyle=lkL(c,.35);q.beginPath();q.ellipse(x+l,Y,r*.3,r,0,0,TAU);q.fill();q.strokeStyle=lkL(c,-.3);q.lineWidth=.8;for(let i=1;i<5;i++){q.beginPath();q.ellipse(x+l,Y,r*.06*i,r*.2*i,0,0,TAU);q.stroke()}q.fillStyle='#64737b';q.beginPath();q.ellipse(x+l,Y,r*.09,r*.26,0,0,TAU);q.fill()}
const STRR=[3392,3500,3608],STRX=340,STRD=110,stRN=()=>B_('eroll')?5:2/* the build pad of the thinning rolls needs the rest of the floor until then */,STPL=[[-150,3560],[-30,3560],[90,3560]],STCR=[[1330,3400],[1430,3400],[1330,3520],[1430,3520]],
 STFR=[[2600,2990],[2690,2990],[2600,3100],[2690,3100],[2600,3210],[2690,3210],[2260,3100],[2350,3100],[2260,3210],[2350,3210]];
/* a pallet of crates with a glass sign on it; n = how many layers */
function stCrate(x,y,n,k){if(!inView(x+36,y,90))return;ldS('stcr'+n+k,[6,74,84,40],x,y,(q,P)=>{q.fillStyle='rgba(24,44,48,.22)';lkRR(q,4,8,74,30,4);q.fill();ldBx(q,P,0,0,72,30,5,P.d,{r:1});for(let j=0;j<n;j++){const Y=-5-j*24;for(let i=0;i<2;i++){const X=1+i*35,c=(i+j+k)&1?'#ecdfc4':'#dfe9ea';lkBox(q,X,Y,34,28,23/OK,c,{r:1.5,front:lkL(c,.12)});q.fillStyle='rgba(31,122,114,.85)';q.fillRect(X+1,Y+28-15,32,3);
  /* the sign: a stemmed glass */q.strokeStyle='#2c4c50';q.lineWidth=1.1;q.beginPath();q.moveTo(X+13,Y+8);q.quadraticCurveTo(X+13,Y+12,X+17,Y+12);q.quadraticCurveTo(X+21,Y+12,X+21,Y+8);q.stroke()}}})}
{const f0=neDraw;neDraw=function(){if(NE_ON&&bandOn()){
  if(B_('strip')){STRR.forEach((y,j)=>{for(let i=0;i<stRN();i++){const x=STRX+i*STRD,s=hsh(i*3.1+j*7.7),c=s<.5?'#8fd0c8':s<.8?'#a7d8e4':'#b9e0c6';if(inView(x+40,y,90)){const r=s<.3?15:19;ldS('stro'+r+c,[16,52,106,20],x,y,(q,P)=>stRoll(q,P,0,0,82,r,c))}}});
   for(const[x,y]of STPL)if(inView(x+45,y,90))ldS('stpl',[8,64,104,24],x,y,(q,P)=>{q.fillStyle='rgba(24,44,48,.22)';lkRR(q,6,2,92,18,4);q.fill();ldBx(q,P,0,0,92,16,6,P.d,{r:1.5});for(let i=0;i<9;i++){const X=6+i*7,g0=q.createLinearGradient(X,-56,X+26,0);g0.addColorStop(0,'rgba(228,250,246,.8)');g0.addColorStop(.5,'rgba(150,214,206,.42)');g0.addColorStop(1,'rgba(90,168,164,.6)');q.fillStyle=g0;q.beginPath();q.moveTo(X,4);q.lineTo(X+24,10);q.lineTo(X+24,-42);q.lineTo(X,-50);q.closePath();q.fill();q.strokeStyle='rgba(240,255,252,.95)';q.lineWidth=1;q.stroke()}ldBx(q,P,0,6,5,6,50,P.r,{r:1});ldBx(q,P,87,6,5,6,50,P.r,{r:1})});
   STCR.forEach((a,i)=>stCrate(a[0],a[1],1+(i%2),i&1))}
  if(B_('mag'))STFR.forEach((a,i)=>stCrate(a[0],a[1],1+(i*7%3>0?1:0),i&1))}
 return f0()}}
/* the solids of all that; walking lanes of 60 and more stay free between the rows */
function stSolids(){const o=[];if(FUT()){const p=POS.y1;for(const[dx,dy]of STSI)o.push({x:p.x+dx,y:p.y+dy+6,r:25});for(const[x,y]of STSK)o.push({x,y:y+2,w:62,h:28})}
 if(NE_ON&&B_('strip')){for(const y of STRR)o.push({x:STRX-6,y:y-12,w:(stRN()-1)*STRD+100,h:24});o.push({x:-150,y:3560,w:332,h:18});for(const[x,y]of STCR)o.push({x,y,w:72,h:30})}
 if(NE_ON&&B_('mag'))for(const[x,y]of STFR)o.push({x,y,w:72,h:30});return o}
{const f0=neSolids;neSolids=function(){return f0().concat(stSolids())}}
/* 1991 and later: the live model on a round table, a small works of light above it */
{const f0=drawTwin;drawTwin=function(...a){if(era()<7)return f0(...a);if(!AUTO()||!lv('twin')||!inView(TWINP.x,TWINP.y,90))return;const l=lv('twin'),t=RM?0:T;
 upA(TWINP.x,TWINP.y);try{ldS('twl',[40,34,44,34],0,0,(q,P)=>{q.fillStyle='rgba(20,34,40,.25)';q.beginPath();q.ellipse(8,20,34,12,0,0,TAU);q.fill();lkCyl(q,0,18,13,20,P.f?'#cfd8dc':'#7d8a90');lkCyl(q,0,4,29,7,P.f?'#eef3f4':'#c3cbce',{k:.42});q.fillStyle='#0f2a33';q.beginPath();q.ellipse(0,-1,25,10.4,0,0,TAU);q.fill();q.strokeStyle='rgba(127,224,255,.85)';q.lineWidth=1.4;q.stroke()});
  const g2=g.createLinearGradient(0,-40,0,2);g2.addColorStop(0,'rgba(127,224,255,0)');g2.addColorStop(1,'rgba(127,224,255,.34)');g.fillStyle=g2;g.beginPath();g.moveTo(-23,-1);g.lineTo(-30,-40);g.lineTo(30,-40);g.lineTo(23,-1);g.closePath();g.fill();
  g.strokeStyle='rgba(150,236,255,.85)';g.lineWidth=1;const bx=(x,y,w,h)=>{g.fillStyle='rgba(150,236,255,.2)';g.fillRect(x,y-h,w,h);g.strokeRect(x,y-h,w,h);g.beginPath();g.moveTo(x,y-h);g.lineTo(x+4,y-h-3);g.lineTo(x+w+4,y-h-3);g.lineTo(x+w,y-h);g.moveTo(x+w+4,y-h-3);g.lineTo(x+w+4,y-3);g.lineTo(x+w,y);g.stroke()};
  bx(-17,-7,11,10);bx(-2,-3,15,6);if(l>1)bx(3,-13,9,5);g.fillStyle=F.arc>0||F.rate>0?'#ffb45a':'#8a6a4a';g.fillRect(-14,-12,5,4);
  for(let k=0;k<3;k++){const u=(t*.35+k/3)%1;g.fillStyle=`rgba(255,214,150,${1-u})`;g.fillRect(-1+u*13,-8,2,1.6)}g.strokeStyle='rgba(127,224,255,.45)';g.beginPath();g.ellipse(0,-22-3*Math.sin(t*.8),24,8,0,0,TAU);g.stroke()}finally{upB()}}}
/* their shadows (5o_depth) */
DPG.push(A=>{if(FUT()){const p=POS.y1;for(const[dx,dy]of STSI)A(dpCyl(p.x+dx,p.y+dy+8,24,70))}if(!NE_ON)return;if(B_('strip'))for(const y of STRR)A(dpBox(STRX,y-8,(stRN()-1)*STRD+82,16,46));if(B_('mag'))for(const[x,y]of STFR)A(dpBox(x,y,72,30,52))});
