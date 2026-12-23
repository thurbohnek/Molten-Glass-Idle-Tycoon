/* ---------- Molten Glass: signs, the way of the glass, dirt, brooms, desks, freight, light and words of the works by era ----------
   Loaded after 5z_glass.js. The ground, halls and surroundings are in 5p_floor.js, people in 5p_people.js, vehicles and hoists in 5p_move.js. */
/* name plates: a white enamel sign with a bar in the hall's colour (the plate is the only box drawn as h 20, r 10, no edge) */
{const BX0=SK.box;SK.box=function(g,x,y,w,h,fill,edge,r){if(!(h===20&&r===10&&edge===null))return BX0(g,x,y,w,h,fill,edge,r);
 g.fillStyle='rgba(0,0,0,.28)';SK.rr(g,x+1,y+2,w,h,4);g.fill();g.fillStyle='#f7f3e6';SK.rr(g,x,y,w,h,4);g.fill();g.fillStyle=mix(fill,'#2a5a54',.35);SK.rr(g,x+2,y+3,3.4,h-6,1.5);g.fill();g.strokeStyle='rgba(47,74,70,.55)';g.lineWidth=1;SK.rr(g,x+.5,y+.5,w-1,h-1,4);g.stroke()}}
/* the closed batch yard is only faded, not blackened */
{const RJ0=drawRJ;drawRJ=function(){RJ0();const t=wgTier();if(t<2||!rjClosed()||rjGone()||FUT()||!inView(-368,570,560))return;const a=ZN.rjsup,b=ZN.rj;g.fillStyle='rgba(206,216,210,.34)';g.fillRect(a.x0,a.y0,a.x1-a.x0,b.y1-a.y0)}}
/* no safety striping anywhere: a painted trim strip instead */
SK.hazardBar=function(g,x,y,w,h){const t=wgTier();g.fillStyle=t===0?'#2c2f35':t===1?'#3f5752':t===2?'#5d8f86':'#a8cfc8';SK.rr(g,x,y,w,h,1.5);g.fill();g.fillStyle='rgba(255,255,255,.22)';if(w>h)g.fillRect(x+1,y+.4,w-2,h*.3);else g.fillRect(x+.4,y+1,w*.3,h-2)};
hazPat=function(){const t=wgTier();return t===0?'#6a5a44':WGC[t].kerb};
CK.haz=function(q,x,y,w,h){q.fillStyle='#3f5752';q.fillRect(x,y,w,h)};
{const CR0=SK.car;SK.car=function(g,x,y,w,h){if(!wgTier())return CR0(g,x,y,w,h);SK.shadow(g,x+3,y+4,w*.55,h*.55,.25);SK.box(g,x-w/2,y-h/2,w,h,'#5d7570','#2c3b38',3);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-w/2+2,y-h/2+2,w-4,3)}}
/* the way of the glass through the works: 0–2 a trodden path (engine hook in 5h), 3–4 glass pavement lights set in the floor,
   5–8 a painted walkway with small arrows, 9+ a strip of clear glass in the white floor */
{const FS0=flowStroke;flowStroke=function(q,clip){const t=wgTier();if(!t)return FS0(q,clip);const K=WGC[t];q.save();if(clip){q.beginPath();q.rect(clip[0],clip[1],clip[2]-clip[0],clip[3]-clip[1]);q.clip()}q.lineCap='butt';q.lineJoin='round';
 const pth=p=>{q.beginPath();p.p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]))};
 for(const p of FLOW.paths){const w=p.m?1:.72;
  if(t===1){pth(p);q.strokeStyle='rgba(225,212,185,.13)';q.lineWidth=26*w;q.stroke();for(let d=16;d<p.L-8;d+=22){const a=flowAt(p,d);if(!a)continue;q.save();q.translate(a.x,a.y);q.rotate(a.a);q.fillStyle='#3a3f3b';SK.rr(q,-5.5*w,-7*w,11*w,14*w,1.5);q.fill();for(const o of[-3.4,3.4]){q.fillStyle='rgba(150,214,196,.75)';SK.circ(q,0,o*w,2.5*w);q.fill();q.fillStyle='rgba(240,255,250,.7)';SK.circ(q,-.8,o*w-.8,.8);q.fill()}q.restore()}
   q.beginPath();flowChev(q,p,132,5);q.strokeStyle='rgba(240,228,200,.6)';q.lineWidth=2;q.stroke()}
  else{pth(p);q.strokeStyle=t===2?'rgba(47,147,132,.55)':'rgba(79,179,164,.35)';q.lineWidth=27*w;q.stroke();pth(p);q.strokeStyle=t===2?K.path:'#e2f3f0';q.lineWidth=23.5*w;q.stroke();
   q.beginPath();flowChev(q,p,p.m?96:120,t===2?6:5);q.strokeStyle=t===2?'rgba(47,147,132,.7)':'rgba(79,179,164,.6)';q.lineWidth=2.2;q.stroke()}}
 q.restore()}}
/* keeps the once-a-second check of the route, without the light pulses */
flowPulse=function(){FLOW.chk-=1/60;if(FLOW.chk<=0){FLOW.chk=1;if(flowKey()!==FLOW.key){FLOW.key='';bakeFloor()}}};

/* ======================= dirt: sand, ash and broken glass ======================= */
for(const k in DF_PLATE)DF_PLATE[k]=0;
/* (called by the floor job, 5q, when the new floor's mask is ready)
   the colours the dust is painted with: a little darker than the floor it lies on */
