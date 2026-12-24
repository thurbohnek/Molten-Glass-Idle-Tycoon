/* ================= 5p_floor – the ground, halls, yards and surroundings of the glassworks, and the prints people and wheels leave =================
   See 5p_look.js for the style. Visual only. The only floor there is, for all eras (5q paints it in cells with lfBake; the engine's
   bakeOn is not used).
   wgTier: 0 = sandy yard and brick-paved sheds (eras 0–2) · 1 = granite setts and cement halls (3–4) · 2 = pale concrete and terrazzo
   with glass chips (5–8) · 3 = near-white paving and glass tiles (9 →). Each tier has two materials, one for the open yards and one
   for the halls: LFT[tier*2] and LFT[tier*2+1], a 768 px tile made once from a height field lit from the left.
   HALLS are drawn cut open at hip height, like a model: a corner of wall on each corner and a row of posts, all low, so that nothing
   hides a pad, a ring or a man. lfHall(z) lists them for the picture and for the shadows (5o).
   DIRT. 5j asks a mask where plain slabs are (cracks, joints): only the cement halls of tier 1.
   OUTSIDE. lfOut() draws the land round the works: canal and cones, later road and houses. There is no black edge of the world. */
const wgTier=()=>{const e=era();return e<=2?0:e<=4?1:e<=8?2:3};
/* open-air parts of the works; all other plots are halls with a roof */
const WGYARD={rjsup:1,rj:1,skrap:1,sup:1,salg1:1,salg2:1,utlast:1,dri:1,port:1,moon:1,ast:1};
const WGC=[
 {wall:'#8a5442',cope:'#b98a6c',col:'#6e4f34',path:'#b7a27c',kerb:'#8b7a60',rail:'#6f675c',bay:'#5d4c37',steel:'#5b5148'},
 {wall:'#8d5340',cope:'#c2977c',col:'#4a675d',path:'#969086',kerb:'#a29b8c',rail:'#8d8a84',bay:'#5b574f',steel:'#55645f'},
 {wall:'#eceee7',cope:'#ffffff',col:'#a9bfbb',path:'#dfe5de',kerb:'#c6ccc6',rail:'#9ba3a1',bay:'#8f9791',steel:'#93a19d'},
 {wall:'#f6fbfa',cope:'#ffffff',col:'#dbe9e7',path:'#ffffff',kerb:'#eef4f2',rail:'#b3c0be',bay:'#c3cecb',steel:'#bccbc9'}];
/* the pendant lamps of a hall (their light lies on the floor in the light pass) */
function wgLamps(z){const w=z.x1-z.x0,h=z.y1-z.y0,nx=max(1,Math.round(w/230)),ny=max(1,Math.round(h/230)),o=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)o.push([z.x0+(i+.5)*w/nx,z.y0+(j+.5)*h/ny]);return o}
const wgIsHall=z=>zoneShown(z)&&zoneBuilt(z)&&!zoneClr(z)&&!WGYARD[z.id]&&!z.mbp;

/* ---------- materials ---------- */
const LFN=768,LFT=[];
const lfMat=()=>wgTier()*2;
/* one octave of smooth noise that repeats after LFN px, added to H */
function lfOct(H,n,amp,seed){const N=LFN,r=seeded(seed),v=new Float32Array(n*n);for(let i=0;i<v.length;i++)v[i]=r()-.5;
 const I=new Int32Array(N),J=new Int32Array(N),W=new Float32Array(N);for(let x=0;x<N;x++){const u=x*n/N,i=floor(u),f=u-i;I[x]=i%n;J[x]=(i+1)%n;W[x]=f*f*(3-2*f)}
 for(let y=0;y<N;y++){const a=I[y]*n,b=J[y]*n,t=W[y];for(let x=0,o=y*N;x<N;x++,o++){const i=I[x],j=J[x],s=W[x],p=v[a+i]+(v[a+j]-v[a+i])*s,q=v[b+i]+(v[b+j]-v[b+i])*s;H[o]+=(p+(q-p)*t)*amp}}}
/* b colour · sl slope light · cl cloud tone · h, c octaves [n,amp] · p [width, depth, shift per row, tone spread, joint, lit edge] · st stones · f fine flecks */
const LFM=[
 {b:[146,130,101],sl:.08,cl:.26,h:[[10,8],[24,4],[60,2.4],[160,1.3],[384,.9]],c:[[6,.3],[16,.24],[64,.12]],st:900,e:[8,3,-10],f:[['#e9dcb8',260,1.4],['#3f3a34',200,1.5],['#8fc9b0',60,1.5]]},
 {b:[150,112,88],sl:.05,cl:.16,h:[[14,3],[90,1.4],[300,1]],c:[[6,.24],[20,.2]],p:[32,16,16,.19,.62,1.12],e:[9,2,-5],f:[['#d9ccb0',240,1.2],['#4a372c',160,1.3]]},
 {b:[126,125,119],sl:.06,cl:.13,h:[[20,3],[200,.8]],c:[[6,.24],[20,.14]],p:[24,16,12,.2,.55,1.14],e:[4,1,-3],rnd:1,f:[['#d8d2c2',140,1.1]]},
 {b:[163,160,149],sl:.05,cl:.15,h:[[12,2.4],[120,.8],[300,.5]],c:[[6,.24],[15,.2],[60,.12]],p:[48,48,0,.05,.82,1.05],e:[4,1,-3],f:[['#7d7a70',220,1],['#e8e4d8',160,1]]},
 {b:[176,183,177],sl:.035,cl:.09,h:[[10,2],[140,.7]],c:[[5,.3],[14,.24],[70,.1]],p:[64,64,0,.045,.86,1.05],e:[2,0,-2],f:[['#8f9893',160,1]]},
 {b:[214,218,208],sl:.02,cl:.045,h:[[8,1.5]],c:[[5,.4],[13,.3]],p:[128,128,0,.02,.86,1.03],e:[2,0,-2],chip:1},
 {b:[217,227,222],sl:.022,cl:.05,h:[[8,1.6]],c:[[5,.4],[13,.3]],p:[96,48,48,.03,.91,1.03],e:[1,0,-1]},
 {b:[236,243,241],sl:.012,cl:.03,h:[[6,1.4]],c:[[5,.4],[13,.3]],p:[96,96,0,.018,.9,1.03],e:[1,0,-1],tile:1}];
function lfTile(m){if(!LFT[m])for(const _ of lfTileG(m));return LFT[m]}
/* a generator: the floor job (5q) makes the tile a few ms at a time */
function*lfTileG(m){if(LFT[m])return;const N=LFN,cv=document.createElement('canvas');cv.width=cv.height=N;const q=cv.getContext('2d'),im=q&&q.createImageData&&q.createImageData(N,N);if(!im||!im.data){LFT[m]=cv;return}
 const M=LFM[m],H=new Float32Array(N*N),C_=new Float32Array(N*N),d=im.data,r=seeded(311+m*17),B=M.b;
 for(const[n,a]of M.h){lfOct(H,n,a,5+n);yield}for(const[n,a]of M.c){lfOct(C_,n,a,21+n);yield}
 if(M.st)for(let i=0;i<M.st;i++){const R=1.2+r()*r()*3.4,cx=floor(r()*N),cy=floor(r()*N),k=Math.ceil(R);for(let j=-k;j<=k;j++)for(let i2=-k;i2<=k;i2++){const e=1-(i2*i2+j*j*1.5)/(R*R);if(e>0)H[((cy+j+N)%N)*N+(cx+i2+N)%N]+=R*.75*min(1,e*3)}}
 const P_=M.p,tone=[];let nx=0,ny=0;if(P_){nx=N/P_[0];ny=N/P_[1];for(let i=0;i<nx*ny;i++)tone.push((r()-.5)*P_[3])}
 for(let y=0;y<N;y++){if((y&63)===63)yield;let row=0,yy=0,sh=0;if(P_){const v=(y-24+N)%N;row=floor(v/P_[1]);yy=v%P_[1];sh=row&1?P_[2]:0}
  for(let x=0,o=y*N;x<N;x++,o++){const l=H[y*N+(x?x-1:N-1)],R=H[y*N+(x<N-1?x+1:0)],u=H[(y?y-1:N-1)*N+x],dn=H[(y<N-1?y+1:0)*N+x];
   let s=1+clamp(((R-l)*.85+(dn-u)*.5)*M.sl,-.34,.34)+C_[o]*M.cl;
   if(P_){const v=(x-24-sh+2*N)%N,xx=v%P_[0];s+=tone[floor(v/P_[0])+row*nx];
    if(xx===0||yy===0)s*=P_[4];else if(xx===1||yy===1)s*=P_[5];else if(xx===P_[0]-1||yy===P_[1]-1)s*=.93;
    if(M.rnd){/* setts: each a little domed */const a=xx/P_[0]-.5,b=yy/P_[1]-.5;s+=-.16*(a*a+b*b)*2-.12*(a*.8+b*.5)}
    if(M.tile)/* glazed: a soft sheen from corner to corner of every tile */s+=.022*(1-(xx/P_[0]+yy/P_[1]))}
   const e=C_[o];d[o*4]=B[0]*s+e*M.e[0];d[o*4+1]=B[1]*s+e*M.e[1];d[o*4+2]=B[2]*s+e*M.e[2];d[o*4+3]=255}}
 q.putImageData(im,0,0);
 for(const[c,n,s]of M.f||[]){q.fillStyle=c;for(let i=0;i<n;i++){q.globalAlpha=.25+r()*.4;const w=s*(.6+r()*.9);q.fillRect(r()*N,r()*N,w,w*.8)}}
 if(M.chip){/* terrazzo: crushed glass ground flat in the cement */yield;for(let i=0;i<2600;i++){const x=r()*N,y=r()*N,s=1+r()*2.3,a=r()*TAU;q.globalAlpha=.3+r()*.45;q.fillStyle=['#7fb7a2','#a8d3c4','#c39a5a','#f4faf6','#8fb9cc','#9c9f95'][i%6];q.beginPath();for(let k=0;k<4;k++)q.lineTo(x+Math.cos(a+k*1.6)*s*(.6+hsh(i+k)*.6),y+Math.sin(a+k*1.6)*s*(.5+hsh(i*3+k)*.5));q.fill()}
  /* thin brass strips between the fields */q.globalAlpha=.55;q.fillStyle='#b9a36a';for(let a=24;a<N;a+=128){q.fillRect(a,0,1,N);q.fillRect(0,a,N,1)}}
 q.globalAlpha=1;LFT[m]=cv}
const LFP=[];function lfPat(m){return LFP[m]||(LFP[m]=ctx.createPattern(lfTile(m),'repeat')||`rgb(${LFM[m].b})`)}
/* soft round spot (light, soot, wear) */
let LFS=null;function lfSpot(f,x,y,rx,ry,col,a){if(!LFS)LFS={};let s=LFS[col];if(!s){s=LFS[col]=document.createElement('canvas');s.width=s.height=64;const q=s.getContext('2d');if(q){const k=q.createRadialGradient(32,32,0,32,32,32);k.addColorStop(0,rgba(col,1));k.addColorStop(.45,rgba(col,.55));k.addColorStop(1,rgba(col,0));q.fillStyle=k;q.fillRect(0,0,64,64)}}
 f.globalAlpha=a;f.drawImage(s,x-rx,y-ry,rx*2,ry*2);f.globalAlpha=1}

