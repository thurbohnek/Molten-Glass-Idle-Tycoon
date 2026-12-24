/* ======================= 5p_kit – drawing tools from Molten's look files that the glass game shares (23.12) =======================
   Only tools, no machines: white modules, glass fronts, lamps, bubbles, hoses, hazard stripes, soft glow on the floor, rivets, and the
   timing of the rocket at the spaceport (laPort). The glass machines themselves are drawn in the 5z files. Style and base kit: 5p_look.js. */
const eaOn=()=>0;/* Molten's arc-furnace shop: never in the glassworks */const EALIFT=36;
const LAE='#49545f',LAO='#f5813a',LAT='#20b2a6',LAC='#4fd8ff',
 LAH=['#fff6cf','#ffc04a','#f2660f'],LAV=['#ffffff','#d9b4ff','#7a4bd6'],LAL=['#d6fff6','#63dccf','#178f8c'],LAG=['#8fa3b3','#5c6e7d','#3b4955'];
/* ---------- tools ---------- */
/* a still picture painted in world coordinates (x0…y1 is the patch it covers) */
const laS=(key,x0,y0,x1,y1,fn)=>lkCache('la'+key,x1-x0,y1-y0,-x0,-y0,fn);
/* cold and running picture; k = how much of the running one shows */
function laHC(key,x0,y0,x1,y1,k,fn,X,Y){X=X||0;Y=Y||0;if(k<.985)lkPut(laS(key+'c',x0,y0,x1,y1,q=>fn(q,0)),X,Y);if(k>.02){const c=laS(key+'h',x0,y0,x1,y1,q=>fn(q,1)),ga=g.globalAlpha;g.globalAlpha=ga*min(1,k);lkPut(c,X,Y);g.globalAlpha=ga}}
/* a white module: footprint x, y, w, d (as the old flat box) rising H screen units. o: p palette, r, ac accent line, rec sunk roof plate, base */
function laBox(q,x,y,w,d,H,o){o=o||{};const p=o.p||MZW,r=min(o.r==null?8:o.r,w/2),yb=y+d,yt=y-H,yf=yb-H,rt=min(r,d/2);
 q.fillStyle=mzLG(q,x,x+w,[p[1],p[1],p[2]]);rr(x,yf-min(d*.5,r+4),w,H+min(d*.5,r+4),min(r,8),q);q.fill();
 if(H>8){q.fillStyle='rgba(44,58,74,.34)';rr(x,yb-min(5,H*.3),w,min(5,H*.3),min(3,r),q);q.fill()}
 if(o.ac){q.fillStyle=o.ac;q.fillRect(x+.6,yb-min(9.5,H*.55),w-1.2,min(3.4,H*.22))}
 if(o.seam){q.strokeStyle='rgba(70,86,104,.2)';q.lineWidth=1;q.beginPath();for(let i=1;i<o.seam;i++){const a=x+w*i/o.seam;q.moveTo(a,yf+3);q.lineTo(a,yb-3)}q.stroke()}
 const k=q.createLinearGradient(x,yt,x+w,yf);k.addColorStop(0,p[0]);k.addColorStop(1,mix(p[0],p[1],.85));q.fillStyle=k;rr(x,yt,w,d,rt,q);q.fill();
 q.fillStyle='rgba(255,255,255,.75)';q.fillRect(x+rt,yf-1,w-rt*2,1.2);q.strokeStyle='rgba(120,140,160,.28)';q.lineWidth=1;rr(x+.5,yt+.5,w-1,d+H-1,rt,q);q.stroke();
 if(o.rec&&d>13){q.fillStyle='#c3cdd6';rr(x+6,yt+4,w-12,d-8,min(5,rt),q);q.fill();q.fillStyle='#d9e0e6';rr(x+6,yt+5.6,w-12,d-9.4,min(5,rt),q);q.fill()}}