function dfTone(){const t=wgTier(),D=t===0?[[120,108,86],[44,38,32],[150,130,94],[104,86,62]]:t===1?[[150,140,120],[74,68,60],[176,158,122],[128,112,92]]:[[168,164,148],[128,130,124],[190,180,152],[156,148,130]];for(let i=0;i<4;i++)for(let j=0;j<3;j++)DFC[i][j]=D[i][j];DF.atl=null}
/* no oil, no rust: both stamps are left empty */
{const DA0=dfAtlas;dfAtlas=function(){const A=DA0();for(const L of[A.oil,A.rust])for(const c of L)c.width=c.width;return A}}
/* how strongly the floor dirt shows (hook in 5j): cleaner by the era, and softer on a light floor */
function wgDirtA(){return[1,.95,.85,.7,.6,.42,.36,.32,.28,.2,.16,.14,.12,.1,.1][era()]}
{const G5=['#7fcfb4','#a9d6c4','#c9a35a','#d8efe8','#6fb0d8'],SANDC=['#d8c595','#e4ddca','#c9b383','#b8a478'];
 const set=(k,o)=>Object.assign(DBR[k],o),glass={cf:.45,sp:1.35,L:[['shard',7,1,3.4],['shard',1,3.4,6],['gsand',2.4,4,10]],S:[['sandy',3,7,17]],n:40,m:3},sand={L:[['grain',4,.6,1.6],['gsand',3,4,11],['powder',1.6,5,12]],S:[['sandy',3,8,18]],n:44,m:3,pal:'ore'};
 for(const k of['scrap','pellet'])set(k,glass);set('ore',sand);set('coal',{L:[['gsand',3,4,9]],S:[['sandy',1,4,8]],n:8,m:1,pal:'ore'});set('lime',Object.assign({},sand,{pal:'lime'}));
 set('spatter',{ps:.4,L:[['gdrop',6,.7,2],['shard',3,1,2.8],['thread',2,5,12],['gsand',1,4,8]],S:[['sandy',2,6,14]],n:40,m:2,cf:.25,sp:1.5});set('slag',Object.assign({},glass,{L:[['shard',6,1.2,4.4],['gdrop',2,1,2.4],['gsand',2,5,10]]}));
 set('scale',{cf:.4,sp:1.3,L:[['shard',5,.8,2.4],['thread',1,4,9],['gsand',2,4,9]],S:[['sandy',2,5,13]],n:26,m:2});set('torch',{cf:.35,sp:1.2,L:[['shard',6,.8,2.4],['gsand',2,4,8]],S:[['sandy',2,5,12]],n:28,m:2});set('water',{ps:1.1,cf:.2,sp:1.2,L:[['gsand',1,4,8]],S:[['wring',4,8,20],['wet',2,8,18]],n:6,m:4});
 const DB0=dbDraw;dbDraw=function(q,d){const R=dxRng(d.v),x=d.x,y=d.y,s=d.s,a=d.a;
  switch(d.t){case'shard':{const c=G5[d.v%5],n=3+(d.v>>3)%2;q.fillStyle='rgba(20,30,26,.28)';dbPoly(q,x+.6,y+.8,s,a,dxRng(d.v),n,.45);q.fill();q.fillStyle=rgba(c,.78);dbPoly(q,x,y,s,a,dxRng(d.v),n,.45);q.fill();q.strokeStyle='rgba(245,255,250,.75)';q.lineWidth=.4;q.stroke();return}
  case'gdrop':q.fillStyle='rgba(20,30,26,.3)';SK.circ(q,x+.5,y+.7,s);q.fill();q.fillStyle=rgba(G5[d.v%5],.85);SK.circ(q,x,y,s);q.fill();q.fillStyle='rgba(255,255,255,.8)';SK.circ(q,x-s*.35,y-s*.35,s*.3);q.fill();return;
  case'thread':q.strokeStyle='rgba(225,245,238,.6)';q.lineWidth=.45;q.beginPath();q.moveTo(x-Math.cos(a)*s/2,y-Math.sin(a)*s/2);q.quadraticCurveTo(x+(R()-.5)*s*.6,y+(R()-.5)*s*.6,x+Math.cos(a)*s/2,y+Math.sin(a)*s/2);q.stroke();return;
  case'gsand':for(let k=0;k<12;k++){const u=R()*TAU,r=s*Math.sqrt(R());q.fillStyle=SANDC[floor(R()*3.99)];const w=.4+R()*.6;q.fillRect(x+Math.cos(u)*r,y+Math.sin(u)*r*.8,w,w)}return;
  case'sandy':q.fillStyle=`rgba(205,186,140,${.09+R()*.07})`;for(let k=0;k<3;k++){dbBlob(q,x+(R()-.5)*s*.6,y+(R()-.5)*s*.4,s*(.5+R()*.5),s*(.3+R()*.3),a+R(),R,8,.35);q.fill()}return}
  return DB0(q,d)}}
