/* ---------- Molten Glass: the by-products yard ----------
   Three plots in the engine (slagmill, dheat, co2). In the glassworks:
     slagmill  cullet crusher: spilled and mixed glass that cannot go back to the furnace is broken, screened and sold as clean grains
     dheat     waste-heat boiler: the exhaust gas heats water, which warms homes nearby
     co2       1955–1991: dust filter for the exhaust gas; from 2024: CO₂ capture
   Loaded after 5zh_words.js. Footprints are BYPG, the same as the engine's solid blocks. */
function byPal(){return ldPal()}
const BYC=['#6fae8c','#bfe0dc','#a9763c','#8fc9b4'];
function byShard(q,x,y,s,k){const a=hsh(k)*TAU,p=[[a,1,.7],[a+2,.8,.6],[a+3.6,1,.7]].map(c=>[x+Math.cos(c[0])*s*c[1],y+Math.sin(c[0])*s*c[2]]);q.fillStyle=lkL(BYC[k&3],-.12);q.beginPath();p.forEach((c,i)=>i?q.lineTo(c[0],c[1]):q.moveTo(c[0],c[1]));q.closePath();q.fill();q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=.7;q.beginPath();q.moveTo(p[0][0],p[0][1]);q.lineTo(p[1][0],p[1][1]);q.stroke();q.fillStyle='rgba(255,255,255,.24)';q.beginPath();q.moveTo(p[0][0],p[0][1]);q.lineTo(p[1][0],p[1][1]);q.lineTo(x,y);q.fill()}
/* a low concrete slab everything on a plot stands on */
const bySlab=(q,P,X,y0,y1)=>{const c=P.f?'#e3e9ed':P.k===2?'#a7b0b5':'#6c706a';lkBox(q,X.x0,y0,X.x1-X.x0,y1-y0,4,c,{r:5});q.strokeStyle='rgba(0,0,0,.1)';q.lineWidth=1;q.beginPath();for(let x=X.x0+44;x<X.x1-8;x+=44){q.moveTo(x,y0);q.lineTo(x,y1-4)}q.stroke()};
function byCrusher(P,X,y0,y1,l,run){const ym=(y0+y1)/2,t=RM||!run?0:T,f=Math.round(min(1,l/10)*10)/10,mx=X.x0+134,mw=72,my=ym-20,hx=X.x0+104;
 ldB('byk'+f,X.x0-6,y0-34,X.x1+8,y1+12,(q,P)=>{bySlab(q,P,X,y0,y1);
  /* bay with a heap of mixed broken glass */ldBx(q,P,X.x0+4,ym-34,62,7,18,P.f?P.r:P.k===2?'#b7bdbd':'#7d817a',{r:2});q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(X.x0+38,ym+22,34,15,0,0,TAU);q.fill();q.fillStyle='#5f8f7d';q.beginPath();q.moveTo(X.x0+4,ym+20);q.quadraticCurveTo(X.x0+20,ym-26,X.x0+34,ym-22);q.quadraticCurveTo(X.x0+52,ym-20,X.x0+64,ym+20);q.quadraticCurveTo(X.x0+34,ym+36,X.x0+4,ym+20);q.fill();
  for(let i=0;i<64;i++){const u=hsh(i),v=hsh(i+40),h=1-Math.abs(u*2-1),x=X.x0+7+u*54,y=ym+24-v*(10+40*h**.8);byShard(q,x,y,4+hsh(i+9)*2.6,i)}
  /* crusher tower with its hopper */ldBx(q,P,hx-22,ym+2,44,24,46,P.b,{r:4,ac:P.a,riv:5});q.fillStyle='#141a1c';lkRR(q,hx-16,ym-32,32,24,3);q.fill();{const c=P.f?'#d5dde3':P.d;q.fillStyle=ldG(q,hx-22,0,hx+22,0,[lkL(c,.35),c,lkL(c,-.45)]);q.beginPath();q.moveTo(hx-20,ym-62);q.lineTo(hx+20,ym-62);q.lineTo(hx+13,ym-43);q.lineTo(hx-13,ym-43);q.fill();q.fillStyle='#1b2224';q.beginPath();q.ellipse(hx,ym-62,20,6,0,0,TAU);q.fill();for(let i=0;i<9;i++)byShard(q,hx-13+i*3.3,ym-61+(i%3)*1.4,3,i+3)}
  /* frame and drive of the drum */for(const x of[mx+3,mx+mw-9])ldBx(q,P,x,ym+4,8,8,24,P.b,{r:1.5});ldBx(q,P,mx+mw-2,ym+2,14,10,14,P.a,{r:2});
  /* three bins: fine, middle and coarse grains */for(let c=0;c<3;c++){const x=mx+1+c*24,col=['#d5ebe6','#a9d3c5','#7fb79f'][c];ldBx(q,P,x,ym+26,22,18,13,P.f?P.b:P.k===2?P.t:P.t,{r:2});q.fillStyle='#10181a';lkRR(q,x+2.4,ym+15,17.2,14,2);q.fill();q.fillStyle=ldG(q,x,0,x+22,0,[lkL(col,.3),col,lkL(col,-.3)]);q.beginPath();q.ellipse(x+11,ym+26-f*3,8.2,2.5+2.8*f,0,0,TAU);q.fill();q.beginPath();q.ellipse(x+11,ym+26-f*3,8.2,3+9*f,0,PI,TAU);q.fill();for(let i=0;i<10;i++){q.fillStyle='rgba(255,255,255,.75)';q.fillRect(x+5+hsh(i+c*9)*12,ym+25-hsh(i+c*9+4)*10*f,1.1,1.1)}}
  /* filled sacks on a pallet */ldBx(q,P,X.x1-39,ym-12,36,34,4,'#8a6b45',{r:1});for(let r=0;r<3;r++)for(let z=0;z<(r<2?2:1);z++)for(let c=0;c<2;c++){const x=X.x1-38+c*17,y=ym-12+r*11-z*8;q.fillStyle='rgba(0,0,0,.25)';lkRR(q,x+1,y+2,16.4,12,4);q.fill();q.fillStyle=ldG(q,x,y,x+16,y+12,['#fbf6e8','#e6dfcc','#b3aa92']);lkRR(q,x,y,16.4,12,4.4);q.fill();q.fillStyle='#6aa88f';q.fillRect(x+4,y+4.6,8,2)}});
 /* feed belt */laArmP(g,[[X.x0+56,ym+6],[hx-14,ym-62]],10,4,'#33393c',lkL(P.b,-.1));if(run)for(let k=0;k<4;k++){const u=RM?k/4:(T*.35+k/4)%1;byShard(g,lerp(X.x0+56,hx-14,u),lerp(ym+3,ym-65,u),3.2,k)}
 for(const s of[-1,1]){const cx=hx+s*7.6,cy=ym-20;ldS('roll',[9,9,9,10],cx,cy,(q,P)=>ldEnd(q,0,0,7.2,'#9aa5a8'));ldSpin(cx,cy,7,t*2.4*s,'#2b3336',6,1.6)}
 if(run&&!RM)for(let k=0;k<4;k++){const u=(T*.9+k/4)%1;byShard(g,hx+Math.sin(k*5)*6,ym-32+u*20,2.4,k)}
 /* turning screen drum with holes: small grains fall through first */
 ldB('byd',mx-8,my-26,mx+mw+12,my+26,(q,P)=>{ldLie(q,mx+3,mx+mw-3,my,15,P.f?'#cfd8df':P.k===2?'#b5c2cb':'#8fa79b',{face:1})});g.fillStyle='rgba(12,22,24,.75)';const ph=(t*.8)%1;g.beginPath();for(let c=0;c<3;c++)for(let i=0;i<5;i++)for(let j=0;j<5;j++){const a=((j+ph)/5)*PI,yy=my-Math.cos(a)*13,xx=mx+8+c*21+i*3.5,R=.7+c*.45;g.moveTo(xx+R,yy);g.ellipse(xx,yy,R,max(.2,R*Math.sin(a)),0,0,TAU)}g.fill();
 ldB('byr',mx-8,my-26,mx+mw+12,my+26,(q,P)=>{for(const x of[mx+3,mx+mw/3,mx+mw*2/3,mx+mw-6])ldLie(q,x,x+3,my,15.8,P.d)});
 if(run&&!RM){g.fillStyle='#d5ebe6';for(let c=0;c<3;c++)for(let k=0;k<3;k++){const q=(T*1.4+k/3+c*.2)%1;g.fillRect(mx+8+c*24+k*4,my+16+q*18,1.4,1.8)}}}