/* a glass front: dark frame, what is inside, a glint. c = [top, middle, bottom]; lv = how full (0–1), above it dark glass */
function laGl(q,x,y,w,h,r,c,lv,fr){lv=lv==null?1:lv;q.fillStyle=fr||LAE;rr(x-2,y-2,w+4,h+4,r+2,q);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x+r,y+h+1.1,w-2*r,.9);
 q.save();rr(x,y,w,h,r,q);q.clip();const b=q.createLinearGradient(0,y,0,y+h);b.addColorStop(0,'#27333d');b.addColorStop(1,'#40505d');q.fillStyle=b;q.fillRect(x,y,w,h);
 if(lv>0){const y0=y+h*(1-lv),k=q.createLinearGradient(0,y0,0,y+h);k.addColorStop(0,c[0]);k.addColorStop(.3,c[1]);k.addColorStop(1,c[2]);q.fillStyle=k;q.fillRect(x,y0,w,h);if(lv<1){q.fillStyle='rgba(255,255,255,.7)';q.fillRect(x,y0,w,1.4)}}
 q.fillStyle='rgba(255,255,255,.2)';const s=min(w,h*1.4);q.beginPath();q.moveTo(x+w*.12,y);q.lineTo(x+w*.12+s*.22,y);q.lineTo(x+w*.12+s*.22-h*.3,y+h);q.lineTo(x+w*.12-h*.3,y+h);q.fill();q.fillStyle='rgba(255,255,255,.34)';rr(x+3,y+2.4,w-6,2,1,q);q.fill();q.restore()}
/* light that lies on the floor beside something that glows */
function laLit(x,y,rx,ry,col,a){if(a<.02||!inView(x,y,max(rx,ry)))return;const s=glowSpr(col),ga=g.globalAlpha;g.globalAlpha=ga*min(1,a);try{g.drawImage(s,x-rx,y-ry,2*rx,2*ry)}catch(e){}g.globalAlpha=ga}
/* a small lamp */
function laLamp(q,x,y,r,col,on){if(on){q.fillStyle=rgba(col,.28);circ(x,y,r*2.1,q);q.fill()}q.fillStyle=on?col:'#8b98a4';circ(x,y,r,q);q.fill();q.fillStyle='rgba(255,255,255,.7)';circ(x-r*.3,y-r*.3,r*.34,q);q.fill()}
/* a run of lamps that come and go */
function laLamps(x,y,n,dx,r,col,on){for(let i=0;i<n;i++)laLamp(g,x+i*dx,y,r,col,on&&(RM||hsh(i*3.1+x+floor(T*2.2))>.2))}
/* rising bubbles in a glass (clipped by the caller's sizes) */
function laBub(x,y,w,h,n,sp,sd,col){if(RM)return;SK.parts(n,sp,sd,T,(f,a,b)=>{g.fillStyle=rgba(col,(1-f)*.75);g.beginPath();g.arc(x+a*w,y-f*h,1.1+b*1.5,0,TAU);g.fill()})}
/* a round white tank with a lit level glass */
function laTank(q,x,y,r,H,o){o=o||{};q.fillStyle='rgba(44,58,74,.55)';q.beginPath();q.ellipse(x,y+2,r+2.5,(r+2.5)*.36,0,0,TAU);q.fill();mzCyl(q,x,y,r,H,o.p||MZW,.36);if(o.ac){mzBand(q,x,y-5,r+.5,3.6,o.ac,.36);if(H>34)mzBand(q,x,y-H+6,r+.5,2.4,o.ac,.36)}
 if(o.dome){mzDome(q,x,y-H,r*.93,o.dome,MZW,1);q.fillStyle=MZG[1];q.fillRect(x-3,y-H-o.dome-5,6,6);q.fillStyle=MZG[0];rr(x-5,y-H-o.dome-7,10,3.4,1.5,q);q.fill()}}