/* no glowing bits thrown on the floor */
dbHot=function(){};
/* drones belong to the future only */
{const DD0=drawDrones;drawDrones=function(){if(era()>=9)return DD0()}}
/* sweeping: by hand with wide brooms in eras 0–4 (slower), a small ride-on sweeper later */
{const NS0=nextSweep;nextSweep=function(){NS0();if(SWEEP.on&&era()<=4)SWEEP.v=max(120,SWEEP.v*.5)}}
/* dry brooms leave no damp floor and no brush rings */
CLEANCB.push((x,y,R)=>{if(era()>4)return;for(let yy=y-R;yy<=y+R;yy+=GC)for(let xx=x-R;xx<=x+R;xx+=GC){const c=gcell(xx,yy);if(c>=0)DF.damp[c]=-1e6}});
const WGSW=[{look:{skin:'#e0b48c',k:2},stack:[]},{look:{skin:'#a8724a',k:4},stack:[]},{look:{skin:'#f0c9a4',k:3},stack:[]}];
{const SW0=drawSweeper;drawSweeper=function(){if(era()>4)return SW0();if(!SWEEP.on||SWEEP.fade<=0||!inView(SWEEP.x,SWEEP.y,90))return;const d=Math.cos(SWEEP.a)>=0?1:-1;ctx.save();ctx.globalAlpha=SWEEP.fade;
 for(let i=0;i<3;i++){const p=WGSW[i],x=SWEEP.x-d*i*16,y=SWEEP.y-28+i*30,ph=T*8+i*2,s=RM?0:Math.sin(ph);p.face=d>0?'r':'l';p.moving=false;drawPerson(p,x,y,RM?0:Math.abs(s)*1.1,s*3,'#c9a35a',false);
  const bx=x+d*(20+s*5);ctx.strokeStyle='#9a7a50';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+d*4,y-17);ctx.lineTo(bx,y+1);ctx.stroke();ctx.fillStyle='#5a4028';ctx.fillRect(bx-3,y-8,6,14);ctx.fillStyle='#8a6a40';ctx.fillRect(bx-3+d*3,y-9,4,16);
  if(!RM)for(let k=0;k<4;k++){const f=(T*2+k/4+i*.3)%1;ctx.fillStyle=`rgba(210,195,160,${.35*(1-f)})`;circ(bx+d*(5+f*13),y+(hsh(k+i*3)-.5)*14-f*4,1.4+f*3);ctx.fill()}}
 ctx.restore()}}
{sweepBake=function(q,A,seed){for(const x of[-22,12])for(const sd of[-1,1])vTyre(q,x,sd*17,10,3.6);vPanel(q,-34,-16,46,32,6,'#3f9486',{hi:.25});vPanel(q,-30,-11,24,22,4,'#e9efe8',{hi:.1});q.fillStyle='#2b3a38';SK.rr(q,-3,-8,11,16,4);q.fill();q.fillStyle='#e8b48f';SK.circ(q,2,0,4);q.fill();q.fillStyle='#f3f1e6';SK.circ(q,1,0,4.4);q.fill();q.strokeStyle='#22302e';q.lineWidth=1.6;SK.circ(q,12,0,4.6);q.stroke();vPanel(q,16,-17,10,34,4,'#d5ddd6',{hi:.1});q.fillStyle='#39423f';q.fillRect(26,-22,4,44);vLight(q,-40,-26,74,52)}}