function byHeat(P,X,y0,y1,l,arc){const ym=(y0+y1)/2,on=arc>0,WB=ZN.byp.y1+16,hx=X.x0+38,hw=92,lk=Math.round(min(1,l/10)*10)/10,hot=P.f?'#f0a878':'#c8683c',cold=P.f?'#8fc4ea':'#5a9ac0';
 ldB('byh'+lk,X.x0-8,y0-34,X.x1+14,WB+24,(q,P)=>{bySlab(q,P,X,y0,y1);
  /* exhaust gas in from the furnace side: wide lagged duct */ldLie(q,X.x0-2,hx+6,ym-20,9,P.f?'#dfe6eb':P.k===2?'#c9d1d6':'#9a9488',{b:[[X.x0+8,3,'#7d7a72'],[X.x0+26,3,'#7d7a72']]});
  /* hot water out to the homes, cool water back */for(const[py,vx,c]of[[ym+2,X.x1-14,hot],[ym+26,X.x1-34,cold]])lkPipe(q,[[hx+hw-4,py,0],[vx,py,0],[vx,WB,0]],6.5,c);
  /* they go underground in a concrete chamber outside the wall */{const x=X.x1-46,y=WB-6;q.fillStyle='rgba(20,28,24,.28)';q.fillRect(x+3,y+4,48,19);lkBox(q,x,y,46,18,9,P.f?'#eef2f3':'#b9beb8',{r:2});q.fillStyle='#3a4446';lkRR(q,x+6,y-6.4,34,11,1.6);q.fill();q.fillStyle=lkL(P.a,.1);lkRR(q,x+7,y-5.6,15,9.4,1.2);q.fill();lkRR(q,x+24,y-5.6,15,9.4,1.2);q.fill()}
  /* boiler: tube bundle behind an open side, and a steam drum on top */ldBx(q,P,hx,ym+14,hw,24,62,P.b,{r:5,ac:P.a,riv:9});q.fillStyle='#120e0c';lkRR(q,hx+7,ym-14,hw-14,40,4);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(hx+9,ym+26,hw-18,1);
  for(const x of[hx+16,hx+hw-24])ldBx(q,P,x,ym-38,9,7,7,P.f?P.r:P.d,{r:1.5});ldLie(q,hx+9,hx+hw-11,ym-49,9.5,P.f?'#eef2f5':P.k===2?'#c9d1d6':P.t,{face:1,b:[[hx+24,3,P.d],[hx+hw-32,3,P.d]]});lkPipe(q,[[hx+50,ym-58,0],[hx+50,ym-66,0]],4,P.r);
  ldGau(q,hx+hw-15,ym-26,5.4,lk);
  for(const[py,k]of[[ym+2,hot],[ym+26,cold]]){const x=hx+hw+24;ldBx(q,P,x-12,py+2,26,9,5,P.d,{r:1.5});ldLie(q,x+2,x+17,py-2,5.4,P.a);ldEnd(q,x-3,py-2,9,k)}
  /* a small house on the pipe shows where the heat goes */const x=X.x1-24,y=y1-4;q.fillStyle='rgba(0,0,0,.25)';q.fillRect(x-10,y+4,28,4);lkBox(q,x-13,y-4,26,10,15/OK,'#eadfc8',{r:1});q.fillStyle=ldG(q,x-16,0,x+16,0,['#c96f50','#a5533a','#71331f']);q.beginPath();q.moveTo(x-16,y-8);q.lineTo(x-9,y-22);q.lineTo(x+9,y-22);q.lineTo(x+16,y-8);q.closePath();q.fill();q.strokeStyle='rgba(255,220,190,.5)';q.lineWidth=.9;q.beginPath();q.moveTo(x-9,y-22);q.lineTo(x+9,y-22);q.stroke();q.fillStyle='#8a4a34';q.fillRect(x+4,y-28,4,8);q.fillStyle='#6b4a32';q.fillRect(x-2,y-2,4.4,7.4)});
 for(let k=0;k<7;k++){const x=hx+13+k*11,q=1-k/7;ldS('tub',[5,18,8,24],x,ym+4,(c,P)=>{c.fillStyle=ldG(c,-2,0,4,0,['#cdb9a2','#8c7c6e','#4a4038']);lkRR(c,-1.5,-15,6,35,2.5);c.fill()});if(on){g.fillStyle=rgba('#ff7a2c',(.3+.4*arc)*q);SK.rr(g,x-1.5,ym-11,6,35,2.5);g.fill()}}
 if(on){ldGl(hx-6,ym-30,hx+66,ym+40,.3*arc);if(!RM)for(let k=0;k<4;k++){const f=(T*.5+k/4)%1;g.strokeStyle=`rgba(255,200,140,${.5*(1-f)})`;g.lineWidth=2;g.beginPath();for(let i=0;i<=5;i++){const x=hx+10+f*(hw-34)+i*3,y=ym-5+k*8+Math.sin(i*1.3+T*4)*2;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
 for(const py of[ym+2,ym+26])ldSpin(hx+hw+21,py-2,8,on&&!RM?T*(5+arc*8):.4,'rgba(20,26,30,.6)',4,1.5);
 {const x=X.x1-24,y=y1-4;g.fillStyle=on?'#ffcf6a':'#6b6f6c';g.fillRect(x-10,y-5,5,5);g.fillRect(x+5,y-5,5,5);if(on)ldGl(x-18,y-16,x+18,y+12,.3,'#ffcf6a')}}
/* 1955–1991: bag filter: long cloth bags in a steel box, dust hoppers under, a fan and a stack */
function byFilter(P,X,y0,y1,l,run){const ym=(y0+y1)/2,bx=X.x0+44,bw=112,sx=X.x1-22,sy=y1-14;
 ldB('byf'+l,X.x0-8,y0-46,X.x1+12,y1+12,(q,P)=>{bySlab(q,P,X,y0,y1);ldLie(q,X.x0-2,bx+4,ym-26,8,P.k===2?'#c3ccd3':'#8f978c',{b:[[X.x0+14,3,P.d]]});for(const x of[bx+4,bx+bw-12])ldBx(q,P,x,ym+36,9,8,34,P.d,{r:1.5});
  ldBx(q,P,bx,ym-10,bw,24,46,P.b,{r:4,riv:10});ldBx(q,P,bx+12,ym-52,bw-24,9,7,P.t,{r:3});
  for(let c=0;c<3;c++){const x=bx+6+c*35;q.fillStyle='#101618';lkRR(q,x,ym-30,31,38,3);q.fill();if(c>=l){q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=1;lkRR(q,x+3,ym-27,25,32,2);q.stroke()}
   const k=P.d;q.fillStyle=ldG(q,x,0,x+31,0,[lkL(k,.4),k,lkL(k,-.45)]);q.beginPath();q.moveTo(x-1,ym+14);q.lineTo(x+32,ym+14);q.lineTo(x+20,ym+32);q.lineTo(x+11,ym+32);q.closePath();q.fill();q.fillStyle='rgba(255,255,255,.35)';q.fillRect(x,ym+14,31,1)}
  /* fan and stack: what comes out is clear */ldLie(q,bx+bw-2,X.x1-56,ym-16,7,P.t);ldBx(q,P,X.x1-68,ym+4,30,12,8,P.d,{r:2});lkPipe(q,[[X.x1-46,ym-10,0],[sx,ym-10,0]],9,P.t);});up(sx,()=>ldB('byfs',sx-16,sy-80,sx+16,sy+10,(q,P)=>lkCone(q,sx,sy,13,10,104,P.k===2?'#b9c5ce':'#8c9a90',{bands:[[2,5],[52,3],[96,4]],open:'#161a1c'})));
 for(let c=0;c<3;c++)if(c<l){const x=bx+6+c*35,pu=RM||!run?0:max(0,Math.sin(T*1.6-c*2.1))**6;for(let k=0;k<4;k++)ldS('bag',[5,20,7,22],x+5+k*7,ym-10,(q,P)=>{q.fillStyle=ldG(q,-3,0,4,0,['#fffaf0','#e6dccb','#9c9180']);lkRR(q,-2.6,-17,5.8,34,2.6);q.fill();q.fillStyle='rgba(90,70,45,.28)';q.fillRect(-2.2,4,5,12);q.strokeStyle='rgba(90,70,45,.35)';q.lineWidth=.7;q.beginPath();for(const y of[-8,0,8]){q.moveTo(-2.6,y);q.lineTo(3.2,y)}q.stroke()});
  if(pu>.05){g.fillStyle=`rgba(255,252,240,${.35*pu})`;g.fillRect(x+2,ym-27,27,33)}if(pu>.2){g.fillStyle='rgba(225,215,195,.85)';for(let k=0;k<4;k++)g.fillRect(x+12+k*2.4,ym+33+((T*2+k*.27)%1)*7,1.5,1.5)}}
 ldB('bybl',bx-4,ym+34,bx+bw+4,ym+56,(q,P)=>ldTbl(q,P,bx+2,bx+bw-2,ym+40,ym+47,4,6,0));ldFan(X.x1-54,ym-14,11,run?12:0);
 if(run&&!RM)SK.parts(5,.4,41,T,(f,a)=>{g.fillStyle=`rgba(235,240,240,${(.2-.05*l)*(1-f)})`;SK.circ(g,sx+(a-.5)*8,sy-104*OK-4-f*22,3+f*6);g.fill()})}
/* from 2024: two washing columns, a compressor and one tank per level */
function byCapture(P,X,y0,y1,l,run){const ym=(y0+y1)/2,by=y1-14,ax=X.x0+30,sx=X.x0+82;
 ldB('byc'+l,X.x0-10,y0-46,X.x1+12,y1+12,(q,P)=>{bySlab(q,P,X,y0,y1);ldLie(q,X.x0-4,ax-8,by-8,7,'#dfe6eb');  lkPipe(q,[[ax,by-72,0],[ax,by-80,0],[sx,by-80,0],[sx,by-58,0]],4,'#c3ced7');lkPipe(q,[[sx+12,by-14,0],[X.x0+116,by-14,0]],4,'#c3ced7');laBox(q,X.x0+110,ym-8,50,26,28,{ac:P.a,r:6});
  for(let k=0;k<3;k++){const y=ym-27+k*30,x=X.x0+180;if(k>=l)continue;lkPipe(q,[[X.x0+158,ym-2,0],[X.x0+169,ym-2,0],[X.x0+169,y,0],[x+4,y,0]],3.2,'#c3ced7');for(const u of[12,46])laBox(q,x+u-4,y+3,9,8,6,{p:MZG,r:2});ldLie(q,x+5,x+55,y-2,10.5,'#eef2f5',{face:1,b:[[x+16,2.4,P.a],[x+44,2.4,P.a]]})}});
 for(const[x,r,H]of[[ax,19,64],[sx,14,52]])up(x,()=>{ldB('bycc'+r,x-26,by-H-24,x+26,by+14,(q,P)=>{laTank(q,x,by,r,H,{ac:P.a,dome:r*.5});laGl(q,x-3,by-H+12,6,H-22,3,['#dff6f2','#8fd8cf','#3fa99c'],1)});g.fillStyle='rgba(255,255,255,.75)';for(let k=0;k<5;k++){const f=RM||!run?k/5:(T*.45+k/5)%1;g.fillRect(x-2,by-H+14+f*(H-28),4,1.8)}});
 ldFan(X.x0+124,ym+5,8,run?12:0);ldFan(X.x0+146,ym+5,8,run?12:0);laLamp(g,X.x0+135,ym-17,2,P.a,run);for(let k=0;k<3;k++){const y=ym-27+k*30,x=X.x0+178;if(k>=l)siteBox(x,y-10,60,20);else txt('CO₂',x+31,y-1.4,8.5,'#33505a',800,'center')}}
drawByp=function(){if(!AUTO()||!inView(2020,2468,440))return;const B=BYPG,y0=B.y0,y1=B.y1,P=byPal(),arc=F.arc>0?F.arc:0,b=(l,X,f)=>l?f():siteBox(X.x0,y0,X.x1-X.x0,y1-y0);let l;
 l=lv('slagmill');b(l,B.slag,()=>byCrusher(P,B.slag,y0,y1,l,F.rate>0));
 l=lv('dheat');b(l,B.heat,()=>byHeat(P,B.heat,y0,y1,l,era()===7?(ESF.rate>0?.8:0):arc));
 l=lv('co2');b(l,B.co2,()=>(era()>=8?byCapture:byFilter)(P,B.co2,y0,y1,l,arc>0||F.rate>0||era()===7&&ESF.rate>0))};
/* before 1991 the plan of the works is a painted scale model on a round table with paper notes; the screen model comes later */
{const D0=drawTwin;drawTwin=function(...a){if(FUT()||era()>=7)return D0(...a);if(!AUTO()||!lv('twin')||!inView(TWINP.x,TWINP.y,90))return;const l=lv('twin');
 upA(TWINP.x,TWINP.y);try{ldS('twin'+l,[36,42,40,34],0,0,(q,P)=>{lkCyl(q,0,20,7,28,'#6b4a2c');for(const s of[-18,18])lkCyl(q,s,12,2.6,22,'#5a3d24');q.translate(0,-10);lkCone(q,0,2,28,29,7,'#8a6238',{k:.68,top:'#b08452'});q.fillStyle=ldG(q,-24,-20,24,16,['#7c9c80','#587662','#3f5a4a']);q.beginPath();q.ellipse(0,-2.4,25,16.6,0,0,TAU);q.fill();q.strokeStyle='rgba(224,163,58,.8)';q.lineWidth=1.2;q.beginPath();q.moveTo(-4,-2);q.lineTo(5,-2);q.lineTo(5,4);q.lineTo(16,4);q.stroke();
  const b=(x,y,w,d,H,c)=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+3,y+2,w,d);lkBox(q,x,y,w,d,H/OK,'#d9ceb4',{r:.6,top:c})};b(-17,-9,13,6,5,'#b85f42');b(0,-11,16,5,4,'#8fa49e');lkCyl(q,-7,-9,1.9,22,'#b8623a');if(l>1)b(-13,3,19,4,4,'#9ab4bc');if(l>2)b(10,-1,8,5,5,'#c9a05a');
  q.save();q.translate(-20,7);q.rotate(-.3);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(-3,-2,8,6);q.fillStyle='#f6efdc';q.fillRect(-4,-3,8,6);q.fillStyle='rgba(70,60,50,.5)';for(let i=0;i<3;i++)q.fillRect(-3,-2+i*1.7,5.5,.6);q.restore()})}finally{upB()}}}
/* shadows of the by-products yard (5o_depth) */
DPG.push(A=>{if(!AUTO())return;const B=BYPG,y0=B.y0,y1=B.y1,ym=(y0+y1)/2,S1=X=>A(dpBox(X.x0,y0,X.x1-X.x0,y1-y0,5));
 if(lv('slagmill')){const X=B.slag;S1(X);A(dpBox(X.x0+82,ym+4,44,22,100));A(dpBar(X.x0+140,ym+8,52,X.x0+202,ym+8,52,14));A(dpBox(X.x0+134,ym+28,72,16,20));A(dpBox(X.x1-39,ym-10,36,32,18));A(dpMound(X.x0+34,ym+20,32,14,40))}
 if(lv('dheat')){const X=B.heat;S1(X);A(dpBox(X.x0+38,ym+16,92,22,118));A(dpBar(X.x0,ym+4,40,X.x0+38,ym+4,40,8));A(dpBox(X.x1-37,y1-8,26,10,30))}
 if(lv('co2')){const X=B.co2;S1(X);if(era()>=8){A(dpCyl(X.x0+30,y1-14,19,104));A(dpCyl(X.x0+82,y1-14,14,84));A(dpBox(X.x0+110,ym-6,50,24,45));for(let k=0;k<lv('co2');k++)A(dpBar(X.x0+186,ym-19+k*30,14,X.x0+234,ym-19+k*30,14,9))}else{A(dpBox(X.x0+44,ym+20,112,20,110));A(dpProf(X.x1-22,y1-14,[[0,13],[104,10]]))}}
 if(lv('twin')&&era()<7)A(dpCyl(TWINP.x,TWINP.y+8,25,16))});
/* ===== words ===== */
Object.assign(EN,{'Slagg til sement':'Cullet crusher','Fjernvarme':'Waste-heat boiler','Slaggpris ×{0}':'Spill price ×{0}'});
{const s=(gr,k,v)=>{if(IX[gr]&&IX[gr][k])IX[gr][k][1]=v};
 s('up','slagmill','Spilled and mixed glass that cannot go back in the furnace is broken between rollers, screened and sold as clean grains. Each level raises the price.');
 s('up','dheat','The hot exhaust gas from the furnace heats water, and the water warms homes nearby. It earns money every second the furnace runs.');
 s('up','co2','CO₂ capture: the exhaust gas is washed and the CO₂ is pumped into tanks. Less CO₂ per tonne gives a better green price.');
 s('up','twin','Digital twin: a live model of the whole works in the control room. The operators plan smarter, so all glass sells a little better.');
 s('zone','byp','By-products: what used to be waste becomes income. Spilled glass is crushed and sold, exhaust heat warms homes, and the exhaust gas is cleaned.');
 /* before 2024 nobody caught CO₂ at a glassworks: the same plot holds a dust filter */
 for(const n of[3,4,5,6,7]){const E=ERATXT[n]||(ERATXT[n]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};E.en['CO₂-fangst']='Dust filter';E.en['Digital tvilling']='Scale model of the works';E.ix.up=Object.assign(E.ix.up||{},{twin:['Scale model: the whole works in small on a table. The operators plan each day around it, so all glass sells a little better.'],co2:['Dust filter: the exhaust gas is drawn through long cloth bags. Dust stays in the bags, is shaken down and goes back into the batch. Cleaner works get a better price.']})}}
/* the thin-glass line and its papers before there were phones and flat screens */
for(const n of[3,4,5,6,7]){const E=ERATXT[n],X=(g,o)=>{E.ix[g]=Object.assign(E.ix[g]||{},o)};Object.assign(E.en,{'Produktpass':'Test certificate','ENDELØS LINJE':'THIN GLASS LINE','Endeløs linje':'Thin glass line','Endeløs armering':'Thin glass','endeløs armering':'thin glass','Klar for endeløs linje':'Ready for the thin glass line','Støp rett til armering':'Draws thin glass','Endeløs armering → robotceller':'Thin glass → cover glass','Den nederste strengen går nå rett inn i den endeløse linja – ingen kapping, kjøleseng eller oppvarmingsovn.':'The bottom lane is now a covered channel: hot glass runs straight to the thin glass line.'});
 X('up',{pass:['Test certificate: every pack leaves with a signed paper that says how the glass was made and tested. Buyers pay more for it – the cleaner the works, the more.'],endless:['Thin glass: molten glass runs over both sides of a long trough and meets below it as one thin sheet. Nothing touches it while it is soft, so it needs no polishing.'],elspd:['Faster drawing on the thin glass line. The speeds must match: if the feed runs faster than the line, the rest is cut to sheet glass.'],robot:['Robots cut the thin glass and dip it in a bath of hot salt. The salt makes the surface much stronger. It covers watches, dials and instruments.']});
 X('zone',{endl:['The thin glass line: molten glass runs over a trough and falls as one thin, perfect sheet.']});X('kind',{ebar:['Thin glass: a sheet that nothing has touched while it was soft. It needs no polishing.']})}
delete ERATXT[7].ix.up.twin;ERATXT[7].en['Digital tvilling']='Computer model';
eraTxt=-1;