/* ---------- small solid things on the ground ---------- */
/* a length of wall cut open at hip height: brick with a lit cut (tiers 0–1), rendered white with a glazed band (2–3) */
function lfWall(f,x,y,w,d,t,h){const K=WGC[t],H=h*OK;lkBox(f,x,y,w,d,h,K.wall,{r:t<2?.6:1.6,top:K.cope});const yf=y+d-H;
 if(t<2){f.fillStyle='rgba(52,22,12,.34)';for(let j=3.4,i=0;j<H-1;j+=3.4,i++){f.fillRect(x,yf+j,w,.7);for(let a=(i&1?3.6:7.2);a<w-1;a+=7.2)f.fillRect(x+a,yf+j-3.2,.7,3.2)}
  f.fillStyle='rgba(60,30,18,.28)';if(w>d)for(let a=7;a<w-2;a+=7)f.fillRect(x+a,y-H+1,.7,d-1);else for(let a=7;a<d-2;a+=7)f.fillRect(x+1,y-H+a,w-2,.7)}
 else if(w>16){f.fillStyle=t===2?'#9cc7c4':'#aee0dd';f.fillRect(x+3,yf+2.2,w-6,H*.44);f.fillStyle='rgba(255,255,255,.7)';for(let a=x+6;a<x+w-9;a+=13)f.fillRect(a,yf+2.2,3,H*.44)}}
/* a post of the hall: timber, green cast iron, white steel, frosted glass */
function lfPost(f,x,y,t){f.fillStyle='rgba(20,16,12,.25)';f.beginPath();f.ellipse(x+2,y+2,8,4.4,0,0,TAU);f.fill();
 if(t===0){lkBox(f,x-6,y-3,12,8,4,'#8d8270',{r:1});lkBox(f,x-4,y-3,8,7,26,WGC[0].col,{r:.8,top:'#b08a5e',z:4});f.strokeStyle='rgba(40,24,12,.4)';f.lineWidth=.7;f.beginPath();f.moveTo(x-1.4,y-12);f.lineTo(x-1.4,y+1);f.moveTo(x+1.6,y-9);f.lineTo(x+1.6,y+1);f.stroke()}
 else if(t===1){lkCyl(f,x,y,7,5,'#3c5750',{k:.5});lkCyl(f,x,y,4,24,WGC[1].col,{z:5,k:.5,bands:[[2,2.4],[18,2.4]]})}
 else if(t===2){lkBox(f,x-6,y-4,12,9,3,'#8b9a96',{r:1});lkBox(f,x-3.6,y-3,7.2,6,25,'#dfe9e6',{r:1.4,z:3,stripe:'#2f9384'})}
 else{lkCyl(f,x,y,5.4,3,'#c9d8d6',{k:.5});lkCyl(f,x,y,3.6,25,'#d8eeeb',{z:3,k:.5,top:'#f4ffff'})}}
const LFWH=[20,20,18,15];/* height of the cut walls */
/* free of lanes, tracks (r beside them), pads and switches? */
function lfFree(K,x,y,r,p){for(const[a,w]of K.L)for(let i=1;i<a.length;i++)if(segD(x,y,a[i-1],a[i])<w/2+r)return false;for(const q of K.P)if(hyp(x-q[0],y-q[1])<q[2]-p)return false;return true}
/* walls [x,y,w,d] and posts [x,y] of a hall */
const LFH=new Map();function lfHall(z){const t=wgTier(),k=z.id+t+'|'+FLJ.n+(zoneBuilt(z)?1:0);let o=LFH.get(z.id);if(o&&o.k===k)return o;const w=z.x1-z.x0,h=z.y1-z.y0,L=min(44,w/5,h/5),d=8,K=clrKO();o={k,w:[],c:[]};
 const W=(x,y,a,b)=>{if(lfFree(K,x+a/2,y+b/2,8,24))o.w.push([x,y,a,b])};
 for(const s of[0,1]){const X=s?z.x1-L:z.x0;W(X,z.y0,L,d);W(s?z.x1-d:z.x0,z.y0+d,d,L-d)}for(const s of[0,1]){W(s?z.x1-d:z.x0,z.y1-L,d,L-d);W(s?z.x1-L:z.x0,z.y1-d,L,d)}
 const nx=max(1,Math.round(w/130)),ny=max(1,Math.round(h/130)),C1=(x,y)=>{if(lfFree(K,x,y,5,34))o.c.push([x,y])};
 for(let i=1;i<nx;i++)C1(z.x0+i*w/nx,z.y0+5);for(let j=1;j<ny;j++){C1(z.x0+5,z.y0+j*h/ny);C1(z.x1-5,z.y0+j*h/ny)}for(let i=1;i<nx;i++)C1(z.x0+i*w/nx,z.y1-5);
 LFH.set(z.id,o);return o}
/* their shadows, cast by the same solids */
DPG.push(A=>{const t=wgTier(),h=LFWH[t];for(const z of ZONES){if(!wgIsHall(z))continue;const o=lfHall(z);for(const a of o.w)A(dpBox(a[0],a[1],a[2],a[3],h));for(const c of o.c)A(dpCyl(c[0],c[1],4,28))}});
/* a track in the ground: sleepers with a lit edge, two bright rails. v = vertical */
function lfTrack(f,a,b,c,o){o=o||{};const g2=o.g||8,W=o.w||13,n=b-a,t=wgTier();if(n<=0)return;f.save();if(o.v){f.translate(c,a);f.rotate(PI/2)}else f.translate(a,c);
 f.fillStyle=t<2?'rgba(46,36,26,.34)':'rgba(70,86,82,.24)';lkRR(f,-3,-W-4,n+6,2*W+8,4);f.fill();const st=o.st||10,SL=t<2?['#7a6248','#6e573f','#866c50']:['#a3a79f','#979c94','#aeb2aa'];
 for(let x=2;x<n-3;x+=st){const h=hsh(x*.7+c);f.fillStyle='rgba(16,12,8,.34)';f.fillRect(x+1.2,-W+1.4,st*.5,2*W);f.fillStyle=SL[floor(h*2.99)];f.fillRect(x,-W,st*.5,2*W);f.fillStyle='rgba(255,240,214,.24)';f.fillRect(x,-W,1.3,2*W)}
 for(const y of[-g2,g2]){f.fillStyle='rgba(14,12,10,.45)';f.fillRect(0,y+1.6,n,2.4);f.fillStyle=o.old?'#8a7767':WGC[t].rail;f.fillRect(0,y-1.6,n,3.4);f.fillStyle=o.old?'rgba(255,255,255,.12)':'rgba(255,255,255,.55)';f.fillRect(0,y-1.6,n,1.2)}f.restore()}
/* a bay for loose cullet or sand: boarded with sleepers, later low concrete walls; crumbs of what lies there on the ground */
function lfBay(f,x,y,w,h,t,k){f.fillStyle=rgba(WGC[t].bay,t<2?.62:.5);f.fillRect(x,y,w,h);const r=seeded(floor(x+y*3)|1),C3=k==='sand'?['#e4d3a4','#cdb985','#f1e6c4']:['#8fd0b8','#d6f0e8','#c9a35a','#7fb4c8'];
 for(let i=0;i<190;i++){const e=r()<.6,X=x+8+r()*(w-16),Y=e?y+h-6-r()*r()*60:y+8+r()*(h-16),s=1+r()*2.6;f.fillStyle='rgba(20,16,10,.3)';f.fillRect(X+.7,Y+.9,s,s*.7);f.globalAlpha=.75;f.fillStyle=C3[i%C3.length];f.fillRect(X,Y,s,s*.7);f.globalAlpha=1}
 const col=t===0?'#7d6244':t===1?'#8b8779':WGC[t].kerb,H=[16,16,15,13][t],top=lkL(col,.16);
 lkBox(f,x-5,y-5,w+10,8,H,col,{r:1,top});lkBox(f,x-5,y+3,8,h-2,H,col,{r:1,top});lkBox(f,x+w-3,y+3,8,h-2,H,col,{r:1,top});
 if(t<2){f.fillStyle='rgba(40,26,14,.4)';for(let a=y+22;a<y+h-4;a+=24)for(const q of[x-5,x+w-3])f.fillRect(q,a-H*OK,8,1.1);for(let a=x+20;a<x+w;a+=26)f.fillRect(a,y-5-H*OK,1.1,8)}}
/* broken pieces of a fireclay pot, lying in the yard */
function lfPotBits(f,x,y,s){for(let i=0;i<5;i++){const a=hsh(i+s)*TAU,d=8+hsh(i*3+s)*16,X=x+Math.cos(a)*d*1.3,Y=y+Math.sin(a)*d*.7,k=3+hsh(i*7+s)*5;f.fillStyle='rgba(30,20,12,.3)';f.beginPath();f.ellipse(X+1.6,Y+1.8,k,k*.55,a,0,TAU);f.fill();f.fillStyle=lkL('#c9a47c',(hsh(i*5+s)-.5)*.2);f.beginPath();f.moveTo(X-k,Y);f.quadraticCurveTo(X-k*.2,Y-k*.9,X+k,Y-k*.3);f.lineTo(X+k*.7,Y+k*.45);f.quadraticCurveTo(X-k*.1,Y-k*.1,X-k*.8,Y+k*.5);f.fill();f.fillStyle='rgba(180,226,208,.7)';f.fillRect(X-k*.4,Y-k*.3,k*.7,1)}}
/* small green and clear splinters swept together in a corner */
function lfCrumbs(f,x,y,s,n){for(let i=0;i<n;i++){const a=hsh(i*1.3+s)*TAU,d=Math.sqrt(hsh(i*2.7+s))*15,X=x+Math.cos(a)*d*1.5,Y=y+Math.sin(a)*d*.7,k=1+hsh(i*9+s)*2.4;f.fillStyle='rgba(20,26,20,.3)';f.fillRect(X+.6,Y+.9,k,k*.7);f.fillStyle=['rgba(143,208,184,.85)','rgba(222,242,234,.9)','rgba(196,160,92,.85)'][i%3];f.fillRect(X,Y,k,k*.7);f.fillStyle='rgba(255,255,255,.8)';f.fillRect(X,Y,k*.4,.6)}}