/* the desks of eras 3–8: a sheet-metal desk with round gauges and levers, later a pale one with screens */
{const DK0=desk;desk=function(x,y,lab,on,arm,n){const e=era();if(e<=2||e>8)return DK0(x,y,lab,on,arm,n);if(!inView(x,y,80))return;const q=ctx,ns=max(1,n||1),hw=max(20,(ns*SEAT+14)/2),old=e<=4,c=old?['#4d6a61','#6b8b80','#3a5048']:['#c9d3d0','#eef3f0','#9fb0ac'];
 shadow(x+2,y+9,hw+3,6,.3);q.fillStyle=c[2];rr(x-hw,y-2,2*hw,13,2);q.fill();q.fillStyle=c[0];rr(x-hw,y-11,2*hw,12,2);q.fill();q.fillStyle=c[1];q.fillRect(x-hw+1,y-11,2*hw-2,1.8);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;if(old){for(const[o,k]of[[-5.4,0],[5.4,1]]){q.fillStyle='#2a3a35';circ(sx+o,y-4.6,4.2);q.fill();q.fillStyle='#f4efdc';circ(sx+o,y-4.6,3.3);q.fill();const a=-2.3+(on?1.6+.35*(RM?0:Math.sin(T*1.7+i*2+k)):.2)*1.1;q.strokeStyle='#a8352c';q.lineWidth=.9;q.beginPath();q.moveTo(sx+o,y-4.2);q.lineTo(sx+o+Math.cos(a)*2.9,y-4.4+Math.sin(a)*2.9);q.stroke()}q.fillStyle='#d8b064';q.fillRect(sx-4,y+4,8,2.4)}
  else{q.fillStyle='#2b3f47';rr(sx-8,y-9,16,8.6,1.4);q.fill();q.fillStyle=on?(e<=6?'#8fd0a8':'#a9e0ea'):'#6f8288';q.fillRect(sx-6.8,y-7.9,13.6,6.4);q.fillStyle='rgba(20,50,50,.5)';q.fillRect(sx-5.6,y-6.6,6,1);q.fillRect(sx-5.6,y-4.4,9,1);q.fillStyle='#7f918e';q.fillRect(sx-6,y+2,12,2.6)}}
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-4;q.strokeStyle='#d8dedc';q.lineWidth=2.2;q.beginPath();q.moveTo(ax,y-3);q.lineTo(ax+Math.cos(a)*11,y-3+Math.sin(a)*11);q.stroke();q.fillStyle='#b8402c';circ(ax+Math.cos(a)*11,y-3+Math.sin(a)*11,2.4);q.fill()}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34})}}
/* ======================= vehicles and freight ======================= */
{const S0=new Map(),spr=(key,w,h,fn)=>{let c=S0.get(key);if(!c){if(S0.size>160)S0.clear();c=document.createElement('canvas');c.width=Math.ceil((w+4)*3);c.height=Math.ceil((h+5)*3);const q=c.getContext('2d');if(q){q.setTransform(3,0,0,3,3,3);fn(q)}c.w=w+4;c.h=h+5;S0.set(key,c)}return c},put=(c,x,y)=>g.drawImage(c,x-1,y-1,c.w,c.h);
 const GL=['#4f8f6a','#8a5a2a','#a9d6c4','#7fb4c8'];
 /* a crate or pallet of bottles seen from above; k picks the glass colour. Under a roof of film from era 5 on */
 const crate=(w,h,k,t)=>spr('c'+w+'|'+h+'|'+(k%4)+t,w,h,q=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(1.4,2.2,w,h);q.fillStyle=t<2?'#8a6844':'#c9a878';q.fillRect(0,0,w,h);q.fillStyle=t<2?'#2f2114':'#dfe9e6';q.fillRect(1.2,1.2,w-2.4,h-2.4);const st=t<2?4.1:3.5,nx=max(1,floor((w-2.4)/st)),ny=max(1,floor((h-2.4)/st)),sx=(w-2.4)/nx,sy=(h-2.4)/ny,c=GL[k%4];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=1.2+(i+.5)*sx,y=1.2+(j+.5)*sy,r=min(sx,sy)*.44;q.fillStyle=c;SK.circ(q,x,y,r);q.fill();q.fillStyle=mix(c,'#ffffff',.55);SK.circ(q,x,y,r*.42);q.fill()}
  if(t>=2){q.fillStyle='rgba(240,252,255,.28)';q.fillRect(0,0,w,h);q.fillStyle='rgba(255,255,255,.6)';q.beginPath();q.moveTo(w*.15,0);q.lineTo(w*.3,0);q.lineTo(w*.12,h);q.lineTo(0,h);q.lineTo(0,h*.7);q.fill();q.strokeStyle='rgba(90,120,120,.5)';q.lineWidth=.6;q.strokeRect(.3,.3,w-.6,h-.6)}
  else{q.fillStyle='rgba(255,226,180,.35)';q.fillRect(0,0,w,.8);q.fillStyle='#5a4028';q.fillRect(w/2-.8,0,1.6,h)}});
 /* sheets of glass leaning on an A-shaped frame, seen from above: the edges of the panes and the pale faces on both sides */
 const aframe=(w,h,t)=>spr('a'+w+'|'+h+t,w,h,q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(1.4,2.2,w,h);q.fillStyle=t<2?'#7a5a38':'#4f7f8c';q.fillRect(0,0,w,h);const n=max(2,floor((h/2-1)/1.5));for(const s of[0,1])for(let i=0;i<n;i++){const y=s?h-1-(i+1)*1.5:1+i*1.5;q.fillStyle=i%2?'#d9f1ec':'#9fd4cb';q.fillRect(1.5,y,w-3,1.3)}q.fillStyle=t<2?'#4a3420':'#2f5661';q.fillRect(0,h/2-.9,w,1.8);for(const x of[.14,.5,.86])q.fillRect(w*x-.9,0,1.8,h);q.fillStyle='rgba(255,255,255,.55)';q.fillRect(w*.2,1,w*.1,h-2)});
 /* a pallet of white fibre spools */
 const spools=(w,h)=>spr('s'+w+'|'+h,w,h,q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(1.4,2.2,w,h);q.fillStyle='#c9a878';q.fillRect(0,0,w,h);const r=min(3.9,h/4),nx=floor(w/(2*r)),ny=max(1,floor(h/(2*r)));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)*w/nx,y=(j+.5)*h/ny;q.fillStyle='#b9c4c8';SK.circ(q,x,y,r*.95);q.fill();q.fillStyle='#f8fbfb';SK.circ(q,x,y,r*.8);q.fill();q.fillStyle='#5f9a92';SK.circ(q,x,y,r*.3);q.fill()}});
 const cont=(w,h,k)=>spr('k'+w+'|'+h+'|'+k%5,w,h,q=>{const c=['#2f8f84','#c9683a','#e6e2d4','#3f6f9a','#d0a63a'][k%5];q.fillStyle='rgba(0,0,0,.35)';q.fillRect(1.4,2,w,h);q.fillStyle=c;q.fillRect(0,0,w,h);q.fillStyle='rgba(0,0,0,.16)';for(let x=2;x<w;x+=3)q.fillRect(x,0,1,h);q.fillStyle='rgba(255,255,255,.35)';q.fillRect(0,0,w,1);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(w/2-.4,0,.8,h);q.fillStyle='#ffffff';q.fillRect(w*.2,h*.3,5,h*.42);q.fillRect(w*.72,h*.3,5,h*.42)});
 const T1=()=>{const e=era();return e<=4?1:2},flat=()=>B_('strang')||B_('vv');
 /* while a vehicle draws its load, the engine's bar and bundle are these goods */
 const freight=(fn,mode)=>function(...a){const b0=SK.bundle,r0=SK.billetBar,t=T1();
  SK.billetBar=(q,x,y)=>{const k=Math.round((y+96)/24)*2+(x>-10?1:0);put(k%5>2&&flat()?aframe(28,20,t):crate(28,20,k>>1,t),x,y-8)};
  SK.bundle=(q,x,y,L)=>{const i=mode==='train'?Math.round((y-POS.railY+18)/4.6):0,k=Math.round((x+y)/7)&1023;
   if(mode==='ship')put(t>1?cont(L,7.4,Math.round(x/96)*2+Math.round(y/8)*3):crate(L,7.4,Math.round(x/96),t),x,y);
   else if(mode==='train'){for(let j=0;j<4;j++)put(j===2&&flat()?aframe(24.6,4.6,t):crate(24.6,4.6,j+(i>>1),t),x+j*26,y);if(i===7)wgRoof(x-8,POS.railY)}
   else if(mode==='h2')put(k%2?spools(L,17):crate(L,17,k,t),x,y-2);else put(k%3===0&&flat()?aframe(L,17,t):crate(L,17,k%4,t),x,y-2)};
  try{return fn.apply(this,a)}finally{SK.bundle=b0;SK.billetBar=r0}};
 /* the closed roof of a full wagon */
 const roof=()=>{const e=era(),s=e<=2?0:e<=4?1:2;return spr('roof'+s,120,44,q=>{const c=['#6f5238','#6b4a3c','#4d8a80'][s],gr=q.createLinearGradient(0,0,0,44);gr.addColorStop(0,mix(c,'#ffffff',.12));gr.addColorStop(.5,mix(c,'#ffffff',.3));gr.addColorStop(1,mix(c,'#000000',.25));q.fillStyle=gr;SK.rr(q,1,1.5,118,41,3);q.fill();q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=.8;for(let x=12;x<118;x+=s===2?18:9){q.beginPath();q.moveTo(x,2);q.lineTo(x,42);q.stroke()}q.fillStyle='rgba(0,0,0,.3)';q.fillRect(1,21.4,118,1.2);for(const x of[30,90]){q.fillStyle=mix(c,'#ffffff',.4);SK.rr(q,x-5,18,10,8,2);q.fill()}if(s===2){q.fillStyle='#f4f7f3';q.fillRect(46,7,28,8);q.fillStyle='#2f8f84';q.fillRect(49,10,22,2)}})};
 const wgRoof=(x,y)=>put(roof(),x,y-22);
 const cars=k=>(...a)=>era()===8?false:k(...a);/* 2024: lorries, rail and ship as we know them; driverless pods come later */
 futTruckV=cars(futTruckV);futTruckH=cars(futTruckH);futFeeder=cars(futFeeder);futTrain=cars(futTrain);futShip=cars(futShip);
 drawTruckV=freight(drawTruckV,'v');drawTruckH=freight(drawTruckH,'h2');drawFeeder=freight(drawFeeder,'f');drawTrain=freight(drawTrain,'train');drawShip=freight(drawShip,'ship')}
