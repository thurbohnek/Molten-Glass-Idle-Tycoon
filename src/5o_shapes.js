/* ======================= 5o_shapes – solid shapes for the future halls, and boxes with a direction (carts, fork-lifts, sweepers) ======================= */
/* ---------- solid shapes: [light, body, shade] ---------- */
const MZW=['#ffffff','#e4e9ee','#8d99a6'],MZG=['#c3ccd5','#8b96a2','#4c5661'],MZD=['#78838f','#4b5560','#262d36'];
const mzLG=(q,a,b,p)=>{const k=q.createLinearGradient(a,0,b,0);k.addColorStop(0,p[1]);k.addColorStop(.22,p[0]);k.addColorStop(.6,p[1]);k.addColorStop(1,p[2]);return k};
function mzCyl(q,x,y,r,h,p,e){e=e||.34;q.fillStyle=mzLG(q,x-r,x+r,p);q.beginPath();q.ellipse(x,y,r,r*e,0,0,PI);q.lineTo(x-r,y-h);q.ellipse(x,y-h,r,r*e,0,PI,TAU);q.closePath();q.fill();
 const k=q.createLinearGradient(x-r,y-h,x+r,y-h);k.addColorStop(0,p[0]);k.addColorStop(1,p[1]);q.fillStyle=k;q.beginPath();q.ellipse(x,y-h,r,r*e,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1;q.stroke()}
const mzBand=(q,x,y,r,h,c,e)=>{e=e||.34;q.fillStyle=c;q.beginPath();q.ellipse(x,y,r,r*e,0,0,PI);q.lineTo(x-r,y-h);q.ellipse(x,y-h,r,r*e,0,PI,0,true);q.closePath();q.fill()};
function mzBall(q,x,y,r,p){const k=q.createRadialGradient(x-r*.4,y-r*.45,r*.08,x,y,r);k.addColorStop(0,p[0]);k.addColorStop(.5,p[1]);k.addColorStop(1,p[2]);q.fillStyle=k;circ(x,y,r,q);q.fill()}
const mzDomeP=(q,x,y,r,h,e)=>{q.beginPath();q.ellipse(x,y,r,h,0,PI,TAU);q.ellipse(x,y,r,r*(e||.34),0,0,PI);q.closePath()};
function mzDome(q,x,y,r,h,p,ribs){const k=q.createRadialGradient(x-r*.42,y-h*.62,r*.06,x-r*.1,y-h*.25,r*1.15);k.addColorStop(0,p[0]);k.addColorStop(.48,p[1]);k.addColorStop(1,p[2]);q.fillStyle=k;mzDomeP(q,x,y,r,h);q.fill();
 if(ribs){q.save();mzDomeP(q,x,y,r,h);q.clip();q.strokeStyle='rgba(70,84,98,.34)';q.lineWidth=1.2;for(let i=0;i<4;i++){const c=Math.cos((i+.5)*PI/8);q.beginPath();q.ellipse(x,y,r*c,h,0,PI,TAU);q.stroke();q.beginPath();q.ellipse(x,y,r*c,r*.34,0,0,PI);q.stroke()}for(const f of[.45,.78]){const w=r*Math.sqrt(1-f*f);q.beginPath();q.ellipse(x,y-h*f,w,w*.34,0,0,PI);q.stroke()}q.restore()}}
const MZWL=['#ffd98a','#ffc766','#ffe9b8'];
const mzEye=(q,x,y,r,c)=>{q.fillStyle='#46515d';circ(x,y,r*1.32,q);q.fill();q.fillStyle=c||MZWL[0];circ(x,y,r,q);q.fill();q.fillStyle='rgba(255,255,255,.5)';circ(x-r*.32,y-r*.34,r*.28,q);q.fill()};
/* soft clouds */
let mzPuffC=null;
function mzPuff(){if(mzPuffC)return mzPuffC;const c=mzPuffC=document.createElement('canvas'),q=c.getContext('2d');c.width=c.height=128;if(!q)return c;q.scale(2,2);q.translate(32,32);for(const[a,b,r]of[[-9,4,17],[9,5,16],[0,-6,18],[0,4,20]]){const k=q.createRadialGradient(a-3,b-5,1,a,b,r);k.addColorStop(0,'rgba(255,255,255,.85)');k.addColorStop(.6,'rgba(250,244,240,.42)');k.addColorStop(1,'rgba(240,225,215,0)');q.fillStyle=k;circ(a,b,r,q);q.fill()}return c}
function mzSmoke(x,y,n,h,r,sp,a,sd){const s=mzPuff(),ga=g.globalAlpha;for(let i=0;i<n;i++){const v=RM?(i+.5)/n:(T*sp+i/n+sd*.37)%1,R=r*(.45+v*1.5);g.globalAlpha=ga*a*Math.sin(PI*min(1,v*1.02+.06));g.drawImage(s,x+v*v*h*.55+Math.sin(v*5+i+sd)*r*.16-R,y-v*h-R,R*2,R*2)}g.globalAlpha=ga}
/* ---------- drawing help: boxes with a direction, seen from above at an angle ---------- */
const RBSQ=.62;
let _px=0,_py=0;/* where the last rbPt landed */
function rbPt(x,y,a,u,v,z){const c=Math.cos(a),s=Math.sin(a);_px=x+u*c-v*s;_py=y+(u*s+v*c)*RBSQ-z}
/* a box L long, W wide, H high, z over the ground, moved (u,v) from the middle. The light comes from the left */
function rbBox(x,y,a,L,W,z,H,c,top,u,v){const ca=Math.cos(a),sa=Math.sin(a),X=[],Y=[],l=L/2,w=W/2;u=u||0;v=v||0;for(let i=0;i<4;i++){const p=u+(i===0||i===3?l:-l),q=v+(i<2?w:-w);X.push(x+p*ca-q*sa);Y.push(y+(p*sa+q*ca)*RBSQ-z)}
 for(let i=0;i<4;i++){const j=(i+1)%4,n=a+PI/2*(i+1),ns=Math.sin(n);if(ns<.03)continue;const nc=Math.cos(n);g.fillStyle=nc<0?mix(c,'#ffffff',.2*-nc):mix(c,'#1a1018',.08+.34*nc);g.beginPath();g.moveTo(X[i],Y[i]);g.lineTo(X[j],Y[j]);g.lineTo(X[j],Y[j]-H);g.lineTo(X[i],Y[i]-H);g.closePath();g.fill()}
 const t=top||mix(c,'#ffffff',.35);g.fillStyle=g.strokeStyle=t;g.lineWidth=1.6;g.lineJoin='round';g.beginPath();for(let i=0;i<4;i++)i?g.lineTo(X[i],Y[i]-H):g.moveTo(X[i],Y[i]-H);g.closePath();g.fill();g.stroke()}
/* wheels at the given places along the side; near = the side towards the camera (drawn after the body) */
function rbWh(x,y,a,us,v,r,near){const c=Math.abs(Math.cos(a)),s=Math.cos(a)>=0?1:-1;for(const u of us){rbPt(x,y,a,u,(near?s:-s)*v,0);const w=r*c+2.4*(1-c)+.8;g.fillStyle='#241d22';g.beginPath();g.ellipse(_px,_py-r*.8,w,r,0,0,TAU);g.fill();if(near&&c>.4){g.fillStyle='#9aa4ae';g.beginPath();g.ellipse(_px,_py-r*.8,w*.42,r*.42,0,0,TAU);g.fill()}}}