/* ---------- the ground ---------- */
function lfGround(f,t,X0,X1,Y0,Y1){const r=seeded(77+t),e=era(),vis=(x,y,R)=>x+R>X0&&x-R<X1&&y+R>Y0&&y-R<Y1;f.fillStyle=lfPat(t*2);f.fillRect(X0,Y0,X1-X0,Y1-Y0);
 /* large calm light and shade, so the tile never shows */
 for(let i=0;i<150;i++){const x=WX0+r()*(WW-WX0),y=r()*WHMAX,R=150+r()*300,a=r(),k=r();if(vis(x,y,R))lfSpot(f,x,y,R,R*(.5+k*.3),a<.5?['#4a3a24','#2b2c2c','#6f827c','#8fa9a4'][t]:['#fff0c4','#fff2d8','#ffffff','#ffffff'][t],a<.5?[.17,.14,.1,.07][t]:[.12,.1,.14,.2][t])}
 /* gangways between the plots: trodden or driven smooth */
 const c=['236,220,180','222,216,202','255,255,255','255,255,255'][t],lane=(x0,y0,x1,y1)=>{f.lineCap='round';for(const[k,a]of[[42,.06],[28,.08],[16,.1]]){f.strokeStyle=`rgba(${c},${a})`;f.lineWidth=k;f.beginPath();f.moveTo(x0,y0);f.lineTo(x1,y1);f.stroke()}
  if(t<2){const v=x0===x1,n=hyp(x1-x0,y1-y0);for(const o of[-6,6]){f.strokeStyle=t?'rgba(30,30,28,.12)':'rgba(70,52,28,.2)';f.lineWidth=3.2;f.beginPath();for(let d=0;d<=n;d+=20){const j=o+(hsh(d*.13+x0)-.5)*2.4,X=v?x0+j:x0+d,Y=v?y0+d:y0+j;d?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke()}}f.lineCap='butt'};
 const xE=QX-10;for(const y of GWY)if(vis(WXL,y,1e5))lane(WXL+20,y,xE,y);for(const x of GWX)if(vis(x,Y0,60)&&x>WXL)lane(x,30,x,1530);
 const inHall=(x,y)=>ZONES.some(z=>x>z.x0-26&&x<z.x1+26&&y>z.y0-26&&y<z.y1+26&&!(WGYARD[z.id]&&x>z.x0+30&&x<z.x1-30&&y>z.y0+30&&y<z.y1-30));
 const N=[130,60,26,0][t];for(let i=0;i<N;i++){const x=WXL0+20+r()*(xE-WXL0-120),y=40+r()*1480,k=r(),a=r(),b=r();if(!vis(x,y,190)||inHall(x,y))continue;
  if(t===0){if(k<.22)lfPotBits(f,x,y,i);else if(k<.5)lfCrumbs(f,x,y,i,18);else if(k<.68)/* a heap of raked ash, trodden flat */lfSpot(f,x,y,34+a*40,18+b*18,'#6a6258',.34);else if(k<.8){/* straw from the packing */f.lineWidth=1;for(let j=0;j<22;j++){const q=hsh(i*7+j)*TAU,d=hsh(j*3+i)*26,X=x+Math.cos(q)*d*1.4,Y=y+Math.sin(q)*d*.7,u=hsh(j+i*5)*PI;f.strokeStyle=j%3?'rgba(232,206,130,.6)':'rgba(150,120,60,.5)';f.beginPath();f.moveTo(X,Y);f.lineTo(X+Math.cos(u)*6,Y+Math.sin(u)*3);f.stroke()}}
   else lfSpot(f,x,y,50+a*50,26+b*26,k<.9?'#5c482c':'#efe0b4',.2)}
  else if(t===1){if(k<.35)lfCrumbs(f,x,y,i,12);else if(k<.7)lfSpot(f,x,y,40+a*40,20+b*20,'#2b2c2b',.2);else lfSpot(f,x,y,50+a*60,26+b*30,'#f3ecd8',.14)}
  else lfSpot(f,x,y,40+a*50,20+b*24,'#7f908a',.12)}
 /* tufts of grass along the fence in the old yard */
 if(t===0){for(let i=0;i<240;i++){const x=WXL0+16+r()*(WW-WXL0-40),s=r()<.5,y=s?14+r()*8:min(WH,WHM)-14-r()*6;if(!vis(x,y,8)||x>QX&&!s)continue;f.strokeStyle=r()<.5?'rgba(120,128,60,.8)':'rgba(86,98,48,.8)';f.lineWidth=1.2;f.beginPath();for(const o of[-2.4,0,2.4]){f.moveTo(x+o*.4,y);f.lineTo(x+o*1.4,y-4-hsh(i+o)*3)}f.stroke()}}}
/* pegs and a string round a plot that is not built */
function lfPegs(f,z,t){const x0=z.x0+4,y0=z.y0+4,x1=z.x1-4,y1=z.y1-4,w=x1-x0,h=y1-y0;f.fillStyle=t<2?'rgba(40,30,16,.13)':'rgba(70,90,84,.09)';f.fillRect(x0,y0,w,h);
 const P=[],n=max(2,Math.round(w/90)),m=max(2,Math.round(h/90));for(let i=0;i<n;i++)P.push([x0+w*i/n,y0]);for(let i=0;i<m;i++)P.push([x1,y0+h*i/m]);for(let i=0;i<n;i++)P.push([x1-w*i/n,y1]);for(let i=0;i<m;i++)P.push([x0,y1-h*i/m]);
 f.lineWidth=1.3;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];f.strokeStyle='rgba(30,22,12,.22)';f.beginPath();f.moveTo(a[0]+2,a[1]+2);f.lineTo(b[0]+2,b[1]+2);f.stroke();f.strokeStyle=t<2?'rgba(240,226,190,.8)':'rgba(47,147,132,.8)';f.beginPath();f.moveTo(a[0],a[1]-9);f.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-5.5,b[0],b[1]-9);f.stroke()}
 P.sort((a,b)=>a[1]-b[1]);for(const p of P)lkBox(f,p[0]-2,p[1]-2,4,4,18,t<2?'#a87e50':'#e9efec',{r:.6})}
/* an open yard: a kerb of cut stone, and stone bollards on the corners */
function lfYard(f,z,t){const K=WGC[t],w=z.x1-z.x0,h=z.y1-z.y0;f.fillStyle=['rgba(255,238,190,.08)','rgba(255,240,215,.05)','rgba(255,255,255,.14)','rgba(255,255,255,.3)'][t];f.fillRect(z.x0,z.y0,w,h);
 const k=(x,y,a,b)=>{f.fillStyle='rgba(24,20,14,.26)';f.fillRect(x+2,y+2.4,a,b);f.fillStyle=lkL(K.kerb,-.22);f.fillRect(x,y,a,b);f.fillStyle=K.kerb;f.fillRect(x,y,a,max(1,b-(a>b?1.8:0)));f.fillStyle='rgba(255,255,255,.4)';f.fillRect(x,y,a>b?a:1.2,a>b?1.2:b);f.fillStyle='rgba(30,24,16,.4)';if(a>b)for(let i=26;i<a;i+=26)f.fillRect(x+i,y,1,b);else for(let i=26;i<b;i+=26)f.fillRect(x,y+i,a,1)};
 k(z.x0,z.y0,w,5);k(z.x0,z.y0+5,5,h-10);k(z.x1-5,z.y0+5,5,h-10);k(z.x0,z.y1-5,w,5);
 for(const y of[z.y0+6,z.y1-5])for(const x of[z.x0+6,z.x1-6])lkCyl(f,x,y,5.6,16,t===0?'#8f7f66':K.col,{k:.5,dome:5})}
/* a hall: its own floor, an inlaid line in the colour of the workshop, corners and posts */
function lfHallBake(f,z,t){const K=WGC[t],w=z.x1-z.x0,h=z.y1-z.y0;f.fillStyle=lfPat(t*2+1);f.fillRect(z.x0,z.y0,w,h);const r=seeded(floor(z.x0*3+z.y0*7)|1);
 for(let i=0;i<w*h/26000;i++)lfSpot(f,z.x0+40+r()*(w-80),z.y0+40+r()*(h-80),40+r()*70,24+r()*40,r()<.5?['#4a3020','#4d483c','#7e918a','#9fbab5'][t]:['#f4dcb0','#f6efdc','#ffffff','#ffffff'][t],[.16,.12,.08,.07][t]);
 /* the threshold: a worn stone line round the hall */f.strokeStyle='rgba(24,18,12,.28)';f.lineWidth=7;f.strokeRect(z.x0+4,z.y0+4.6,w-8,h-8);f.strokeStyle=lkL(K.kerb,t<2?-.08:0);f.lineWidth=5;f.strokeRect(z.x0+3,z.y0+3,w-6,h-6);f.strokeStyle='rgba(255,255,255,.3)';f.lineWidth=1;f.strokeRect(z.x0+1,z.y0+1,w-2,h-2);
 if(t){f.strokeStyle=rgba(mix(z.col,'#2f9384',.35),[0,.3,.42,.38][t]);f.lineWidth=t===3?2:3;f.strokeRect(z.x0+13,z.y0+13,w-26,h-26)}
 if(t===0)for(const[x,y]of[[z.x0+22,z.y1-20],[z.x1-24,z.y0+26]])lfCrumbs(f,x,y,z.x0+y,14)}