/* the covered wagon with its roof slid open: boarded floor and low sides, so the goods show while it is loaded */
{const WB0=wagonBake;wagonBake=function(q,s,A,seed){if(s===0)return WB0(q,s,A,seed);const W=120,c=s===1?'#6b4a3c':'#4d8a80';vShadow(q,3,-18,W,40,4,.8);for(const x of[14,28,92,106])for(const sd of[-1,1])vTyre(q,x,sd*22.4,9,3.2);
 q.fillStyle='#2a2c30';q.fillRect(-3,-2.5,4,5);q.fillRect(W-1,-2.5,4,5);vPanel(q,0,-22,W,44,3,c,{hi:.25});q.fillStyle='rgba(0,0,0,.35)';q.fillRect(5,-18.5,W-10,37);vPlanks(q,6,-17.5,W-12,35,1,6,s===1?'#8a6c4a':'#b89a70',{seed,joint:1});q.fillStyle='rgba(0,0,0,.25)';q.fillRect(6,-17.5,W-12,3);
 q.fillStyle='rgba(255,255,255,.2)';q.fillRect(1,-22,W-2,1);vGrime(q,-2,-24,W+4,48,A*.5,seed,{dust:.6,rust:0,dc:[128,120,106]})}}
/* only soft goods-yard colours on the lorries: green and cream 3–4, teal and white later */
{const TB0=truckBake;truckBake=function(q,L,s,A,seed){if(s===0)return TB0(q,L,s,A,seed);TB0(q,L,s,A*.45,seed);q.save();q.globalCompositeOperation='source-atop';const c=s===1?'#4d6b3f':s===2?'#d9e4de':'#eef4f2';q.globalCompositeOperation='color';q.fillStyle=c;SK.rr(q,L.c0,-L.cw,L.c1-L.c0-6,2*L.cw,4);q.fill();if(s===2){q.globalCompositeOperation='soft-light';q.fillStyle='#ffffff';q.fill()}q.globalCompositeOperation='source-atop';q.fillStyle=s===1?'#e9dfc0':'#2f9384';q.fillRect(L.c0+3,-L.cw*.8,5,L.cw*1.6);q.restore()}}

/* ======================= hoists instead of heavy cranes (eras 3–14) =======================
   One slim beam on a light runway and an electric hoist on it. Cullet and sand hang in a small grab, flat glass in a frame with
   suction cups. Drawn instead of the engine's double-girder crane; positions and movement are the engine's. */
