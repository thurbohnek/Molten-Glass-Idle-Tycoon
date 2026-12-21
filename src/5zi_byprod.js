/* ---------- Molten Glass: the by-products yard ----------
   Three plots in the engine (slagmill, dheat, co2). In the glassworks:
     slagmill  cullet crusher: spilled and mixed glass that cannot go back to the furnace is broken, screened and sold as clean grains
     dheat     waste-heat boiler: the exhaust gas heats water, which warms homes nearby
     co2       1955–1991: dust filter for the exhaust gas; from 2024: CO₂ capture
   Loaded after 5zh_words.js. Footprints are BYPG, the same as the engine's solid blocks. */
function byPal(){return FUT()?{a:'#f2f6f8',b:'#cfd9e0',c:'#8fa0ac',e:'#6f7e8a',w:'#12313a',ac:'#2fb5a8',hot:'#f0c4a4',cold:'#bcd8ee'}:{a:'#7f9490',b:'#5c706c',c:'#3f504d',e:'#1b2422',w:'#0f1716',ac:'#5fc7a5',hot:'#b8623a',cold:'#4c86a8'}}
function byBody(P,x,y,w,h,r){SK.shadow(g,x+w/2+4,y+h/2+6,w/2+4,h/2+2,.3);SK.box(g,x,y,w,h,P.b,P.e,r||4);g.fillStyle=P.a;SK.rr(g,x+2,y+2,w-4,h*.3,3);g.fill();g.fillStyle=P.c;g.fillRect(x+2,y+h-5,w-4,3)}
const BYC=['#6fae8c','#bfe0dc','#a9763c','#8fc9b4'];
function byShard(x,y,s,k){const a=hsh(k)*TAU;g.fillStyle=BYC[k&3];g.beginPath();g.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s*.7);g.lineTo(x+Math.cos(a+2)*s*.8,y+Math.sin(a+2)*s*.6);g.lineTo(x+Math.cos(a+3.6)*s,y+Math.sin(a+3.6)*s*.7);g.closePath();g.fill()}
/* grains, round and small, in an open bin */
function byBin(P,x,y,w,h,c,f,n){SK.box(g,x,y,w,h,P.c,P.e,3);g.fillStyle=P.w;g.fillRect(x+3,y+3,w-6,h-6);g.fillStyle=c;const H=(h-6)*(.35+.6*f);g.fillRect(x+3,y+h-3-H,w-6,H);g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<9;i++)g.fillRect(x+4+hsh(i+n)*(w-9),y+h-4-hsh(i+n+20)*(H-2),1.2,1.2)}
function byCrusher(P,X,y0,y1,l,run){const ym=(y0+y1)/2,t=RM||!run?0:T;
 /* heap of mixed broken glass */
 g.fillStyle='rgba(0,0,0,.28)';SK.ell(g,X.x0+34,ym+16,33,20);g.fill();
 for(let i=0;i<34;i++){const a=hsh(i)*TAU,r=Math.sqrt(hsh(i+40)),x=X.x0+34+Math.cos(a)*r*28,y=ym+12+Math.sin(a)*r*16-(1-r)*9;byShard(x,y,5+hsh(i+9)*2.5,i)}
 /* feed belt up to the roll crusher */
 SK.belt(g,X.x0+58,ym+2,X.x0+84,ym-8,9,T);
 byBody(P,X.x0+82,ym-34,44,50);g.fillStyle=P.w;SK.rr(g,X.x0+88,ym-27,32,26,3);g.fill();
 for(const s of[-1,1]){const cx=X.x0+104+s*7.6,cy=ym-14;g.fillStyle=P.c;SK.circ(g,cx,cy,7);g.fill();g.strokeStyle=P.a;g.lineWidth=1.3;for(let k=0;k<4;k++){const a=t*2.4*s+k*PI/4;g.beginPath();g.moveTo(cx-Math.cos(a)*6,cy-Math.sin(a)*6);g.lineTo(cx+Math.cos(a)*6,cy+Math.sin(a)*6);g.stroke()}}
 if(run&&!RM)for(let k=0;k<4;k++){const f=(T*.9+k/4)%1;byShard(X.x0+104+Math.sin(k*5)*6,ym-27+f*11,2.6,k)}
 /* turning screen drum with holes: small grains fall through first */
 const mx=X.x0+134,mw=70,my=ym-10;SK.shadow(g,mx+mw/2+3,my+17,mw/2+3,9,.3);g.fillStyle=P.b;SK.rr(g,mx,my-15,mw,30,9);g.fill();g.strokeStyle=P.e;g.lineWidth=1.4;SK.rr(g,mx,my-15,mw,30,9);g.stroke();
 g.fillStyle=P.w;const ph=(t*.8)%1;for(let c=0;c<3;c++)for(let i=0;i<5;i++)for(let j=0;j<4;j++){const yy=my-13+((j+ph)/4)*26,xx=mx+8+c*21+i*3.4;g.beginPath();g.arc(xx,yy,.6+c*.45,0,TAU);g.fill()}
 g.fillStyle=P.c;for(const x of[mx+2,mx+mw/3,mx+mw*2/3,mx+mw-5])g.fillRect(x,my-16,3,32);
 /* three bins: fine, middle and coarse grains */
 const f=min(1,l/10);for(let c=0;c<3;c++){const bx=mx+1+c*24;byBin(P,bx,ym+18,21,26,['#d5ebe6','#a9d3c5','#7fb79f'][c],f,c*30);if(run&&!RM)for(let k=0;k<3;k++){const q=(T*1.4+k/3+c*.2)%1;g.fillStyle='#d5ebe6';g.fillRect(bx+6+k*4,my+15+q*14,1.4,1.8)}}
 /* filled sacks on a pallet */
 g.fillStyle='#8a6b45';g.fillRect(X.x1-38,ym-26,34,46);for(let r=0;r<3;r++)for(let c=0;c<2;c++){g.fillStyle=(r+c)&1?'#e8e2d2':'#d8d0bc';SK.rr(g,X.x1-36+c*15.6,ym-24+r*14.4,14,12.6,3.5);g.fill();g.fillStyle='#7fb79f';g.fillRect(X.x1-33+c*15.6,ym-19+r*14.4,8,2)}}