function lfHallUp(f,z,t){const o=lfHall(z),L=o.w.map(a=>[a[1]+a[3],0,a]).concat(o.c.map(c=>[c[1]+2,1,c])).sort((a,b)=>a[0]-b[0]);for(const[,k,a]of L)k?lfPost(f,a[0],a[1],t):lfWall(f,a[0],a[1],a[2],a[3],t,LFWH[t])}
/* a cleared plot: a meadow with a mown edge, bushes and a bench; every third one carries solar panels in the future */
function lfClear(f,z,K,t){if(FUT()&&ZONES.indexOf(z)%3===0){clrBake(f,z,K);return}const w=z.x1-z.x0,h=z.y1-z.y0,r=seeded(31+ZONES.indexOf(z)*7),ix0=z.x0+14,iy0=z.y0+40,ix1=z.x1-14,iy1=z.y1-14,gr=['#7d8a4c','#74904f','#8fb06c','#a9c98f'][t],bu=['#64753c','#5d8a45','#6f9c5a','#86b27c'][t];
 f.fillStyle='rgba(226,214,184,.2)';f.fillRect(z.x0,z.y0,w,h);const lx0=ix0+12,ly0=iy0+8,lx1=ix1-12,ly1=iy1-12,c=22,L=[];
 if(lx1-lx0>60&&ly1-ly0>60){for(let y=ly0;y<ly1-1;y+=c)for(let x=lx0;x<lx1-1;x+=c){const cw=min(c,lx1-x),ch=min(c,ly1-y);if(!koHit(K,x+cw/2,y+ch/2,14))L.push([x,y,cw,ch])}
  for(const[o,q]of[[3,'rgba(30,24,14,.3)'],[0,gr]]){f.fillStyle=f.strokeStyle=q;f.lineWidth=9;f.lineJoin='round';f.beginPath();for(const a of L)f.rect(a[0]+o,a[1]+o,a[2],a[3]);f.fill();f.stroke()}f.lineJoin='miter';
  for(const a of L)for(let i=0;i<3;i++){const x=a[0]+r()*a[2],y=a[1]+r()*a[3],k=r();if(k<.28)lfSpot(f,x,y,30,18,k<.14?lkL(gr,.3):lkL(gr,-.4),.22);else if(k<.34){f.fillStyle=k<.31?'#f6f2dc':'#e8c94a';f.fillRect(x,y,1.8,1.6)}else{f.strokeStyle=k<.65?rgba(lkL(gr,.35),.6):rgba(lkL(gr,-.45),.45);f.lineWidth=1.2;f.beginPath();f.moveTo(x-1.5,y);f.lineTo(x-2.4,y-4);f.moveTo(x+1,y);f.lineTo(x+2,y-4.6);f.stroke()}}}
 /* a winding gravel path past the benches, a round bed of flowers where it widens, and small trees in the corners */
 if(lx1-lx0>200&&ly1-ly0>150){const cx=(lx0+lx1)/2,cy=ly0+(ly1-ly0)*.5,P=[];for(let i=0;i<=44;i++){const u=i/44,x=lx0-4+(lx1-lx0+8)*u,y=cy+Math.sin(u*TAU)*(ly1-ly0)*.13+26*(1-Math.pow(2*u-1,2));P.push([x,y])}
  const run=(w,c,o)=>{f.strokeStyle=c;f.lineWidth=w;f.lineCap='round';f.lineJoin='round';f.beginPath();let on=0;for(const[x,y]of P){if(koHit(K,x,y,18)){on=0;continue}on?f.lineTo(x,y+o):f.moveTo(x,y+o);on=1}f.stroke();f.lineCap='butt';f.lineJoin='miter'};
  const pc=['#b39a6e','#b9a988','#d9d3bf','#eef0e6'][t];run(33,rgba(lkL(gr,-.45),.75),1.6);run(30,lkL(pc,-.2),-1);run(29,pc,1.4);for(const[x,y]of P)if(!koHit(K,x,y,18))for(let i=0;i<9;i++){f.fillStyle=r()<.5?'rgba(255,255,255,.35)':'rgba(70,56,34,.28)';f.fillRect(x-6+r()*12,y-11+r()*22,1.8,1.3)}
  const by=cy-34;if(!koHit(K,cx,by,46)){f.fillStyle='rgba(18,20,8,.3)';f.beginPath();f.ellipse(cx+4,by+5,44,25,0,0,TAU);f.fill();const kb=t<2?'#a39a88':'#e4eae4';f.fillStyle=lkL(kb,-.3);f.beginPath();f.ellipse(cx,by+4,42,23.5,0,0,TAU);f.fill();f.fillStyle=kb;f.beginPath();f.ellipse(cx,by,42,23.5,0,0,TAU);f.fill();f.fillStyle='#4c3a28';f.beginPath();f.ellipse(cx,by+.6,38,20.5,0,0,TAU);f.fill();
   const fl=['#d9604a','#f0c24a','#f4eee0','#b06aa8'],Q=[];for(let i=0;i<64;i++){const a=r()*TAU,d=Math.sqrt(r());Q.push([cx+Math.cos(a)*d*34,by+Math.sin(a)*d*17,d])}Q.sort((a,b)=>a[1]-b[1]);for(const[x,y,d]of Q){lkBallT(f,x,y-1,0,3.8,bu);const c=fl[floor(d*3.9)];f.fillStyle=lkL(c,-.3);SK.circ(f,x+.4,y-4,2.3);f.fill();f.fillStyle=c;SK.circ(f,x,y-4.6,2);f.fill()}}
  for(const[u,v,q]of[[.15,.2,15],[.84,.24,17],[.2,.9,16],[.8,.88,14],[.5,.96,13]]){const x=lx0+(lx1-lx0)*u,y=ly0+(ly1-ly0)*v;if(!koHit(K,x,y,q+16))lfTree(f,x,y,q,bu)}}
 lfYard(f,z,t);const B=[];for(let x=ix0+20;x<=ix1-20;x+=120)B.push([x,iy0+4],[x+60,iy1-8]);for(let y=iy0+60;y<=iy1-60;y+=120)B.push([ix0+4,y],[ix1-4,y+60]);B.sort((a,b)=>a[1]-b[1]);for(const[x,y]of B){const s=9+r()*5;if(!koHit(K,x,y,s+4))lfBush(f,x,y,s,bu)}
 const bench=(x,y)=>{if(!koHit(K,x,y,26)){lkBox(f,x-20,y-10,40,3,18,t<2?'#8a6440':'#d9e2de',{r:1.5});lkBox(f,x-22,y-6,44,10,9,t<2?'#a87a4c':'#eef3f0',{r:2})}};if(w>300&&h>300){bench(z.x0+w*.3,z.y0+h*.52);bench(z.x0+w*.7,z.y0+h*.42)}else bench(z.x0+w/2,z.y0+h*.6)}
function lfBush(f,x,y,s,c){f.fillStyle='rgba(18,20,8,.3)';f.beginPath();f.ellipse(x+s*.7,y+s*.35,s*1.2,s*.6,.2,0,TAU);f.fill();for(const[a,b,q]of[[.5,-.1,.7],[-.45,-.05,.75],[0,-.5,.85]])lkBallT(f,x+a*s,y+b*s,0,s*q,c)}
/* a tree seen from the front: stem and a crown of three balls */
function lfTree(f,x,y,s,c){f.fillStyle='rgba(18,20,8,.3)';f.beginPath();f.ellipse(x+s*.8,y+s*.16,s*1.2,s*.4,.12,0,TAU);f.fill();f.fillStyle=lkSide(f,x,s*.16,'#6a4c32');f.fillRect(x-s*.13,y-s*1.1,s*.26,s*1.15);for(const[a,b,q]of[[-.5,-1.15,.62],[.52,-1.2,.6],[0,-1.05,.6],[.02,-1.75,.78]])lkBallT(f,x+a*s,y+b*s,0,s*q,c)}

/* ---------- plots, and the fixed things on the ground ---------- */
function lfPlots(f,t,X0,X1){const KO=clrKO(),Y0=LFY0,Y1=LFY1;for(const z of ZONES){if(!zoneShown(z)||z.ne||z.x1<X0-20||z.x0>X1+20||z.y1<Y0||z.y0>Y1)continue;if(zoneClr(z)){lfClear(f,z,KO,t);continue}
  if(!zoneBuilt(z)&&!z.rj){lfPegs(f,z,t);continue}if(wgIsHall(z)){lfHallBake(f,z,t);f._h=1}else lfYard(f,z,t)}}
