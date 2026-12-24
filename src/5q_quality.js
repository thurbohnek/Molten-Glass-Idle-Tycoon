/* ================= 5q_quality – smooth on phones: floor bake in slices, memory, adaptive quality (23.12, Ørjan: "it must not lag") =================
   Visual only; nothing here touches positions, economy or the save.
   1. FLOOR JOB. bakeFloor() used to paint the whole works at once (up to 1–3 s when an era changed). Now it only asks for a new floor;
      flPump() paints it in cells, nearest the camera first, a few ms per frame. The old floor stays until its cell is new.
   2. MEMORY. Caches have a cap in MB.
   3. QUALITY. QL.rs lowers the canvas resolution (the graphics chip is the bottleneck), QL.fx the effects (the processor is). Decided
      from real frame times over several seconds, remembered on the device (localStorage 'glass.q'), never in the save.
   Owner's meter: ?fps or #fps in the address (or localStorage glass.fps = 1) – only file:, localhost or Studio.dev(true). */

/* ---------------- 1. the ground in cells ----------------
   One picture of the whole land, cut in cells of 512×520 px, in four sharpnesses (FLL: one px = 1, 2, 4 or 8 units), chosen from the zoom.
   Only the cells in view and one ring round them are kept (flCap), so the memory does not grow with the world. A coarse cell is painted
   in pieces of FLW×FLH units, a few a frame. While a cell is missing, a coarser or finer one lies in its place, else plain meadow. */
const FLW=512,FLH=520,FLC=new Map(),FLJ={g:null,want:1,ready:0,cell:0,n:0,ms:0,mx:0,fr:0,l:0};
const flK=(l,i,j)=>l*1e6+(i+500)*1000+j+500;
function flLv(){const p=zoom*dpr,l=p>=.72?0:p>=.34?1:p>=.15?2:3;if(l!==FLJ.l&&!zoomCalm()&&Math.abs(l-FLJ.l)<2&&(FLJ.l>l?p<[0,.9,.44,.2][FLJ.l]:false))return FLJ.l;return FLJ.l=l}
/* the cells of a sharpness in view, m units more on each side: [i, j, distance]. The view is a slanted window on the square ground */
function flView(l,m){const W=FLW<<l,H=FLH<<l,hw=cssW/2/zoom+m,hh=cssH/2/zoom+m,o=[],i1=floor((cam.x+hw-WX0)/W);
 for(let i=floor((cam.x-hw-WX0)/W);i<=i1;i++){const a=max(WX0+i*W-cam.x,-hw),b=min(WX0+(i+1)*W-cam.x,hw),j1=floor((cam.y+hh-VSL*a)/H);for(let j=floor((cam.y-hh-VSL*b)/H);j<=j1;j++)o.push([i,j,hyp(WX0+(i+.5)*W-cam.x,(j+.5)*H-cam.y)])}return o}
/* the next step of a cell; true when the cell is done. A piece is painted coat by coat (lfBake) on a spare canvas and laid in the cell when it is
   whole, so a half painted piece is never seen */