function byHeat(P,X,y0,y1,l,arc){const ym=(y0+y1)/2,on=arc>0,WB=min(WH,WHM)-12,sp=18+34*arc,hx=X.x0+38,hw=92,fo=on?'#ffd0a0':null,fc=on?'#e4f4ff':null;
 /* exhaust gas in from the furnace side: wide lagged duct */
 SK.pipe(g,[[X.x0,ym-18],[hx,ym-18]],13,P.c,T);SK.pipe(g,[[X.x0,ym-18],[hx,ym-18]],9,P.b,T,{flow:on?'#e08a4a':null,speed:sp});
 /* boiler: tube bundle behind an open side, and a steam drum on top */
 byBody(P,hx,ym-36,hw,74);g.fillStyle=P.w;SK.rr(g,hx+7,ym-14,hw-14,42,4);g.fill();
 for(let k=0;k<7;k++){const x=hx+13+k*11,q=1-k/7;g.fillStyle=on?rgba('#ff8a3c',(.35+.45*arc)*q+.08):'rgba(140,150,150,.35)';SK.rr(g,x,ym-10,5,34,2.5);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x+1,ym-8,1.2,30)}
 if(on&&!RM)for(let k=0;k<4;k++){const f=(T*.5+k/4)%1;g.strokeStyle=`rgba(255,190,130,${.5*(1-f)})`;g.lineWidth=2;g.beginPath();for(let i=0;i<=5;i++){const x=hx+10+f*(hw-34)+i*3,y=ym-4+k*8+Math.sin(i*1.3+T*4)*2;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 g.fillStyle=P.a;SK.rr(g,hx+10,ym-33,hw-20,14,7);g.fill();g.strokeStyle=P.e;g.lineWidth=1.2;SK.rr(g,hx+10,ym-33,hw-20,14,7);g.stroke();
 /* heat gauge: the level bought */
 g.fillStyle=P.w;SK.circ(g,hx+hw-22,ym-26,5.5);g.fill();{const a=PI*.8+PI*1.4*min(1,l/10);g.strokeStyle=P.ac;g.lineWidth=1.6;g.beginPath();g.moveTo(hx+hw-22,ym-26);g.lineTo(hx+hw-22+Math.cos(a)*4.6,ym-26+Math.sin(a)*4.6);g.stroke()}
 /* hot water out to the homes, cool water back, one pump on each */
 for(const[k,py,vx]of[[0,ym-20,X.x1-14],[1,ym+20,X.x1-34]]){const c=k?P.cold:P.hot,px=hx+hw+24;SK.pipe(g,[[hx+hw,py],[vx,py],[vx,WB]],7,c,T,{flow:k?fc:fo,speed:sp});SK.circ(g,px,py,10);g.fillStyle=P.a;g.fill();g.strokeStyle=P.e;g.lineWidth=1.3;g.stroke();SK.fan(g,px,py,7,T,on?5+arc*8:0)}
 /* a small house on the pipe shows where the heat goes */
 {const x=X.x1-24,y=y1-4;g.fillStyle='#e9dfc8';SK.rr(g,x-12,y-10,24,16,2);g.fill();g.fillStyle='#a5533a';g.beginPath();g.moveTo(x-15,y-9);g.lineTo(x,y-20);g.lineTo(x+15,y-9);g.closePath();g.fill();g.fillStyle=on?'#ffcf6a':'#6b6f6c';g.fillRect(x-7,y-5,5,5);g.fillRect(x+2,y-5,5,5)}}
/* 1955–1991: bag filter: long cloth bags in a steel box, dust hoppers under, a fan and a stack */
function byFilter(P,X,y0,y1,l,run){const ym=(y0+y1)/2,bx=X.x0+44,bw=112;
 SK.pipe(g,[[X.x0,ym-8],[bx,ym-8]],12,P.c,T,{flow:run?'#9a8f82':null,speed:26});
 byBody(P,bx,ym-40,bw,60);
 for(let c=0;c<3;c++){const x=bx+6+c*35,on=c<l;g.fillStyle=P.w;SK.rr(g,x,ym-30,31,40,3);g.fill();if(!on){g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;SK.rr(g,x+3,ym-27,25,34,2);g.stroke();continue}
  const pu=RM||!run?0:max(0,Math.sin(T*1.6-c*2.1))**6;for(let k=0;k<4;k++){const w=5+pu*1.4;g.fillStyle='#e6dfcf';SK.rr(g,x+3+k*7-pu*.7,ym-27,w,33,2.4);g.fill();g.fillStyle='rgba(90,75,55,.35)';g.fillRect(x+3+k*7,ym-8,w,13)}
  /* hopper and falling dust */
  g.fillStyle=P.c;g.beginPath();g.moveTo(x,ym+20);g.lineTo(x+31,ym+20);g.lineTo(x+20,ym+36);g.lineTo(x+11,ym+36);g.closePath();g.fill();if(pu>.2)for(let k=0;k<4;k++){g.fillStyle='rgba(225,215,195,.8)';g.fillRect(x+12+k*2.4,ym+36+((T*2+k*.27)%1)*7,1.5,1.5)}}
 SK.belt(g,bx+4,ym+46,bx+bw-4,ym+46,7,T);
 /* fan and stack: what comes out is clear */
 SK.pipe(g,[[bx+bw,ym-8],[X.x1-52,ym-8]],10,P.b,T);SK.circ(g,X.x1-54,ym-8,14);g.fillStyle=P.a;g.fill();g.strokeStyle=P.e;g.lineWidth=1.4;g.stroke();SK.fan(g,X.x1-54,ym-8,10,T,run?12:0);SK.pipe(g,[[X.x1-40,ym-8],[X.x1-22,ym-8]],9,P.b,T);
 SK2.cyl(g,X.x1-20,y1-14,12,0,100,P.b,P.a,14);SK2.cap(g,X.x1-20,y1-14-100*OK,12,P.w);
 if(run&&!RM)SK.parts(5,.4,41,T,(f,a)=>{g.fillStyle=`rgba(235,240,240,${(.2-.05*l)*(1-f)})`;SK.circ(g,X.x1-20+(a-.5)*8,y1-14-100*OK-4-f*22,3+f*6);g.fill()})}
/* from 2024: two washing columns, a compressor and one tank per level */
function byCapture(P,X,y0,y1,l,run){const ym=(y0+y1)/2,by=y1-12,ax=X.x0+30,sx=X.x0+82;SK.pipe(g,[[X.x0-8,by-8],[ax,by-8]],9,P.b,T,{flow:run?'#b9c4c8':null});
 for(const[x,r,h]of[[ax,19,98],[sx,14,80]]){SK2.cyl(g,x,by,r,0,h,P.b,P.a,18);SK2.cap(g,x,by-h*OK,r,P.a);g.fillStyle=P.w;SK.rr(g,x-3,by-h*OK+14,6,h*OK-24,3);g.fill();for(let k=0;k<5;k++){const f=RM||!run?k/5:(T*.45+k/5)%1;g.fillStyle=rgba(P.ac,.85);g.fillRect(x-2,by-h*OK+16+f*(h*OK-30),4,2.4)}}
 SK.pipe(g,[[ax,by-98*OK],[ax,by-108*OK],[sx,by-108*OK],[sx,by-80*OK]],4,P.c,T,{flow:run?P.ac:null});
 byBody(P,X.x0+112,ym-24,46,40,6);SK.fan(g,X.x0+125,ym-3,9,T,run?12:0);SK.fan(g,X.x0+145,ym-3,9,T,run?12:0);SK.pipe(g,[[sx+14,by-26],[X.x0+135,by-26],[X.x0+135,ym+16]],4,P.c,T);
 for(let k=0;k<3;k++){const y=ym-36+k*28,x=X.x0+178,on=k<l;if(!on){siteBox(x,y,60,20);continue}SK.pipe(g,[[X.x0+158,ym-6],[X.x0+168,ym-6],[X.x0+168,y+10],[x,y+10]],3,P.c,T,{flow:run?P.ac:null});SK.shadow(g,x+33,y+19,31,6,.28);g.fillStyle=P.a;SK.rr(g,x,y,60,20,10);g.fill();g.strokeStyle=P.e;g.lineWidth=1.4;SK.rr(g,x,y,60,20,10);g.stroke();txt('CO₂',x+30,y+13.5,9,P.w,800,'center')}}
drawByp=function(){if(!AUTO()||!inView(2720,1360,440))return;const B=BYPG,y0=B.y0,y1=B.y1,P=byPal(),arc=F.arc>0?F.arc:0,b=(l,X,f)=>l?f():siteBox(X.x0,y0,X.x1-X.x0,y1-y0);let l;
 l=lv('slagmill');b(l,B.slag,()=>byCrusher(P,B.slag,y0,y1,l,F.rate>0));
 l=lv('dheat');b(l,B.heat,()=>byHeat(P,B.heat,y0,y1,l,era()===7?(ESF.rate>0?.8:0):arc));
 l=lv('co2');b(l,B.co2,()=>(era()>=8?byCapture:byFilter)(P,B.co2,y0,y1,l,arc>0||F.rate>0||era()===7&&ESF.rate>0))};
/* before 1991 the plan of the works is a painted scale model on a round table with paper notes; the screen model comes later */
{const D0=drawTwin;drawTwin=function(...a){if(FUT()||era()>=7)return D0(...a);if(!AUTO()||!lv('twin')||!inView(TWINP.x,TWINP.y,90))return;const x=TWINP.x,y=TWINP.y,l=lv('twin');
 g.fillStyle='rgba(0,0,0,.3)';SK.ell(g,x+4,y+10,29,20);g.fill();g.fillStyle='#5a4127';SK.ell(g,x,y+4,28,20);g.fill();g.fillStyle='#8a6a42';SK.ell(g,x,y,28,20);g.fill();g.fillStyle='#4f6b58';SK.ell(g,x,y,24,16.5);g.fill();
 const b=(X,Y,w,h,H,c)=>{g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X+1.5,Y+1.5,w,h);g.fillStyle='#d9ceb4';g.fillRect(X,Y-H,w,h+H);g.fillStyle=c;g.fillRect(X,Y-H,w,h)};
 b(x-17,y-6,13,7,3,'#a5533a');b(x-1,y-8,16,6,2,'#7f9490');if(l>1)b(x-12,y+5,20,5,2,'#8fa9b0');if(l>2)b(x+11,y+2,8,6,3,'#c49a55');
 g.fillStyle='#b8623a';g.fillRect(x-8,y-17,2.4,9);g.strokeStyle='#e0a33a';g.lineWidth=1;g.beginPath();g.moveTo(x-4,y-1);g.lineTo(x+4,y-1);g.lineTo(x+4,y+4);g.stroke();
 g.fillStyle='#f6efdc';g.save();g.translate(x-21,y+9);g.rotate(-.3);g.fillRect(-4,-3,8,6);g.restore()}}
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
delete ERATXT[7].ix.up.twin;ERATXT[7].en['Digital tvilling']='Computer model';
eraTxt=-1;