/* a slab under a plant */
function lfBed(f,t,x,y,w,h){f.fillStyle='rgba(30,26,20,.2)';lkRR(f,x+2,y+3,w,h,8);f.fill();f.fillStyle=['rgba(120,100,72,.6)','rgba(120,118,110,.55)','rgba(232,238,232,.6)','rgba(255,255,255,.62)'][t];lkRR(f,x,y,w,h,8);f.fill();f.strokeStyle='rgba(255,255,255,.35)';f.lineWidth=1.2;lkRR(f,x+.6,y+.6,w-1.2,h-1.2,8);f.stroke()}
function lfThings(f,t){const r=seeded(7),cl=rjClosed(),gn=rjGone(),e=era(),K=WGC[t],bed=(x,y,w,h)=>lfBed(f,t,x,y,w,h);
 lfBay(f,POS.y0.x-96,POS.y0.y-122,192,244,t,'cullet');if(lv('yard2'))lfBay(f,POS.y1.x-96,POS.y1.y-122,192,244,t,'cullet');
 if(!gn){const p=POS.ore,ty=POS.oreTrainY;lfBay(f,p.x-96,p.y-122,192,244,t,'sand');
  if(e===0){/* the sand road: a cart track with wheel ruts, no rails */f.fillStyle='rgba(222,200,146,.5)';lkRR(f,WXL0+10,ty-26,640,56,8);f.fill();for(const o of[-24,5,-3,27]){f.fillStyle='rgba(80,58,28,.45)';f.fillRect(WXL0+10,ty+o-1.8,640,3.4);f.fillStyle='rgba(255,240,200,.35)';f.fillRect(WXL0+10,ty+o+1.8,640,1)}f.fillStyle='rgba(246,232,190,.6)';for(let x=WXL0+16;x<WXL0+640;x+=6)f.fillRect(x,ty-24+hsh(x)*50,2.4,1.4)}
  else lfTrack(f,WXL0+10,WXL0+660,ty,{g:9,w:17,st:16,old:cl});
  f.fillStyle='rgba(60,42,22,.2)';lkRR(f,POS.skip.x-54,POS.skip.y-48,108,96,10);f.fill()}
 /* the way of the batch from the mixing house to the furnace */
 if(e===7){lfTrack(f,ESFG.tapX-80,POS.torpX1+70,POS.torpA);lfTrack(f,ESFG.tapX+60,POS.torpX1-60,POS.torpB)}
 else if(e<5){if(!gn&&!cl){if(e===0){plankWay(f,[-340,POS.torpA+3],[POS.torpX1+70,POS.torpA+3]);plankWay(f,[-340,POS.torpB+3],[POS.torpX1-60,POS.torpB+3])}else{lfTrack(f,-340,POS.torpX1+70,POS.torpA);lfTrack(f,-340,POS.torpX1-60,POS.torpB)}}}
 else if(e<8){bed(20,CSG.y-34,CSG.xf-20,68);bed(SLAGP.x-60,SLAGP.y-50,120,104)}
 if(!leYardFloor(f)&&B_('h2')&&mbSt('dri')!=='gone'){const Y=P4G.yard;bed(Y.x0,Y.y0+40,Y.x1-Y.x0,Y.y1-Y.y0-40)}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;bed(E.x0-110,E.y0-30,E.x1-E.x0+150,E.trafo.y+E.trafo.h+16-(E.y0-30))}
 if(e>=8){/* the lanes of the glass cars: a smooth strip with two pale wheel tracks */for(const p of[TL.A,TL.B])for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],v=a[0]===b[0],S=(o,w,c)=>{f.fillStyle=c;v?f.fillRect(a[0]+o-w/2,min(a[1],b[1])-17,w,Math.abs(a[1]-b[1])+34):f.fillRect(min(a[0],b[0]),a[1]+o-w/2,Math.abs(a[0]-b[0]),w)};S(0,36,'rgba(120,148,142,.28)');S(-17,2,'rgba(255,255,255,.7)');S(17,2,'rgba(255,255,255,.7)');S(-9,4,'rgba(255,255,255,.4)');S(9,4,'rgba(255,255,255,.4)')}
  if(B_('moe')&&mbSt('moe')!=='gone'){const m=P5G.moe;bed(m.yx0-14,m.hy0-14,m.hx1-m.yx0+28,m.hy1-m.hy0+28)}
  if(B_('pls')&&mbSt('pls')!=='gone'){const q=P5G.pls;bed(q.R.x-q.R.r-30,q.R.y-q.R.r-30,2*q.R.r+60,2*q.R.r+60);bed(q.cond.x0-12,q.cond.y0-12,q.cond.x1-q.cond.x0+24,q.cond.y1-q.cond.y0+24)}
  if(B_('ew')){const w=P5G.ew;bed(w.hx0-14,w.hy0-14,w.hx1-w.hx0+28,w.hy1-w.hy0+28)}}
 crnRunway(f,'skrap');crnRunway(f,'ose');if(lv('malmkran')&&!cl)crnRunway(f,'malm');if(B_('vv')&&(lv('magkran')||AUTO()))crnRunway(f,'mag');
 /* the plinth of the furnace: ring on ring of firebrick round the cone, a square one under the tank furnaces */
 if(!(typeof mcPlat==='function'&&mcPlat(f))){/* the glass tanks of eras 3–6 bring their own floor (5zc) */const x=POS.F.x,y=POS.F.y,c=['#a9795a','#a97a5e','#dcd7c6','#f4faf8'][t],sq=t>0;const sh=o=>{f.beginPath();if(sq)lkRR(f,640-o,466-o,310+2*o,304+2*o,8);else f.arc(x,y,150+o,0,TAU)};f.save();f.translate(3,5);sh(1);f.fillStyle='rgba(16,10,8,.3)';f.fill();f.restore();sh(0);f.fillStyle=lkL(c,-.25);f.fill();f.save();f.translate(0,-3);sh(0);f.fillStyle=c;f.fill();f.clip();f.strokeStyle=t<2?'rgba(60,30,18,.36)':'rgba(90,110,106,.26)';f.lineWidth=1;f.beginPath();
  if(sq)for(let j=0,Y=466;Y<771;Y+=t<2?12:38,j++){f.moveTo(640,Y);f.lineTo(950,Y);for(let X=640+(j&1?0:12);X<950;X+=t<2?24:38){f.moveTo(X,Y);f.lineTo(X,Y+(t<2?12:38))}}
  else for(let k=0;k<8;k++){const R=150-k*13;f.moveTo(x+R,y);f.arc(x,y,R,0,TAU);const n=floor(R/4.4);for(let i=0;i<n;i++){const a=(i+(k&1)*.5)/n*TAU;f.moveTo(x+Math.cos(a)*R,y+Math.sin(a)*R);f.lineTo(x+Math.cos(a)*(R-13),y+Math.sin(a)*(R-13))}}
  f.stroke();f.restore();f.save();f.translate(0,-3);sh(-1);f.strokeStyle='rgba(255,236,206,.4)';f.lineWidth=1.6;f.stroke();f.restore();if(t<2)lfSpot(f,x,y,140,120,'#2a1a12',.34)}
 /* the tip for skimmings and spilt glass */
 if(slagOn()){const p=POS.slagp;f.fillStyle='rgba(20,16,10,.28)';f.beginPath();f.ellipse(p.x+3,p.y+5,88,60,0,0,TAU);f.fill();f.fillStyle=K.kerb;f.beginPath();f.ellipse(p.x,p.y,87,59,0,0,TAU);f.fill();f.fillStyle=['#6a5a42','#6b665c','#a9b2ab','#c5d0cc'][t];f.beginPath();f.ellipse(p.x,p.y+1,81,53,0,0,TAU);f.fill();for(let i=0;i<170;i++){const a=r()*TAU,d=Math.sqrt(r()),s=1.2+r()*2.8,x=p.x+Math.cos(a)*d*76,y=p.y+Math.sin(a)*d*48;f.fillStyle='rgba(16,18,14,.32)';f.fillRect(x+.7,y+1,s*1.4,s*.8);f.fillStyle=['#8fcab2','#c9a35a','#d8efe8','#86b8d0'][i%4];f.fillRect(x,y,s*1.4,s*.8);f.fillStyle='rgba(255,255,255,.7)';f.fillRect(x,y,s*.6,.7)}}
 if(mcTrack(f));/* glass hook (c): the floor under the feeder channel */
 else if(e===0)plankWay(f,[POS.tap.x,POS.tap.y-20],[POS.tap.x,POS.park[1].y+30]);else SK.railV(f,POS.tap.x,POS.tap.y-40,POS.park[1].y+40,40);
 /* roller tables between the lines: a frame on feet, bright rollers in it */
 for(const[p,on]of ROLLS){if(!on())continue;const pt=()=>{f.beginPath();p.forEach((q,i)=>i?f.lineTo(q[0],q[1]):f.moveTo(q[0],q[1]))},st=(c,w)=>{f.strokeStyle=c;f.lineWidth=w;pt();f.stroke()},S=t<2?K.steel:K.steel;f.lineCap='butt';f.lineJoin='miter';f.save();f.translate(3,6);st('rgba(16,18,14,.3)',24);f.restore();st(lkL(S,-.35),25);f.save();f.translate(0,-3);st(S,23);st(lkL(S,.35),21);st(lkL(S,-.45),17);f.setLineDash([4.4,4.6]);st(t<2?'#a7aca4':'#d6dedb',16);f.setLineDash([1.4,7.6]);st('#ffffff',16);f.setLineDash([]);f.restore()}
 /* loading bays: a sunk place for the wagon, a timber or concrete ramp at its head */
 const rmp=t<2?'#8d6f4c':K.kerb;{const p=POS.truck1;f.fillStyle=t<2?'rgba(40,28,14,.26)':'rgba(70,92,86,.2)';f.fillRect(p.x-48,p.y-110,96,260);lkBox(f,p.x-52,p.y-118,104,10,9,rmp,{r:1.5});for(const x of[p.x-50,p.x+47]){f.fillStyle=K.kerb;f.fillRect(x,p.y-108,3,258);f.fillStyle='rgba(255,255,255,.35)';f.fillRect(x,p.y-108,1,258)}}
 if(B_('stel')){const p=POS.truck2;f.fillStyle=t<2?'rgba(40,28,14,.26)':'rgba(70,92,86,.2)';f.fillRect(p.x-140,p.y-46,300,92);lkBox(f,p.x-148,p.y-48,10,96,9,rmp,{r:1.5});for(const y of[p.y-48,p.y+45]){f.fillStyle=K.kerb;f.fillRect(p.x-138,y,298,3)}}
 if(zoneShown(ZN.utlast))lfTrack(f,ZN.utlast.x0+10,WW,POS.railY,{g:12,w:23,st:18});
 lfQuay(f,t);lfFence(f,t)}
/* the quay: a wall of cut stone going down into the water, timber fenders, bollards */
function lfWater(f,x,y,w,h){const wg=f.createLinearGradient(0,QY,0,WHM);wg.addColorStop(0,C.water2);wg.addColorStop(1,C.water);f.fillStyle=wg;f.fillRect(x,y,w,h)}
function lfQuay(f,t){const r=seeded(21),st=['#a08f72','#a29a8a','#c9cdc4','#eef2ef'][t],hb=min(WH,WHM)-QY;lfWater(f,QX,QY,WW-QX,WH-QY);if(typeof lfQuayWall==='function')return lfQuayWall(f,t);
 for(let i=0;i<46;i++){const x=QX+20+r()*(WW-QX-60),y=QY+34+r()*max(20,WH-QY-50),s=10+r()*16;f.strokeStyle=`rgba(214,240,240,${.08+r()*.12})`;f.lineWidth=1.8;f.beginPath();f.moveTo(x,y);f.quadraticCurveTo(x+s/2,y-4,x+s,y);f.stroke()}
 /* the stone face, wet at the foot */{const g2=f.createLinearGradient(0,QY,0,QY+20);g2.addColorStop(0,lkL(st,-.2));g2.addColorStop(.6,lkL(st,-.42));g2.addColorStop(1,'#26413f');f.fillStyle=g2;f.fillRect(QX,QY,WW-QX,20);f.fillStyle='rgba(10,16,14,.35)';for(let j=0;j<2;j++){f.fillRect(QX,QY+7+j*7,WW-QX,1);for(let x=QX+(j?18:0);x<WW;x+=36)f.fillRect(x,QY+j*7,1,7)}f.fillStyle='rgba(6,20,26,.35)';f.fillRect(QX,QY+20,WW-QX,6)}
 f.fillStyle=lkL(st,-.35);f.fillRect(QX,QY+20,5,WH-QY);
 const cap=(x,y,w,h)=>{f.fillStyle=st;f.fillRect(x,y,w,h);f.fillStyle='rgba(255,255,255,.4)';w>h?f.fillRect(x,y,w,1.4):f.fillRect(x,y,1.4,h);f.fillStyle='rgba(30,28,22,.4)';if(w>h)for(let a=x+36;a<x+w;a+=36)f.fillRect(a,y,1,h);else for(let a=y+36;a<y+h;a+=36)f.fillRect(x,a,w,1)};cap(QX-13,QY-13,WW-QX+13,13);cap(QX-13,QY,13,hb+4);
 for(let x=QX+50;x<WW;x+=140){lkBox(f,x-24,QY-1,8,5,-0,'#5a4028');f.fillStyle='#4a3424';f.fillRect(x-24,QY-2,8,22);f.fillStyle='rgba(255,220,180,.25)';f.fillRect(x-24,QY-2,2,22);lkCyl(f,x+7,QY-7,6,11,t<2?'#4b504e':'#6c7f7b',{k:.5});lkCyl(f,x+7,QY-7,8,3,t<2?'#4b504e':'#6c7f7b',{z:10,k:.5})}}
/* the wall round the works */
function lfFence(f,t){if(WXL>WX0)f.clearRect(WX0-2,-2,WXL-WX0+2,WHMAX);/* the land lies under the canvas there */
 const W=(x,y,w,d)=>{if(w>0&&d>0){f.fillStyle='rgba(20,18,12,.28)';f.fillRect(x+3,y+4,w,d);lfWall(f,x,y,w,d,t,w>d&&y<20?22:16)}};
 W(WXL,3,WW-WXL,9);W(WXL,12,9,(WH>WHM?WH:min(WH,WHM))-20);if(!bandOn()){W(WXL,min(WH,WHM)-9,(WH>WHM?OUTX-WXL:QX-WXL-13),9);if(WH>WHM){W(OUTX,WHM-9,QX-OUTX-13,9);W(OUTX-9,WHM,9,WH-WHM-9);W(WXL,WH-9,OUTX-WXL,9)}}W(WW-9,12,9,QY-24)}
let LFY0=-1e9,LFY1=1e9;
function lfBake(f,sx,oy,w,h){if(typeof eraTexts==='function')eraTexts();LFY0=oy-60;LFY1=oy+h+60;const t=wgTier(),X0=WX0+sx,X1=X0+w;f.setTransform(1,0,0,1,-X0,-oy);f.globalAlpha=1;f.clearRect(X0,oy,w,h);lfGround(f,t,X0,X1,oy,oy+h);lfPlots(f,t,X0,X1);lfThings(f,t);flowBake(f);
 for(const z of ZONES)if(!z.ne&&wgIsHall(z)&&z.x1>X0-20&&z.x0<X1+20&&z.y1>LFY0&&z.y0<LFY1)lfHallUp(f,z,t);f.setTransform(1,0,0,1,0,0);LFY0=-1e9;LFY1=1e9}