const FLS={cv:null,q:null,k:0,at:-1,n:-1,ph:0};
function flPiece(l,i,j){const k=flK(l,i,j),W=FLW<<l,H=FLH<<l,N=1<<l;let c=FLC.get(k);
 if(!c){const cap=flCap();let e=null;if(FLC.size>=cap){let o=null;for(const q of FLC.values())if(q.u<FLJ.fr-1&&(!o||q.u<o.u))o=q;if(o){FLC.delete(o.k);e=o.cv}}if(!e){e=document.createElement('canvas');e.width=FLW+1;e.height=FLH+1}
  FLC.set(k,c={k,l,i,j,cv:e,x:WX0+i*W,y:j*H,W,H,gen:-1,at:-1,n:0,ok:false,u:FLJ.fr,v:0})}
 if(c.at!==FLJ.n){c.at=FLJ.n;c.n=0}if(!FLS.cv){FLS.cv=document.createElement('canvas');FLS.cv.width=FLW+1;FLS.cv.height=FLH+1;FLS.q=FLS.cv.getContext('2d')}
 const f=FLS.q,a=c.n%N,b=floor(c.n/N),s=1/N,X0=c.x+a*FLW,Y0=c.y+b*FLH,ex=a===N-1?N:0,ey=b===N-1?N:0,px=a*FLW*s,py=b*FLH*s,pw=(FLW+ex)*s,ph=(FLH+ey)*s;if(FLS.k!==k||FLS.at!==FLJ.n||FLS.n!==c.n){FLS.k=k;FLS.at=FLJ.n;FLS.n=c.n;FLS.ph=0}
 if(f){FLJ.cell=1;const t0=performance.now();f.save();f.setTransform(1,0,0,1,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.setLineDash([]);f.lineCap='butt';f.lineJoin='miter';f.imageSmoothingEnabled=true;f.imageSmoothingQuality=l?'medium':'low';
  f.beginPath();f.rect(0,0,pw,ph);f.clip();f.setTransform(s,0,0,s,-X0*s,-Y0*s);
  try{lfBake(f,X0,Y0,X0+FLW+ex,Y0+FLH+ey,s,FLS.ph)}catch(err){console.error('floor',err)}finally{FLJ.cell=0;f.restore()}const d=performance.now()-t0;FLJ.ms+=d;FLJ.np=(FLJ.np|0)+1;if(d>FLJ.mx)FLJ.mx=d}
 if(f&&++FLS.ph<LFPH)return false;FLS.n=-1;if(f){const q=c.cv.getContext('2d');if(q)q.drawImage(FLS.cv,0,0,Math.ceil(pw),Math.ceil(ph),px,py,Math.ceil(pw),Math.ceil(ph))}c.n++;c.v++;
 if(c.n<N*N)return false;c.ok=true;c.gen=FLJ.n;return true}
const flCap=()=>max(26,(FLJ.vis||0)+12);
function*flJob(){const m=lfMat();for(const k of[m,m+1])if(!LFT[k])yield*lfTileG(k);/* the other materials are not needed any more */for(let i=0;i<8;i++)if(i!==m&&i!==m+1&&LFT[i]){LFT[i].width=LFT[i].height=1;LFT[i]=null;for(let q=0;q<4;q++)LFP[i*4+q]=null}
 glSync();if(FUT()){FPV++;for(const k in FPC)FPC[k].v=-1}yield*lfMaskG();dfInval();if(FLJ.e!==era()){FLJ.e=era();dfTone();dfFlush(true)}yield;FLJ.n++;FLJ.ready=1}
/* one step of painting: first what is in view, nearest first, then the ring round it. False = all there is */
function flStep(){const l=flLv(),K=FLJ.n+'|'+l+'|'+floor(cam.x/96)+'|'+floor(cam.y/96)+'|'+floor(zoom*24)+'|'+cssW+cssH;if(FLJ.lk!==K){FLJ.lk=K;const V=flView(l,12/zoom),s=new Set(V.map(a=>flK(l,a[0],a[1])));V.sort((a,b)=>a[2]-b[2]);FLJ.vis=V.length;
  const R=flView(l,(180<<l)).filter(a=>!s.has(flK(l,a[0],a[1]))).sort((a,b)=>a[2]-b[2]).slice(0,11);FLJ.L=V.map(a=>[l,a[0],a[1],1]).concat(R.map(a=>[l,a[0],a[1],0]))}
 while(FLJ.L.length){const a=FLJ.L[0],c=FLC.get(flK(a[0],a[1],a[2]));if(c)c.u=max(c.u,FLJ.fr-(a[3]?0:1));if(c&&c.gen===FLJ.n){FLJ.L.shift();continue}FLJ.hot=a[3];if(flPiece(a[0],a[1],a[2]))FLJ.L.shift();return true}FLJ.hot=0;return false}
/* called every frame; ms = how long it may work (always at least one step). Holes in the view get more time than a new coat of paint */
function flPump(ms){if(!LOOK)return;if(FLJ.want){FLJ.want=0;FLJ.g=flJob()}const t=performance.now();do{if(FLJ.g){let r;try{r=FLJ.g.next()}catch(e){console.error('floor',e);r={done:true}}if(r.done)FLJ.g=null}else if(!FLJ.ready||!flStep())break}while(performance.now()-t<(FLJ.hole?max(ms,9):ms))}
LK.bakeFloor=()=>{FLJ.want=1};
/* the ground in view, as blits for the ground's list (5_draw). At the very start the cells are painted at once */
function flDraw(){while(!FLJ.ready){if(!FLJ.g&&!FLJ.want)FLJ.want=1;flPump(50)}FLJ.fr++;const l=flLv(),V=flView(l,12/zoom),W=FLW<<l,H=FLH<<l;FLJ.vis=V.length;if(!FLC.size&&l<2)for(const a of V)while(!flPiece(l,a[0],a[1]));
 const put=(c,sx,sy,sw,sh,x,y,w,h)=>gbPut(c.cv,c.v,0,1,sx,sy,sw,sh,x,y,w,h);let hole=0;
 for(const a of V){const c=FLC.get(flK(l,a[0],a[1]));if(c&&c.ok){c.u=FLJ.fr;continue}hole=1;const x=WX0+a[0]*W,y=a[1]*H,o=1<<l;gbPut(null,0,0,1,0,0,0,0,x,y,W+o,H+o,LFG[wgTier()][0]);let done=false;
  for(let q=l+1;q<4&&!done;q++){const d=q-l,p=FLC.get(flK(q,a[0]>>d,a[1]>>d));if(p&&p.ok){const w=FLW>>d,h=FLH>>d,m=(1<<d)-1;put(p,(a[0]&m)*w,(a[1]&m)*h,w,h,x,y,W+o,H+o);p.u=FLJ.fr;done=true}}
  if(l){for(let i=0;i<2;i++)for(let j=0;j<2;j++){const p=FLC.get(flK(l-1,a[0]*2+i,a[1]*2+j));if(p&&p.ok){put(p,0,0,FLW,FLH,p.x,p.y,p.W,p.H);p.u=FLJ.fr}}}
  if(c&&c.n){/* what is painted of it so far */const N=1<<l;for(let n=0;n<c.n;n++){const i=n%N,j=floor(n/N);put(c,i*FLW/N,j*FLH/N,FLW/N,FLH/N,x+i*FLW,y+j*FLH,FLW,FLH)}c.u=FLJ.fr}}
 for(const a of V){const c=FLC.get(flK(l,a[0],a[1]));if(c&&c.ok)put(c,0,0,FLW+1,FLH+1,c.x,c.y,c.W+(1<<l),c.H+(1<<l))}FLJ.hole=hole;
 if(FLC.size>flCap()+4)for(const c of FLC.values())if(c.u<FLJ.fr-240&&FLC.size>flCap()){c.cv.width=c.cv.height=1;FLC.delete(c.k)}}
/* the big canvases of the old bake are not used any more */
fc.width=fc.height=fc2.width=fc2.height=1;for(const t of FT)t.width=t.height=1;FT.length=0;FLREADY=1;

/* ---------------- 2. memory ---------------- */
const cvMB=c=>c&&c.width?c.width*c.height*4/1048576:0;
/* what the caches hold, in MB (the meter shows the sum) */
function qMem(){const o={screen:cvMB(cv),floor:0,tile:0,shadow:0,dirt:DF.mem/1048576,debris:0,machines:LKC.mb||0,people:0,vehicles:0};for(const c of FLC.values())o.floor+=cvMB(c.cv);for(const t of LFT)o.tile+=cvMB(t);for(const t of DPM.values())o.shadow+=cvMB(t.cv);
 for(const t of DBX.tiles.values())o.debris+=cvMB(t.cv);for(const c of PPC.values())o.people+=cvMB(c.e);for(const c of VCC.values())o.vehicles+=cvMB(c);o.screen+=cvMB(GB.cv)+cvMB(SM.cv);let t=0;for(const k in o)t+=o[k];o.sum=t;return o}
/* a new era: the machines of the last one are not drawn any more */
let qEra=-1;function qEraTick(){const e=era();if(e!==qEra){if(qEra>=0)LKC.old=T+4;qEra=e}if(LKC.old&&T>LKC.old){LKC.old=0;lkTrim(-1)}}

/* the pictures of the machines round the screen are baked ahead, a wider ring every sixth frame, instead of many at once in a swipe */
const QW={x:1e9,y:0,m:0,f:0};
function qWarm(){if(!zoomCalm()||J.drag&&QL.fx||++QW.f%6)return 0;if(hyp(cam.x-QW.x,cam.y-QW.y)>90||QW.e!==era()){QW.x=cam.x;QW.y=cam.y;QW.e=era();QW.m=0}const M=QL.fx?160:320;if(QW.m>=M)return 0;return QW.m+=40}

/* ---------------- 3. adaptive quality ---------------- */
const QDPR=[2,1.7,1.45,1.25],QKEY='glass.q';
/* rs 0–3 resolution, fx 0–2 effects; puff = share of the smoke puffs, sh = sharpness of the shadow layer, bk = share of the time for baking dirt */
const QL={rs:0,fx:0,puff:1,sh:1,bk:1,per:16.7,exp:16.7,js:0,slow:0,fps:60,n:0,wait:60,good:0,trial:null,stuck:0,hold:0,I:[],W:[],raf:0,fr:0,hi:false};
try{const o=JSON.parse(localStorage.getItem(QKEY)||'null');if(o){QL.rs=clamp(o.rs|0,0,3);QL.fx=clamp(o.fx|0,0,2);QL.wait=clamp(+o.w||60,60,1800);QL.stuck=o.s&&Date.now()-o.s<864e5?o.s:0}}catch(e){}
/* Battery saver (Settings; a choice for this phone, localStorage 'glass.saver', never in the save): 30 fps (frameGap in 6_main), a smaller
   canvas and the fewest effects. The automatic choice above is kept as it was and comes back when the saver is switched off. */
const QSV={on:false};try{QSV.on=localStorage.getItem('glass.saver')==='1'}catch(e){}
function qSaver(on){on=!!on;if(on===QSV.on)return;QSV.on=on;try{if(on)localStorage.setItem('glass.saver','1');else localStorage.removeItem('glass.saver')}catch(e){}
 qApply();QL.I.length=QL.W.length=0;QL.hold=performance.now()+1500;resize();if(G.mode==='play'&&!G.mapOn)try{draw()}catch(e){}qSaverUi()}
function qSaverUi(){const b=$('mSave');if(!b)return;b.setAttribute('aria-pressed',QSV.on?'true':'false');b.textContent=t_(QSV.on?'På':'Av')}
Object.assign(EN,{'Strømsparing':'Battery saver','30 bilder i sekundet og litt mindre skarpt bilde. Batteriet varer lenger.':'30 frames per second and a slightly less sharp picture. The battery lasts longer.'});
$('mSave').addEventListener('click',()=>{qSaver(!QSV.on);sfx('tick',300)});qSaverUi();
const qCap=()=>QSV.on?min(QDPR[2],QDPR[QL.rs]):QDPR[QL.rs];
function qSet(rs,fx){rs=clamp(rs,0,3);fx=clamp(fx,0,2);const r=rs!==QL.rs;QL.rs=rs;QL.fx=fx;qApply();if(r){resize();/* a new size empties the canvas: paint it again before it is shown */if(G.mode==='play'&&!G.mapOn)try{draw()}catch(e){}}QL.I.length=QL.W.length=0;QL.hold=performance.now()+1500;try{localStorage.setItem(QKEY,JSON.stringify({rs,fx,w:QL.wait,s:QL.stuck}))}catch(e){}}
function qApply(){const f=QSV.on?2:QL.fx;QL.puff=[1,.7,.45][f];QL.sh=[1,.75,.6][f];QL.bk=[1,.6,.4][f]}qApply();
/* every animation frame, also the ones that are skipped: how fast is the screen really? */
function qRaf(now){const d=QL.raf?now-QL.raf:0;QL.raf=now;if(d>3&&d<40){const P=QL.P||(QL.P=[]);P.push(d);if(P.length>=90){P.sort((a,b)=>a-b);QL.per=P[18];QL.P=[];const p=QL.per;
  /* a 90 Hz screen: every second picture is only 45 a second. A phone with time to spare shows them all */
  QL.hi=!QSV.on&&p>9.5&&p<13.6&&QL.rs===0&&QL.fx===0&&QL.js>0&&QL.js<(QL.hi?6:4.5)&&QL.slow<.1;QL.exp=QL.hi?p:p*Math.ceil((1000/60-2)/p-.02)}}}
/* a picture was drawn: iv = ms since the last one, js = ms it took. quiet = nothing to learn from it (30 fps rest, cards, baking) */
function qFrame(iv,js,quiet){const now=performance.now();if(quiet||iv>400||now<QL.hold||document.hidden){if(iv>400||document.hidden)QL.hold=now+3000;return}QL.I.push(iv);QL.W.push(js);if(QL.I.length<240)return;
 const n=QL.I.length,sl=QL.I.filter(v=>v>QL.exp*1.4).length/n,W=QL.W.sort((a,b)=>a-b),md=W[n>>1];QL.slow=sl;QL.js=md;QL.fps=1000*n/QL.I.reduce((a,b)=>a+b,0);QL.I=[];QL.W=[];qStep(sl,md,n)}
function qStep(sl,js){/* one window (about 4 s) is over */
 if(sl>.3){QL.good=0;QL.bad=(QL.bad||0)+1;if(QL.bad<2)return;QL.bad=0;
  /* a step that was tried upwards and failed: back, and wait twice as long before the next try */if(QL.up){QL.up=0;QL.wait=min(1800,QL.wait*2);const u=QL.last;if(u){qSet(u[0],u[1]);return}}
  if(js>QL.exp*.62){/* the processor: fewer effects; a smaller canvas would not help much */if(QL.fx<2)return qSet(QL.rs,QL.fx+1);if(QL.rs<1)return qSet(1,2);return}
  /* the graphics chip – or a phone in power saving that never shows more than 30: then the resolution goes back */
  if(QL.stuck)return;const t=QL.trial;if(!t)QL.trial={sl,rs:QL.rs};else if(QL.rs===3){QL.trial=null;if(sl>t.sl*.8){QL.stuck=Date.now();return qSet(t.rs,QL.fx)}}
  if(QL.rs<3)return qSet(QL.rs+1,QL.fx);if(QL.fx<2&&!QL.stuck)return qSet(3,QL.fx+1);return}
 QL.bad=0;QL.trial=null;if(sl<.05)QL.good+=4;else QL.good=0;if(QL.up&&QL.good>=24)QL.up=0;
 /* calm for a long time: carefully one step up again */
 if(QL.good>=QL.wait&&(QL.rs||QL.fx)&&js<QL.exp*.42){QL.good=0;QL.last=[QL.rs,QL.fx];QL.up=1;if(QL.rs)qSet(QL.rs-1,QL.fx);else qSet(0,QL.fx-1)}}

/* ---------------- the owner's meter ---------------- */
const QM={on:false,el:null,t:0,mx:0};
try{const l=window.location,dev=l.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(l.hostname)||localStorage.getItem('glass.kit.dev')==='1';QM.on=dev&&(/[?#&]fps\b/.test(l.search+l.hash)||localStorage.getItem('glass.fps')==='1')}catch(e){}
function qMeter(now,js,iv){if(!QM.on)return;QM.mx=max(QM.mx,js);QM.wi=max(QM.wi||0,iv<400?iv:0);QM.n=(QM.n||0)+1;QM.s=(QM.s||0)+js;if(now-QM.t<1000)return;if(!QM.el){const e=QM.el=document.createElement('div');e.style.cssText='position:absolute;left:4px;bottom:4px;z-index:99;font:11px/1.35 monospace;color:#9f9;background:rgba(0,0,0,.65);padding:3px 5px;border-radius:4px;pointer-events:none;white-space:pre';stage.appendChild(e)}
 const m=qMem();QM.el.textContent=Math.round(QM.n*1000/(now-QM.t))+' fps  screen '+Math.round(1000/QL.per)+' Hz\nwork '+(QM.s/QM.n).toFixed(1)+' ms  worst '+QM.mx.toFixed(0)+'\nlongest gap '+QM.wi.toFixed(0)+' ms\nquality '+QL.rs+'/'+QL.fx+'  x'+dpr.toFixed(2)+(QL.stuck?' cap':'')+'\npictures '+Math.round(m.sum)+' MB';QM.t=now;QM.mx=QM.wi=QM.n=QM.s=0}