/* a fan seen from the front; the blades turn */
function laFanP(q,x,y,r){q.fillStyle=LAE;circ(x,y,r+2.4,q);q.fill();const k=q.createRadialGradient(x,y,1,x,y,r);k.addColorStop(0,'#5b6b79');k.addColorStop(1,'#2c3843');q.fillStyle=k;circ(x,y,r,q);q.fill();q.strokeStyle='rgba(255,255,255,.65)';q.lineWidth=1.4;q.beginPath();q.arc(x,y,r+1.6,PI*.9,PI*1.7);q.stroke()}
function laFan(x,y,r,sp){const a=RM?.4:T*sp;g.fillStyle='#dfe6ec';for(let i=0;i<5;i++){const b=a+i*TAU/5;g.beginPath();g.moveTo(x,y);g.arc(x,y,r*.88,b,b+.62);g.closePath();g.fill()}g.fillStyle='#9aa7b3';circ(x,y,r*.24);g.fill()}
/* a flat bar or arm lying in the air: its side below, its top above */
function laArmP(q,p,w,H,top,side){const L=o=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]+o):q.moveTo(a[0],a[1]+o));q.stroke()};q.lineCap='round';q.lineJoin='round';q.strokeStyle=side||'#8d99a6';q.lineWidth=w;for(let i=H;i>0;i-=2)L(i);q.strokeStyle=top||'#f2f5f8';L(0);q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=max(1,w*.2);L(-w*.24);q.lineCap='butt';q.lineJoin='miter'}
/* a laid-down plant says so on a plate (its machines stay standing with their lights out) */
function laOff(cx,cy){up(cx,()=>{const t=t_('LAGT NED');g.font=`800 11.5px ${FONT}`;const w=g.measureText(t).width+34;g.fillStyle='rgba(60,76,94,.25)';rr(cx-w/2+1,cy-9,w,22,11);g.fill();g.fillStyle='#fbfcfd';rr(cx-w/2,cy-11,w,22,11);g.fill();g.strokeStyle='#ffb547';g.lineWidth=1.6;g.stroke();laLamp(g,cx-w/2+13,cy,3.2,'#ffb547',1);txt(t,cx+7,cy+.5,11.5,'#4d5b69',800);LOBS.push({x:cx-w/2,y:cy-11,w,h:22})})}
/* take over a function in the future eras only; another file's drawing (or the old one) stays for the rest */
function laTake(n,old,f){const p=LK[n];LK[n]=(...a)=>FUT()&&FUTOK?f(...a):p?p(...a):lkOld(n,old,...a)}

const LAPT={T:-9,v:null,on:1,e:null,run:0,dn:0,s:0,end:-9};
function laPort(){const L=LAPT,P0=NE.port,e=P0.ev;if(T===L.T)return L.v;if(!(T-L.T>=0&&T-L.T<1)){L.on=1;L.run=L.s=0;L.e=e}L.T=T;let v=null;
 if(L.s){const u=(T-L.s)/2.4;if(u>=1){L.s=0;L.on=1;L.e=e}else v={k:'down',t:u*4}}
 else if(e){if(e!==L.e){L.e=e;L.run=(e.k==='up')===!!L.on?1:0;if(L.run){L.on=0;L.dn=e.k==='down'?1:0}}if(L.run)v=e}
 else{if(L.run){L.run=0;L.end=T;if(L.dn)L.on=1}if(!L.on&&(P0.t<3||T-L.end>(B_('moon')?5:1.5))){L.s=T;v={k:'down',t:0}}}
 return L.v=v}
/* yellow-black stripes with a little light on them */
function eaHaz(q,x,y,w,h){q.save();lkRR(q,x,y,w,h,min(2,h/2));q.clip();q.fillStyle='#f3bf2c';q.fillRect(x,y,w,h);q.fillStyle='#2a2622';for(let s=-h;s<w+h;s+=11){q.beginPath();q.moveTo(x+s,y+h);q.lineTo(x+s+5.5,y+h);q.lineTo(x+s+5.5+h,y);q.lineTo(x+s+h,y);q.fill()}q.fillStyle='rgba(255,255,255,.25)';q.fillRect(x,y,w,max(.8,h*.22));q.restore()}
/* a cable or hose hanging in the air */
function eaHose(q,x0,y0,cx,cy,x1,y1,w,col){const P_=()=>{q.beginPath();q.moveTo(x0,y0);q.quadraticCurveTo(cx,cy,x1,y1)};q.lineCap='round';P_();q.strokeStyle=lkL(col,-.55);q.lineWidth=w+1.6;q.stroke();P_();q.strokeStyle=col;q.lineWidth=w;q.stroke();q.save();q.translate(-w*.16,-w*.18);P_();q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=max(.8,w*.24);q.stroke();q.restore();q.lineCap='butt'}
/* rivets round the front of a cylinder at height z; along a line */
function irRiv(q,x,y,z,r,k,n,col){for(let i=1;i<n;i++){const a=i/n*PI,X=x+Math.cos(a)*r,Y=y-z*OK+Math.sin(a)*r*k;q.fillStyle='rgba(0,0,0,.4)';q.fillRect(X-.7,Y-.2,1.8,1.8);q.fillStyle=col||'rgba(255,236,208,.5)';q.fillRect(X-.9,Y-.9,1.3,1.3)}}
/* light: additive pools on the floor and on things (live) */
function irGlow(x,y,rx,ry,col,a){if(!(a>.01)||!inView(x,y,rx))return;const o=ctx.globalCompositeOperation,ga=ctx.globalAlpha;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=ga*min(1,a);ctx.drawImage(glowSpr(col),x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=ga;ctx.globalCompositeOperation=o}