/* 5j's mask (8 px cells): 1 = plain slabs, 2 = something lies there */
let lfMask=null;
function lfMakeMask(){for(const _ of lfMaskG());}
function*lfMaskG(){const W=DF.MBX,H=DF.MBY,M=new Uint8Array(W*H).fill(2);if(wgTier()!==1){lfMask=M;return}const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d',{willReadFrequently:true});if(!q)return;q.setTransform(1/8,0,0,1/8,-GX0/8,0);try{lfThings(q,1);flowBake(q);yield;const im=q.getImageData(0,0,W,H);if(im&&im.data)for(const z of ZONES)if(!z.ne&&wgIsHall(z))for(let j=max(0,(z.y0+18)>>3);j<min(H,(z.y1-18)>>3);j++)for(let i=max(0,(z.x0+18-GX0)>>3);i<min(W,(z.x1-18-GX0)>>3);i++)if(im.data[(j*W+i)*4+3]<30&&j*8<WH)M[j*W+i]=1}catch(e){}lfMask=M}
dfMaskChunk=function(ci,cj){if(!lfMask||ci<0||cj<0||ci>=DF.CNX||cj>=DF.CNY)return;const k=cj*DF.CNX+ci;if(DF.mok[k])return;DF.mok[k]=1;const nb=DF.CW/8;for(let j=0;j<nb;j++){const o=(cj*nb+j)*DF.MBX+ci*nb;if(o<DF.mask.length)DF.mask.set(lfMask.subarray(o,min(o+nb,DF.mask.length)),o)}};
/* the band of the last eras is drawn live by 5g: the same materials, its plots baked once each */
FK.tiles=function(f,x0,y0,x1,y1){f.fillStyle=lfPat(wgTier()*2);f.fillRect(x0,y0,x1-x0,y1-y0)};nePat=function(){return lfPat(wgTier()*2)};
{const FZ={};futZoneBake=function(q,z){const t=wgTier(),b=zoneBuilt(z),k=z.id+b+t+'|'+FLJ.n;let c=FZ[z.id];const w=z.x1-z.x0,h=z.y1-z.y0;if(!c||c.k!==k){c=FZ[z.id]=c||document.createElement('canvas');c.width=w+16;c.height=h+40;c.k=k;const f=c.getContext('2d');if(f){f.translate(8-z.x0,24-z.y0);if(!b)lfPegs(f,z,t);else if(WGYARD[z.id])lfYard(f,z,t);else{lfHallBake(f,z,t);lfHallUp(f,z,t)}}}
 const x0=max(VX0,z.x0-8),x1=min(VX1,z.x1+8),y0=max(VY0,z.y0-24),y1=min(VY1,z.y1+16);if(x1>x0&&y1>y0)q.drawImage(c,x0-z.x0+8,y0-z.y0+24,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);return true}}

/* ---------- outside the works ---------- */
const LFO={t:-1};
const LFG=[['#7c7a4a','#8b8850','#6a6840'],['#7f8f55','#8c9c5e','#6f7f49'],['#9ab57e','#a6c08a','#8ba970'],['#b6cf9e','#c2d8ac','#a8c492']];
function lfLandG(q,t,W,H,seed){const G=LFG[t],r=seeded(seed);q.fillStyle=G[0];q.fillRect(0,0,W,H);for(let i=0;i<W*H/2200;i++){const x=r()*W,y=r()*H,R=14+r()*34,c=G[1+(i&1)];for(const a of[-W,0,W])for(const b of[-H,0,H])if(x+a>-R&&x+a<W+R&&y+b>-R&&y+b<H+R)lfSpot(q,x+a,y+b,R,R*.6,c,.5)}
 for(let i=0;i<W*H/150;i++){const x=2+r()*(W-4),y=6+r()*(H-8);q.strokeStyle=r()<.5?rgba(lkL(G[1],.3),.45):rgba(lkL(G[2],-.35),.4);q.lineWidth=1;q.beginPath();q.moveTo(x,y);q.lineTo(x+(r()-.5)*2.4,y-2.4-r()*3);q.stroke()}}
const LFTR=['#6d7a40','#6b8a46','#74a25c','#8dbb82'];
function lfLand(t){if(LFO.land)return LFO.land;const c=LFO.land=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');if(q){lfLandG(q,t,512,512,90+t);const r=seeded(5+t),L=[];for(let i=0;i<9;i++)L.push([30+r()*440,50+r()*440,9+r()*10]);L.sort((a,b)=>a[1]-b[1]);for(const[x,y,s]of L)s>13?lfTree(q,x,y,s,LFTR[t]):lfBush(q,x,y,s,LFTR[t])}return c}
/* a house: front wall with windows and door, the roof sloping back, chimneys */
function lfHouse(q,x,y,w,h,wc,rc,t,sd){const rf=h*.95;q.fillStyle='rgba(18,16,8,.28)';q.beginPath();q.moveTo(x+w,y);q.lineTo(x+w+h*.6,y+4);q.lineTo(x+w+h*.6,y-h*.6);q.lineTo(x+w,y-h-rf*.6);q.fill();
 const k=q.createLinearGradient(x,0,x+w,0);k.addColorStop(0,lkL(wc,.14));k.addColorStop(1,lkL(wc,-.16));q.fillStyle=k;q.fillRect(x,y-h,w,h);if(t<2){q.fillStyle='rgba(40,20,12,.16)';for(let j=4;j<h;j+=4)q.fillRect(x,y-h+j,w,.7)}
 const g2=q.createLinearGradient(0,y-h-rf,0,y-h);g2.addColorStop(0,lkL(rc,.18));g2.addColorStop(1,lkL(rc,-.12));q.fillStyle=g2;q.beginPath();q.moveTo(x-3,y-h+3);q.lineTo(x+4,y-h-rf);q.lineTo(x+w-4,y-h-rf);q.lineTo(x+w+3,y-h+3);q.fill();q.fillStyle='rgba(0,0,0,.14)';for(let j=5;j<rf;j+=5)q.fillRect(x-2,y-h-rf+j,w+4,.8);q.fillStyle='rgba(255,255,255,.35)';q.fillRect(x+4,y-h-rf,w-8,1.4);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x,y-h+3,w,2);
 const n=max(2,floor(w/17));for(let i=0;i<n;i++){const wx=x+(i+.5)*w/n-4;if(i===(sd%n)){q.fillStyle=['#4b3222','#33544a','#2f7f74','#4fb3a4'][t];q.fillRect(wx-.6,y-14,9,14);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(wx-.6,y-14,9,1)}else{q.fillStyle='#f0e8d6';q.fillRect(wx-1,y-h*.68-1,10,11);q.fillStyle=(i+sd)%3===0&&t<2?'#ffd98a':'#5f8088';q.fillRect(wx,y-h*.68,8,9);q.fillStyle='rgba(255,255,255,.7)';q.fillRect(wx+3.6,y-h*.68,.9,9);q.fillRect(wx,y-h*.68+4,8,.9)}}
 if(t<2)for(const c of[.22,.76]){lkBox(q,x+w*c,y-h-rf*.8,8,6,18,'#8a5240',{r:.6});q.fillStyle='#c07a52';q.fillRect(x+w*c+1.4,y-h-rf*.8-18*OK+0,2.2,3);q.fillRect(x+w*c+4.6,y-h-rf*.8-18*OK,2.2,3)}else{q.fillStyle='#3d6f8c';q.beginPath();q.moveTo(x+w*.2,y-h-rf*.8);q.lineTo(x+w*.62,y-h-rf*.8);q.lineTo(x+w*.6,y-h-rf*.25);q.lineTo(x+w*.16,y-h-rf*.25);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x+w*.4,y-h-rf*.8,1,rf*.55)}}