const WGK=()=>{const t=wgTier();return t===1?['#5f7a72','#86a198','#3d524c']:t===2?['#dfe6e2','#ffffff','#93a5a1']:['#ffffff','#ffffff','#a9bfbc']};
{const CD0=crnDraw;crnDraw=function(c){if(!wgTier())return CD0(c);const d=c.d,x=c.x,y=c.y;if(c.id==='ose'||c.id==='skrap'&&era()>=8||!inView(x,(d.y0+d.y1)/2,(d.y1-d.y0)/2+30))return;const K=WGK(),[rt,rb]=crnRails(c.id,d),man=G.crane===c.id,hl=1-c.h,busy=c.state&&c.state!=='idle',a=max(rt,VY0-10),b=min(rb,VY1+10);
 if(b>a){g.fillStyle='rgba(20,30,28,.16)';g.fillRect(x+7,a+6,7,b-a);g.fillStyle=K[2];g.fillRect(x-4,a,8,b-a);g.fillStyle=K[0];g.fillRect(x-3,a,6,b-a);g.fillStyle=K[1];g.fillRect(x-3,a,1.6,b-a)}
 for(const ry of[rt,rb]){g.fillStyle=K[2];SK.rr(g,x-13,ry-4,26,8,2);g.fill();g.fillStyle=K[0];SK.rr(g,x-12,ry-3.4,24,5,1.6);g.fill();g.fillStyle='#3a4744';for(const o of[-8,8]){SK.circ(g,x+o,ry+2.4,2);g.fill()}}
 /* the load hangs on two thin ropes and swings a little */
 const t=RM?0:T,sw=busy?Math.sin(t*2.6+x*.01)*1.6:0,hx=x+sw,hy=y+8+9*hl,on=c.load>0||(c.pay&&c.pay.length>0);
 SK.shadow(g,hx+5+5*c.h,hy+8+8*c.h,c.id==='mag'?20:11,c.id==='mag'?11:8,.25);
 if(c.id==='mag'){/* suction frame, with the sheet of glass under it */
  if(on){const n=c.pay?c.pay.length:1;for(let i=min(n,3)-1;i>=0;i--){g.fillStyle='#6fb8ad';g.fillRect(hx-21,hy-10+i*1.8,42,22);g.fillStyle='#cdeee8';g.fillRect(hx-21,hy-11+i*1.8,42,21)}g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.moveTo(hx-14,hy-11);g.lineTo(hx-6,hy-11);g.lineTo(hx-13,hy+10);g.lineTo(hx-21,hy+10);g.fill()}
  g.strokeStyle=K[2];g.lineWidth=2.6;g.strokeRect(hx-14,hy-6,28,12);g.beginPath();g.moveTo(hx,hy-6);g.lineTo(hx,hy+6);g.stroke();for(const ox of[-14,0,14])for(const oy of[-6,6]){g.fillStyle='#23302e';SK.circ(g,hx+ox,hy+oy,3.2);g.fill();g.fillStyle='#d9803a';SK.circ(g,hx+ox-.4,hy+oy-.5,1.7);g.fill()}
  SK.line(g,x-3,y+2,hx-5,hy,'#3a4744',1);SK.line(g,x+3,y+2,hx+5,hy,'#3a4744',1)}
 else{/* a small two-shell grab */SK.line(g,x-2.5,y+2,hx-2.5,hy-5,'#3a4744',1);SK.line(g,x+2.5,y+2,hx+2.5,hy-5,'#3a4744',1);const op=c.state==='toPick'||c.state==='down'&&!on?1:0,w=8+op*2.5;
  if(on){const col=c.id==='malm'?['#d8c595','#e9dcb4']:['#8fd0b8','#d6f0e8','#c9a35a'];for(let i=0;i<9;i++){g.fillStyle=col[i%col.length];g.save();g.translate(hx+(hsh(i)-.5)*13,hy+(hsh(i*3)-.5)*9);g.rotate(i);g.fillRect(-1.8,-1.4,3.6,2.8);g.restore()}}
  for(const s of[-1,1]){g.fillStyle=mix(K[2],'#2a3a36',.3);g.beginPath();g.moveTo(hx+s*1,hy-6);g.lineTo(hx+s*w,hy-4);g.quadraticCurveTo(hx+s*(w+2.4),hy+2,hx+s*(w-2),hy+8);g.lineTo(hx+s*(1+op*3),hy+7);g.lineTo(hx+s*(1.4+op*2),hy);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.fillRect(hx+s*w-(s>0?2.6:-1),hy-3,1.6,7)}}
 /* the hoist on the beam */
 g.fillStyle='rgba(20,30,28,.2)';SK.rr(g,x-7,y-7,18,16,3);g.fill();g.fillStyle=K[2];SK.rr(g,x-9,y-9,18,15,3);g.fill();g.fillStyle=wgTier()===1?'#b98a3e':'#2f9384';SK.rr(g,x-8,y-8,16,12,2.4);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-7,y-7,14,2);g.fillStyle='#2c3b38';for(let i=0;i<4;i++)g.fillRect(x-5+i*3,y-3.4,1.6,5);
 if(man){g.strokeStyle='#e3a33c';g.lineWidth=2;SK.circ(g,x,y,30);g.stroke()}}}
{const RW0=crnRunway;crnRunway=function(f,id,st){if(!wgTier()||st)return RW0(f,id,st);if(id==='ose'||id==='skrap'&&era()>=8)return;const c=CRm[id],d=c&&c.d;if(!d)return;const K=WGK(),x0=d.x0-24,x1=d.x1+24;for(const ry of crnRails(id,d)){f.fillStyle='rgba(20,30,28,.2)';f.fillRect(x0,ry+2,x1-x0,4);for(let x=x0+10;x<x1;x+=132){f.fillStyle='rgba(20,30,28,.25)';f.fillRect(x-1,ry-2,8,9);f.fillStyle=K[2];f.fillRect(x-4,ry-5,8,10)}f.fillStyle=K[2];f.fillRect(x0,ry-2,x1-x0,4);f.fillStyle=K[0];f.fillRect(x0,ry-2,x1-x0,2.2)}}}
/* the man at the hoist walks below it with a push-button box on a cable */
{const CD1=crnDriver,WK={};crnDriver=function(c,col){if(!wgTier())return CD1(c,col);const id=c.id,m=WK[id]||(WK[id]={gi:id.length+2,r:id,stack:[1],face:'d',moving:false,x:c.x});const x=c.x+26,y=clamp(c.y+44,c.d.y0+40,c.d.y1-6);if(!inView(x,y,60))return;const mv=!RM&&Math.abs(x-m.x)+Math.abs(y-(m.y||y))>.15;m.x=x;m.y=y;m.face='l';
 g.strokeStyle='#2c3b38';g.lineWidth=1;g.beginPath();g.moveTo(c.x+6,c.y);g.quadraticCurveTo(x-8,y-30,x-9,y-20);g.stroke();drawPerson(m,x,y,mv?Math.abs(Math.sin(T*8))*1.2:0,mv?Math.sin(T*8)*3:0,col);g.fillStyle='#e3a33c';g.fillRect(x-11,y-22,4,6)}}
{const BP0=crnBeaconPt;crnBeaconPt=function(c){return wgTier()?{x:-9e4,y:0}:BP0(c)}}
beacon=function(){};

/* ======================= light =======================
   Dark halls lit by the fire, daylight from small roof windows and a few oil lamps (0–2), electric lamps (3–4), bright from 1962 on (a
   breath of shade in the hall until the works is glazed over). Drawn in screen space after the world and before the glow pass, so glows
   and labels lie on top; every ring keeps its own light. It works with the light pass on the floor (5o: panes and cast shadows): the
   panes shine through the holes made here. The little picture is only painted again when the camera, the player or the fire has moved. */