/* a neighbour's glass cone of brick */
function lfCone(q,x,y,R,h){q.fillStyle='rgba(18,16,8,.28)';q.beginPath();q.ellipse(x+R*1.1,y+3,R*1.5,R*.36,0,0,TAU);q.fill();lkCone(q,x,y,R,R*.34,h,'#a2664a',{k:.3});q.strokeStyle='rgba(60,26,14,.22)';q.lineWidth=.8;for(let i=1;i<14;i++){const u=i/14,ra=lerp(R,R*.34,u);q.beginPath();q.ellipse(x,y-h*OK*u,ra,ra*.3,0,0,PI);q.stroke()}q.fillStyle='#2a1712';q.beginPath();q.ellipse(x,y-h*OK,R*.27,R*.08,0,0,TAU);q.fill();q.fillStyle='#2a1a12';q.beginPath();q.moveTo(x-7,y+R*.29);q.lineTo(x-7,y+R*.29-13);q.arc(x,y+R*.29-13,7,PI,0);q.lineTo(x+7,y+R*.29);q.fill();q.fillStyle='rgba(255,170,80,.6)';q.fillRect(x-4,y+R*.29-7,8,7)}
/* the strips along the works: north = canal (0–2) or road, south = houses and gardens. 1200 units long, repeated */
function lfStrip(k,t){if(LFO[k])return LFO[k];const W=1200,H=300,c=LFO[k]=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');if(!q)return c;const r=seeded(t*17+(k==='n'?3:8));lfLandG(q,t,W,H,t*7+(k==='n'?1:2));const tr=(x,y,s)=>lfTree(q,x,y,s,LFTR[t]);
 if(k==='n'){
  for(let i=0;i<9;i++)tr(40+i*134+r()*40,56+r()*10,11+r()*7);
  if(t===0){/* cones and packing houses across the canal, a towpath on this side */
   lfHouse(q,250,128,92,26,'#a87358','#6a5e54',t,2);lfCone(q,400,122,38,150);lfHouse(q,452,130,70,24,'#a06a50','#5f5650',t,1);lfCone(q,980,120,32,128);lfHouse(q,1022,130,84,26,'#aa765a','#6a5e54',t,3);lfHouse(q,700,128,120,24,'#97654c','#5a5048',t,4);
   q.fillStyle='#8f8268';q.fillRect(0,138,W,6);q.fillStyle='#5a4e3c';q.fillRect(0,144,W,7);const wt=q.createLinearGradient(0,150,0,226);wt.addColorStop(0,'#2f4a48');wt.addColorStop(.4,'#4a6f6a');wt.addColorStop(1,'#3c5e5b');q.fillStyle=wt;q.fillRect(0,151,W,74);q.fillStyle='rgba(206,232,222,.2)';for(let i=0;i<80;i++)q.fillRect(r()*W,156+r()*64,12+r()*34,1.2);
   q.fillStyle='#a99a7c';q.fillRect(0,224,W,5);q.fillStyle='#c2ad80';q.fillRect(0,229,W,40);for(let i=0;i<120;i++){q.fillStyle=i%2?'rgba(90,70,40,.25)':'rgba(255,240,200,.3)';q.fillRect(r()*W,231+r()*35,2+r()*7,1.4)}
   /* narrow boats: crates of bottles in straw, or sand */const boat=(x,y,crates)=>{q.fillStyle='rgba(8,20,22,.4)';q.beginPath();q.ellipse(x+112,y+15,118,8,0,0,TAU);q.fill();q.fillStyle='#2d3f3c';q.beginPath();q.moveTo(x-4,y-8);q.lineTo(x+222,y-8);q.quadraticCurveTo(x+220,y+10,x+206,y+14);q.lineTo(x+16,y+14);q.quadraticCurveTo(x+2,y+8,x-4,y-8);q.fill();q.fillStyle='#a8372a';q.fillRect(x-2,y-8,222,3);q.fillStyle='#d9b35a';q.fillRect(x,y-4.6,218,1);lkBox(q,x+158,y-22,48,14,26,'#3f6a5a',{r:2,top:'#7f3a2c'});q.fillStyle='#f0e2b6';q.beginPath();q.arc(x+174,y-14,3,0,TAU);q.arc(x+192,y-14,3,0,TAU);q.fill();q.fillStyle='#4a3626';q.fillRect(x+18,y-20,132,12);
    if(crates)for(let i=0;i<8;i++){lkBox(q,x+20+i*16,y-20,14.6,10,12,'#a77c4c',{r:.8});q.fillStyle='#4f8f6a';for(let j=0;j<4;j++){q.beginPath();q.arc(x+23+i*16+j*3,y-24+(j&1)*3,1.5,0,TAU);q.fill()}}else for(const a of[42,84,126]){q.fillStyle='#d6bf88';q.beginPath();q.ellipse(x+a,y-10,24,15,0,PI,0);q.fill();q.fillStyle='rgba(255,246,214,.6)';q.beginPath();q.ellipse(x+a-7,y-18,9,4,-.4,0,TAU);q.fill()}};boat(120,196,1);boat(820,208,0)}
  else{const R=['','#5d5c57','#7f8683','#9aa6a1'][t];if(t===1){lfHouse(q,120,136,96,34,'#a87058','#5a5650',t,1);lfHouse(q,226,136,76,30,'#c2a582','#6a4c40',t,2);lfHouse(q,760,136,110,34,'#9a6650','#55504a',t,4)}else for(const[x,w,a]of[[90,80,'#efe8da'],[196,70,'#c98f6e'],[640,96,'#e6ebe6'],[760,72,'#b9cfcb'],[1010,84,'#efe4cc']])lfHouse(q,x,138,w,30,a,t===2?'#7a5a4c':'#5f7f86',t,floor(x/70));
   const pv=['','#a39b8a','#cfd4cc','#e9efec'][t];q.fillStyle=pv;q.fillRect(0,152,W,18);q.fillRect(0,250,W,18);q.fillStyle='rgba(0,0,0,.2)';q.fillRect(0,170,W,3);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(0,250,W,1.4);q.fillStyle=R;q.fillRect(0,172,W,78);for(let i=0;i<60;i++)lfSpot(q,r()*W,176+r()*68,30+r()*40,6+r()*8,i%2?'#ffffff':'#1c1e1d',.06);q.fillStyle=t===1?'rgba(240,232,210,.55)':'rgba(255,255,255,.85)';for(let x=10;x<W;x+=48)q.fillRect(x,210,24,2.4);
   const car=(x,y,c,L,d,H)=>{q.fillStyle='rgba(10,10,8,.32)';q.beginPath();q.ellipse(x+L/2+5,y+1,L*.58,5,0,0,TAU);q.fill();lkBox(q,x,y-14,L,14,H||13,c,{r:4});lkBox(q,x+(d>0?L*.18:L*.26),y-12.5,L*.52,11,H?H*.9:11,lkL(c,.1),{z:H||13,r:3,front:'#6f97a4'});for(const w of[.2,.8]){q.fillStyle='#1d1f1f';q.beginPath();q.arc(x+L*w,y-1,4.2,0,TAU);q.fill();q.fillStyle='#b7bdbb';q.beginPath();q.arc(x+L*w,y-1,1.8,0,TAU);q.fill()}},cc=t===1?['#2f4038','#6a2f28','#3a4a62']:t===2?['#e4e2d8','#3f7a86','#c9683a']:['#f4f7f6','#9fd6cc','#dfe6ea'];car(150,204,cc[0],50,-1);car(540,244,cc[1],50,1);car(930,204,cc[2],48,-1);
   if(t===3){q.fillStyle='#bfe3da';q.fillRect(0,270,W,14);q.fillStyle='rgba(255,255,255,.8)';for(let x=0;x<W;x+=30)q.fillRect(x,276.4,14,1.4)}
   for(let x=40;x<W;x+=150){/* street lamps */const lx=x+30;q.fillStyle='rgba(16,16,12,.25)';q.fillRect(lx,165,20,1.6);q.fillStyle=t===1?'#3a4b46':'#8d9a97';q.fillRect(lx-1.2,122,2.6,44);q.beginPath();q.ellipse(lx,121,6,2.4,0,0,TAU);q.fill();q.fillStyle='#ffeeb0';q.beginPath();q.ellipse(lx,123,4,2,0,0,TAU);q.fill()}}
  for(let x=70;x<W;x+=t===0?170:110)tr(x+r()*24,t===0?292:297,10+r()*4)}
 else{q.fillStyle=['#a8946c','#a19a88','#cfd4cc','#eef3f0'][t];q.fillRect(0,10,W,28);q.fillStyle='rgba(0,0,0,.14)';q.fillRect(0,36,W,2);q.fillStyle='rgba(255,255,255,.25)';q.fillRect(0,10,W,1.2);
  if(t<2)for(let b=0;b<3;b++)for(let i=0;i<6;i++){const x=24+b*400+i*56;lfHouse(q,x,124,55,26,['#a9705a','#a2694f','#b07c62'][(i+b)%3],'#5c5650',t,i+b);q.fillStyle=lkL(LFG[t][0],.12);q.fillRect(x,130,54,46);/* rows of cabbages */for(let j=0;j<8;j++){q.fillStyle='rgba(60,44,24,.4)';if(j<2)q.fillRect(x+4,142+j*14,46,6)}for(let j=0;j<10;j++)lkBallT(q,x+8+(j%5)*9.5,144+floor(j/5)*14,0,3,'#7c9a52');q.fillStyle='#8a6a48';q.fillRect(x+54,128,1.6,50);q.fillRect(x,177,55,1.8)}
  else for(let i=0;i<8;i++){const x=34+i*148;lfHouse(q,x,128+(i%2)*12,80,32,['#efe8da','#c98f6e','#dfe6e0','#b9cfcb'][i%4],['#8a5a48','#66757a','#9a6a4c'][i%3],t,i);q.fillStyle='rgba(255,255,255,.6)';q.fillRect(x+34,130+(i%2)*12,12,24);tr(x+112,150,12+r()*5)}
  const L=[];for(let i=0;i<18;i++)L.push([20+r()*(W-40),212+r()*74,9+r()*11]);L.sort((a,b)=>a[1]-b[1]);for(const a of L)tr(...a)}
 return c}
/* called first of all in the frame (5_draw), in the ground's list or straight on the screen */
const lfSea=y=>mix(C.water2,C.water,clamp((y-QY)/(WHM-QY),0,1));/* the sea's colour at the works' lower edge */
function lfOut(){const t=wgTier();if(LFO.t!==t){for(const k of['land','n','s'])if(LFO[k]){LFO[k].width=1;LFO[k]=null}LFO.t=t}
 const m=12/zoom,x0=cam.x-cssW/2/zoom-m,x1=cam.x+cssW/2/zoom+m,y0=cam.y-cssH/2/zoom-m-VSL*(cssW/2/zoom+m),y1=cam.y+cssH/2/zoom+m+VSL*(cssW/2/zoom+m),sp=spaceOn(),bd=bandOn(),yb=sp?WHS:bd?WHMAX:WH,cut=!bd&&WH>WHM;
 const I=(c,a,b,w,h,x,y)=>GB.L?gbPut(c,1,0,1,a,b,w,h,x,y,w,h):ctx.drawImage(c,a,b,w,h,x,y,w,h),F_=(c,a,b,A,B)=>{a=max(a,x0);b=max(b,y0);A=min(A,x1);B=min(B,y1);if(A<=a||B<=b)return;if(GB.L)gbPut(null,0,0,1,0,0,0,0,a,b,A-a,B-b,c);else{ctx.fillStyle=c;ctx.fillRect(a,b,A-a,B-b)}},
  tile=(c,W,H,ox,oy,a,b,A,B)=>{a=max(a,x0);b=max(b,y0);A=min(A,x1);B=min(B,y1);if(A<=a||B<=b)return;for(let j=floor((b-oy)/H);oy+j*H<B;j++)for(let i=floor((a-ox)/W);ox+i*W<A;i++){const X=ox+i*W,Y=oy+j*H,p=max(X,a),q=max(Y,b),w=min(X+W,A)-p,h=min(Y+H,B)-q;if(w>0&&h>0)I(c,p-X,q-Y,w,h,p,q)}},
  land=(a,b,A,B)=>{const c=lfLand(t);F_(LFG[t][0],a,b,A,B);tile(c,512,512,0,0,a,b,A,B)};
 if(x0<WXL+4)land(x0,-1,WXL+4,sp?WHMAX:min(y1,yb)+1);if(x1>WW-4){land(WW-4,-1,x1,QY);F_(lfSea(yb),WW-4,QY,x1,sp?WHMAX:y1)}
 if(y0<4){land(x0,y0,x1,-299);tile(lfStrip('n',t),1200,300,WX0,-300,x0,-300,x1,4)}
 const south=y=>{const e=x1;if(y1>y-4){land(x0,y+299,min(x1,QX),y1);tile(lfStrip('s',t),1200,300,WX0,y,x0,y-4,min(x1,QX-8),y+300);F_(lfSea(yb),QX-8,y-4,e,y1)}};
 if(cut){const X=max(OUTX,x0);land(X,WHM+299,QX,yb+4);tile(lfStrip('s',t),1200,300,WX0,WHM,OUTX-2,WHM-4,QX-8,WHM+300);F_(lfSea(yb),QX-8,WHM-4,x1,yb+4);if(y1>yb-4){land(x0,yb+299,min(x1,QX),y1);tile(lfStrip('s',t),1200,300,WX0,yb,x0,yb-4,min(x1,OUTX),yb+300);land(OUTX,yb-4,QX,y1);F_(lfSea(yb),QX-8,yb-4,x1,y1)}}
 else if(!sp)south(yb);
 else if(y1>WHMAX){F_('#04070e',x0,WHMAX,WX0+1,y1);F_('#04070e',WW-1,WHMAX,x1,y1);F_('#04070e',x0,yb-1,x1,y1)}}

/* ---------- lamps on posts beside the halls ---------- */
function lfLampS(t,on){return lkCache('5p-lamp'+t+on,34,64,14,56,q=>{q.fillStyle='rgba(16,14,10,.28)';q.beginPath();q.ellipse(4,1.4,8,2.4,0,0,TAU);q.fill();const gl=(x,y,w,h)=>{const k=q.createLinearGradient(0,y,0,y+h);k.addColorStop(0,on?'#fff6cf':'#cfd9d4');k.addColorStop(1,on?'#ffc868':'#9fb0ab');q.fillStyle=k;q.fillRect(x,y,w,h)};
  if(t===0){q.fillStyle=lkSide(q,0,2,'#4a4036');q.fillRect(-1.6,-34,3.2,35);lkCyl(q,0,0,4,4,'#4a4036',{k:.5});gl(-4,-46,8,11);q.strokeStyle='#33291f';q.lineWidth=1.3;q.strokeRect(-4,-46,8,11);q.beginPath();q.moveTo(0,-46);q.lineTo(0,-35);q.stroke();q.fillStyle='#3a2f25';q.beginPath();q.moveTo(-6,-46);q.lineTo(0,-52);q.lineTo(6,-46);q.fill();q.fillRect(-5,-35,10,2)}
  else if(t===1){q.fillStyle=lkSide(q,0,2,'#46635a');q.fillRect(-1.5,-44,3,45);lkCyl(q,0,0,4.4,6,'#46635a',{k:.5});q.strokeStyle='#46635a';q.lineWidth=2.2;q.beginPath();q.moveTo(0,-43);q.quadraticCurveTo(1,-51,9,-50);q.stroke();q.fillStyle=on?'#fff2c0':'#c6d0ca';q.beginPath();q.arc(10,-44,3.2,0,TAU);q.fill();q.fillStyle='#2f5a4e';q.beginPath();q.moveTo(3,-44);q.quadraticCurveTo(10,-54,17,-44);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(6,-48.6,3,1)}
  else if(t===2){q.fillStyle=lkSide(q,0,1.8,'#cdd8d5');q.fillRect(-1.4,-46,2.8,47);q.fillStyle='#e9efed';lkRR(q,-3,-49,17,3.6,1.8);q.fill();gl(1,-45.4,12,1.6)}
  else{lkCyl(q,0,0,3.6,2,'#bccbc9',{k:.5});q.fillStyle=lkSide(q,0,3,'#cdeae6');q.globalAlpha=.85;q.fillRect(-2.6,-30,5.2,29);q.globalAlpha=1;gl(-1,-28,2,25);q.fillStyle='#ffffff';q.beginPath();q.ellipse(0,-30,2.8,1.2,0,0,TAU);q.fill()}})}