var darkPass;
{let HS=null,DC=null,KEY='';const holeSpr=()=>{if(HS)return HS;HS=document.createElement('canvas');HS.width=HS.height=128;const q=HS.getContext('2d');if(q){const gr=q.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,128,128)}return HS};
 const KD=[.6,.52,.44,.3,.17];
 darkPass=function(){if(FUT()||END.on)return;const e=era(),k=KD[e];if(!k)return;const W=cssW,H=cssH,R=e<=2?.5:.34;if(!DC)DC=document.createElement('canvas');const pw=Math.ceil(W*R),ph=Math.ceil(H*R);if(DC.width!==pw||DC.height!==ph){DC.width=pw;DC.height=ph;KEY=''}
  const sx=x=>((x-cam.x)*zoom+W/2)*R,sy=y=>((y-cam.y)*zoom+H/2)*R,sr=r=>r*zoom*R,on=!F.stop,fl=RM||!on?1:Math.round((.92+.08*Math.sin(T*7.3)*Math.sin(T*3.1))*50)/50;
  const key=[e,cam.x*4|0,cam.y*4|0,zoom*1e4|0,fl,on,P.x*.5|0,P.y*.5|0,S.ph,slagOn(),FLJ.n].join();
  if(key!==KEY){KEY=key;const q=DC.getContext('2d'),hs=holeSpr();q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,pw,ph);
   q.fillStyle=`rgba(18,14,8,${(k*.2).toFixed(3)})`;q.fillRect(0,0,pw,ph);const lamps=[];
   /* halls are darker than the yard */
   q.fillStyle=`rgba(14,9,6,${(k*.78).toFixed(3)})`;for(const z of ZONES){if(z.ne||!wgIsHall(z))continue;const X=sx(z.x0),Y=sy(z.y0),w=sr(z.x1-z.x0),h=sr(z.y1-z.y0);if(X>pw||Y>ph||X+w<0||Y+h<0)continue;q.fillRect(X,Y,w,h);for(const l of wgLamps(z))lamps.push(l)}
   q.globalCompositeOperation='destination-out';const hole=(x,y,r,a)=>{const X=sx(x),Y=sy(y),r1=sr(r);if(!(a>0)||X<-r1||Y<-r1||X>pw+r1||Y>ph+r1)return;q.globalAlpha=min(1,a);q.drawImage(hs,X-r1,Y-r1,2*r1,2*r1)};
   if(on){hole(F.x,F.y,e<=2?330:300,.95*fl);hole(F.x+150,F.y-20,150,.7*fl)}
   if(e<=2){hole(F.x-232,F.y,150,.55);hole(F.x+232,F.y+40,130,.5)}
   if(B_('lf'))hole(POS.lf.x,POS.lf.y,140,.6*fl);
   if(e>=3){/* the glass runs in open channels to the machine and the sheet line: a chain of glow */for(let x=930;x<=1262;x+=110)hole(x,600,80,.55*fl);for(const y of[480,360,250,720,820])hole(1262,y,70,.45*fl);hole(1480,244,110,.6*fl)}
   hole(POS.pit.x+LH.x0+20,POS.pit.y,170,.75*fl);hole(POS.pit.x,POS.pit.y,220,.35);
   /* the panes of daylight on the floor (0–2), the pendant lamps (3–4), and the lamps on their posts */
   for(const[x,y]of lamps)e<=2?hole(x,y,105,.42+.1*e):hole(x,y,175,.85);for(const[x,y]of lfLampPts())hole(x+2,y-24,e<=2?95+e*12:120,.8);
   const ring=[POS.tapPad,POS.plate,POS.drop,POS.bil1];if(!rjClosed())ring.push(POS.skip);if(TGm.rjsale.open())ring.push(POS.rjsale);if(slagOn())ring.push(POS.slagp);for(const r of ring)if(r)hole(r.x,r.y,92,1);
   hole(P.x,P.y,e<=2?85:110,.7);q.globalAlpha=1}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=true;ctx.drawImage(DC,0,0,pw,ph,0,0,W*dpr,H*dpr);
  if(e<=2&&on){const X=sx(F.x)/R*dpr,Y=sy(F.y)/R*dpr,r=330*zoom*dpr;if(X>-r&&Y>-r&&X<W*dpr+r&&Y<H*dpr+r){ctx.globalCompositeOperation='soft-light';const gr=ctx.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(255,150,60,.32)');gr.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gr;ctx.fillRect(X-r,Y-r,r*2,r*2)}}
  ctx.restore()}}

/* ======================= words ======================= */
/* put the base words back first; the first hud() lays the words of the era over them again */
eraTxt=-1;while(eraTxtOld.length){const[o,k,v]=eraTxtOld.pop();o[k]=v}
Object.assign(EN,{'VASK':'SWEEP','Vaskelaget rydder: {0}':'The floor crew is on its way: {0}','Vaskelaget vasker {0} haller':'The floor crew sweeps {0} halls','Vask hvert {0}. min':'Sweeps every {0} min','Verket er rent':'The floors are clean','Renholdsavtale':'Sweep the floor',
 'Kranfører':'Hoist operator','KRANFØRER':'HOIST','KRANPULT':'HOIST DESK','Kran':'Hoist','kran':'hoist','skrapkran':'cullet hoist','chargeringskran':'cullet hoist','magnetkran':'sheet hoist','Magnetkran':'Sheet hoist','Større magnet':'Bigger grab',
 'Flaskehals: chargeringskranen':'Bottleneck: cullet hoist','Skrapkranen henter skrap selv.':'The cullet now goes to the furnace without your help.','Malmkranen henter malm selv.':'The wheelers now fetch the sand by themselves.','Kranen kjører selv igjen':'The hoist runs by itself again','venter på kranen':'waiting for the hoist',
 'Kranen fyller ikke linja raskt nok – kjøp Skrapkran eller Større magnet.':'The hoist cannot keep the belt full. Buy Cullet hoist or Bigger grab.','Chargeringskranen legger skrapet langs hele chargeringsseksjonen – ingen trenger å bære skrap.':'The hoist lays the cullet along the whole belt, so nobody has to carry it.',
 'Toget betaler mer per tonn enn lastebilen.':'The railway pays more per tonne than the truck.','MAGLEV':'FREIGHT','Lastebil':'Truck'});
if(EN['Skrapkran']!=null)EN['Skrapkran']='Cullet hoist';
{const one=(gr,k,t)=>{const o=IX[gr]&&IX[gr][k];if(o)o[1]=t},two=(gr,k,h,t)=>{const o=IX[gr]&&IX[gr][k];if(o){o[2]=h;o[3]=t}};
 one('up','kran','A light electric hoist with a grab takes cullet from the heap to the furnace by itself. Each level lifts more and runs faster.');
 one('up','magnet','A bigger grab on the cullet hoist: each level lifts more cullet per trip.');
 one('up','magkran','A hoist with rubber suction cups lifts flat glass by its face and moves it to the lehr by itself. No hands touch the glass.');
 one('up','osekran','Faster carriers: the bottles leave the shop sooner and the empty trays come back sooner.');
 one('up','truck','The base price for everything you sell. The railway and the ship pay a little extra on top of it. Every new station also lifts the price.');
 one('up','renh','Sweep the floor: a crew comes by itself and sweeps up broken glass and sand in the dirtiest hall, every 6, then 3, then 1.5 minutes. The dust also settles more slowly.');
 one('up','togp','A better railway contract: the train pays more per tonne. So does the ship, once the port is built.');
 one('up','kaip','A better shipping contract: the ship pays more per tonne. It always pays the most.');
 one('op','skrap','Hoist operators run the cullet hoist from the desk or walk along with the push buttons. Each operator gives it a bigger lift and a little more speed.');
 one('hire','all','When a hoist or a conveyor does the job, they wait at the desk.');
 one('zone','salg1','Despatch: the truck buys everything you bring. Money from your hands is stacked next to it.');
 one('zone','salg2','Despatch 2: a second truck for the goods at the far end of the works.');
 one('zone','utlast','Despatch yard: covered wagons on the rail siding, and the container ship at the port. Both pay more per tonne than the truck.');
 two('ring','bil1','Truck','Buys all your glass at the contract price. Bottles stand in crates and on pallets. Flat glass stands upright on A-shaped frames.');
 two('ring','bil2','Truck 2','Buys all your glass at the contract price.');
 two('ring','tog','Rail siding','Covered wagons keep the glass dry. The railway pays more per tonne than the truck.');
 two('ring','kai','Container port','The container ship pays the best price. The glass is packed in crates inside the containers.');
 two('misc','ctl_skrap','Hoist desk','The operators sit here. The cullet hoist runs by itself.');
 two('misc','ctl_mag','Hoist desk','The sheet hoist is watched from here. It runs by itself.');
 two('misc','pult','Desk','The operators run the station from here. Hoists, conveyors and carts move the glass.');
 two('cs','crane','Cullet hoist','A light hoist with a grab. It takes cullet from the heap and spreads it evenly along the belt, so nobody has to carry it.');
 one('crane','skrap','A light hoist with a grab moves cullet from the heap to the furnace by itself.');
 one('crane','mag','A hoist with suction cups lifts the sheets of glass and lays them down at the lehr.');
 one('crane','malm','Wheelers take sand to the scale by themselves.')}
/* one word per age for the thing that fetches the glass: wagon, lorry, truck (kept when another file already set it) */
{const W0={up:{kran:['Wheelers: men with wooden barrows who take cullet from the heap to the furnace by themselves. Each level is a bigger load and a quicker man.']},crane:{skrap:['Wheelers take cullet from the heap to the furnace by themselves.']},zone:{salg1:['Despatch: the horse wagon buys everything you bring. Money from your hands is stacked next to it.']},
  ring:{bil1:['Horse wagon','Buys all your glass at the contract price. The bottles stand in wooden crates packed with straw.']},hire:{all:['Hands who are not needed wait at the bench.']}},
  L0={ring:{bil1:['Lorry','Buys all your glass at the contract price. Bottles stand in wooden crates. Flat glass stands upright on A-shaped frames.'],bil2:['Lorry 2','Buys all your glass at the contract price.']},zone:{salg2:['Despatch 2: a second lorry for the goods at the far end of the works.'],salg1:['Despatch: the lorry buys everything you bring. Money from your hands is stacked next to it.']}},
  T0={zone:{salg1:['Despatch: the truck buys everything you bring. Money from your hands is stacked next to it.']}},
  put=(n,en,ix)=>{const E=ERATXT[n]||(ERATXT[n]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};for(const k in en)if(E.en[k]==null)E.en[k]=en[k];for(const gr in ix){const o=E.ix[gr]||(E.ix[gr]={});for(const k in ix[gr])if(o[k]==null)o[k]=ix[gr][k]}},
  words=(w,W)=>({'Selg støpeblokkene på <span>lastebilen</span>':'Sell the bottles at the <span>'+w+'</span>','lastebil':w,'lastebilen':'the '+w,'Lastebil':W,'lastebil 2':w+' 2','Leveres nå til {0} · ×{1} lastebilprisen':'Delivering to the {0} now · ×{1} the '+w+' price','Priser per tonn (lastebil)':'Prices per tonne ('+w+')','Pris: lastebil ×{0}':'Price: '+w+' ×{0}','bil · tog':w+' · train','bil · tog · kai':w+' · train · ship','Toget betaler mer per tonn enn lastebilen.':'The railway pays more per tonne than the '+w+'.'});
 const men={'Skrapkran':'Cullet wheelers','skrapkran':'cullet wheelers','Kranfører':'Wheeler','KRANFØRER':'WHEELERS','Skrapkranen henter skrap selv.':'The wheelers now fetch the cullet by themselves.','Kran':'Wheelers','kran':'wheelers','vogner':'barrows'};
 for(let n=0;n<=2;n++)put(n,Object.assign(words('wagon','Wagon'),men),W0);for(let n=3;n<=4;n++)put(n,words('lorry','Lorry'),L0);for(let n=5;n<=13;n++)put(n,words('truck','Truck'),T0)}