/* [x,y] of the lamp posts, in the gangway at the foot of each hall */
const LFL={k:'',L:[]};function lfLampPts(){const k=era()+'|'+FLJ.n;if(LFL.k===k)return LFL.L;LFL.k=k;LFL.L=[];const K=clrKO();for(const z of ZONES)if(!z.ne&&wgIsHall(z))for(const x of[z.x0+52,z.x1-52]){const y=z.y1+7;if(y<min(WH,WHM)-14&&lfFree(K,x,y,5,20)&&!PADS.some(d=>hyp(d.x-x,d.y-y)<60))LFL.L.push([x,y])}return LFL.L}
function lfLamps(){const t=wgTier(),on=t<3||1;for(const[x,y]of lfLampPts())if(inView(x,y-20,60))lkTall(y,[x-14,y-54,x+18,y+4],()=>lkPut(lfLampS(t,on?1:0),x,y))}

/* ================= prints ================= */
const LP=[],LPMAX=340,LPU=[],LPM=new WeakMap();let LPT=0;
/* how the ground takes a print: 0 = sand (deep, dust), 1 = setts and cement, 2 = the pale floors (a faint damp mark that dries at once) */
const LPM_=[0,1,1,2];
/* one boot: pressed into the ground – dark on the lit side, a thin lit rim on the far side */
function lpBoot(){return lkCache('5p-boot',18,14,9,7,q=>{for(const[o,c]of[[1,'rgba(255,232,200,.55)'],[0,'#1c100a']]){q.fillStyle=c;q.beginPath();q.ellipse(2.4,o,4.2,2.9,0,0,TAU);q.ellipse(-4.4,o,2.5,2.2,0,0,TAU);q.fill()}q.fillStyle='rgba(255,226,190,.28)';for(const x of[-5,0,2.2,4.4])q.fillRect(x,-1.8,1,3.6)})}
function lpTyre(){return lkCache('5p-tyre',14,8,7,4,q=>{q.fillStyle='rgba(28,18,12,.55)';q.fillRect(-6,-2.6,12,5.2);q.fillStyle='rgba(12,8,6,.8)';for(let x=-6;x<6;x+=3){q.fillRect(x,-2.6,1.6,2.4);q.fillRect(x+1.4,.2,1.6,2.4)}})}
function lpPuff(){return lkCache('5p-puff',40,40,20,20,q=>{const g2=q.createRadialGradient(-3,-3,1,0,0,19);g2.addColorStop(0,'rgba(236,214,184,.95)');g2.addColorStop(.5,'rgba(214,190,160,.5)');g2.addColorStop(1,'rgba(200,176,146,0)');q.fillStyle=g2;q.fillRect(-20,-20,40,40)})}
const lpAdd=(k,x,y,a,s)=>{if(LP.length>=LPMAX)LP.shift();LP.push({k,x,y,a,s:s||1,t:T})};
/* the ground gives where somebody has gone far enough; a jump (new era, loading) leaves nothing */
function lpWalk(a,step,m,big){if(!a||!isFinite(a.x))return;let q=LPM.get(a);if(!q){LPM.set(a,{x:a.x,y:a.y,f:1});return}const dx=a.x-q.x,dy=a.y-q.y,d=hyp(dx,dy);if(d<step)return;const n=Math.atan2(dy,dx),x0=q.x,y0=q.y;
 if(big&&d<=90){/* a wheel leaves no gaps: one stamp for every step, also when a frame is long */const k=floor(d/step);for(let i=1;i<=k;i++){q.x=x0+dx/d*step*i;q.y=y0+dy/d*step*i;if(inView(q.x,q.y,40))lpAdd(1,q.x,q.y,n,big)}return}
 q.x=a.x;q.y=a.y;if(d>90||!inView(a.x,a.y,40))return;q.f=-q.f;lpAdd(m===2?2:0,a.x-Math.sin(n)*4.6*q.f,a.y+1+Math.cos(n)*3.2*q.f,n);
 if(m<2&&!RM&&(a===P||m===0&&q.f>0)&&LPU.length<46)for(let i=0;i<(a===P&&m===0?2:1);i++)LPU.push({x:a.x-Math.cos(n)*4,y:a.y+2,vx:-Math.cos(n)*10+rnd(-9,9),vy:-Math.sin(n)*5-rnd(3,12),t:T,l:m?.45:.7,s:(m?.28:.42)*(a===P?1.15:.85)})}
LK.prints=function(){lfLamps();const m=LPM_[wgTier()],dt=T-LPT;if(dt<0||dt>30){LP.length=0;LPU.length=0}LPT=T;
 lpWalk(P,m===2?21:17,m);for(const h of helpers){if(h.agv)lpWalk(h,11,m,11);else if(!inCab(h))lpWalk(h,m===2?24:18,m)}for(const w of WALK)lpWalk(w,18,m);if(lv('operator'))lpWalk(TAPPER,18,m);
 /* the lorries: one stamp for each stretch they roll, at the rear axle */
 for(const[v,x,y,k]of[[VEH.bil1,POS.truck1.x,POS.truck1.y+84,0],[VEH.bil2,POS.truck2.x-92,POS.truck2.y,1]]){let q=LPM.get(v);if(!q)LPM.set(v,q={o:v.off});const go=v.off-q.o,ns=floor(Math.abs(go)/11);if(!ns)continue;const o0=q.o,sg=go<0?-11:11;q.o=o0+sg*ns;if(k&&!B_('stel'))continue;for(let i=1;i<=ns;i++){const of=o0+sg*i;if(of>460)continue;const X=k?x+of:x,Y=k?y:y+of;if(inView(X,Y,60))lpAdd(1,X,Y,k?0:PI/2,31)}}
 const LIFE=m===0?20:m===1?11:1.25,TL_=m===0?24:m===1?13:3.2;let n=0;
 for(let i=0;i<LP.length;i++){const p=LP[i],life=p.k===1?TL_:LIFE,u=(T-p.t)/life;if(u>=1||u<0||p.k===2&&m<2||p.k===0&&m===2)continue;LP[n++]=p;if(!inView(p.x,p.y,40))continue;
  if(p.k===2){if(RM){g.fillStyle=`rgba(70,190,225,${.22*(1-u)})`;ell(p.x,p.y,5,3);g.fill();continue}const r=3.5+u*15,a=(1-u)*(1-u);g.fillStyle=`rgba(120,226,250,${.3*a})`;ell(p.x,p.y,r*.8,r*.46);g.fill();g.strokeStyle=`rgba(40,176,214,${.7*a})`;g.lineWidth=1.5;ell(p.x,p.y,r,r*.58);g.stroke();continue}
  const f=u<.55?1:(1-u)/.45,c=Math.cos(p.a),s=Math.sin(p.a);g.save();g.translate(p.x,p.y);
  if(p.k===0){g.globalAlpha=f*(m===0?.62:.3);g.transform(c,s*.72,-s,c*.72,0,0);lkPut(lpBoot(),0,0)}
  else{g.globalAlpha=f*(m===0?.42:m===1?.24:.12);g.transform(c,s,-s,c,0,0);const t=lpTyre(),w=p.s;lkPut(t,0,-w);lkPut(t,0,w)}g.restore()}
 LP.length=n;let j=0;for(const p of LPU){const u=(T-p.t)/p.l;if(u>=1||u<0)continue;LPU[j++]=p;const r=20*p.s*(.6+u*1.3),k=T-p.t;g.globalAlpha=(m?.2:.38)*(1-u)*min(1,u*8);const c=lpPuff();g.drawImage(c.e,p.x+p.vx*k-r,p.y+p.vy*k-r,2*r,2*r)}LPU.length=j;g.globalAlpha=1};
/* the wet trail of the sweeper: one smooth band that dries from its far end (it was a row of turned rectangles that lay over each other:
   dark fans where it turned round, a ladder of edges everywhere). Old band and new band meet edge to edge, so nothing is darkened twice */
{drawWet=function(){if(era()<=4){WET.length=0;return}/* dry brooms */while(WET.length&&T-WET[0].t>9)WET.shift();const n=WET.length;if(n<2)return;const f=FUT(),B=10;ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
 for(let b=0;b<B;b++){const P_=[];let on=false;for(let i=1;i<n;i++){const w=WET[i],v=WET[i-1],a=min(B-1,floor((T-w.t)/9*B));if(a!==b||hyp(w.x-v.x,w.y-v.y)>90||!inView(w.x,w.y,60)){on=false;continue}if(!on)P_.push([v.x,v.y,0]);P_.push([w.x,w.y,1]);on=true}if(!P_.length)continue;
  const k=1-(b+.5)/B;ctx.beginPath();for(const[x,y,l]of P_)l?ctx.lineTo(x,y):ctx.moveTo(x,y);ctx.lineWidth=64;ctx.strokeStyle=f?`rgba(96,150,180,${.2*k})`:`rgba(24,34,46,${.3*k})`;ctx.stroke();ctx.lineWidth=40;ctx.strokeStyle=f?`rgba(255,255,255,${.2*k})`:`rgba(170,205,230,${.07*k})`;ctx.stroke()}ctx.restore()}}
/* the lamps' light sits on the lamps: the sweeper's on its roof bar, a cart's on its sensor head (both lay on the middle of the machine) */
{const o=drawLifeGlow,b0=beacon;drawLifeGlow=function(){if(!LOOK)return o();beacon=(x,y,c,k)=>{if(c==='#4aa8ff')return;if(SWEEP.on&&x===SWEEP.x-10&&y===SWEEP.y){const c2=Math.cos(SWEEP.a),s=Math.sin(SWEEP.a),h=Math.abs(c2)>=Math.abs(s);return b0(x+10+(h?(c2>=0?17:-17):0),y+(h?-30:s>0?-14:-46),FUT()?'#4fd8ff':c,k*.8)}return b0(x,y,c,k)};
  try{o();for(const h of helpers)if(h.agv&&inView(h.x,h.y,40)){const a=h.ang||0;mrPt(h.x,h.y+4,a,17,0,20.2);if(!RM)glowC(_px,_py,11,FUT()?'#4fd8ff':'#ffb030',Math.sin(T*8+h.gi)>0?.5:.12)}}finally{beacon=b0}}}
