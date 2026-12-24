/* ======================= 5t_bench – THE GLASSBLOWER'S BENCH (prefix bn) =======================
   The player makes one piece of glass by hand, about half a minute: gather, blow, turn, shape, colour, anneal.
   The body is a simulated profile, nothing canned: BN.R (radius along the axis), BN.Te (heat along the axis), BN.O (how far the
   soft glass hangs out of centre, kept in the glass's own frame, so turning the pipe really evens it out).
   bnOpen(job|null) · bnClose() · bnOn() · bnBadge() · bnMult() · bnShelfK() · bnDrawZone() · BN_SHAPES · bnShape(id)
   Saved in S.bn: n pieces, c {shape:{colour:best q}}, m {v,t} running sales bonus, e times of the last pieces, h hints seen, w wanted shape. */

/* ===== 1. data ===== */
/* p: outline from the mouth (at the pipe) to the base, [along, radius]. k: blow | press | spin | draw. so solid, op open mouth,
   dn stands on its mouth, dc a disc shown face on, sq square, fc cut facets, sh keep sharp steps, v worth */
const BN_SHAPES=[
 {id:'bottle',n:'Bottle',era:0,k:'blow',op:1,v:.9,p:[[0,7.5],[2,9],[6,9],[8,6.8],[27,6.8],[36,10],[46,19],[52,20],[95,20],[100,17]]},
 {id:'tumbler',n:'Tumbler',era:0,k:'blow',op:1,v:.9,p:[[0,25],[20,24],[62,20],[70,18]]},
 {id:'cloche',n:'Garden bell',era:0,k:'blow',op:1,dn:1,v:1,p:[[0,39],[30,37],[50,32],[62,20],[67,8],[70,6],[76,9],[81,7],[83,3]]},
 {id:'finial',n:'Finial drop',era:0,k:'press',so:1,dn:1,v:1,p:[[0,10],[7,11],[13,17],[19,9],[28,15],[42,23],[56,18],[72,8],[92,2]]},
 {id:'chimney',n:'Lamp chimney',era:0,k:'blow',op:1,dn:1,v:1,p:[[0,15],[12,15],[20,23],[32,25],[46,17],[70,13],[106,12]]},
 {id:'float',n:'Fishing float',era:0,k:'blow',v:.95,p:[[0,8],[3,15],[10,26],[22,35],[38,39],[54,35],[66,26],[73,15],[76,6]]},
 {id:'demijohn',n:'Demijohn',era:0,k:'blow',op:1,v:1.1,p:[[0,8],[4,9],[7,7],[18,7],[27,17],[42,36],[60,43],[80,39],[94,29],[100,22]]},
 {id:'wineglass',n:'Wine glass',era:1,k:'blow',op:1,v:1.15,p:[[0,20],[14,24],[30,23],[42,15],[49,6],[55,3.6],[84,3.6],[90,7],[95,21],[100,22]]},
 {id:'lighthouse',n:'Lighthouse lens',era:1,k:'press',so:1,dc:1,sh:1,v:1.25,p:[[0,17],[8,25],[8.6,20],[17,34],[17.6,29],[26,44],[38,45],[46,38],[50,22]]},
 {id:'lantern',n:'Lantern globe',era:2,k:'blow',op:1,v:1.05,p:[[0,16],[8,16],[12,14],[24,29],[40,35],[56,29],[68,15],[72,16],[80,16]]},
 {id:'vase',n:'Vase',era:2,k:'blow',op:1,v:1.1,p:[[0,21],[5,18],[17,11],[28,12],[52,27],[68,27],[88,15],[95,15],[100,19]]},
 {id:'insulator',n:'Insulator',era:2,k:'press',so:1,v:1.1,p:[[0,10],[10,11],[16,26],[23,28],[27,14],[37,14],[43,32],[50,34],[54,17],[64,17],[70,24],[80,24]]},
 {id:'mirror',n:'Mirror blank',era:3,k:'spin',so:1,dc:1,v:1.25,p:[[0,40],[3,47],[27,48],[31,44]]},
 {id:'lens',n:'Telescope lens',era:3,k:'press',so:1,dc:1,v:1.25,p:[[0,16],[4,28],[9,38],[15,43],[21,43],[27,38],[32,28],[36,16]]},
 {id:'carafe',n:'Carafe',era:3,k:'blow',op:1,v:1.1,p:[[0,14],[5,12],[22,8.5],[34,10],[54,26],[74,37],[90,36],[100,28]]},
 {id:'flask',n:'Laboratory flask',era:3,k:'blow',op:1,v:1.1,p:[[0,11],[4,8.5],[28,8.5],[36,12],[78,34],[86,35],[92,31]]},
 {id:'glassblock',n:'Glass block',era:4,k:'press',so:1,sq:1,v:1,p:[[0,26],[3,30],[56,30],[60,27]]},
 {id:'bowl',n:'Studio bowl',era:5,k:'blow',op:1,v:1.15,p:[[0,47],[14,44],[30,34],[42,19],[46,14],[54,17]]},
 {id:'globe',n:'Art globe',era:5,k:'blow',so:1,v:1.2,p:[[0,10],[4,19],[13,31],[26,39],[40,41],[54,38],[68,28],[76,17],[80,14]]},
 {id:'preform',n:'Fibre preform',era:6,k:'draw',so:1,v:1.25,p:[[0,9],[6,13],[108,13],[118,10],[128,3]]},
 {id:'rondel',n:'Rondel',era:7,k:'spin',so:1,dc:1,v:1.1,p:[[0,34],[4,46],[9,49],[14,48],[19,36]]},
 {id:'prism',n:'Crystal prism',era:7,k:'press',so:1,fc:1,dn:1,sh:1,v:1.2,p:[[0,7],[4,8],[14,24],[24,29],[34,29],[84,2]]},
 {id:'tube',n:'Solar tube',era:8,k:'draw',v:1.2,p:[[0,10],[7,15],[130,15],[137,11],[140,6]]},
 {id:'growlamp',n:'Greenhouse lamp',era:9,k:'blow',v:1.2,dn:1,p:[[0,12],[16,12],[27,19],[46,34],[62,35],[78,25],[89,8]]},
 {id:'disc',n:'Quartz data disc',era:10,k:'spin',so:1,dc:1,v:1.35,p:[[0,42],[3,46],[15,46],[18,43]]},
 {id:'segment',n:'Telescope segment',era:11,k:'spin',so:1,dc:1,fc:1,v:1.4,p:[[0,40],[3,46],[25,46],[28,42]]},
 {id:'dome',n:'City dome',era:12,k:'blow',op:1,dn:1,v:1.4,p:[[0,49],[12,48],[28,41],[42,27],[50,12],[56,6],[62,3]]}];
const BN_AL={pane:'glassblock',tile:'glassblock',block:'glassblock',rod:'preform',fibre:'preform',drop:'finial',bulb:'growlamp',jar:'carafe',disk:'disc',blank:'mirror',window:'rondel',sphere:'globe',pipe:'tube',keystone:'finial'};
function bnShape(id){id=BN_AL[id]||id;return BN_SHAPES.find(s=>s.id===id)||BN_SHAPES[0]}
/* g: the glass; w: the powder in the jar */
const BN_COLS=[
 {id:'clear',n:'Clear',m:'no oxide',g:[196,222,214],w:'#efe9da',era:0},
 {id:'cobalt',s:'Cobalt',n:'Cobalt blue',m:'cobalt oxide',g:[24,72,196],w:'#2c3350',era:0},
 {id:'copper',n:'Turquoise',m:'copper oxide',g:[22,168,176],w:'#2f4a45',era:0},
 {id:'iron',s:'Green',n:'Bottle green',m:'iron oxide',g:[54,132,66],w:'#8c4a2c',era:0},
 {id:'manganese',n:'Violet',m:'manganese oxide',g:[132,62,176],w:'#43363c',era:0},
 {id:'gold',s:'Ruby',n:'Gold ruby',m:'gold chloride',g:[206,22,62],w:'#d9a441',era:0},
 {id:'selenium',n:'Amber',m:'selenium',g:[242,142,26],w:'#b8482e',era:3}];
const BN_CAL={blue:'cobalt',turquoise:'copper',teal:'copper',green:'iron',violet:'manganese',purple:'manganese',ruby:'gold',red:'gold',amber:'selenium',orange:'selenium',yellow:'selenium',white:'clear'};
const bnCol=id=>{id=BN_CAL[id]||id;return BN_COLS.find(c=>c.id===id)||BN_COLS[0]};
const BNN=60,BNZ={x0:556,y0:1132,x1:1044,y1:1536},BNR={x:800,y:1446,r:42};
const BNW_=[.12,.2,.15,.28,.1,.15];/* what each step counts */
const BNS=['Gather','Blow','Turn','Shape','Colour','Anneal'],BNK={blow:'Blow',press:'Press',spin:'Spin',draw:'Draw'};
const BNPAY={full:4,win:600e3,k:[1,1,1,1,.6,.4,.25],lo:22,hi:78,floor:7};/* full-pay pieces in each ten minutes, seconds of income */
const BNTIER=[0,0,0,1,1,2,2,2,3,3,4,4,4];
/* what the tools of each time do: as = help towards the outline, cr = how fast the glass cools */
const BNA=[{as:.1,cr:.082},{as:.22,cr:.075},{as:.32,cr:.07},{as:.46,cr:.062},{as:.6,cr:.055}];
const BN={on:0,ui:null,c:null,q:null,W:0,H:0,d:1,tier:0,st:-1,view:'',job:null,sh:null,p:{on:0,x:0,y:0,px:0,py:0,sx:0,sy:0,t:0},bg:{},th:new Map(),pt:[],went:0,stand:0,rw:0,want:null,kx:.4,kk:{},force:0};

/* ===== 2. save data, bonus ===== */
function bnS(){let b=S.bn;if(!b||typeof b!=='object'||Array.isArray(b))b=S.bn={};if(b===bnS.ok)return b;
 b.n=num(b.n)|0;const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};b.c=o(b.c);b.h=o(b.h);b.m=o(b.m);b.m.v=clamp(num(b.m.v),0,.5);b.m.t=clamp(num(b.m.t),0,600);b.e=Array.isArray(b.e)?b.e.filter(isFinite).slice(-12):[];
 for(const s in b.c){const c=o(b.c[s]);for(const k in c)if(!(c[k]>0&&c[k]<=1)||!BN_COLS.some(a=>a.id===k))delete c[k];if(!BN_SHAPES.some(a=>a.id===s)||!Object.keys(c).length)delete b.c[s];else b.c[s]=c}
 return bnS.ok=b}
/* the running bonus on sales prices from the last pieces, 1 … 1.5 */
function bnMult(){const m=bnS().m;return m.t>0?1+m.v:1}
/* the shelf: a small lasting bonus for every shape made well, and a little for each further colour */
function bnShelfK(){const c=bnS().c;let v=0;for(const s in c){let best=0,n=0;for(const k in c[s]){best=max(best,c[s][k]);n++}v+=best>=.85?.006:best>=.65?.004:.002;v+=min(6,n-1)*.0007}return 1+min(.15,v)}
const bnStars=q=>q>=.85?3:q>=.65?2:q>=.4?1:0;
function bnRecent(){const n=Date.now(),b=bnS();b.e=b.e.filter(t=>t<=n+5e3&&n-t<BNPAY.win);return b.e}
const bnFresh=()=>max(0,BNPAY.full-bnRecent().length);
function bnBadge(){return bnMult()>1?0:bnFresh()}
/* seconds of the works' income, a floor for a works that has not sold anything yet */
function bnPay(q,sh,wanted){const n=bnRecent().length,k=BNPAY.k[min(n,BNPAY.k.length-1)],sec=(BNPAY.lo+BNPAY.hi*Math.pow(q,1.4))*(sh.v||1)*(wanted?1.3:1)*k;let u=0;try{u=sellVal({k:'ingot',t:1,q:1},TGm.bil1)/adMul()}catch(e){}
 return max(1,Math.round(max((+S.rate||0)*sec,u*BNPAY.floor*k*(.35+q))))}
{const V0=sellVal;sellVal=function(it,z){return V0(it,z)*bnMult()*bnShelfK()}}
{const C0=ctTick;ctTick=function(dt){C0(dt);bnTick(dt)}}
{const P0=doPrestige;doPrestige=function(){const b=S.bn,o=S;P0();if(S!==o&&b){S.bn=b;save()}}}/* the shelf goes with the glassblower to the new works */
const bnOpenShapes=()=>BN_SHAPES.filter(s=>s.era<=era());
function bnWanted(){const b=bnS(),L=bnOpenShapes();if(!L.some(s=>s.id===b.w)){const r=L.filter(s=>s.id!==b.w0);b.w=(r[floor(Math.random()*r.length)]||L[0]).id}return b.w}

/* ===== 3. small helpers ===== */
const bnSs=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const bnSoft=t=>bnSs(.34,.72,t);
const BNH=[[0,54,12,10],[.3,104,22,14],[.42,176,36,16],[.55,234,82,22],[.7,255,146,40],[.85,255,206,92],[1,255,244,204]];
function bnHeat(t){t=clamp(t,0,1);let i=1;while(i<BNH.length-1&&t>BNH[i][0])i++;const a=BNH[i-1],b=BNH[i],k=(t-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k]}
const bnC=(c,a)=>'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:Math.round(a*1000)/1000)+')';
const bnMx=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const bnHeatA=t=>bnSs(.2,.56,t);
const bnRR=(q,x,y,w,h,r)=>lkRR(q,x,y,w,h,r);
const bnLG=(q,x0,y0,x1,y1,s)=>{const k=q.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>Array.isArray(c)?k.addColorStop(c[0],c[1]):k.addColorStop(i/(s.length-1),c));return k};
const bnRG=(q,x,y,r0,r1,s)=>{const k=q.createRadialGradient(x,y,r0,x,y,r1);s.forEach((c,i)=>Array.isArray(c)?k.addColorStop(c[0],c[1]):k.addColorStop(i/(s.length-1),c));return k};
const bnEl=(q,x,y,rx,ry)=>{q.beginPath();q.ellipse(x,y,max(.1,rx),max(.1,ry),0,0,TAU)};
function bnGlow(q,x,y,rx,ry,col,a){if(!(a>.01))return;const o=q.globalCompositeOperation;q.globalCompositeOperation='lighter';q.globalAlpha=min(1,a);q.drawImage(glowSpr(col),x-rx,y-ry,rx*2,ry*2);q.globalAlpha=1;q.globalCompositeOperation=o}
function bnCv(w,h,d){const c=document.createElement('canvas');c.width=max(1,Math.ceil(w*d));c.height=max(1,Math.ceil(h*d));return c}
/* outline of a shape as BNN radii; soft shapes are rounded a little */
function bnProf(sh){if(sh.R)return sh.R;const R=new Float32Array(BNN),p=sh.p,L=p[p.length-1][0];sh.L=L;let j=1;for(let i=0;i<BNN;i++){const x=i/(BNN-1)*L;while(j<p.length-1&&x>p[j][0])j++;const a=p[j-1],b=p[j];R[i]=a[1]+(b[1]-a[1])*clamp((x-a[0])/(b[0]-a[0]),0,1)}
 if(!sh.sh)bnBlur(R,sh.L<40?2:5);sh.rm=Math.max(...R);return sh.R=R}
function bnBlur(R,n){const c=new Float32Array(R.length);for(;n>0;n--){c.set(R);for(let i=1;i<R.length-1;i++)R[i]=(c[i-1]+c[i]*2+c[i+1])/4}}

/* ===== 4. the glass itself ===== */
/* g: R radii (px), L length (px), x0, y (axis), by (how far the free end hangs, px), Te heat, col glass colour [r,g,b], cov colour strength,
   so solid, th angle, e roundness of the ends, op open mouth shown, cap the base face shown, flip light from the other side, lt light look 0–4,
   bg {c,x,y} picture behind it for the refraction, bub small bubbles, frit powder sectors, crack, dent, fc facets */
const BNX=new Float32Array(BNN+2),BNY=new Float32Array(BNN+2),BNQ=new Float32Array(BNN+2);
function bnGlass(q,g){const n=BNN,L=g.L,e=g.e==null?.12:g.e,R0=g.R,so=g.so,th=g.th||0,hl=['#ffe6b8','#fff0d2','#ffffff','#ffffff','#f4ffff'][g.lt||0];let rm=0,ts=0;
 for(let i=0;i<n;i++){const u=i/(n-1);BNX[i]=g.x0+u*L;BNY[i]=g.y+(g.by||0)*Math.pow(u,1.7);const r=R0[i]*(g.sq?1:1);BNQ[i]=r;if(r>rm)rm=r;ts+=g.Te?g.Te[i]:0}
 const T=ts/n,hot=bnHeatA(T),r0=BNQ[0],r1=BNQ[n-1],E0=(g.e0==null?e:g.e0)*r0,E1=e*r1;
 /* the strip between two fractions of the radius, along the whole piece */
 const band=(a,b,i0,i1)=>{i0=i0||0;i1=i1==null?n-1:i1;q.beginPath();for(let i=i0;i<=i1;i++){let x=BNX[i];if(!i)x-=E0*Math.sqrt(1-a*a);if(i===n-1)x+=E1*Math.sqrt(1-a*a);i===i0?q.moveTo(x,BNY[i]+a*BNQ[i]):q.lineTo(x,BNY[i]+a*BNQ[i])}
  if(i1===n-1&&E1>1)for(let k=1;k<8;k++){const f=a+(b-a)*k/8;q.lineTo(BNX[n-1]+E1*Math.sqrt(max(0,1-f*f)),BNY[n-1]+f*r1)}
  for(let i=i1;i>=i0;i--){let x=BNX[i];if(!i)x-=E0*Math.sqrt(1-b*b);if(i===n-1)x+=E1*Math.sqrt(1-b*b);q.lineTo(x,BNY[i]+b*BNQ[i])}
  if(i0===0&&E0>1)for(let k=1;k<8;k++){const f=b+(a-b)*k/8;q.lineTo(BNX[0]-E0*Math.sqrt(max(0,1-f*f)),BNY[0]+f*r0)}q.closePath()};
 const along=(f)=>{const k=q.createLinearGradient(BNX[0]-E0,0,BNX[n-1]+E1+.1,0);for(let j=0;j<=8;j++){k.addColorStop(j/8,f(j/8))}return k},Tu=u=>g.Te?g.Te[Math.round(u*(n-1))]:0;
 const cov=g.cov==null?1:g.cov,clr=BN_COLS[0].g,c=bnMx(clr,g.col||clr,cov),dk=bnMx(c,[6,16,24],.62),li=bnMx(c,[255,255,255],.55),isC=(g.col||clr)===clr||cov<.15;
 const f=g.flip?-1:1;/* light side */
 q.save();q.lineJoin='round';
 band(-1,1);q.save();q.clip();
 /* what stands behind, bent by the glass */
 if(g.bg&&hot<.97){const m=q.getTransform();q.setTransform(BN.d,0,0,BN.d,0,0);q.translate(g.bg.x,g.bg.y);q.scale(so?-.8:1.16,so?-.8:1.1);q.translate(-g.bg.x,-g.bg.y);q.drawImage(g.bg.c,0,0,BN.W,BN.H);q.setTransform(m)}
 const y0=g.y-rm,y1=g.y+rm+(g.by||0);
 /* body colour: light gathers on the side away from the lamp */
 if(!isC){q.globalCompositeOperation='multiply';q.fillStyle=bnC(bnMx([255,255,255],c,.55+.4*cov));q.fillRect(BNX[0]-60,y0-40,L+140,y1-y0+80);q.globalCompositeOperation='source-over'}
 q.fillStyle=f>0?bnLG(q,0,y0,0,y1,[bnC(dk,isC?.2:.5),bnC(c,isC?.12:.55),bnC(li,isC?.3:.62)]):bnLG(q,0,y0,0,y1,[bnC(li,isC?.3:.62),bnC(c,isC?.12:.55),bnC(dk,isC?.2:.5)]);q.fillRect(BNX[0]-60,y0-40,L+140,y1-y0+80);
 /* the thick edges: total reflection makes them dark, with a bright line just inside */
 for(const s of[-1,1]){q.fillStyle=bnC(dk,isC?.3:.42);band(s,s*.8);q.fill();q.fillStyle=bnC(dk,isC?.34:.4);band(s,s*.92);q.fill();q.fillStyle=bnC(li,s*f>0?.6:.34);band(s*.86,s*.8);q.fill()}
 if(so){/* a solid body shows the room upside down as light and dark bands */q.fillStyle=bnC(li,.3);band(f*.22,f*.5);q.fill();q.fillStyle=bnC(dk,.24);band(f*-.1,f*.16);q.fill();q.fillStyle='rgba(255,255,255,.2)';band(f*.6,f*.68);q.fill()}
 else{/* the far wall and the thick base */q.fillStyle=bnC(li,.16);band(f*.3,f*.62);q.fill();if(r1>8&&!g.dn){const w=min(L*.1,r1*.34);q.fillStyle=bnLG(q,BNX[n-1]-w*1.6,0,BNX[n-1]+E1,0,[bnC(dk,0),bnC(dk,.38),bnC(li,.5)]);q.fillRect(BNX[n-1]-w*1.6,y0-9,w*1.6+E1+2,y1-y0+18)}}
 if(g.sq||g.fc){/* flat sides: the edges wander as it turns */for(let k=0;k<(g.sq?4:8);k++){const a=th+k*TAU/(g.sq?4:8),s=Math.sin(a),cs=Math.cos(a);if(cs<-.05)continue;const w=(g.sq?.72:.4)*cs;q.fillStyle=k%2?bnC(li,.3*cs):bnC(dk,.26*cs);band(clamp(s,-1,1),clamp(s+w,-1,1));q.fill();q.strokeStyle='rgba(255,255,255,'+(.55*cs).toFixed(2)+')';q.lineWidth=1.2;q.beginPath();for(let i=0;i<n;i++)i?q.lineTo(BNX[i],BNY[i]+s*BNQ[i]):q.moveTo(BNX[i],BNY[i]+s*BNQ[i]);q.stroke()}}
 /* small bubbles and powder: they show that it turns */
 const sp=(u,ph,r,col,a)=>{const cs=Math.cos(ph+th);if(cs<-.2&&!so)return;const i=clamp(Math.round(u*(n-1)),0,n-1),s=Math.sin(ph+th);q.globalAlpha=a*(cs>0?1:.35);q.fillStyle=col;bnEl(q,BNX[i],BNY[i]+s*BNQ[i]*.93,r,r*(.45+.55*Math.abs(cs)));q.fill()};
 if(g.bub)for(let i=0;i<g.bub;i++)sp(.08+.86*hsh(i*3.7+1),hsh(i*9.1)*TAU,1+1.5*hsh(i*5.3),hot>.5?'#fff6d6':'#ffffff',.5*(1-.4*hot));
 if(g.frit){const F=g.frit,m=F.a.length;for(let k=0;k<m;k++){const N0=Math.round(min(1,F.a[k])*9);for(let j=0;j<N0;j++)sp(.05+.9*hsh(k*7.7+j*3.1),(k+hsh(k*2.3+j*5.9))/m*TAU,1.5+1.6*hsh(j+k*1.9),F.c,.95*F.v)}}
 q.globalAlpha=1;
 /* its own light while it is hot */
 if(hot>.01){q.fillStyle=along(u=>{const t=Tu(u);return bnC(bnHeat(t),bnHeatA(t)*.97)});band(-1,1);q.fill();q.globalCompositeOperation='lighter';q.fillStyle=along(u=>{const t=Tu(u),h=bnHeat(min(1,t+.1));return bnC(h,.105*bnHeatA(t))});for(const w of[.66,.56,.46,.36,.26,.16]){band(-w-.04,w-.04);q.fill()}q.globalCompositeOperation='source-over';
  q.fillStyle=along(u=>{const t=Tu(u),h=bnHeat(t-.24);return bnC(h,.2*bnHeatA(t))});for(const w of[.7,.77,.83,.88,.93,.97])for(const s of[-1,1]){band(s,s*(s*f>0?w:w-.05));q.fill()}
  if(cov>.1&&!isC){q.globalCompositeOperation='multiply';q.fillStyle=bnC(bnMx([255,255,255],c,.42*cov));band(-1,1);q.fill();q.globalCompositeOperation='source-over'}
  if(g.frit&&hot>.4){const F=g.frit,m=F.a.length;for(let k=0;k<m;k++){const N0=Math.round(min(1,F.a[k])*9);for(let j=0;j<N0;j++)sp(.05+.9*hsh(k*7.7+j*3.1),(k+hsh(k*2.3+j*5.9))/m*TAU,1.5+1.6*hsh(j+k*1.9),F.c,.8*F.v)}q.globalAlpha=1}}
 /* reflections of the lamp or the window */
 const seg=(a,b,u0,u1,al)=>{const i0=Math.round(u0*(n-1)),i1=Math.round(u1*(n-1));if(i1-i0<2)return;const k=q.createLinearGradient(BNX[i0],0,BNX[i1],0);k.addColorStop(0,rgba(hl,0));k.addColorStop(.14,rgba(hl,al));k.addColorStop(.8,rgba(hl,al*.8));k.addColorStop(1,rgba(hl,0));q.fillStyle=k;band(f*a,f*b,i0,i1);q.fill()};
 const ha=.85-.25*hot,lt=g.lt||0;if(lt===0){seg(-.74,-.54,.14,.6,ha*.8);seg(-.7,-.6,.66,.86,ha*.5)}else if(lt===1){seg(-.76,-.52,.1,.72,ha*.85)}else{seg(-.8,-.52,.08,.46,ha);seg(-.8,-.52,.49,.84,ha*.85);seg(-.46,-.4,.1,.8,ha*.3)}
 seg(.66,.76,.2,.85,.3);
 if(g.disp&&hot<.5){/* cut and thick glass splits the light */const D=['#ff5a6a','#ffc04a','#7be08a','#5ab4ff','#b58cff'];q.globalCompositeOperation='lighter';D.forEach((c2,i)=>{const s=Math.sin(th*1+i*.13+.5);q.fillStyle=rgba(c2,.2*(1-hot));band(clamp(s*.8,-1,1),clamp(s*.8+.07,-1,1),8,n-10);q.fill()});q.globalCompositeOperation='source-over'}
 if(g.dent){q.strokeStyle=bnC(dk,.5);q.lineWidth=2;for(let i=0;i<4;i++){const j=12+i*11,x=BNX[j];q.beginPath();q.ellipse(x,BNY[j]+BNQ[j]*.35*(i%2?1:-1),6,BNQ[j]*.3,.2,0,PI);q.stroke()}}
 if(g.crack){q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.6;q.beginPath();let y=-.9;q.moveTo(BNX[20],BNY[20]+y*BNQ[20]);for(let i=1;i<9;i++){y+=.22;const j=20+i*2+(hsh(i*4.4)*8|0)-3;q.lineTo(BNX[j],BNY[j]+min(.96,y)*BNQ[j])}q.stroke();q.strokeStyle='rgba(20,30,40,.5)';q.lineWidth=.8;q.translate(1.5,1);q.stroke();q.translate(-1.5,-1)}
 q.restore();
 /* outline */
 band(-1,1);q.strokeStyle=hot>.35?bnC(bnHeat(T-.12),.9):bnC(dk,.75);q.lineWidth=1.3;q.stroke();
 if(hot<.7){q.strokeStyle='rgba(255,255,255,'+(.5*(1-hot)).toFixed(2)+')';q.lineWidth=1;q.beginPath();for(let i=1;i<n-1;i++){const y=BNY[i]-f*BNQ[i]+f*1.6;i>1?q.lineTo(BNX[i],y):q.moveTo(BNX[i],y)}q.stroke()}
 if(g.op){/* the open mouth */const x=BNX[0],y=BNY[0];bnEl(q,x,y,E0,r0);q.fillStyle=bnC(dk,hot>.4?.15:.34);q.fill();q.strokeStyle=bnC(li,.95);q.lineWidth=2;q.stroke();q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1.1;q.beginPath();q.ellipse(x,y,max(.1,E0-1),max(.1,r0-1),0,f>0?PI*.9:PI*.2,f>0?PI*1.6:PI*.85);q.stroke()}
 if(g.cap&&r1>6){const x=BNX[n-1],y=BNY[n-1],t=g.Te?g.Te[n-1]:0,a=bnHeatA(t);bnEl(q,x,y,E1,r1);q.fillStyle=a>.05?bnC(bnHeat(min(1,t+.05)),.55*a+.1):bnC(li,.28);q.fill();q.strokeStyle=a>.3?bnC(bnHeat(t+.15),.9):bnC(li,.8);q.lineWidth=1.3;q.stroke()}
 q.restore();return T}
/* a disc or lens seen almost face on, on a small stand; w = how far it is turned (0 face on) */
function bnDisc(q,x,y,R,g){const cs=Math.cos(g.th||0),k=max(.16,Math.abs(cs)),rx=R*k,th=(g.t||.2)*R*(1-k*.72)*(cs>=0?1:-1),clr=BN_COLS[0].g,c=bnMx(clr,g.col||clr,g.cov==null?1:g.cov),isC=(g.col||clr)===clr,dk=bnMx(c,[6,18,28],.6),li=bnMx(c,[255,255,255],.6),id=g.id;
 const pa=(X,a)=>{q.beginPath();if(g.fc){for(let i=0;i<6;i++){const u=i*TAU/6+PI/6;q[i?'lineTo':'moveTo'](X+Math.cos(u)*rx*a,y+Math.sin(u)*R*a)}q.closePath()}else q.ellipse(X,y,rx*a,R*a,0,0,TAU)};
 /* the edge */q.fillStyle=bnLG(q,0,y-R,0,y+R,[bnC(li,.95),bnC(dk,.85),bnC(c,.9),bnC(li,.9)]);for(let i=0;i<=6;i++){pa(x-th*i/6,1);q.fill()}
 pa(x+0,1);q.save();q.clip();
 if(g.bg){const m=q.getTransform();q.setTransform(BN.d,0,0,BN.d,0,0);q.translate(g.bg.x,g.bg.y);q.scale(-.62,-.62);q.translate(-g.bg.x,-g.bg.y);q.drawImage(g.bg.c,0,0,BN.W,BN.H);q.setTransform(m)}
 if(!isC){q.globalCompositeOperation='multiply';q.fillStyle=bnC(bnMx([255,255,255],c,.8));q.fillRect(x-R,y-R,2*R,2*R);q.globalCompositeOperation='source-over'}
 q.fillStyle=bnRG(q,x-rx*.3,y-R*.35,R*.05,R*1.25,[bnC(li,.6),bnC(c,isC?.2:.5),bnC(dk,.55)]);q.fillRect(x-R*1.1,y-R*1.1,2.2*R,2.2*R);
 if(id==='lighthouse'){for(let i=0;i<6;i++){const a=.96-i*.13;pa(x,a);q.fillStyle=bnLG(q,x-rx*a,y-R*a,x+rx*a,y+R*a,i%2?['rgba(255,255,255,.62)',bnC(c,.16),bnC(dk,.5)]:[bnC(dk,.5),bnC(c,.16),'rgba(255,255,255,.62)']);q.fill();q.strokeStyle='rgba(255,255,255,.75)';q.lineWidth=1.3;q.stroke()}pa(x,.2);q.fillStyle=bnRG(q,x-rx*.05,y-R*.05,1,R*.22,['#ffffff',bnC(li,.7),bnC(c,.3)]);q.fill()}
 if(id==='rondel'){for(let i=1;i<8;i++){pa(x,i*.125);q.strokeStyle=i%2?'rgba(255,255,255,.4)':bnC(dk,.35);q.lineWidth=2.2;q.stroke()}pa(x,.1);q.fillStyle=bnC(dk,.55);q.fill();q.strokeStyle='#fff';q.lineWidth=1;q.stroke()}
 if(id==='disc'){q.globalCompositeOperation='lighter';const C=['#ff6a7a','#ffd05a','#7bf0a0','#5ac8ff','#b88cff'];for(let i=0;i<26;i++){pa(x,.92-i*.027);q.strokeStyle=rgba(C[(i+floor((g.th||0)*4+40))%5],.34);q.lineWidth=1.6;q.stroke()}q.globalCompositeOperation='source-over';pa(x,.17);q.fillStyle=bnC(dk,.6);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1.4;q.stroke()}
 if(id==='segment'||id==='mirror'){q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=1.2;pa(x,.93);q.stroke()}
 q.fillStyle='rgba(255,255,255,.5)';q.beginPath();q.ellipse(x-rx*.42,y-R*.46,rx*.2,R*.34,.62,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.2)';q.beginPath();q.ellipse(x+rx*.36,y+R*.5,rx*.14,R*.3,.75,0,TAU);q.fill();
 if(g.crack){q.strokeStyle='#fff';q.lineWidth=1.6;q.beginPath();q.moveTo(x-rx*.5,y-R*.85);for(let i=1;i<9;i++)q.lineTo(x-rx*.5+rx*.13*i+(i%2?6:-6),y-R*.85+R*.2*i);q.stroke()}
 q.restore();pa(x,1);q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1.6;q.stroke();q.strokeStyle=bnC(dk,.5);q.lineWidth=.8;pa(x,1.012);q.stroke()}
/* a square block of glass, turning: two or one of its sides seen, the far edges through it. T = heat */
function bnBlock(q,x,y,a,h,g){const c=bnMx(BN_COLS[0].g,g.col,1),li=bnMx(c,[255,255,255],.6),dk=bnMx(c,[6,20,30],.6),e=.24,P_=[0,1,2,3].map(i=>{const u=(g.th||0)+PI/4+i*PI/2;return[x+Math.cos(u)*a*1.36,Math.sin(u)*a*1.36*e]}),H=bnHeatA(g.T||0);
 const face=(i,y0,y1,m)=>{const A=P_[i],B=P_[(i+1)%4],f=m||0,X0=lerp(A[0],B[0],f),X1=lerp(B[0],A[0],f),Z0=lerp(A[1],B[1],f),Z1=lerp(B[1],A[1],f);q.beginPath();q.moveTo(X0,y+y0+Z0);q.lineTo(X1,y+y0+Z1);q.lineTo(X1,y+y1+Z1);q.lineTo(X0,y+y1+Z0);q.closePath()},lid=(d,m)=>{q.beginPath();P_.forEach((p,i)=>q[i?'lineTo':'moveTo'](x+(p[0]-x)*m,y+d+p[1]*m));q.closePath()};
 y-=a*1.36*e;q.save();q.lineJoin='round';lid(0,1);q.fillStyle=bnC(dk,.55);q.fill();const F=[0,1,2,3].map(i=>[i,P_[i][1]+P_[(i+1)%4][1]]).sort((a,b)=>a[1]-b[1]);
 F.forEach(([i],k)=>{const fr=k>1,A=P_[i],B=P_[(i+1)%4];if(k===2){/* the hollow in the middle */lid(-h*.16,.62);q.fillStyle=bnC(li,.3);q.fill();lid(-h*.84,.62);q.fillStyle=bnC(li,.4);q.fill();q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=1;q.stroke()}
  if(fr&&Math.abs(B[0]-A[0])<1)return;face(i,-h,0);if(fr&&g.bg&&!H){q.save();q.clip();const m=q.getTransform();q.setTransform(BN.d,0,0,BN.d,0,0);const cx=(A[0]+B[0])/2,cy=g.bg.y;q.translate(cx,cy);q.scale(-.8,-.8);q.translate(-cx,-cy);q.globalAlpha=.5;q.drawImage(g.bg.c,0,0,BN.W,BN.H);q.globalAlpha=1;q.setTransform(m);q.restore();face(i,-h,0)}
  const l=min(A[0],B[0]),r=max(A[0],B[0]),s=clamp((r-l)/(a*1.9),0,1);q.fillStyle=bnLG(q,l,y-h,r,y,fr?[bnC(li,.62),bnC(c,.34+.2*(1-s)),bnC(dk,.4),bnC(li,.45)]:[bnC(dk,.35),bnC(c,.3)]);q.fill();if(!fr)return;
  if(H>.01){q.fillStyle=bnLG(q,0,y-h,0,y,[bnC(bnHeat(g.T-.08),H*.9),bnC(bnHeat(g.T),H*.92),bnC(bnHeat(g.T-.14),H*.9)]);q.fill()}
  /* the thick rim of each side and the ribs inside it */face(i,-h*.9,-h*.1,.09);q.strokeStyle=bnC(dk,.4);q.lineWidth=3;q.stroke();q.strokeStyle='rgba(255,255,255,'+(H>.4?.25:.7)+')';q.lineWidth=1.1;q.stroke();for(let j=1;j<6;j++){const u=.09+.82*j/6,X=lerp(A[0],B[0],u),Z=lerp(A[1],B[1],u);q.strokeStyle='rgba(255,255,255,'+(j%2?.3:.14)+')';q.lineWidth=2.2;q.beginPath();q.moveTo(X,y-h*.88+Z);q.lineTo(X,y-h*.12+Z);q.stroke()}
  face(i,-h,0);q.save();q.clip();q.fillStyle='rgba(255,255,255,'+(H>.3?.1:.3)+')';q.beginPath();q.moveTo(l+(r-l)*.12,y+20);q.lineTo(l+(r-l)*.42,y-h-20);q.lineTo(l+(r-l)*.6,y-h-20);q.lineTo(l+(r-l)*.3,y+20);q.fill();q.restore();face(i,-h,0);q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1.5;q.stroke()});
 lid(-h,1);q.fillStyle=bnLG(q,x-a,y-h-8,x+a,y-h+8,[bnC(li,.85),bnC(c,.6),bnC(li,.7)]);q.fill();if(H>.01){q.fillStyle=bnC(bnHeat(g.T+.05),H*.8);q.fill()}q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.5;q.stroke();
 if(g.crack){q.strokeStyle='#fff';q.lineWidth=1.7;q.beginPath();q.moveTo(x-a*.6,y-h*.95);for(let i=1;i<8;i++)q.lineTo(x-a*.6+a*.16*i+(i%2?6:-6),y-h*.95+h*.13*i);q.stroke()}q.restore()}
/* a finished piece standing up, foot at (x,y), h high at most, w wide at most */
function bnStand(q,sh,x,y,w,h,o){o=o||{};const R=o.R||bnProf(sh),L=(o.L||sh.L),rm=sh.rm||30,col=bnCol(o.col||'clear').g;
 if(sh.dc){const r=min(w/2*.96,h/2*.94);if(o.stand!==0){q.fillStyle=bnLG(q,x-r*.5,0,x+r*.5,0,['#6b4a2c','#c79a5c','#5a3b22']);bnRR(q,x-r*.5,y-r*.1,r,r*.1,2);q.fill();for(const s of[-1,1]){q.beginPath();q.moveTo(x+s*r*.44,y-r*.08);q.lineTo(x+s*r*.5,y-r*.36);q.lineTo(x+s*r*.36,y-r*.08);q.fill()}}
  bnDisc(q,x,y-r-r*.07,r,{id:sh.id,th:o.th==null?.5:o.th,col,t:sh.id==='lens'?.24:min(.62,sh.L/sh.rm*.8),bg:o.bg?{c:o.bg,x,y:y-r}:null,fc:sh.fc,crack:o.crack});return r*2}
 if(sh.sq){const a=min(w/3.1,h/2.7),b=a*2;if(o.sd!==0){q.fillStyle='rgba(8,10,14,.34)';bnEl(q,x+3,y-a*.3,a*1.6,a*.42);q.fill()}bnBlock(q,x,y,a,b,{th:o.th?o.th:.5,col,T:o.Te?o.Te[30]:0,bg:o.bg?{c:o.bg,x,y:y-a}:null,crack:o.crack});return b}
 const e=.17,k=min(h/(L+rm*e*1.4),w/2/rm),RR_=bnStand.a||(bnStand.a=new Float32Array(BNN));for(let i=0;i<BNN;i++)RR_[i]=R[i]*k;
 const Lp=L*k,foot=(sh.dn?RR_[0]:RR_[BNN-1])*e;q.save();
 /* shadow and the coloured light the glass throws on what it stands on */
 if(o.sd!==0){const rf=max(RR_[0]*(sh.dn?1:0),RR_[BNN-1]*(sh.dn?0:1),rm*k*.45);q.fillStyle='rgba(8,10,14,.4)';bnEl(q,x+3,y-foot*.3,rf*(sh.dn?1.1:1.25),rf*(sh.dn?.24:.3));q.fill();if(!o.hot){q.globalCompositeOperation='lighter';q.fillStyle=bnRG(q,0,0,1,1,[bnC(col,.6),bnC(col,0)]);q.save();q.translate(x+rf*.9,y+rf*.08);q.scale(rf*1.5,rf*.34);bnEl(q,0,0,1,1);q.fill();q.restore();q.globalCompositeOperation='source-over'}}
 if(o.lean)q.translate(0,0);q.translate(x,y-foot);if(sh.dn){q.rotate(-PI/2)}else{q.translate(0,-Lp);q.rotate(PI/2)}
 bnGlass(q,{R:RR_,L:Lp,x0:0,y:0,by:(o.lean||0)*rm*k*(sh.dn?1:-1),Te:o.Te,col,cov:o.cov,so:sh.so,th:o.th||0,e,op:sh.op&&!sh.dn,flip:!sh.dn,lt:o.lt==null?2:o.lt,bg:o.bg?{c:o.bg,x,y:y-Lp/2}:null,bub:o.bub==null?6:o.bub,crack:o.crack,dent:o.dent,fc:sh.fc,sq:sh.sq,disp:sh.fc,dn:sh.dn});
 q.restore();return Lp}
/* small pictures for the shelf and the works */
function bnThumb(id,col,w,h,lock){const k=id+col+w+'x'+h+(lock?'L':'');let c=BN.th.get(k);if(c)return c;if(BN.th.size>150)BN.th.clear();c=bnCv(w,h,2);const q=c.getContext('2d');if(q){q.scale(2,2);bnStand(q,bnShape(id),w/2,h-4,w*.82,h-10,{col,th:.5,sd:lock?0:1,bub:0});if(lock){q.globalCompositeOperation='source-in';q.fillStyle='rgba(20,12,8,.62)';q.fillRect(0,0,w,h)}}BN.th.set(k,c);return c}

/* ===== 5. the workshop behind: painted once per size and time ===== */
const BNP=[/* wall, bench wood, metal, light */
 {w:['#4a3426','#33231a','#1d130e'],b:['#7c5636','#5b3c24','#2c1c11'],m:'#4a4643',l:'#ffb45e'},
 {w:['#cdbf9f','#a8977a','#54493b'],b:['#a27446','#7a5230','#3b2616'],m:'#5a6468',l:'#ffe0a0'},
 {w:['#f4f1e6','#e3dfd0','#c2beb0'],b:['#e2c08c','#c69c64','#8a6238'],m:'#8b979c',l:'#fff6dc'},
 {w:['#f3f6f6','#dde6e7','#b9c7ca'],b:['#f1f3f2','#cfd8d9','#8d9c9f'],m:'#9fb0b5',l:'#e6fbff'},
 {w:['#f8fbf9','#dcece9','#a9c9c5'],b:['#fbfdfb','#d3e4e1','#83aaa6'],m:'#c4d4d2',l:'#d6fff6'}];
function bnLay(){const W=BN.W,H=BN.H,por=H>W*1.02,L={W,H,por};
 if(por){L.x0=W*.25;L.mx=W*.6;L.ay=H*.475;L.mr=min(H*.125,W*.29);L.gx=W*.64;L.gy=H*.225;L.gr=min(W*.18,H*.092);L.by=L.ay+L.mr*1.02}
 else{L.x0=W*.24;L.mx=min(W*.4,H*.95);L.ay=H*.455;L.mr=H*.22;L.gx=W*.82;L.gy=H*.43;L.gr=H*.175;L.by=L.ay+L.mr*1.04}
 return BN.L=L}
function bnBrick(q,x,y,w,h,s,cols,mort){q.save();q.beginPath();q.rect(x,y,w,h);q.clip();q.fillStyle=mort;q.fillRect(x,y,w,h);const bw=s*2.3;for(let j=0,Y=y;Y<y+h;Y+=s,j++)for(let i=-1,X=x-(j&1?bw/2:0);X<x+w;X+=bw,i++){const v=hsh(i*3.1+j*7.7),c=cols[floor(v*cols.length)%cols.length];q.fillStyle=c;bnRR(q,X+.8,Y+.8,bw-1.6,s-1.6,1.6);q.fill();q.fillStyle='rgba(255,240,214,.09)';q.fillRect(X+2,Y+1.2,bw-4,1.2);q.fillStyle='rgba(0,0,0,.14)';q.fillRect(X+2,Y+s-2.4,bw-4,1.4)}q.restore()}
function bnTool(q,x,y,h,k,m){q.save();q.translate(x,y);q.lineCap='round';const D=lkL(m,-.45),I=lkL(m,.35);const ln=(c,w,f)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();f();q.stroke()};
 if(k===0){/* jacks */const f=()=>{q.moveTo(-3,h);q.quadraticCurveTo(-7,h*.4,-4,h*.12);q.quadraticCurveTo(0,-2,4,h*.12);q.quadraticCurveTo(7,h*.4,3,h)};ln(D,4,f);ln(m,2.6,f);q.translate(-.7,-.4);ln(I,.8,f)}
 else if(k===1){/* paddle */q.fillStyle='#4e3420';q.fillRect(-1.8,0,3.6,h*.55);q.fillStyle=bnLG(q,-9,0,9,0,['#a87848','#6e4828']);bnRR(q,-9,h*.5,18,h*.5,3);q.fill();q.fillStyle='rgba(20,10,4,.55)';bnRR(q,-9,h*.82,18,h*.18,3);q.fill()}
 else if(k===2){/* shears */const f=()=>{q.moveTo(-4,h*.1);q.lineTo(3,h);q.moveTo(4,h*.1);q.lineTo(-3,h)};ln(D,4,f);ln(m,2.4,f);for(const s of[-1,1]){q.strokeStyle=m;q.lineWidth=2.4;q.beginPath();q.arc(s*6,h*.07,4.4,0,TAU);q.stroke()}}
 else{/* a pipe */ln(D,4.4,()=>{q.moveTo(0,0);q.lineTo(0,h)});ln(I,1.2,()=>{q.moveTo(-1,0);q.lineTo(-1,h)});ln('#5b3a20',6,()=>{q.moveTo(0,h*.12);q.lineTo(0,h*.3)})}
 q.lineCap='butt';q.restore()}
/* a shelf with pieces on it; the player's own best pieces come first */
function bnShelf(q,x,y,w,n,h,t,seed){const P_=BNP[t],mine=[];const c=bnS().c;for(const s in c)for(const k in c[s])mine.push([s,k,c[s][k]]);mine.sort((a,b)=>b[2]-a[2]);const pool=[['bottle','iron'],['vase','cobalt'],['carafe','clear'],['bowl','gold'],['demijohn','iron'],['tumbler','selenium'],['float','copper'],['wineglass','clear'],['lantern','selenium'],['globe','manganese']];
 for(let i=0;i<n;i++){const a=mine[i+seed*n]||pool[(i*3+seed*4)%pool.length],sh=bnShape(a[0]),ph=h*(.62+.3*hsh(i*3+seed*5));bnStand(q,sh,x+w*(i+.5)/n,y+2,w/n*.8,ph,{col:a[1],th:.6,lt:t,bub:0,stand:1})}
 q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x-2,y+7,w+8,7);const m=t<3?P_.b:['#ffffff','#d6e0e2','#9fb0b4'];q.fillStyle=bnLG(q,0,y,0,y+8,m);bnRR(q,x-4,y,w+8,8,2);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x-2,y+.6,w+4,1);if(t>=3){q.fillStyle=rgba('#7ff0e2',.9);q.fillRect(x,y+7.4,w,1.4)}}
function bnWindow(q,x,y,w,h,t){q.fillStyle=t<1?'#1a110b':t<2?'#4a3f30':'#6f7d80';bnRR(q,x-5,y-5,w+10,h+10,t>=3?14:3);q.fill();q.save();bnRR(q,x,y,w,h,t>=3?10:1);q.clip();
 q.fillStyle=t===0?bnLG(q,0,y,0,y+h,['#1d2c46','#4d5a78','#c98a5a']):t===1?bnLG(q,0,y,0,y+h,['#a9c3cf','#dfe3d4','#e8d9b4']):bnLG(q,0,y,0,y+h,['#8fc6e6','#cfe9f2','#f4f7ea']);q.fillRect(x,y,w,h);
 if(t<2){q.fillStyle=t?'rgba(110,96,80,.65)':'#1c1a24';for(let i=0;i<4;i++){const X=x+w*(.1+.24*i);q.beginPath();q.moveTo(X,y+h);q.lineTo(X+3,y+h*(.42+.1*(i%2)));q.lineTo(X+9,y+h*(.42+.1*(i%2)));q.lineTo(X+13,y+h);q.fill()}q.fillRect(x,y+h*.82,w,h*.2)}
 else{for(let i=0;i<9;i++){q.fillStyle=['#7fae6c','#5f9660','#94bd78'][i%3];bnEl(q,x+w*(i/8),y+h*(.98-.06*(i%3)),w*.13,h*(.16+.06*(i%2)));q.fill()}if(t===4){q.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++){q.beginPath();q.ellipse(x+w*(.2+.3*i),y+h*.86,w*.13,h*(.2+.1*(i%2)),0,PI,0);q.fill()}}}
 q.fillStyle='rgba(255,255,255,'+(t?.22:.07)+')';q.beginPath();q.moveTo(x,y+h*.7);q.lineTo(x+w*.6,y);q.lineTo(x+w*.9,y);q.lineTo(x,y+h);q.fill();q.restore();
 if(t<3){q.fillStyle=t<1?'#1a110b':t<2?'#4a3f30':'#eef0ea';const nx=t<2?3:4;for(let i=1;i<nx;i++)q.fillRect(x+w*i/nx-1.5,y,3,h);for(let i=1;i<3;i++)q.fillRect(x,y+h*i/3-1.5,w,3)}}
/* the glory hole's body (the live fire is drawn in bnFire) */
function bnHoleBody(q,x,y,r,t){const P_=BNP[t];q.fillStyle='rgba(0,0,0,.3)';bnEl(q,x+8,y+r*1.5,r*1.8,r*.35);q.fill();
 if(t===0){/* brick beehive */q.save();q.beginPath();q.moveTo(x-r*1.75,y+r*1.9);q.lineTo(x-r*1.7,y-r*.1);q.bezierCurveTo(x-r*1.5,y-r*1.95,x+r*1.5,y-r*1.95,x+r*1.7,y-r*.1);q.lineTo(x+r*1.75,y+r*1.9);q.closePath();q.clip();bnBrick(q,x-r*1.8,y-r*2,r*3.6,r*4,r*.19,['#7a4630','#8c5238','#6b3b28','#96603f'],'#38221a');q.fillStyle=bnRG(q,x,y,r*.8,r*2.1,['rgba(255,150,60,.55)','rgba(90,40,20,.1)','rgba(10,5,3,.62)']);q.fillRect(x-r*2,y-r*2,r*4,r*4);q.restore();for(let i=0;i<20;i++){const a=i*TAU/20;q.save();q.translate(x+Math.cos(a)*r*1.17,y+Math.sin(a)*r*1.17);q.rotate(a);q.fillStyle=['#a86a48','#94583a','#b47850'][i%3];bnRR(q,-r*.15,-r*.165,r*.3,r*.33,2);q.fill();q.fillStyle='rgba(255,214,150,.35)';q.fillRect(-r*.15,-r*.14,2,r*.28);q.restore()}
  q.strokeStyle='#2a2320';q.lineWidth=5;q.beginPath();q.moveTo(x-r*1.72,y+r*.95);q.lineTo(x+r*1.72,y+r*.95);q.stroke()}
 else if(t<3){/* a steel drum lined with firebrick, on legs, fed with gas */q.strokeStyle='#3b4246';q.lineWidth=7;q.beginPath();q.moveTo(x-r,y+r);q.lineTo(x-r*1.3,y+r*2.1);q.moveTo(x+r,y+r);q.lineTo(x+r*1.3,y+r*2.1);q.stroke();
  q.strokeStyle=t===1?'#8c5a34':'#d9a441';q.lineWidth=r*.16;q.beginPath();q.moveTo(x+r*1.9,y-r*1.7);q.lineTo(x+r*1.1,y-r*1.7);q.quadraticCurveTo(x+r*.8,y-r*1.7,x+r*.8,y-r*1.2);q.stroke();
  const m=t===1?'#5e686b':'#aab6ba';q.fillStyle=bnRG(q,x-r*.6,y-r*.7,r*.1,r*2,[lkL(m,.4),m,lkL(m,-.55)]);circ(x,y,r*1.5,q);q.fill();q.strokeStyle=lkL(m,-.4);q.lineWidth=2;circ(x,y,r*1.5,q);q.stroke();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1.6;q.beginPath();q.arc(x,y,r*1.46,PI*.95,PI*1.7);q.stroke();
  for(let i=0;i<16;i++){const a=i*TAU/16;q.fillStyle=lkL(m,-.35);circ(x+Math.cos(a)*r*1.38+.7,y+Math.sin(a)*r*1.38+.9,2.6,q);q.fill();q.fillStyle=lkL(m,.45);circ(x+Math.cos(a)*r*1.38,y+Math.sin(a)*r*1.38,2,q);q.fill()}
  q.fillStyle=bnRG(q,x,y,r*.9,r*1.25,['#ffd9a0','#e8c9a0','#b99b78']);circ(x,y,r*1.24,q);q.fill()}
 else{/* an induction ring in a white housing */const a=t===3?'#36c5d8':'#2bbfae';q.fillStyle=bnLG(q,x-r*1.7,y-r*1.7,x+r*1.7,y+r*1.9,['#ffffff','#e6eeee','#a8b9bc']);bnRR(q,x-r*1.65,y-r*1.6,r*3.3,r*3.5,r*.6);q.fill();q.strokeStyle='rgba(90,120,124,.4)';q.lineWidth=1.4;q.stroke();q.fillStyle=bnRG(q,x,y,r,r*1.42,['#6b7c80','#eef4f4','#9fb2b5']);circ(x,y,r*1.38,q);q.fill();q.strokeStyle=rgba(a,.35);q.lineWidth=9;circ(x,y,r*1.42,q);q.stroke();q.strokeStyle=a;q.lineWidth=2.6;circ(x,y,r*1.42,q);q.stroke();for(let i=0;i<3;i++){q.strokeStyle='#c98a4a';q.lineWidth=3;circ(x,y,r*(1.08+i*.09),q);q.stroke()}}
 q.fillStyle='#1b0c06';circ(x,y,r*1.02,q);q.fill()}
function bnBgBench(q,W,H,L,t){const P_=BNP[t],by=L.by,por=L.por,u=por?W/390:H/390;
 /* wall */
 if(t===0)bnBrick(q,0,0,W,by+10,15*u,['#4a3327','#553a2b','#3f2b21','#5c4131'],'#21160f');
 else if(t===1){bnBrick(q,0,0,W,by+10,15*u,['#d8caa8','#cdbd98','#dccfb2','#c4b48e'],'#a89876');const d=by*.62;bnBrick(q,0,d,W,by-d+10,15*u,['#5d7a68','#66836f','#547060'],'#3f5548');q.fillStyle='#2f3f37';q.fillRect(0,d-4,W,5)}
 else{q.fillStyle=bnLG(q,0,0,0,by,P_.w);q.fillRect(0,0,W,by+10);if(t===2){q.fillStyle='rgba(120,110,90,.1)';for(let i=0;i<40;i++)bnEl(q,hsh(i)*W,hsh(i*3)*by,20+40*hsh(i*7),4),q.fill();q.fillStyle='#b9c9c0';q.fillRect(0,by*.8,W,by*.2+10);q.fillStyle='#f6f4ec';q.fillRect(0,by*.8-3,W,4)}
  else{q.strokeStyle='rgba(90,120,126,.22)';q.lineWidth=1.4;for(let i=1;i<(por?4:7);i++){q.beginPath();q.moveTo(W*i/(por?4:7),0);q.lineTo(W*i/(por?4:7),by);q.stroke()}if(t===4){q.fillStyle='#ffffff';q.beginPath();q.moveTo(0,0);q.lineTo(W,0);q.lineTo(W,H*.07);q.quadraticCurveTo(W*.5,H*.13,0,H*.07);q.fill()}const s=t===3?'#dff9ff':'#c9fff4';q.fillStyle=s;q.fillRect(0,H*(por?.105:.17),W,3);const k=bnLG(q,0,H*(por?.105:.17),0,H*.34,[rgba(s,.7),rgba(s,0)]);q.fillStyle=k;q.fillRect(0,H*(por?.105:.17),W,H*.24)}}
 /* the window, the shelf, the rack */
 if(por){bnWindow(q,W*.045,H*.115,W*.29,H*.125,t);bnShelf(q,W*.05,H*.318,W*.29,3,H*.056,t,0)}
 else{bnWindow(q,W*.06,H*.17,W*.17,H*.24,t);bnShelf(q,W*.29,H*.27,W*.32,5,H*.1,t,0)}
 if(t<3){const x=por?W*.03:W*.665,y=por?H*.35:H*.18,n=por?3:2;q.fillStyle=lkL(P_.b[1],-.3);bnRR(q,x,y,24*u*n,6*u,2);q.fill();for(let i=0;i<n;i++)bnTool(q,x+(14+22*i)*u,y+4*u,(40+8*(i%2))*u,i%4,P_.m)}
 bnHoleBody(q,L.gx,L.gy,L.gr,t);
 /* light in the room */
 if(t===0){q.fillStyle=bnRG(q,L.gx,L.gy,L.gr,W*.95,['rgba(255,140,50,.34)','rgba(120,50,20,.12)','rgba(8,4,2,.66)']);q.fillRect(0,0,W,by+10)}
 else if(t===1){q.fillStyle=bnRG(q,L.gx,L.gy,L.gr,max(W,H)*.75,['rgba(255,180,90,.24)','rgba(60,44,28,.12)','rgba(24,18,12,.52)']);q.fillRect(0,0,W,by+10)}
 else{q.fillStyle=bnRG(q,W*.15,H*.1,10,max(W,H)*.8,['rgba(255,255,255,.3)','rgba(255,255,255,0)',t===2?'rgba(120,100,70,.2)':'rgba(40,80,90,.2)']);q.fillRect(0,0,W,by+10)}
 /* lamp */
 if(t<2){const x=por?W*.4:W*.265,y=por?H*.125:H*.2;q.strokeStyle='#1c1410';q.lineWidth=2;q.beginPath();q.moveTo(x,0);q.lineTo(x,y-16*u);q.stroke();if(!t){q.fillStyle='#2b211a';bnRR(q,x-9*u,y-16*u,18*u,5*u,2);q.fill();bnRR(q,x-9*u,y+12*u,18*u,5*u,2);q.fill();q.fillStyle='rgba(255,190,90,.35)';bnRR(q,x-7*u,y-11*u,14*u,23*u,3);q.fill();q.fillStyle='#fff0c0';bnEl(q,x,y+3*u,2.6*u,6.5*u);q.fill()}else{q.fillStyle=bnLG(q,x-22*u,0,x+22*u,0,['#3f6a58','#5d8a74','#274539']);q.beginPath();q.moveTo(x-6*u,y-15*u);q.lineTo(x+6*u,y-15*u);q.lineTo(x+22*u,y);q.lineTo(x-22*u,y);q.fill();q.fillStyle='#fff6d8';bnEl(q,x,y+1,15*u,4*u);q.fill()}bnGlow(q,x,y+4*u,W*(por?.3:.16),W*(por?.3:.16),P_.l,.5)}
 bnTop(q,W,H,L,t)}
/* the bench top and its front (also under the marver) */
function bnTop(q,W,H,L,t){const P_=BNP[t],by=L.by,th=H*(L.por?.05:.075);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(0,by-6,W,8);
 q.fillStyle=bnLG(q,0,by,0,by+th,[lkL(P_.b[0],.12),P_.b[1]]);q.fillRect(0,by,W,th);
 if(t<3){q.save();q.beginPath();q.rect(0,by,W,th);q.clip();q.strokeStyle='rgba(40,22,10,.28)';q.lineWidth=1;for(let i=0;i<9;i++){const y=by+th*(i+.5)/9;q.beginPath();q.moveTo(0,y);for(let x=0;x<=W;x+=40)q.lineTo(x,y+Math.sin(x*.02+i*2)*1.4);q.stroke()}for(let i=0;i<7;i++){q.fillStyle='rgba(30,14,6,.3)';bnEl(q,hsh(i*7)*W,by+th*hsh(i*3),9+14*hsh(i),2.4);q.fill()}q.restore()}
 q.fillStyle='rgba(255,255,255,.35)';q.fillRect(0,by,W,1.4);
 const y=by+th;q.fillStyle=bnLG(q,0,y,0,H,[P_.b[1],P_.b[2],lkL(P_.b[2],-.35)]);q.fillRect(0,y,W,H-y);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(0,y,W,4);
 if(t<3){q.fillStyle='rgba(20,10,4,.3)';const m=L.por?4:8;for(let i=1;i<m;i++)q.fillRect(W*i/m-1,y+4,2,H);q.fillStyle='rgba(255,240,210,.12)';for(let i=1;i<m;i++)q.fillRect(W*i/m+1,y+4,1,H)}
 if(t<3){const n=L.por?2:4,dh=min(H*.1,86),dy=y+H*.035;for(let i=0;i<n;i++){const x=W*(i+.09)/n,w=W*.82/n;q.fillStyle='rgba(0,0,0,.3)';bnRR(q,x+2,dy+3,w,dh,5);q.fill();q.fillStyle=bnLG(q,0,dy,0,dy+dh,[lkL(P_.b[1],.08),lkL(P_.b[1],-.25)]);bnRR(q,x,dy,w,dh,5);q.fill();q.strokeStyle='rgba(255,236,200,.22)';q.lineWidth=1.2;q.stroke();q.strokeStyle='rgba(0,0,0,.28)';bnRR(q,x+8,dy+8,w-16,dh-16,4);q.stroke();q.strokeStyle='#3a2a16';q.lineWidth=6;q.beginPath();q.arc(x+w/2,dy+dh*.46,12,0,PI);q.stroke();q.strokeStyle='#d8ac58';q.lineWidth=3.4;q.stroke()}q.fillStyle=bnRG(q,L.x0+L.mx*.5,by,10,W*.8,['rgba(255,170,90,.16)','rgba(255,170,90,0)']);q.fillRect(0,y,W,H-y)}
 else{q.fillStyle=t===3?'#36c5d8':'#2bbfae';q.fillRect(0,y+10,W,2);bnGlow(q,W/2,y+11,W*.7,30,t===3?'#36c5d8':'#2bbfae',.35)}
 bnRest(q,L,t)}
/* the two arms the pipe rolls on; later the chuck of a glass lathe */
function bnRest(q,L,t){const u=L.por?L.W/390:L.H/390,y=L.ay+6*u,h=L.by-y+8;if(t<4){for(const x of[L.x0*.24,L.x0*.72]){const w=17*u,m=t<3?BNP[t].b[1]:'#dfe7e8';q.fillStyle=bnLG(q,x-w/2,0,x+w/2,0,[lkL(m,.25),m,lkL(m,-.5)]);bnRR(q,x-w/2,y,w,h,3);q.fill();q.fillStyle=bnLG(q,0,y-2,0,y+7*u,[lkL(BNP[t].m,.5),lkL(BNP[t].m,-.3)]);bnRR(q,x-w/2-3*u,y-1,w+6*u,7*u,2.5);q.fill()}}
 else{const x=L.x0*.46,R=34*u;q.fillStyle=bnLG(q,0,y-R,0,L.by+6,['#ffffff','#cfdfdd','#8fb0ac']);bnRR(q,x-24*u,y-R-6*u,48*u,L.by-y+R+14*u,12*u);q.fill();q.strokeStyle='rgba(60,100,96,.35)';q.lineWidth=1.2;q.stroke();q.fillStyle='#2bbfae';bnRR(q,x-24*u,L.by-8*u,48*u,3*u,1);q.fill()}}
/* the furnace front with the pot (gathering) */
function bnBgPot(q,W,H,L,t){const cx=W/2,my=bnPotY(),rx=min(W*.4,H*.44),top=my-min(H*.27,rx*1.25);
 if(t===0)bnBrick(q,0,0,W,H,18*(W/390+.4)/1.4,['#6a4030','#7a4a36','#5c3628','#855640'],'#2c1a13');else if(t===1)bnBrick(q,0,0,W,H,18,['#8a5a44','#97664c','#7d4f3b','#a27256'],'#45302a');else if(t===2){q.fillStyle=bnLG(q,0,0,W,H,['#dfe3dd','#c3cac5','#87918f']);q.fillRect(0,0,W,H)}else{q.fillStyle=bnLG(q,0,0,W,H,['#ffffff','#e4ecec','#a4b7ba']);q.fillRect(0,0,W,H)}
 if(t===1||t===2){for(const x of[W*.05,W*.95]){q.fillStyle=bnLG(q,x-11,0,x+11,0,['#737f84','#a7b2b5','#3f494d']);q.fillRect(x-11,0,22,H);for(let y=30;y<H;y+=56){q.fillStyle='#2c3437';circ(x+.8,y+1,3.6,q);q.fill();q.fillStyle='#c3ccce';circ(x,y,2.8,q);q.fill()}}}
 if(t>=3){q.strokeStyle='rgba(80,110,116,.25)';q.lineWidth=1.5;for(const y of[H*.16,H*.8]){q.beginPath();q.moveTo(0,y);q.lineTo(W,y);q.stroke()}}
 const arch=(g2,o)=>{g2.beginPath();g2.moveTo(cx-rx-o,my+rx*.52+o);g2.lineTo(cx-rx-o,top+rx*.55);g2.bezierCurveTo(cx-rx-o,top-rx*.28-o,cx+rx+o,top-rx*.28-o,cx+rx+o,top+rx*.55);g2.lineTo(cx+rx+o,my+rx*.52+o);g2.closePath()};
 {/* the iron sill and the platform the gatherer stands on */const y=my+rx*.52,fy=y+(H-y)*.42,m=t<2?'#4c4a48':t===2?'#8b979b':'#e6eeee';q.fillStyle=t<2?bnLG(q,0,fy,0,H,['#6b4a30','#2a1a10']):bnLG(q,0,fy,0,H,['#c3ccca','#6d7a7b']);q.fillRect(0,fy,W,H-fy);for(let i=1;i<6;i++){const u=fy+(H-fy)*i*i/30;q.fillStyle='rgba(0,0,0,.25)';q.fillRect(0,u,W,1.6)}q.fillStyle='rgba(0,0,0,.4)';q.fillRect(0,fy-1,W,7);q.fillStyle='rgba(0,0,0,.35)';bnRR(q,cx-rx*1.2,y+12,rx*2.4,24,5);q.fill();q.fillStyle=bnLG(q,0,y,0,y+24,[lkL(m,.45),m,lkL(m,-.45)]);bnRR(q,cx-rx*1.2,y,rx*2.4,23,5);q.fill();for(let i=0;i<7;i++){q.fillStyle=lkL(m,-.5);circ(cx-rx*1.12+rx*2.24*i/6+.8,y+13,3.2,q);q.fill();q.fillStyle=lkL(m,.5);circ(cx-rx*1.12+rx*2.24*i/6,y+12,2.4,q);q.fill()}}
 /* arch stones or a ring */
 if(t<2){for(let i=0;i<=16;i++){const a=PI+i*PI/16;q.save();q.translate(cx+Math.cos(a)*(rx+13),top+rx*.55+Math.sin(a)*rx*.72);q.rotate(a);q.fillStyle=['#b27a54','#a06844','#c08a62'][i%3];bnRR(q,-15,-rx*.095,32,rx*.19,3);q.fill();q.fillStyle='rgba(255,230,190,.3)';q.fillRect(-15,-rx*.085,3,rx*.17);q.restore()}}
 else{arch(q,20);q.fillStyle=t===2?'#a6b1b3':'#f7fafa';q.fill();q.strokeStyle='rgba(50,70,76,.35)';q.lineWidth=1.5;q.stroke();if(t>=3){arch(q,9);q.strokeStyle=t===3?'#36c5d8':'#2bbfae';q.lineWidth=3;q.stroke()}}
 q.fillStyle=bnRG(q,cx,my,rx,max(W,H)*.8,['rgba(255,150,60,.34)','rgba(90,40,16,.12)',t<2?'rgba(10,5,2,.66)':'rgba(60,40,30,.22)']);q.fillRect(0,0,W,H);
 arch(q,2);q.fillStyle='#2a0f06';q.fill();
 q.save();arch(q,0);q.clip();q.fillStyle=bnRG(q,cx,my-rx*.35,rx*.1,rx*1.5,['#fff3cc','#ffce74','#f58a2c','#a8380f']);q.fillRect(0,0,W,H);
 /* the crown inside, in rings */q.strokeStyle='rgba(160,60,14,.28)';q.lineWidth=3;for(let i=0;i<5;i++){q.beginPath();q.ellipse(cx,my-rx*.1,rx*(1-.15*i),rx*(.86-.14*i),0,PI,0);q.stroke()}
 /* the pot: back rim, melt; the front of it is drawn over the glass in bnPotFront */
 q.fillStyle='#c97a40';bnEl(q,cx,my,rx*.86,rx*.3);q.fill();q.fillStyle='#8f3f16';bnEl(q,cx,my+3,rx*.79,rx*.26);q.fill();q.restore();}
const bnPotY=()=>BN.H*(BN.L.por?.5:.6);
/* the lehr: a long brick tunnel, later a steel one with a belt */
function bnBgLehr(q,W,H,L,t){const cx=W/2,fy=H*(L.por?.6:.72),aw=min(W*.36,H*.42),ah=min(H*.36,aw*1.6);
 if(t===0)bnBrick(q,0,0,W,fy,16,['#5a3c2d','#664534','#4d3327','#6f4e3b'],'#241811');else if(t===1)bnBrick(q,0,0,W,fy,16,['#a98466','#b38f70','#9c7759'],'#6f543f');else{q.fillStyle=bnLG(q,0,0,0,fy,BNP[t].w);q.fillRect(0,0,W,fy)}
 q.fillStyle=bnLG(q,0,fy,0,H,t<2?['#6a5442','#3b2c20','#1c130d']:['#cfd4cf','#9aa5a4','#5f6c6e']);q.fillRect(0,fy,W,H-fy);
 /* front plate */const m=t<2?'#4a4f52':t===2?'#8e9a9e':'#eef3f3';q.fillStyle=bnLG(q,cx-aw*1.3,0,cx+aw*1.3,0,[lkL(m,.25),m,lkL(m,-.35)]);bnRR(q,cx-aw*1.28,fy-ah*1.24,aw*2.56,ah*1.26,t>=3?26:8);q.fill();q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=2;q.stroke();
 if(t<3)for(let i=0;i<14;i++){const x=cx-aw*1.2+aw*2.4*(i%7)/6,y=i<7?fy-ah*1.18:fy-ah*.06;q.fillStyle=lkL(m,-.45);circ(x+1,y+1,3.4,q);q.fill();q.fillStyle=lkL(m,.4);circ(x,y,2.6,q);q.fill()}
 const arch=o=>{q.beginPath();q.moveTo(cx-aw-o,fy);q.lineTo(cx-aw-o,fy-ah*.5);q.bezierCurveTo(cx-aw-o,fy-ah*1.12-o,cx+aw+o,fy-ah*1.12-o,cx+aw+o,fy-ah*.5);q.lineTo(cx+aw+o,fy);q.closePath()};
 if(t>=3){arch(7);q.fillStyle=t===3?'#36c5d8':'#2bbfae';q.fill()}arch(3);q.fillStyle='#1d0f08';q.fill();q.save();arch(0);q.clip();q.fillStyle=bnRG(q,cx,fy-ah*.42,4,ah,['#f0852c','#b8480f','#5a1d08','#241009']);q.fillRect(cx-aw,fy-ah*1.2,aw*2,ah*1.3);
 for(let i=0;i<5;i++){const s=1-i*.17;q.strokeStyle='rgba(30,10,4,.4)';q.lineWidth=3;q.beginPath();q.ellipse(cx,fy-ah*.34,aw*s,ah*.62*s,0,PI,0);q.lineTo(cx+aw*s,fy);q.moveTo(cx-aw*s,fy-ah*.34);q.lineTo(cx-aw*s,fy);q.stroke()}
 q.fillStyle=bnLG(q,0,fy-ah*.3,0,fy,['#7a3414','#c9a27a']);q.beginPath();q.moveTo(cx-aw*.32,fy-ah*.3);q.lineTo(cx+aw*.32,fy-ah*.3);q.lineTo(cx+aw,fy);q.lineTo(cx-aw,fy);q.fill();q.restore();
 /* the belt or the iron tray comes out towards us */
 q.fillStyle=bnLG(q,0,fy,0,H,t<2?['#6f6a64','#3a3733']:['#aeb9bb','#5f6c70']);q.beginPath();q.moveTo(cx-aw,fy);q.lineTo(cx+aw,fy);q.lineTo(cx+aw*1.5,H);q.lineTo(cx-aw*1.5,H);q.fill();q.strokeStyle='rgba(0,0,0,.25)';q.lineWidth=1.4;for(let i=0;i<16;i++){const u=i/16,y=fy+(H-fy)*u*u,w=aw*(1+.5*u*u);q.beginPath();q.moveTo(cx-w,y);q.lineTo(cx+w,y);q.stroke()}
 q.fillStyle=bnRG(q,cx,fy-ah*.4,aw*.4,max(W,H)*.8,['rgba(255,140,50,.26)','rgba(60,30,14,.08)',t<2?'rgba(8,4,2,.62)':'rgba(40,40,40,.2)']);q.fillRect(0,0,W,H);BN.leh={cx,fy,aw,ah}}
/* the room out of focus behind a finished piece */
function bnBgShow(q,W,H,L,t){const c=bnCv(max(8,W/16),max(8,H/16),1),g2=c.getContext('2d');if(g2){g2.scale(c.width/W,c.height/H);bnBgBench(g2,W,H,L,t);g2.fillStyle='#ffbe62';circ(L.gx,L.gy,L.gr,g2);g2.fill()}q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(c,-W*.1,-H*.02,W*1.2,H*1.2);
 q.fillStyle=t<2?'rgba(18,10,6,.42)':'rgba(236,244,240,.3)';q.fillRect(0,0,W,H);const px=L.por?W/2:W*.27,py=H*(L.por?.415:.8),rw=min(W*(L.por?.3:.18),130);
 q.fillStyle=bnRG(q,px,py*.55,10,max(W,H)*.6,['rgba(255,240,206,.5)','rgba(255,230,180,.1)',t<2?'rgba(0,0,0,.5)':'rgba(40,60,60,.32)']);q.fillRect(0,0,W,H);
 /* the turntable */const P_=t<3?['#a9743f','#7b4f28','#3a2412']:['#ffffff','#d3dede','#8fa3a5'];q.fillStyle='rgba(0,0,0,.4)';bnEl(q,px+4,py+rw*.36,rw*1.2,rw*.3);q.fill();q.fillStyle=bnLG(q,px-rw,0,px+rw,0,P_);q.beginPath();q.ellipse(px,py+rw*.2,rw,rw*.24,0,0,PI);q.lineTo(px-rw,py);q.ellipse(px,py,rw,rw*.24,0,PI,0,true);q.closePath();q.fill();q.fillStyle=bnLG(q,px-rw,py-10,px+rw,py+10,[lkL(P_[0],.35),P_[1]]);bnEl(q,px,py,rw,rw*.24);q.fill();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1.4;bnEl(q,px,py,rw-2,rw*.24-1.4);q.stroke();q.fillStyle='#c9a13c';q.globalAlpha=.8;q.beginPath();q.ellipse(px,py+rw*.12,rw,rw*.24,0,.1,PI-.1);q.lineWidth=2.4;q.strokeStyle='#d9b24a';q.stroke();q.globalAlpha=1;BN.shw={x:px,y:py,w:rw}}
function bnBack(v){const k=v+BN.tier+':'+BN.W+'x'+BN.H;let c=BN.bg[k];if(!c){/* only the pictures of this time and size are kept */for(const o in BN.bg)if(!o.endsWith(k.slice(v.length))){BN.bg[o].width=1;delete BN.bg[o]}c=BN.bg[k]=bnCv(BN.W,BN.H,BN.d);const q=c.getContext('2d');if(q){q.scale(BN.d,BN.d);({bench:bnBgBench,pot:bnBgPot,lehr:bnBgLehr,show:bnBgShow})[v](q,BN.W,BN.H,BN.L,BN.tier)}}return c}

/* ===== 6. the six steps ===== */
function bnNew(sh,job){const b=bnS();BN.sh=sh;BN.job=job||null;BN.Rt=bnProf(sh);BN.tier=BNTIER[clamp(era(),0,12)];const L=bnLay();BN.k=min(L.mx/sh.L,L.mr/sh.rm);if(sh.dc)BN.k=min(L.mx*.5/sh.L,L.mr/sh.rm);
 const A=BNA[BN.tier];BN.as=A.as;BN.cr=A.cr;BN.ez=1+.55*max(0,1-b.n/14)+A.as*.35;/* gentle at first, a little stricter with practice */
 BN.R=new Float32Array(BNN);BN.G=new Float32Array(BNN);BN.Te=new Float32Array(BNN).fill(.97);BN.gob=new Float32Array(BNN);BN.O=[0,0];BN.a=0;BN.ang=0;BN.sc=[];BN.lc=1;BN.col=null;BN.frit=null;BN.cut=0;BN.nub=1;BN.u=0;BN.flaw='';BN.pt.length=0;BN.res=null;BN.el=0;BN.pop=0;
 /* the bubble the blower aims at: the final outline, much rounder */
 const P_=BN.Pr=new Float32Array(BN.Rt),mean=P_.reduce((a,c)=>a+c,0)/BNN;if(sh.sh)bnBlur(P_,4);bnBlur(P_,150);for(let i=0;i<BNN;i++){const u=i/(BNN-1);P_[i]=min(P_[i]*.8+mean*.24,sh.rm*.97)*(1-.35*Math.pow(1-u,6))*(sh.L>40?Math.pow(1-Math.pow(u,14),.5)*.55+.45:1)}
 BN.hot=[];for(let i=0;i<4;i++)BN.hot.push([Math.random(),.08+.1*Math.random(),(Math.random()-.5)*.2]);/* every bubble grows a little unevenly */
 bnGo(0)}
function bnGob(){const k=BN.k,r=25*Math.pow(clamp(BN.a,.4,1.5),.4)/k,l=min(66/k,BN.sh.L*.9);BN.lg=l;for(let i=0;i<BNN;i++){const u=i/(BNN-1);BN.gob[i]=max(6/k,r*Math.pow(max(0,1-Math.pow(Math.abs(u*2-1.1)/1.12,2.4)),.5))}}
const bnLen=()=>{let g=0;for(let i=0;i<BNN;i++)g+=BN.G[i];g/=BNN;return lerp(BN.lg,BN.sh.L,clamp(g,0,1.25))};
function bnGo(i){BN.st=i;BN.t=0;BN.done=0;BN.stamp=null;BN.fade=RM?0:1;BN.p.on=0;BN.kp=0;BN.msg='';BN.msgT=0;const s=BN.stage=BNST[i];BN.view=s.v;s.init&&s.init();bnUi()}
/* a step is over: the mark for it, then the next one */
function bnMark(q){if(BN.done)return;q=clamp(isFinite(q)?q:0,0,1);BN.done=1;BN.p.on=0;BN.sc[BN.st]=q;const h=bnS().h;h[BN.st]=(h[BN.st]|0)+1;BN.stamp={q,t:0};const w=q>=.92?'Perfect!':q>=.75?'Very good':q>=.5?'Good enough':'Rough';BN.stamp.w=w;
 if(q>=.75){[784,988,1319].forEach((f,i)=>blip(f,f,.25,'sine',.05+.02*q,i*.07));buzz(14)}else blip(420,360,.2,'sine',.05);if(q>=.92)bnSpark(BN.fx||BN.W/2,BN.fy||BN.H*.45,22,'#ffe28a');bnUi()}
function bnSpark(x,y,n,c,o){if(RM)return;o=o||{};for(let i=0;i<n&&BN.pt.length<90;i++){const a=Math.random()*TAU,v=(o.v||120)*(.3+Math.random());BN.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||50),l:.5+Math.random()*.6,m:1.1,c,g:o.g==null?220:o.g,r:(o.r||2)*(.5+Math.random())})}}
function bnSay(t){if(BN.msg===t){BN.msgT=1.2;return}BN.msg=t;BN.msgT=1.6;bnHint()}
/* sound of breath, fire and rolling: short soft bursts from the game's own helpers */
function bnSnd(k,dt){BN.sn=BN.sn||{};BN.sn[k]=(BN.sn[k]||0)-dt;if(BN.sn[k]>0)return;if(k==='blow'){BN.sn[k]=.13;noise(.24,520+240*Math.random(),.05,.8)}else if(k==='fire'){BN.sn[k]=.14;noise(.3,190+60*Math.random(),.09,.7)}else if(k==='gather'){BN.sn[k]=.17;noise(.22,300,.03,1.2)}else if(k==='jack'){BN.sn[k]=.1;noise(.09,2100,.012,2)}else if(k==='roll'){BN.sn[k]=.09;noise(.08,1300,.02,1.5)}else if(k==='cold'){BN.sn[k]=.3;blip(1900,1700,.05,'sine',.018)}}
/* heat: the glass cools by itself, the thin end fastest; in the glory hole it comes back */
function bnCool(dt,k){const c=BN.cr*(k==null?1:k)*dt;for(let i=0;i<BNN;i++){const u=i/(BNN-1);BN.Te[i]=max(.04,BN.Te[i]-c*(.3+BN.Te[i])*(.85+.35*u))}}
function bnFireIn(dt){for(let i=0;i<BNN;i++){const u=i/(BNN-1);BN.Te[i]=min(1.02,BN.Te[i]+dt*.36*(.82+.26*u))}bnSnd('fire',dt)}
const bnTm=()=>{let s=0;for(let i=0;i<BNN;i++)s+=BN.Te[i];return s/BNN};
/* gravity pulls the soft end down; O is in the glass's own frame, so turning shares it out */
function bnSag(dt,g){const T=bnTm(),s=g*bnSoft(T-.05)*dt,c=Math.cos(BN.ang),n=Math.sin(BN.ang);BN.O[0]+=n*s;BN.O[1]+=c*s;const d=Math.exp(-dt*.12);BN.O[0]*=d;BN.O[1]*=d;const m=hyp(BN.O[0],BN.O[1]);if(m>1.15){BN.O[0]*=1.15/m;BN.O[1]*=1.15/m}}
const bnHang=()=>-Math.sin(-BN.ang)*BN.O[0]+Math.cos(BN.ang)*BN.O[1],bnSide=()=>Math.cos(BN.ang)*BN.O[0]-Math.sin(BN.ang)*BN.O[1];
const bnInHole=(x,y)=>hyp(x-BN.L.gx,y-BN.L.gy)<max(52,BN.L.gr*1.45);
const bnHoldHole=()=>BN.p.on&&BN.p.hole||BN.kk.reheat;
const bnTol=()=>max(4/BN.k,BN.sh.rm*.055)*BN.ez;
/* the piece slides over to the fire and back */
function bnReheat(dt){const on=!!bnHoldHole()&&!BN.done;BN.u=clamp(BN.u+(on?dt*4:-dt*4.5),0,1);if(on&&BN.u>.6){bnFireIn(dt);BN.ang+=dt*3;if(bnTm()>.95){bnSag(dt,.5);bnSay('Too hot! Take it out before it sags')}}return on||BN.u>.25}
const BNST=[
 /* 1. GATHER: the pipe follows the finger down into the pot; turning it winds glass on */
 {v:'pot',h:'Hold and pull the pipe down into the pot. Move your finger from side to side to wind the glass on.',b:'To the bench',
  init(){BN.tip={x:BN.W/2,y:bnPotY()-BN.H*.13,w:0}},
  upd(dt){const p=BN.p,my=bnPotY(),tp=BN.tip,key=BN.kk.down||BN.kp,on=(p.on||key)&&!BN.done,rx=min(BN.W*.4,BN.H*.44);const ty=on?(key?my+BN.H*.022:clamp(p.y-58,my-BN.H*.2,my+BN.H*.024)):my-BN.H*.13,tx=on&&!key?clamp(p.x,BN.W/2-rx*.62,BN.W/2+rx*.62):BN.W/2+(key&&!RM?Math.sin(BN.t*4)*rx*.2:0);
   const k=1-Math.exp(-dt*13),ox=tp.x;tp.x+=(tx-tp.x)*k;tp.y+=(ty-tp.y)*k;const v=Math.abs(tp.x-ox)/max(dt,.004);tp.w+=((min(1,v/170))-tp.w)*min(1,dt*7);if(key)tp.w=.85;BN.ang+=dt*(1+tp.w*9);
   tp.in=tp.y>my+3;if(tp.in&&!BN.done){if(!tp.was){noise(.3,260,.07,.8);buzz(8)}BN.a=min(1.7,BN.a+dt*(.1+.4*tp.w));bnSnd('gather',dt);if(tp.w<.12&&BN.t>1.5)bnSay('Turn the pipe: move from side to side')}else if(BN.a>1.12&&!tp.in){BN.a-=dt*.05}
   if(BN.a>1.3)bnSay('That is a heavy gather. Let some run off');tp.was=tp.in},
  ok:()=>BN.a>=.4,good:()=>Math.abs(BN.a-1)<.09*BN.ez,score:()=>1-max(0,Math.abs(BN.a-1)-.05*BN.ez)/.5,
  draw:bnDrPot},
 /* 2. BLOW */
 {v:'bench',h:'Hold to blow. Fill the faint outline. When the glass turns dark red, hold the fire to heat it again.',b:'That is enough',
  init(){bnGob();BN.Te.fill(.9);BN.G.fill(0);BN.press=0;bnShapeB()},
  upd(dt){const away=bnReheat(dt);BN.ang+=dt*2;if(!away)bnCool(dt);const T=bnTm(),on=!away&&!BN.done&&(BN.p.on&&!BN.p.hole||BN.kk.go);BN.press+=((on?1:0)-BN.press)*min(1,dt*9);
   if(T>.9)bnSag(dt,.16);if(BN.press>.05&&on){let any=0;for(let i=0;i<BNN;i++){const u=i/(BNN-1);let hs=1;for(const h of BN.hot){const d=(u-h[0])/h[1];hs+=h[2]*Math.exp(-d*d)}const s=bnSoft(BN.Te[i]);any+=s;BN.G[i]=min(1.42,BN.G[i]+dt*.29*s*BN.press*hs*(.85+.15*min(1.2,BN.a)))}
     if(any/BNN<.12){bnSay('Too cold and stiff. Hold the fire to heat it');bnSnd('cold',dt)}else bnSnd('blow',dt);bnShapeB();if(this.g()>1.2)bnSay('Careful, the wall is getting thin')
     if(this.g()>1.36&&BN.sh.k==='blow'){/* it bursts; a new bubble is started from the same gather */sfx('clank');blip(2600,900,.25,'sine',.07);bnSpark(BN.L.x0+BN.L.mx*.5,BN.L.ay,40,'#ffcf7a',{v:240});BN.G.fill(.15);BN.pop=(BN.pop|0)+1;bnShapeB();BN.p.on=0;bnSay('It burst! Start the bubble again')}}},
  g(){let g=0;for(let i=0;i<BNN;i++)g+=BN.G[i];return g/BNN},
  ok(){return this.g()>.3},good(){return Math.abs(this.g()-1)<.075*BN.ez},score(){return (1-max(0,Math.abs(this.g()-1)-.045*BN.ez)/.55)*(BN.pop?.6:1)*(1-.25*clamp(hyp(BN.O[0],BN.O[1])-.25,0,1))},
  end(){BN.pop=0},draw:bnDrBench},
 /* 3. TURN: eight beats; every half turn sends the sagging side up */
 {v:'bench',h:'Tap on every beat, or roll up and down. Keep the glowing dot in the middle.',b:'',
  init(){BN.u=0;const T=bnTm();for(let i=0;i<BNN;i++)BN.Te[i]=max(BN.Te[i],.8);const m=hyp(BN.O[0],BN.O[1]);if(m<.3){const a=BN.ang;BN.O[0]=Math.sin(a)*.34;BN.O[1]=Math.cos(a)*.34}BN.tq=0;BN.bt=.86;BN.nb=8;BN.err=0;BN.et=0;BN.hits=0;BN.lb=-1;BN.fl=0},
  upd(dt){const p=BN.p,B=BN.bt,t=BN.t-1,b=floor(t/B);if(b!==BN.lb&&b>=0&&b<=BN.nb&&!BN.done){BN.lb=b;blip(b%4?620:820,b%4?620:820,.06,'sine',.05)}
   const step=min(BN.tq,dt*PI/.28);BN.tq-=step;BN.ang+=step;if(p.on&&p.mv){const dy=p.y-p.ly;p.ly=p.y;BN.ang+=dy/62*1.6;BN.rl=(BN.rl||0)+Math.abs(dy);if(Math.abs(dy)>1)bnSnd('roll',dt)}
   bnCool(dt,.45);if(t>0&&!BN.done){bnSag(dt,.62);const m=hyp(BN.O[0],BN.O[1]);BN.err+=m*dt;BN.et+=dt;if(m>.85)bnSay('It is sagging. Turn it!')}BN.fl=max(0,BN.fl-dt*2.5);
   if(t>BN.nb*B&&!BN.done)bnMark(this.score())},
  tap(){const B=BN.bt,t=BN.t-1,d=Math.abs(t/B-Math.round(t/B))*B,k=clamp(1-(d-.07*BN.ez)/.2,0,1);BN.tq+=PI;BN.fl=1;BN.fk=k;if(t>-.4){const s=1-.42*k*k-BN.as*.12;BN.O[0]*=s;BN.O[1]*=s;if(k>.6)BN.hits++}blip(500+260*k,500+260*k,.08,'sine',.045);noise(.1,900,.03,1);buzz(6)},
  ok:()=>false,good:()=>false,score(){const e=BN.et?BN.err/BN.et:1,m=hyp(BN.O[0],BN.O[1]);return 1-clamp((e*.6+m*.4-.17*BN.ez)/.62,0,1)},draw:bnDrBench},
 /* 4. SHAPE: the tool follows the finger along the outline; then the tail is cut off */
 {v:'bench',h:'Drag along the edge of the glass, on the outline. Press it in or draw it out until the line turns green.',b:'Cut the end',
  init(){BN.u=0;BN.cutm=0;for(let i=0;i<BNN;i++)BN.Te[i]=max(BN.Te[i],.84);const m=hyp(BN.O[0],BN.O[1]);BN.O[0]*=.5;BN.O[1]*=.5;BN.tx=null;BN.kx=.1;BN.lc=1;const g=BNST[1].g();for(let i=0;i<BNN;i++)BN.R[i]=lerp(BN.R[i],BN.Pr[i],.35);BN.mt=this.m();BN.mk=[]},
  m(){const t=bnTol();let n=0;for(let i=0;i<BNN;i++)if(Math.abs(BN.R[i]-BN.Rt[i])<t)n++;return n/BNN},
  upd(dt){const L=BN.L,p=BN.p;if(BN.cut){BN.cut+=dt;if(BN.cut>.55&&!BN.done)bnMark(this.score());return}
   const away=bnReheat(dt);BN.ang+=dt*2.4;if(!away)bnCool(dt,.8);const S_=BN.O;S_[0]*=1-dt*.15;S_[1]*=1-dt*.15;
   if(BN.cutm){if(p.on&&!p.hole&&!away){/* a swipe or a tap across the end */const xt=this.end();if((p.sy-L.ay)*(p.y-L.ay)<0||Math.abs(p.y-L.ay)<26){if(Math.abs(p.x-xt)<60)bnCut(p.x)}}return}
   if(BN.done||away)return;let fx=null,fy=null;if(p.on&&!p.hole){fx=p.x;fy=p.y}else if(BN.kk.l||BN.kk.r||BN.kk.go){BN.kx=clamp(BN.kx+((BN.kk.r?1:0)-(BN.kk.l?1:0))*dt*.55,0,1);fx=L.x0+BN.kx*BN.sh.L*BN.k;const i=Math.round(BN.kx*(BNN-1));fy=L.ay+bnBy(i)+BN.Rt[i]*BN.k}
   if(fx==null){BN.tx=null;return}const X1=BN.tx==null?fx:BN.tx,Y1=BN.tx==null?fy:BN.ty,d=hyp(fx-X1,fy-Y1),n=clamp(Math.ceil(d/3),1,60);for(let s=1;s<=n;s++)this.work(X1+(fx-X1)*s/n,Y1+(fy-Y1)*s/n,n>1?1:dt*60);BN.tx=fx;BN.ty=fy;
   const m=this.m();if(m>BN.mt+.045){BN.mt=m;blip(880+m*700,880+m*700,.07,'sine',.03)}
   if(m>=.97&&!BN.cutm&&!p.on)this.next()},
  work(x,y,w){const L=BN.L,k=BN.k,Lp=BN.sh.L*k,u=(x-L.x0)/Lp;if(u<-.06||u>1.06){BN.grip=0;return}const i0=clamp(Math.round(u*(BNN-1)),0,BNN-1),c=L.ay+bnBy(i0),rf=Math.abs(y-c)/k;
   if(Math.abs(rf-BN.R[i0])>max(46,BN.sh.rm*k*.5)/k){BN.grip=0;return}BN.grip=1;const wd=max(1.6,BNN*.028*(BN.sh.L<60?1.5:1)),snap=(12+26*BN.as)/k,pull=.62+.34*BN.as;let any=0;
   for(let i=max(0,floor(i0-wd*2.4));i<=min(BNN-1,i0+wd*2.4);i++){const q=(i-i0)/wd,kn=Math.exp(-q*q*.5),so=bnSoft(BN.Te[i]);any=max(any,so);let t=rf+(BN.Rt[i]-BN.Rt[i0]);const dd=Math.abs(rf-BN.Rt[i0]);if(dd<snap)t=lerp(t,BN.Rt[i],pull);t=clamp(t,max(3/k,BN.Rt[i]*.4),BN.sh.rm*1.2);BN.R[i]+=(t-BN.R[i])*(1-Math.exp(-.26*kn*(.06+so)*w));BN.Te[i]-=.0009*kn*w}
   if(any<.15){bnSay('Too stiff now. Hold the fire to heat it');bnSnd('cold',.02)}else bnSnd('jack',.03)},
  next(){BN.cutm=1;BN.p.on=0;BN.tx=null;blip(1100,1300,.12,'sine',.05);bnUi()},
  end:()=>BN.L.x0+BN.sh.L*BN.k,
  ok(){return BN.t>.6&&!BN.cut},good(){return BN.cutm||this.m()>.86},btn(){if(!BN.cutm)this.next();else bnCut(this.end()+(BN.kk.cx||0))},
  score(){let e=0;for(let i=0;i<BNN;i++)e+=Math.abs(BN.R[i]-BN.Rt[i]);e/=BNN;const f=.55*min(1,this.m()/.97)+.45*(1-clamp((e-bnTol()*.3)/(BN.sh.rm*.2),0,1));return f*.86+.14*(1-clamp((Math.abs(BN.cx||0)-5*BN.ez)/34,0,1))},draw:bnDrBench},
 /* 5. COLOUR: a jar of oxide powder on the marver; roll the hot glass in it */
 {v:'bench',h:'Choose a jar, then roll the glass up and down in the powder until it is covered.',b:'Melt it in',
  init(){BN.u=0;BN.cutm=0;for(let i=0;i<BNN;i++)BN.Te[i]=clamp(BN.Te[i],.64,.72);BN.frit={a:new Float32Array(16),c:'#fff',v:1};BN.ro=0;BN.low=0;if(BN.job&&BN.job.color)BN.want=bnCol(BN.job.color).id;else BN.want=null},
  upd(dt){const p=BN.p;BN.low+=((BN.col?1:0)-BN.low)*min(1,dt*7);bnCool(dt,.22);if(!BN.col||BN.done){if(BN.done){BN.frit.v=max(0,BN.frit.v-dt*1.6);BN.cov=min(1,(BN.cov||0)+dt*2);for(let i=0;i<BNN;i++)BN.Te[i]=min(.8,BN.Te[i]+dt*.12)}return}
   let d=0;if(p.on){d=p.y-p.ly;p.ly=p.y}if(BN.kk.go||BN.kk.up||BN.kk.down)d=dt*190;if(!d)return;const da=d*(d<0?.45:1)/52;/* the hand slips a little on the way back, so rolling to and fro comes all the way round */BN.ang+=da;BN.ro=(BN.ro||0)+d*.3;const F=BN.frit.a,m=F.length,n=max(1,Math.ceil(Math.abs(da)/.2));for(let s=0;s<n;s++){const a=(((PI/2-BN.ang+da*s/n)%TAU)+TAU)%TAU,k=floor(a/TAU*m)%m;for(let j=-1;j<=1;j++)F[(k+j+m)%m]=min(1,F[(k+j+m)%m]+Math.abs(da)/n*(j?.34:.62))}
   BN.cov=this.c()*.55;if(Math.abs(d)>.6){bnSnd('roll',dt);if(!RM&&Math.random()<.3)bnSpark(BN.L.x0+Math.random()*BN.sh.L*BN.k,BN.L.by,1,BN.col==='clear'?'#fff2c8':bnCol(BN.col).w,{v:26,g:90,up:20})}
   if(this.c()>.985)bnMark(this.score())},
  c(){let s=0;for(const v of BN.frit.a)s+=min(1,v);return s/BN.frit.a.length},
  pick(id){if(BN.done)return;if(BN.col!==id){BN.col=id;BN.frit.a.fill(0);BN.frit.c=id==='clear'?'#fff6da':bnCol(id).w;BN.cov=0;blip(1500,1450,.12,'sine',.05);noise(.12,3000,.02,1);bnUi()}},
  ok(){return !!BN.col&&this.c()>.25},good(){return this.c()>.85},score(){const F=BN.frit.a;let mi=1;for(const v of F)mi=min(mi,min(1,v));return (.7*this.c()+.3*mi+.02)*(BN.want&&BN.want!==BN.col?.35:1)},draw:bnDrBench},
 /* 6. ANNEAL: into the lehr when the glow has all but gone */
 {v:'lehr',h:'Watch the glow fade. Put the glass in the lehr when it is a dull, dark red.',b:'Into the lehr',
  init(){BN.at=.74;BN.sl=0;BN.fz=0;BN.Te.fill(BN.at)},
  upd(dt){if(BN.sl){BN.sl=min(1,BN.sl+dt/(RM?.5:1.1));if(BN.sl>=1&&!BN.done)bnMark(BN.fz);return}BN.at=max(.1,BN.at-dt*(.088-.018*BN.as));for(let i=0;i<BNN;i++)BN.Te[i]=BN.at+.03*Math.sin(i*.1);if(BN.at<.17)bnSay('It is getting cold. It may crack')},
  mid:.4,ok:()=>!BN.sl&&BN.t>.5,good(){return Math.abs(BN.at-this.mid)<.05*BN.ez},score(){return 1-max(0,Math.abs(BN.at-this.mid)-.036*BN.ez)/.24},
  btn(){if(BN.sl)return;BN.fz=clamp(this.score(),.05,1);BN.sl=.001;BN.flaw=BN.fz<.3?(BN.at<this.mid?'crack':'dent'):'';noise(.5,240,.08,.8);blip(300,200,.3,'sine',.05);buzz(12);bnUi()},draw:bnDrLehr}];
function bnShapeB(){for(let i=0;i<BNN;i++)BN.R[i]=lerp(BN.gob[i],BN.Pr[i],BN.G[i])}
function bnCut(x){if(BN.cut)return;const e=x-BNST[3].end();BN.cx=e;BN.cut=.001;BN.lc=clamp(1+e/(BN.sh.L*BN.k),.93,1.05);BN.p.on=0;noise(.07,3800,.09,2);blip(2400,1500,.08,'triangle',.06);blip(1900,1850,.14,'sine',.05,.22);buzz([10,30,8]);bnUi()}
const bnBy=i=>bnHang()*BN.L.mr*.42*Math.pow(i/(BNN-1),1.7);
/* the big button */
function bnPrim(){const s=BN.stage;if(!s||BN.done||BN.res)return;if(s.btn){if(s.ok())s.btn();return}if(!s.ok())return;const q=s.score();s.end&&s.end();bnMark(q)}

/* ===== 7. drawing the steps ===== */
const bnPx=new Float32Array(BNN);
function bnFire(q){const L=BN.L,x=L.gx,y=L.gy,r=L.gr,t=RM?0:BN.fT,f=RM?.95:.93+.05*Math.sin(t*9.1)*Math.sin(t*4.3),on=bnHoldHole();q.save();circ(x,y,r,q);q.clip();q.fillStyle=bnRG(q,x,y+r*.15,r*.05,r*1.15,['#fffbe6','#ffe49a',[.62,'#ffa63c'],'#c8480f']);q.fillRect(x-r,y-r,2*r,2*r);
 if(BN.tier<3)for(let i=0;i<7;i++){const u=(t*(.5+.1*i)+hsh(i))%1,a=hsh(i*5)*TAU+t*.4;q.fillStyle='rgba(255,250,214,'+(.4*(1-u)).toFixed(2)+')';bnEl(q,x+Math.cos(a)*r*.75*(1-u*.5),y+r*.75-u*r*1.5,r*.17*(1-u*.4),r*.36*(1-u*.5));q.fill()}q.restore();
 bnGlow(q,x,y,r*2.7*f,r*2.7*f,'#ff9a3c',(on?.75:.5)*f)}
/* pipe from the left edge to the glass, with a turning mark; m the collar of glass on its end */
function bnPipe(q,x1,y,k,noM){const t=BN.tier,u=k*(BN.L.por?BN.W/390:BN.H/390),w=11*u,c=t<2?'#6b6660':'#b9c4c8';q.save();q.fillStyle=bnLG(q,0,y-w/2,0,y+w/2,[lkL(c,.55),c,lkL(c,-.62)]);q.fillRect(-60,y-w/2,x1+60,w);
 /* wood grip and marks that wander as it turns */if(t<3){q.fillStyle=bnLG(q,0,y-w*.8,0,y+w*.8,['#b07a48','#7a4e2a','#3f2513']);bnRR(q,-20,y-w*.75,x1*.36+20,w*1.5,5);q.fill()}for(let i=0;i<3;i++){const a=BN.ang+i*TAU/3,s=Math.sin(a);if(Math.cos(a)<0)continue;q.fillStyle='rgba(20,14,10,.45)';q.fillRect(x1*.45,y+s*w*.42-1,x1*.42,2)}
 const g=q.createLinearGradient(x1-46*u,0,x1,0);g.addColorStop(0,'rgba(255,120,30,0)');g.addColorStop(1,'rgba(255,150,60,'+(.75*bnHeatA(BN.Te[0])).toFixed(2)+')');q.fillStyle=g;q.fillRect(x1-46*u,y-w/2,46*u,w);
 if(t===4&&!noM){/* the chuck of the glass lathe */const X=BN.L.x0*.46,R=30*u;q.fillStyle=bnLG(q,0,y-R,0,y+R,['#ffffff','#c7d6d4','#7d9a97']);bnRR(q,X-17*u,y-R,38*u,2*R,8*u);q.fill();q.fillStyle='#8fa9a6';for(let i=0;i<6;i++){const a=BN.ang+i*TAU/6;if(Math.cos(a)<-.1)continue;bnRR(q,X-13*u,y+Math.sin(a)*R*.84-2.5*u,30*u,5*u,2);q.fill()}q.fillStyle='#2bbfae';q.fillRect(X+16*u,y-R*.8,2.4*u,R*1.6)}
 q.restore()}
/* the short collar between the pipe and the piece */
function bnMoil(q,x0,y,r,s){const T=BN.Te[0],a=bnHeatA(T),w=16*s,p=7*s,h=bnHeat(T);q.beginPath();q.moveTo(x0-w,y-p);q.bezierCurveTo(x0-w*.4,y-p,x0-w*.5,y-r,x0+.5,y-r);q.lineTo(x0+.5,y+r);q.bezierCurveTo(x0-w*.5,y+r,x0-w*.4,y+p,x0-w,y+p);q.closePath();q.fillStyle=bnLG(q,0,y-r,0,y+r,['rgba(190,220,214,.6)','rgba(110,150,146,.5)','rgba(210,236,230,.6)']);q.fill();if(a>.02){q.fillStyle=bnLG(q,0,y-r,0,y+r,[bnC(bnHeat(T-.18),a),bnC(h,a),bnC(bnHeat(T-.2),a)]);q.fill()}}
function bnDrBench(q){const L=BN.L,W=L.W,H=L.H,st=BN.st,sh=BN.sh,k=BN.k,u=ease(clamp(BN.u,0,1)),bg=bnBack('bench');q.drawImage(bg,0,0,W,H);
 const T=bnTm(),ha=bnHeatA(T),Lc=(st===1?bnLen():sh.L*BN.lc)*k,lowY=st===4?BN.low*max(0,L.by-L.ay-sh.rm*k*.96+6):0;
 bnFire(q);if(st===4)bnMarver(q);
 for(let i=0;i<BNN;i++)bnPx[i]=BN.R[i]*k;
 /* on the way to the fire it turns away from us and gets smaller */
 const sx=1-.5*u,sy=1-.34*u,gx=L.gx-Lc*.4*sx,gy=L.gy+L.gr*.1,ox=(gx-L.x0*1)*u,x0=L.x0+ox,y=L.ay+lowY+(gy-L.ay-lowY)*u,by=bnHang()*L.mr*.42;
 /* light it throws and its shadow */
 if(u<.6){const sY=L.by+10;q.fillStyle='rgba(10,6,4,'+(.34*(1-u)).toFixed(2)+')';bnEl(q,x0+Lc*.5,sY,Lc*.55,8);q.fill();bnGlow(q,x0+Lc*.5,sY+6,Lc*.95,46,'#ff8a30',.5*ha*(1-u))}bnGlow(q,x0+Lc*sx*.5,y,Lc*.6+sh.rm*k*1.5,sh.rm*k*1.9+30,'#ff8a30',.42*ha);
 const back=BN.tool=st===3&&!BN.cutm&&BN.tx!=null&&BN.grip;if(back)bnToolDraw(q,0);
 q.save();if(u>.001){q.beginPath();q.rect(0,0,W,H);q.clip()}bnPipe(q,x0-14*sx,y,sy);
 q.translate(x0,y);q.scale(sx,sy);q.translate(-x0,-y);if(st!==1||BN.G[0]>.02||1)bnMoil(q,x0,y,bnPx[0],1);
 /* the tail beyond the end */if((st===3&&!BN.cut)||st===2||st===1&&BNST[1].g()>.75){const xe=x0+Lc,r=max(5,min(bnPx[BNN-1]*.42,12)),ye=y+by,Tt=BN.Te[BNN-1],a=bnHeatA(Tt),n=st===1?bnSs(.75,.95,BNST[1].g()):1;q.fillStyle=a>.3?bnLG(q,0,ye-r,0,ye+r,[bnC(bnHeat(Tt-.12)),bnC(bnHeat(Tt)),bnC(bnHeat(Tt-.2))]):'rgba(190,226,218,.75)';q.beginPath();q.moveTo(xe-3,ye-r*1.5);q.bezierCurveTo(xe+8*n,ye-r,xe+12*n,ye-r*.8,xe+22*n,ye-r*.8);q.arc(xe+22*n,ye,r*.8,-PI/2,PI/2);q.bezierCurveTo(xe+12*n,ye+r*.8,xe+8*n,ye+r,xe-3,ye+r*1.5);q.fill()}
 const solid=sh.so||st===1&&BNST[1].g()<.12;
 bnGlass(q,{R:bnPx,L:Lc,x0,y,by,Te:BN.Te,col:bnCol(BN.col||'clear').g,cov:BN.col?(BN.cov||0):0,so:solid,th:BN.ang,e:sh.dc?.2:.11,e0:.02,cap:1,lt:BN.tier,bg:{c:bg,x:x0+Lc/2,y},bub:12,frit:BN.frit&&BN.frit.v>0?BN.frit:null,fc:sh.fc&&st>3,sq:sh.sq&&st>3});q.restore();
 if(u>.3){/* the fire's light in front of it */q.save();circ(L.gx,L.gy,L.gr,q);q.clip();bnGlow(q,L.gx,L.gy+L.gr*.4,L.gr*1.5,L.gr*1.2,'#ffcf70',.75*(u-.3));q.restore()}
 if(st===3&&BN.cut){/* the end falls */const c=BN.cut,xe=x0+Lc+10+c*30,ye=min(L.by+4,y+by+500*c*c),a=bnHeatA(.6);q.save();q.translate(xe,ye);q.rotate(RM?0:c*6);q.fillStyle=bnC(bnHeat(.62-c*.3));bnEl(q,0,0,13,8);q.fill();q.restore()}
 /* the outline to meet */
 if((st===1||st===3)&&u<.5&&!BN.done){const Pt=st===1?BN.Pr:BN.Rt,LL=sh.L*k,a=(1-u*2),tl=bnTol(),li=BN.tier>=2;for(const s of[-1,1]){let prev=null;for(let i=0;i<BNN-1;i++){if(st===3?0:(i%4>2))continue;const ok=st===3?Math.abs(BN.R[i]-Pt[i])<tl:0,X=L.x0+i/(BNN-1)*LL,X2=L.x0+(i+1)/(BNN-1)*LL,Y=L.ay+s*Pt[i]*k,Y2=L.ay+s*Pt[i+1]*k;const c=ok?'#3fe0a0':'#fff6dc';if(!ok&&st===3&&i%4>2)continue;q.lineCap='round';q.strokeStyle='rgba(16,24,26,'+(.55*a).toFixed(2)+')';q.lineWidth=ok?5:4.6;q.beginPath();q.moveTo(X,Y);q.lineTo(X2,Y2);q.stroke();q.strokeStyle=rgba(c,a);q.lineWidth=ok?3:2.4;q.beginPath();q.moveTo(X,Y);q.lineTo(X2,Y2);q.stroke()}
   /* the end of it */q.strokeStyle='rgba(255,246,220,'+(.9*a).toFixed(2)+')';q.lineWidth=2.2;if(st===1){q.setLineDash([5,4]);q.beginPath();q.moveTo(L.x0+LL,L.ay);q.lineTo(L.x0+LL,L.ay+s*Pt[BNN-1]*k);q.stroke();q.setLineDash([])}}q.lineCap='butt'}
 if(back)bnToolDraw(q,1);
 if(st===3&&BN.cutm&&!BN.cut&&u<.5){/* where to cut */const X=BNST[3].end(),r=max(54,sh.rm*k*.9),pl=RM?0:3*Math.sin(BN.t*5);q.setLineDash([7,5]);q.strokeStyle='rgba(10,20,22,.6)';q.lineWidth=5;q.beginPath();q.moveTo(X+2,L.ay-r);q.lineTo(X+2,L.ay+r);q.stroke();q.strokeStyle='#ffd45e';q.lineWidth=2.6;q.stroke();q.setLineDash([]);bnShears(q,X+2,L.ay+r+18+pl,.34)}
 if(st===3&&BN.cut&&BN.cut<.3)bnShears(q,BNST[3].end()+(BN.cx||0),L.ay+30,max(0,.3-BN.cut*2.2));
 if(st===2)bnRing(q);if(st<4)bnGauge(q,T);
 BN.fx=x0+Lc/2;BN.fy=y;if(BN.tier===4)bnArm(q)}
function bnShears(q,x,y,o){const s=BN.L.por?1.25:1,m=BN.tier<2?'#8d8984':'#d5dfe2';q.save();q.translate(x,y);q.scale(s,s);q.lineCap='round';for(const d of[-1,1]){q.save();q.rotate(d*o);q.fillStyle=bnLG(q,-5,0,5,0,[lkL(m,.5),lkL(m,-.45)]);q.beginPath();q.moveTo(-d*1,-48);q.quadraticCurveTo(d*7,-26,d*4.5,0);q.lineTo(-d*3,2);q.closePath();q.fill();q.strokeStyle=lkL(m,-.5);q.lineWidth=.8;q.stroke();q.strokeStyle=lkL(m,-.35);q.lineWidth=5;q.beginPath();q.moveTo(0,0);q.lineTo(-d*9,22);q.stroke();q.lineWidth=4;q.beginPath();q.ellipse(-d*13,33,8,11,d*.3,0,TAU);q.stroke();q.strokeStyle=m;q.lineWidth=2;q.stroke();q.restore()}q.fillStyle='#f3e2a8';circ(0,0,2.8,q);q.fill();q.lineCap='butt';q.restore()}
/* jacks press the glass in, a wet paddle steadies it where it swells; robot fingers in the last eras. part 0 = the blade behind the glass */
function bnToolDraw(q,part){const L=BN.L,k=BN.k,x=clamp(BN.tx,L.x0,L.x0+BN.sh.L*k),i=clamp(Math.round((x-L.x0)/(BN.sh.L*k)*(BNN-1)),0,BNN-1),c=L.ay+bnBy(i),r=BN.R[i]*k,low=BN.ty>=c?1:-1,wid=BN.Rt[i]>BN.R[i]+bnTol()*.5,t=BN.tier,m=t<2?'#77726c':t<4?'#c9d4d8':'#ffffff',hy=c+max(118,r+92),hx=x+6;q.save();q.lineCap='round';q.lineJoin='round';
 const bl=(yt,off)=>{const f=()=>{q.beginPath();q.moveTo(hx,hy);if(yt>c)q.bezierCurveTo(hx+off*1.5,hy-26,x+off*1.3,yt+30,x+1,yt);else{q.bezierCurveTo(hx-22,hy-26,x-14,hy-70,x-11,c+r*.3);q.lineTo(x-11,yt-1);q.quadraticCurveTo(x-10,yt-9,x-1,yt-3)}};f();q.strokeStyle='rgba(0,0,0,.38)';q.lineWidth=9;q.stroke();f();q.strokeStyle=lkL(m,-.45);q.lineWidth=7.4;q.stroke();f();q.strokeStyle=m;q.lineWidth=4.8;q.stroke();q.save();q.translate(-1.2,-.6);f();q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=1.2;q.stroke();q.restore()};
 if(t>=2&&wid||t<2&&wid){if(part){const y=c+r;q.translate(x,y+1);q.rotate(.12);const w=30;q.fillStyle='rgba(0,0,0,.3)';bnRR(q,-w+3,4,w*2,16,6);q.fill();q.fillStyle=t<4?bnLG(q,0,0,0,16,['#c48f58','#8a5a30','#4a2c14']):bnLG(q,0,0,0,16,['#ffffff','#cfdedc','#8fb0ac']);bnRR(q,-w,1,w*2,14,5);q.fill();if(t<4){q.fillStyle='rgba(24,12,6,.6)';bnRR(q,-w,1,w*2,4,3);q.fill()}q.fillStyle=t<4?'#7a4e2a':'#a9c4c1';q.rotate(.5);bnRR(q,8,10,11,84,5);q.fill();if(!RM&&Math.random()<.25)bnSpark(x,y+4,1,'#ffffff',{v:18,g:-60,up:20,r:3})}}
 else if(part===0){bl(c-r*1,52)}else{bl(c+r*1,16);q.fillStyle=t<4?bnLG(q,hx-10,0,hx+10,0,['#8f8a84','#4a4643']):'#2bbfae';circ(hx,hy,8,q);q.fill();const g=bnHeatA(BN.Te[i]);bnGlow(q,x,c+r,20,14,'#ffb050',.8*g);bnGlow(q,x,c-r,20,14,'#ffb050',.6*g)}
 q.restore()}
/* 2050 →: a slim robot arm holds the light and the camera over the work */
function bnArm(q){const L=BN.L,W=L.W,x=L.por?W*.09:W*.62,x1=lerp(BN.ax==null?L.x0+60:BN.ax,BN.tx!=null?BN.tx:L.x0+BN.sh.L*BN.k*.5,.08);BN.ax=x1;const y1=L.ay-L.mr-30,y0=L.por?L.H*.1:0,p=[[x,y0],[x+W*.04,y1-52],[x1,y1-26],[x1,y1]];q.save();q.lineCap='round';q.lineJoin='round';const ln=(c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.stroke()};ln('rgba(20,50,50,.25)',15);ln('#9fbab7',13);ln('#ffffff',9.5);for(let i=1;i<3;i++){q.fillStyle='#e8f1f0';circ(p[i][0],p[i][1],9,q);q.fill();q.strokeStyle='#2bbfae';q.lineWidth=2.4;circ(p[i][0],p[i][1],6,q);q.stroke()}q.fillStyle='#f4faf9';bnRR(q,x1-15,y1-6,30,13,5);q.fill();q.strokeStyle='#8fb0ac';q.lineWidth=1;q.stroke();q.fillStyle='#bffff2';bnRR(q,x1-10,y1+3,20,3.4,1.6);q.fill();q.globalCompositeOperation='lighter';q.fillStyle=bnLG(q,0,y1+5,0,L.ay+20,['rgba(150,255,236,.22)','rgba(150,255,236,0)']);q.beginPath();q.moveTo(x1-9,y1+6);q.lineTo(x1+9,y1+6);q.lineTo(x1+58,L.ay+20);q.lineTo(x1-58,L.ay+20);q.fill();q.restore()}
/* the end-on view and the beat (turn) */
function bnRing(q){const L=BN.L,por=L.por,x=por?L.W*.5:L.W*.66,y=por?L.by+(L.H-L.by)*.36:L.H*.82,R=por?min(62,L.H*.075):L.H*.1,B=BN.bt,t=BN.t-1,f=t<0?0:(t/B)%1,next=1-f,nx=bnSide(),ny=bnHang(),m=hyp(nx,ny);
 q.fillStyle='rgba(10,20,24,.62)';circ(x,y,R*1.62,q);q.fill();q.strokeStyle='rgba(255,246,220,.22)';q.lineWidth=2;circ(x,y,R*1.62,q);q.stroke();
 /* the beat: a ring that closes on the rim */if(t>-B&&t<BN.nb*B){const r=R*(1+.6*(t<0?-t/B:next));q.strokeStyle='rgba(255,212,94,'+(.35+.6*(1-(t<0?1:next))).toFixed(2)+')';q.lineWidth=4;circ(x,y,r,q);q.stroke()}
 if(BN.fl>0){q.strokeStyle=rgba(BN.fk>.6?'#3fe0a0':'#ffb060',BN.fl);q.lineWidth=7;circ(x,y,R*(1+.25*(1-BN.fl)),q);q.stroke()}
 q.fillStyle=bnRG(q,x-R*.3,y-R*.35,R*.1,R*1.1,['#ffd98a','#f08a34','#8a2c10']);circ(x,y,R,q);q.fill();q.strokeStyle='#ffe9b8';q.lineWidth=2;circ(x,y,R,q);q.stroke();q.save();circ(x,y,R,q);q.clip();q.strokeStyle='rgba(90,24,6,.4)';q.lineWidth=2;for(let i=0;i<4;i++){const a=BN.ang+i*PI/2;q.beginPath();q.moveTo(x+Math.cos(a)*R*.42,y+Math.sin(a)*R*.42);q.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);q.stroke()}q.restore();
 q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1.6;q.setLineDash([4,3]);circ(x,y,R*.27*BN.ez,q);q.stroke();q.setLineDash([]);const dx=x+nx*R*.8,dy=y+ny*R*.8,c=m<.3*BN.ez?'#3fe0a0':m<.65?'#ffd45e':'#ff6a4a';q.fillStyle='rgba(40,8,0,.5)';circ(dx+1,dy+2,9.5,q);q.fill();q.fillStyle='#ffffff';circ(dx,dy,9,q);q.fill();q.fillStyle=c;circ(dx,dy,6.4,q);q.fill();
 /* beats left */for(let i=0;i<BN.nb;i++){const a=-PI/2+(i-(BN.nb-1)/2)*.24;q.fillStyle=t/B>i+.5?'#ffd45e':'rgba(255,246,220,.28)';circ(x+Math.cos(a)*R*1.45,y+Math.sin(a)*R*1.45,3.4,q);q.fill()}}
/* the heat scale beside the fire: colours in the old days, degrees when there are instruments */
function bnGauge(q,T){const L=BN.L,t=BN.tier,w=12,h=L.por?L.gr*2.1:L.gr*2,x=L.W-(L.por?25:27),y=L.gy-h/2,dg=t>=1;q.fillStyle=t<3?'rgba(251,248,236,.94)':'rgba(16,34,40,.86)';bnRR(q,x-9-(dg?0:0),y-20,w+18,h+(dg?44:32),12);q.fill();q.strokeStyle=t<3?'rgba(120,90,40,.5)':'#36c5d8';q.lineWidth=1.2;q.stroke();
 const k=q.createLinearGradient(0,y+h,0,y);for(let i=0;i<=8;i++)k.addColorStop(i/8,bnC(bnHeat(.22+i/8*.8)));q.fillStyle=k;bnRR(q,x,y,w,h,6);q.fill();const Y=v=>y+h*(1-clamp((v-.22)/.8,0,1)),a=Y(.9),b=Y(.52);q.strokeStyle='#2fb487';q.lineWidth=3;bnRR(q,x-3,a,w+6,b-a,6);q.stroke();const v=Y(T);q.fillStyle=t<3?'#1f3236':'#ffffff';q.beginPath();q.moveTo(x-1,v);q.lineTo(x-10,v-6);q.lineTo(x-10,v+6);q.fill();q.fillRect(x-1,v-1.2,w+2,2.4);
 q.fillStyle=t<3?'#b8402c':'#ff9a80';q.font='800 10px '+FONT;q.textAlign='center';q.fillText('hot',x+w/2,y-7);q.fillStyle=t<3?'#53686a':'#a9d6e0';if(dg){q.font='800 10px '+FONT;q.fillText(Math.round((480+T*640)/5)*5+'°',x+w/2,y+h+16)}else q.fillText('cold',x+w/2,y+h+9)}
/* the marver: a polished plate with a bed of powder */
function bnMarver(q){const L=BN.L,W=L.W,y=L.by-3,x0=L.x0*.72,x1=min(W*.985,L.x0+L.mx*1.18),d=L.H*(L.por?.055:.085),m=BN.tier<3?['#c9ced0','#8c9598','#4b5356']:['#ffffff','#dbe5e6','#9fb2b6'];q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x0-8,y+d,x1-x0+20,8);q.fillStyle=bnLG(q,x0,y,x1,y+d,m);q.beginPath();q.moveTo(x0+12,y-3);q.lineTo(x1-12,y-3);q.lineTo(x1,y+d);q.lineTo(x0,y+d);q.fill();q.fillStyle=m[2];q.fillRect(x0,y+d,x1-x0,5);q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(x0+30,y-3);q.lineTo(x0+70,y-3);q.lineTo(x0+52,y+d);q.lineTo(x0+8,y+d);q.fill();
 if(BN.col&&BN.col!=='clear'){const c=BN.frit.c,Lp=BN.sh.L*BN.k,s=BN.ro||0;q.fillStyle=rgba(c,.75);bnEl(q,L.x0+Lp/2,y+d*.45,Lp*.6,d*.4);q.fill();for(let i=0;i<90;i++){const u=hsh(i*3.3),v=((hsh(i*7.1)+s*.012)%1+1)%1,ex=Math.sqrt(max(0,1-Math.pow(v*2-1,2)));q.fillStyle=i%3?lkL(c,.3):lkL(c,-.25);circ(L.x0+Lp/2+(u-.5)*Lp*1.24*ex,y+d*(.05+.8*v),1+1.4*hsh(i),q);q.fill()}}}
/* gathering */
function bnDrPot(q){const L=BN.L,W=L.W,H=L.H,tp=BN.tip,my=bnPotY(),rx=min(W*.4,H*.44),t=RM?0:BN.fT,cx=W/2;q.drawImage(bnBack('pot'),0,0,W,H);
 bnGlow(q,cx,my-rx*.3,rx*1.5,rx*1.3,'#ffb050',.35+.05*Math.sin(t*3));
 /* the melt */q.save();bnEl(q,cx,my+3,rx*.785,rx*.255);q.fillStyle=bnRG(q,cx-rx*.2,my,2,rx*.8,['#fffbe4','#ffe69a','#ffb447','#f07a22']);q.fill();q.clip();for(let i=0;i<9;i++){const u=(t*.07*(1+i%3)+hsh(i))%1;q.strokeStyle='rgba(255,255,240,'+(.35*Math.sin(u*PI)).toFixed(2)+')';q.lineWidth=1.6;bnEl(q,cx+(hsh(i*3)-.5)*rx*1.2,my+3+(hsh(i*5)-.5)*rx*.34,4+u*18,1.5+u*4);q.stroke()}
 if(tp.in){for(let i=0;i<3;i++){const u=(t*1.2+i/3)%1;q.strokeStyle='rgba(180,70,10,'+(.45*(1-u)).toFixed(2)+')';q.lineWidth=2.2;bnEl(q,tp.x,my+4,16+u*46,4+u*11);q.stroke()}}q.restore();
 /* the pipe comes down from above, leaning a little */
 const a=BN.a,r=(13+24*Math.pow(a,.45))*(W<H?W/390:H/390),ln=.05+(tp.x-cx)/W*.35,w=12;q.save();const dip=tp.in;q.translate(tp.x,tp.y);q.rotate(-ln);q.save();if(dip){q.beginPath();q.rect(-W,-H,2*W,H+my+4-tp.y);q.clip()}
 const cm=BN.tier<2?'#6b6660':'#b9c4c8';q.fillStyle=bnLG(q,-w/2,0,w/2,0,[lkL(cm,.5),cm,lkL(cm,-.6)]);q.fillRect(-w/2,-H,w,H+4);for(let i=0;i<3;i++){const b=BN.ang+i*TAU/3,s=Math.sin(b);if(Math.cos(b)<0)continue;q.fillStyle='rgba(15,10,6,.5)';q.fillRect(s*w*.42-1,-H*.42,2,H*.3)}q.fillStyle=bnLG(q,0,-90,0,4,['rgba(255,120,30,0)','rgba(255,170,80,.9)']);q.fillRect(-w/2,-90,w,94);
 if(a>.02||dip){const rr2=max(9,r);q.fillStyle=bnRG(q,-rr2*.3,rr2*.15,rr2*.1,rr2*1.5,['#fffdf0','#ffe79c','#ffb241','#e8661a']);q.beginPath();q.moveTo(-w/2-1,-12);q.bezierCurveTo(-rr2*1.05,-4,-rr2*1.12,rr2*1.25,0,rr2*1.36);q.bezierCurveTo(rr2*1.12,rr2*1.25,rr2*1.05,-4,w/2+1,-12);q.closePath();q.fill();q.strokeStyle='rgba(255,140,40,.8)';q.lineWidth=1.4;q.stroke();q.fillStyle='rgba(255,255,255,.75)';bnEl(q,-rr2*.36,rr2*.22,rr2*.13,rr2*.32);q.fill();for(let i=0;i<4;i++){const b=BN.ang+i*TAU/4;if(Math.cos(b)<0)continue;q.strokeStyle='rgba(255,130,30,.4)';q.lineWidth=2;q.beginPath();q.ellipse(0,rr2*.55,max(.1,Math.abs(Math.sin(b))*rr2*.9),rr2*.7,0,Math.sin(b)>0?-PI*.4:PI*.6,Math.sin(b)>0?PI*.4:PI*1.4);q.stroke()}}
 q.restore();q.restore();if(a>1.15&&!dip&&!RM){const u=(BN.fT*1.3)%1;q.fillStyle='#ffd070';bnEl(q,tp.x,tp.y+r*1.4+u*u*60,4,7);q.fill()}
 bnGlow(q,tp.x,tp.y+r*.4,r*3,r*3,'#ffb050',.5);
 /* the pot's front wall, in front of the pipe */q.fillStyle=bnLG(q,cx-rx,0,cx+rx,0,['#8f4e26','#e09a5c','#b0683a','#6e3515']);q.beginPath();q.moveTo(cx-rx*.86,my);q.ellipse(cx,my,rx*.86,rx*.3,0,PI,0,true);q.lineTo(cx+rx*.74,my+rx*.54);q.lineTo(cx-rx*.74,my+rx*.54);q.closePath();q.fill();
 if(BN.tier>=3)for(let i=0;i<3;i++){const y=my+rx*(.13+i*.115),w2=rx*(.85-.035*i);for(const[c,w3]of[['#7a3f16',9],['#d98f4e',6],['#ffd9a8',1.6]]){q.strokeStyle=c;q.lineWidth=w3;q.beginPath();q.ellipse(cx,y-(w3<2?2:0),w2,rx*.27,0,.05,PI-.05);q.stroke()}}
 q.strokeStyle='rgba(255,226,170,.85)';q.lineWidth=2.4;q.beginPath();q.ellipse(cx,my+3,rx*.8,rx*.266,0,.04,PI-.04);q.stroke();
 if(dip){/* the glass seen through the melt */bnGlow(q,tp.x,my+rx*.12,r*1.5,r*.7,'#fff0b0',.6)}
 /* how much there is on the pipe */const gx=clamp(tp.x+(tp.x>cx?-1:1)*(r+58),58,W-58),gy=tp.y-34,R=27,A=v=>PI*.75+clamp(v/1.6,0,1)*PI*1.5;q.fillStyle='rgba(251,248,236,.95)';circ(gx,gy,R+9,q);q.fill();q.strokeStyle='rgba(31,50,54,.25)';q.lineWidth=1.2;q.stroke();q.lineCap='round';q.lineWidth=8;q.strokeStyle='rgba(31,50,54,.14)';q.beginPath();q.arc(gx,gy,R,A(0),A(1.6));q.stroke();q.lineCap='butt';q.strokeStyle='#3fc794';q.beginPath();q.arc(gx,gy,R,A(1-.1*BN.ez),A(1+.1*BN.ez));q.stroke();q.lineCap='round';q.lineWidth=4;q.strokeStyle='#e8792a';if(a>.01){q.beginPath();q.arc(gx,gy,R,A(0),A(a));q.stroke()}q.fillStyle='#1f3236';q.strokeStyle='#fff';q.lineWidth=2;circ(gx+Math.cos(A(a))*R,gy+Math.sin(A(a))*R,5.5,q);q.fill();q.stroke();q.lineCap='butt';q.fillStyle='#ff9a3c';const gr=5+8*Math.sqrt(min(1.5,a));circ(gx,gy+1,gr,q);q.fill();q.fillStyle='rgba(255,255,255,.6)';circ(gx-gr*.35,gy-gr*.3,gr*.3,q);q.fill();
 BN.fx=tp.x;BN.fy=tp.y}
/* the lehr */
function bnDrLehr(q){const W=BN.W,H=BN.H,L=BN.L;const bg=bnBack('lehr');q.drawImage(bg,0,0,W,H);const Z=BN.leh,t=RM?0:BN.fT;bnGlow(q,Z.cx,Z.fy-Z.ah*.4,Z.aw*1.3,Z.ah,'#ff8a30',.3+.04*Math.sin(t*2.3));
 const s=ease(clamp(BN.sl||0,0,1)),y=lerp(Z.fy+(L.por?H*.13:H*.2),Z.fy-Z.ah*.24,s),sc=lerp(1,.34,s),h=(L.por?H*.3:H*.52)*sc,w=(L.por?W*.62:W*.36)*sc,sh=BN.sh;if(s<.93){q.save();if(s>.4){q.globalAlpha=1-clamp((s-.75)/.2,0,1)}
  bnGlow(q,Z.cx,y-h*.4,w*.8,h*.8,'#ff7a28',.5*bnHeatA(BN.at)*(1-s));const save=sh.dc;let R=BN.R;
  if(sh.dc){bnStand(q,sh,Z.cx,y,w,h,{col:BN.col||'clear',th:.45,bg,stand:0});const a=bnHeatA(BN.at),r=min(w/2*.96,h/2*.94);if(a>.02){q.globalAlpha*=.88*a;q.fillStyle=bnRG(q,Z.cx,y-r,2,r,[bnC(bnHeat(BN.at+.1)),bnC(bnHeat(BN.at)),bnC(bnHeat(BN.at-.12))]);bnEl(q,Z.cx,y-r*1.07,r*Math.cos(.45),r);q.fill()}}
  else bnStand(q,sh,Z.cx,y,w,h,{R,L:sh.L*BN.lc,col:BN.col||'clear',cov:1,Te:BN.Te,th:BN.ang,lean:bnTotalLean(),lt:BN.tier,bg,hot:1,bub:10});q.restore()}
 if(s>.55){/* the door comes down */const d=clamp((s-.55)/.4,0,1);q.save();q.beginPath();q.rect(Z.cx-Z.aw*1.02,Z.fy-Z.ah*1.02,Z.aw*2.04,Z.ah*1.03);q.clip();const m=BN.tier<2?'#5b5f60':'#c3cfd2',y1=Z.fy-Z.ah*1.05+Z.ah*1.07*d;q.fillStyle=bnLG(q,Z.cx-Z.aw,0,Z.cx+Z.aw,0,[lkL(m,.2),m,lkL(m,-.4)]);q.fillRect(Z.cx-Z.aw,y1-Z.ah*1.1,Z.aw*2,Z.ah*1.1);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(Z.cx-Z.aw,y1-5,Z.aw*2,5);q.fillStyle=lkL(m,-.5);bnRR(q,Z.cx-30,y1-34,60,9,4);q.fill();q.restore()}
 /* the scale of dying glow */if(!BN.sl){const X=Z.cx-Math.min(150,W*.4),w2=Math.min(300,W*.8),Y=L.por?H*.13:H*.2,S0=BNST[5],V=v=>X+w2*(1-clamp((v-.1)/.68,0,1));q.fillStyle=BN.tier<3?'rgba(251,248,236,.95)':'rgba(16,34,40,.88)';bnRR(q,X-14,Y-14,w2+28,46,14);q.fill();const k=q.createLinearGradient(X,0,X+w2,0);for(let i=0;i<=8;i++)k.addColorStop(i/8,bnC(bnHeat(.78-.68*i/8)));q.fillStyle=k;bnRR(q,X,Y,w2,13,6);q.fill();q.strokeStyle='#2fc48f';q.lineWidth=3;const tw=.05*BN.ez;bnRR(q,V(S0.mid+tw),Y-4,V(S0.mid-tw)-V(S0.mid+tw),21,6);q.stroke();const v=V(BN.at);q.fillStyle=BN.tier<3?'#1f3236':'#fff';q.beginPath();q.moveTo(v,Y+15);q.lineTo(v-7,Y+26);q.lineTo(v+7,Y+26);q.fill();q.fillRect(v-1.3,Y-2,2.6,18);if(BN.tier>=1){q.font='800 11px '+FONT;q.textAlign=BN.at<.4?'right':'left';q.fillText(Math.round((330+BN.at*520)/5)*5+' °C',v+(BN.at<.4?-12:12),Y+26)}}
 BN.fx=Z.cx;BN.fy=y-h*.5}
const bnTotalLean=()=>clamp(hyp(BN.O[0],BN.O[1])-.1,0,1)*.3+(BN.flaw==='dent'?.12:0);
/* the finished piece turns on its stand */
function bnDrShow(q){const W=BN.W,H=BN.H,L=BN.L,bg=bnBack('show');q.drawImage(bg,0,0,W,H);const Z=BN.shw,r=BN.res,t=BN.fT,sh=BN.sh,up=ease(clamp(BN.t/.5,0,1));if(!RM){q.save();q.translate(Z.x,Z.y*.6);q.globalCompositeOperation='lighter';for(let i=0;i<9;i++){q.rotate(TAU/9);q.fillStyle=bnLG(q,0,0,0,-H*.36,['rgba(255,236,180,'+(.05+.12*r.q)+')','rgba(255,236,180,0)']);q.save();q.rotate(t*.12);q.beginPath();q.moveTo(0,0);q.lineTo(-24,-H*.36);q.lineTo(24,-H*.36);q.fill();q.restore()}q.restore()}
 const h=(L.por?H*.29:H*.62)*(RM?1:.9+.1*up),w=min(Z.w*(sh.dn?1.5:2),W*.6),rf=min(30,sh.rm*.3);bnStand(q,sh,Z.x,Z.y+rf*.25,w,h,{R:sh.dc?null:BN.R,L:sh.L*BN.lc,col:r.col,th:RM?.5:sh.dc?Math.sin(t*.7)*1.05:t*.9,lean:bnTotalLean(),lt:max(1,BN.tier),bg,bub:10,crack:BN.flaw==='crack',dent:BN.flaw==='dent'});
 if(!RM&&r.q>.6&&BN.pt.length<14&&Math.random()<.12)BN.pt.push({x:Z.x+(Math.random()-.5)*w,y:Z.y-Math.random()*h,vx:0,vy:-8,l:.8,m:.8,c:'#fff6d0',g:0,r:2.2,st:1})}

/* ===== 8. the page: top bar, hint, button, shelf, result ===== */
const BNCSS='#bn{position:absolute;inset:0;z-index:5;display:none;background:#1d130e;color:#1f3236;font-size:14px;--serif:Georgia,"Iowan Old Style","Palatino Linotype","Noto Serif",serif;overflow:hidden;touch-action:none}#bn.on{display:block}#bn canvas.bc{position:absolute;inset:0;width:100%;height:100%;touch-action:none}'+
'#bn button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}#bn button:focus-visible{outline:3px solid #e3a33c;outline-offset:2px}'+
'#bn .bt{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;gap:8px;align-items:stretch;pointer-events:none}#bn .bx{pointer-events:auto;flex:none;width:46px;height:46px;border-radius:15px;border:1px solid #fff;background:linear-gradient(170deg,#fffefa,#e9eee2);box-shadow:0 4px 14px rgba(8,14,14,.4);font-size:24px;line-height:1;padding:0}'+
'#bn .bh{flex:1;min-width:0;height:46px;box-sizing:border-box;border-radius:15px;border:1px solid #fff;background:linear-gradient(170deg,#fffefa,#e9eee2);box-shadow:0 4px 14px rgba(8,14,14,.4);padding:5px 11px 0}#bn .bh .l{display:flex;justify-content:space-between;gap:8px;align-items:baseline;white-space:nowrap;line-height:1.25}#bn .bh b{font-size:14.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis}#bn .bh i{font-family:var(--serif);font-size:12.5px;color:#53686a}'+
'#bn .bp{display:flex;gap:4px;margin-top:5px}#bn .bp u{flex:1;height:7px;border-radius:4px;background:rgba(31,50,54,.16);overflow:hidden;text-decoration:none}#bn .bp u i{display:block;height:100%;border-radius:4px;width:0;background:#e3a33c}#bn .bp u.d i{background:#2f8a5f}#bn .bp u.m i{background:#e3a33c}#bn .bp u.p i{background:#c4633a}#bn .bp u.n{box-shadow:0 0 0 1.5px #e3a33c;background:#fdf0d2}'+
'#bn .bf{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none}#bn .bm{max-width:430px;background:rgba(251,248,236,.96);border:1px solid #fff;border-radius:14px;padding:8px 13px;font-size:14px;font-weight:600;line-height:1.35;text-align:center;box-shadow:0 5px 18px rgba(0,0,0,.35)}#bn .bm.w{background:#fff0d0;border-color:#e3a33c}#bn .bm:empty{display:none}'+
'#bn .bg{pointer-events:auto;min-width:min(250px,70%);min-height:52px;border-radius:17px;border:1px solid rgba(255,255,255,.6);background:linear-gradient(#2b8f86,#1b6a63);color:#fff;font-size:17px;font-weight:800;box-shadow:0 5px 0 #124c47,0 12px 22px rgba(0,0,0,.35);padding:0 24px}#bn .bg:active{transform:translateY(3px);box-shadow:0 2px 0 #124c47}#bn .bg[disabled]{opacity:.42;box-shadow:none;filter:saturate(.4)}#bn .bg.g{background:linear-gradient(#f2b950,#d98a1e);color:#2a1c06;box-shadow:0 5px 0 #9a5f0c,0 0 26px rgba(255,200,90,.65)}#bn .bg[hidden]{display:none}'+
'#bn .bj{display:flex;gap:5px;pointer-events:auto;justify-content:center;width:100%;max-width:470px}#bn .bj[hidden]{display:none}#bn .bj button{position:relative;flex:1;min-width:0;height:84px;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center}#bn .bj .j{position:relative;width:42px;height:50px;border-radius:7px 7px 12px 12px;margin-top:9px;border:1.5px solid rgba(255,255,255,.75);background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,.1) 30%,rgba(255,255,255,.05) 70%,rgba(255,255,255,.35));box-shadow:0 5px 10px rgba(0,0,0,.4);overflow:hidden}#bn .bj .j:before{content:"";position:absolute;left:3px;right:3px;bottom:3px;height:60%;border-radius:4px 4px 9px 9px;background:var(--w);box-shadow:inset 0 4px 5px rgba(255,255,255,.3),inset -5px 0 8px rgba(0,0,0,.25)}#bn .bj .j:after{content:"";position:absolute;left:6px;top:4px;bottom:8px;width:5px;border-radius:3px;background:rgba(255,255,255,.55)}#bn .bj .k{position:absolute;top:2px;width:34px;height:10px;border-radius:4px;background:linear-gradient(#d9b06a,#8a5a2c)}#bn .bj .c{position:absolute;top:44px;width:18px;height:18px;border-radius:50%;margin-left:28px;background:radial-gradient(circle at 34% 30%,#fff,var(--g) 48%);border:2px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(0,0,0,.4);z-index:1}#bn .bj small{font-size:10.5px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000,0 0 6px rgba(0,0,0,.7);margin-top:4px;line-height:1.05;text-align:center}#bn .bj .s .j{border-color:#ffd45e;box-shadow:0 0 0 2.5px #ffd45e,0 5px 14px rgba(0,0,0,.4)}#bn .bj .q small{color:#ffe08a}'+
/* the shelf */'#bn .bs{position:absolute;inset:0;display:none;flex-direction:column;background:linear-gradient(#4a3324,#2c1c12)}#bn.pick .bs{display:flex}#bn.t2 .bs{background:linear-gradient(#e9e5d8,#cfc9b8)}#bn.t3 .bs{background:linear-gradient(#f2f6f6,#cddadb)}#bn .bsh{flex:none;padding:calc(env(safe-area-inset-top,0px) + 66px) 16px 8px;color:#fbf3e0}#bn.t2 .bsh,#bn.t3 .bsh{color:#1f3236}#bn .bsh h2{margin:0;font-family:var(--serif);font-size:24px;font-weight:700}#bn .bsh p{margin:3px 0 0;font-size:13px;font-weight:600;opacity:.88;line-height:1.35}'+
'#bn .bsl{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:4px 12px 14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:0 0;align-content:start}#bn .bsl button{position:relative;border:0;background:none;padding:6px 2px 0;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}#bn .bsl canvas{position:static;width:96px;height:96px;touch-action:pan-y}#bn .bsl .pl{width:100%;height:9px;margin:0 -2px;align-self:stretch;background:linear-gradient(#c08a50,#7a4f2a 70%,#4a2d16);box-shadow:0 6px 9px rgba(0,0,0,.35)}#bn.t2 .bsl .pl{background:linear-gradient(#f0d3a2,#c69c64 70%,#93703f)}#bn.t3 .bsl .pl{background:linear-gradient(#fff,#cddadb 70%,#5fc9bd)}'+
'#bn .bsl span{height:33px;font-size:11.5px;font-weight:700;color:#fbf3e0;text-align:center;line-height:1.15;padding-top:4px;box-sizing:border-box}#bn.t2 .bsl span,#bn.t3 .bsl span{color:#1f3236}#bn .bsl em{display:block;font-style:normal;color:#ffc94d;letter-spacing:1px;font-size:11px}#bn.t2 .bsl em,#bn.t3 .bsl em{color:#b87408}#bn .bsl .s canvas{filter:drop-shadow(0 0 9px #ffd45e)}#bn .bsl .s span{color:#ffd45e}#bn.t2 .bsl .s span,#bn.t3 .bsl .s span{color:#1f7a72}#bn .bsl .s .pl{background:linear-gradient(#ffd97a,#d98a1e)}#bn .bsl .wt:before{content:"Wanted";position:absolute;top:7px;right:3px;background:#1f7a72;color:#fff;border-radius:8px;font-size:10px;font-weight:800;padding:2px 6px}#bn .bsl .lk{cursor:default;opacity:.75}'+
'#bn .bsf{flex:none;background:linear-gradient(#fbf8ec,#ece4d0);border-top:1px solid #fff;box-shadow:0 -8px 24px rgba(0,0,0,.35);padding:11px 16px calc(env(safe-area-inset-bottom,0px) + 16px);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center}#bn .bsf h3{margin:0;font-size:18px;font-weight:800}#bn .bsf p{margin:2px 0 0;font-size:12.5px;font-weight:600;color:#53686a;line-height:1.35}#bn .bsf .bg{min-width:128px}#bn .dots{display:flex;gap:5px;margin-top:6px}#bn .dots i{width:15px;height:15px;border-radius:50%;box-sizing:border-box;border:1.5px solid rgba(31,50,54,.35);background:none}#bn .dots i.h{border:1.5px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35)}'+
/* the result */'#bn .br{position:absolute;left:0;right:0;bottom:0;display:none;max-width:520px;margin:0 auto;box-sizing:border-box;background:linear-gradient(#fbf8ec,#ece4d0);border:1px solid #fff;border-bottom:0;border-radius:22px 22px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.4);padding:14px 18px calc(env(safe-area-inset-bottom,0px) + 18px);max-height:57%;overflow-y:auto;touch-action:pan-y}#bn.res .br{display:block}#bn .br h2{margin:0;font-family:var(--serif);font-size:22px;line-height:1.15}#bn .br .r1{display:flex;align-items:center;justify-content:space-between;gap:10px}#bn .br .sr{font-size:27px;letter-spacing:2px;color:#e3a33c;line-height:1;white-space:nowrap;text-shadow:0 1px 0 #9a5f0c}#bn .br .sr u{text-decoration:none;color:rgba(31,50,54,.16);text-shadow:none}#bn .br .qp{font-weight:800;font-size:15px;color:#1f7a72}'+
'#bn .bq{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:11px 0 9px}#bn .bq div{font-size:10.5px;font-weight:700;color:#53686a;text-align:center}#bn .bq div u{display:block;height:34px;border-radius:6px;background:rgba(31,50,54,.1);position:relative;overflow:hidden;margin-bottom:3px;text-decoration:none}#bn .bq div u i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#3fae7a,#2f8a5f)}#bn .bq .m u i{background:linear-gradient(#f3c15c,#e3a33c)}#bn .bq .p u i{background:linear-gradient(#e08a5a,#c4633a)}#bn .br p{margin:0;font-size:13.5px;font-weight:600;line-height:1.4}#bn .br .pay{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 12px}#bn .br .pay span{background:#fff;border:1px solid rgba(31,50,54,.14);border-radius:11px;padding:6px 10px;font-weight:800;font-size:14px}#bn .br .pay .c{color:#9a5f0c}#bn .br .pay .u{color:#1f7a72}#bn .bb{display:flex;gap:10px}#bn .bb button{flex:1;min-height:50px}#bn .bw{border:1px solid rgba(31,50,54,.25);border-radius:17px;background:#fff;font-weight:800;font-size:15px;flex:.62!important}#bn .bb .bg{min-width:0;padding:0 10px}'+
'#bn.pick .bf,#bn.res .bf,#bn.res .bh,#bn.pick .bh{display:none}#bn.res .bt,#bn.pick .bt{justify-content:flex-end}'+
'@media (max-height:700px) and (orientation:portrait){#bn .bm{font-size:13px;padding:6px 11px}#bn .bg{min-height:48px}#bn .bf{gap:7px;bottom:calc(env(safe-area-inset-bottom,0px) + 9px)}#bn .br{padding:10px 14px 13px;max-height:60%}#bn .bq{margin:7px 0 6px}#bn .bq div u{height:24px}#bn .br .pay{margin:7px 0 9px}#bn .br h2{font-size:19px}}'+
'@media (orientation:landscape) and (max-height:560px){#bn .bf{flex-direction:row;justify-content:space-between;align-items:center;bottom:calc(env(safe-area-inset-bottom,0px) + 8px)}#bn .bm{font-size:12.5px;padding:6px 11px;max-width:44%}#bn .bg{min-height:46px;min-width:170px;margin-left:auto}#bn .bt{right:auto;width:min(440px,56%)}#bn.res .bt,#bn.pick .bt{width:auto;right:10px;left:auto}#bn .bj{max-width:430px;order:0}#bn .bj button{height:68px}#bn .bj .j{height:38px}#bn .bj .c{top:33px}#bn .bsh{padding:12px 70px 4px 16px}#bn .bsh h2{font-size:19px;display:inline}#bn .bsh p{display:inline;margin-left:12px}#bn .bsf{padding:8px 16px 10px}#bn .br{left:auto;right:0;top:0;bottom:0;width:52%;max-width:none;max-height:none;border-radius:22px 0 0 22px;margin:0;padding:14px 64px 12px 18px}#bn .bq{margin:8px 0 6px}#bn .bq div u{height:26px}#bn .br .pay{margin:8px 0}}';
function bnBuild(){if(BN.ui)return BN.ui;const st=document.createElement('style');st.textContent=BNCSS;document.head.appendChild(st);const r=document.createElement('div');r.id='bn';r.setAttribute('role','dialog');r.setAttribute('aria-modal','true');r.setAttribute('aria-label','Glassblowing bench');
 r.innerHTML='<canvas class="bc" tabindex="0" aria-label="The glass on the pipe. Hold, drag and tap to work it. Keys: space works, H heats, arrows move, Enter goes on."></canvas><div class="bs"><div class="bsh"></div><div class="bsl"></div><div class="bsf"></div></div><div class="br"></div><div class="bt"><div class="bh"></div><button class="bx" type="button" aria-label="Close the bench">×</button></div><div class="bf"><div class="bm" role="status" aria-live="polite"></div><div class="bj" hidden></div><button class="bg" type="button"></button></div>';stage.appendChild(r);
 const Q=s=>r.querySelector(s),u=BN.ui={r,bh:Q('.bh'),bm:Q('.bm'),bj:Q('.bj'),bg:Q('.bf .bg'),bsh:Q('.bsh'),bsl:Q('.bsl'),bsf:Q('.bsf'),br:Q('.br')};BN.c=Q('.bc');BN.q=BN.c.getContext('2d');
 u.bj.innerHTML=BN_COLS.map(c=>'<button type="button" data-c="'+c.id+'" aria-label="'+c.n+', '+c.m+'"><span class="k"></span><span class="j" style="--w:'+c.w+'"></span><span class="c" style="--g:'+bnC(c.g)+'"></span><small>'+(c.s||c.n)+'</small></button>').join('');
 r.addEventListener('pointerdown',e=>{initAudio();e.stopPropagation()});
 r.addEventListener('click',e=>{const b=e.target&&e.target.closest?e.target.closest('button'):null;if(!b||b.disabled)return;e.stopPropagation();if(b.classList.contains('bx'))bnClose();else if(b===u.bg)bnPrim();else if(b.dataset.c)BNST[4].pick(b.dataset.c);else if(b.dataset.s){const s=bnShape(b.dataset.s);if(s.era<=era()){if(BN.pick===s.id)return bnStart(s.id);BN.pick=s.id;sfx('drop');bnPickUi()}}else if(b.dataset.a==='go')bnStart(BN.pick);else if(b.dataset.a==='again'){const j=BN.job;bnTake();if(BN.on)j?bnNew(BN.sh,j):bnChoose()}else if(b.dataset.a==='done')bnTake(1)});
 const c=BN.c,at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*BN.W/max(1,b.width),(e.clientY-b.top)*BN.H/max(1,b.height)]},p=BN.p;
 c.addEventListener('pointerdown',e=>{if(p.on&&p.id!==e.pointerId||BN.st<0||BN.res||BN.done)return;const[x,y]=at(e);Object.assign(p,{on:1,id:e.pointerId,x,y,sx:x,sy:y,px:x,py:y,ly:y,t:performance.now(),mv:0,hole:(BN.st===1||BN.st===3&&!BN.cut)&&bnInHole(x,y)});try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();if(BN.st===5)bnPrim()});
 c.addEventListener('pointermove',e=>{if(!p.on||e.pointerId!==p.id)return;const[x,y]=at(e);p.x=x;p.y=y;if(!p.mv&&hyp(x-p.sx,y-p.sy)>9){p.mv=1;p.ly=y}});
 const up2=e=>{if(!p.on||e.pointerId!==p.id)return;if(BN.st===2&&!p.mv&&e.type==='pointerup'&&!BN.done)BNST[2].tap();/* a quick stroke across the end cuts even between two pictures */if(BN.st===3&&BN.cutm&&!BN.cut&&e.type==='pointerup'&&!p.hole){const[x,y]=at(e);p.x=x;p.y=y;BNST[3].upd(0)}p.on=0;p.hole=0};for(const k of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(k,up2);
 return u}
/* keys: caught before the works sees them */
addEventListener('keydown',e=>{if(!BN.on||G.modal)return;const k=e.code,kk=BN.kk;if(k==='Tab')return;const btn=document.activeElement&&document.activeElement.tagName==='BUTTON'&&document.activeElement.closest&&document.activeElement.closest('#bn');if(btn&&(k==='Enter'||k==='Space')){e.stopPropagation();return}
 e.stopPropagation();if(k==='Escape'){bnClose();return}if(BN.st<0){if(k==='Enter'||k==='Space'){e.preventDefault();if(BN.pick)bnStart(BN.pick)}return}if(BN.res){if(k==='Enter')e.preventDefault(),bnTake(1);return}
 if(/^Arrow|Space|Enter/.test(k))e.preventDefault();if(k==='Enter'&&!e.repeat){bnPrim();return}
 if(k==='Space'){if(!e.repeat){if(BN.st===2)BNST[2].tap();else if(BN.st===5||BN.st===3&&BN.cutm)bnPrim()}kk.go=1;if(BN.st===0)BN.kp=1}
 if(k==='KeyH')kk.reheat=1;if(k==='ArrowUp'||k==='ArrowDown'){if(BN.st===2&&!e.repeat)BNST[2].tap();kk[k==='ArrowUp'?'up':'down']=1}
 if(k==='ArrowLeft'||k==='ArrowRight'){kk[k==='ArrowLeft'?'l':'r']=1;if(BN.st===4&&!e.repeat){const L=BN_COLS.filter(bnColOk),i=L.findIndex(c=>c.id===BN.col);BNST[4].pick(L[(i+(k==='ArrowLeft'?-1:1)+L.length)%L.length].id)}}},true);
addEventListener('keyup',e=>{if(!BN.on)return;const k=e.code,kk=BN.kk;if(k==='Space'){kk.go=0;BN.kp=0}if(k==='KeyH')kk.reheat=0;if(k==='ArrowUp')kk.up=0;if(k==='ArrowDown')kk.down=0;if(k==='ArrowLeft')kk.l=0;if(k==='ArrowRight')kk.r=0},true);
addEventListener('blur',()=>{BN.kk={};BN.kp=0;BN.p.on=0});
const bnColOk=c=>c.era<=era()||BN.job&&BN.job.color&&bnCol(BN.job.color).id===c.id;
const bnVerb=i=>i===1?BNK[BN.sh.k]:BNS[i];
function bnHint(){const u=BN.ui;if(!u||BN.st<0)return;const h=BN.stage,seen=bnS().h[BN.st]|0;let t=BN.msgT>0?BN.msg:'';const w=!!t;if(!t&&!BN.done&&(seen<3||BN.t>9&&seen<8)){t=BN.st===1&&BN.sh.k!=='blow'?{press:'Hold to press the glass out',spin:'Hold to spin the soft glass out flat',draw:'Hold to draw the glass out'}[BN.sh.k]+' to the faint outline. When it turns dark red, hold the fire to heat it again.':BN.st===3&&BN.cutm?'Swipe across the dashed line to cut off the end.':BN.st===4&&BN.want?'Use '+bnCol(BN.want).n.toLowerCase()+' for this job. Roll the glass up and down in the powder.':h.h}
 else if(!t&&BN.st===4&&BN.want&&!BN.col)t='This job needs '+bnCol(BN.want).n.toLowerCase();if(u.bmT!==t){u.bmT=t;u.bm.textContent=t}if(u.bmW!==w){u.bmW=w;u.bm.classList.toggle('w',w)}}
function bnUi(){const u=BN.ui;if(!u||BN.st<0||!BN.on)return;u.r.className='on t'+(BN.tier<2?0:BN.tier<3?2:3)+(BN.res?' res':'');const h=BN.stage;
 u.bh.innerHTML='<div class="l"><b>'+(BN.st+1)+' · '+bnVerb(BN.st)+'</b><i>'+(BN.job&&BN.job.title?bnEsc(BN.job.title):BN.sh.n)+'</i></div><div class="bp">'+BNS.map((_,i)=>{const q=BN.sc[i];return'<u class="'+(q==null?i===BN.st?'n':'':q>=.75?'d':q>=.5?'m':'p')+'"><i style="width:'+(q==null?0:Math.round(12+88*q))+'%"></i></u>'}).join('')+'</div>';
 u.bj.hidden=BN.st!==4||!!BN.done;if(BN.st===4)for(const b of u.bj.children){const c=bnCol(b.dataset.c);b.hidden=!bnColOk(c);b.style.display=b.hidden?'none':'';b.classList.toggle('s',BN.col===c.id);b.classList.toggle('q',BN.want===c.id)}
 u.bk='';bnBtn();bnHint()}
const bnEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function bnBtn(){const u=BN.ui,h=BN.stage;let t=h.b;if(BN.st===1&&BN.sh.k==='blow'&&!1)t='';if(BN.st===3&&BN.cutm)t='Cut here';if(BN.st===4&&!BN.col)t='';const hid=!t||BN.done||BN.cut&&BN.st===3||BN.sl&&BN.st===5,ok=h.ok(),g=ok&&h.good(),k=t+hid+ok+g;if(u.bk===k)return;u.bk=k;u.bg.hidden=!!hid;u.bg.textContent=t;u.bg.disabled=!ok;u.bg.classList.toggle('g',!!g)}
/* choosing what to make: the shelf with the best piece of every shape */
function bnChoose(){BN.st=-1;BN.job=null;BN.res=null;BN.p.on=0;const w=bnWanted();if(!BN.pick||bnShape(BN.pick).era>era())BN.pick=w;BN.tier=BNTIER[clamp(era(),0,12)];bnPickUi(1)}
function bnPickUi(all){const u=BN.ui,b=bnS(),e=era();u.r.className='on pick t'+(BN.tier<2?0:BN.tier<3?2:3);const nx=bnRecent(),fr=bnFresh(),m=bnMult();
 u.bsh.innerHTML='<h2>What shall we make?</h2><p>'+(m>1?'Sales +'+Math.round((m-1)*100)+' % for '+mmss(b.m.t*1000)+'. ':'')+(bnShelfK()>1?'Your shelf gives +'+dsep(((bnShelfK()-1)*100).toFixed(1))+' % on all sales.':'Good pieces raise all sales prices for a while.')+'</p>';
 if(all||!u.bsl.children.length){u.bsl.innerHTML='';for(const s of BN_SHAPES){const lk=s.era>e;if(lk&&s.era>e+1)continue;const c=b.c[s.id]||{},bc=Object.keys(c).sort((x,y)=>c[y]-c[x])[0],el=document.createElement('button');el.type='button';el.dataset.s=s.id;el.className=(lk?'lk ':'')+(s.id===b.w?'wt':'');el.setAttribute('aria-label',s.n+(lk?', from '+ERA[s.era].yr:''));const pic=bnThumb(s.id,bc||'clear',96,96,lk||!bc&&0),cv2=document.createElement('canvas');cv2.width=pic.width;cv2.height=pic.height;const g2=cv2.getContext('2d');if(g2){if(!bc&&!lk)g2.globalAlpha=.62;g2.drawImage(pic,0,0)}el.appendChild(cv2);el.insertAdjacentHTML('beforeend','<div class="pl"></div><span>'+s.n+'<em>'+(lk?ERA[s.era].yr:bc?'★'.repeat(bnStars(c[bc]))||'·':'')+'</em></span>');u.bsl.appendChild(el)}}
 for(const el of u.bsl.children){const on=el.dataset.s===BN.pick;el.classList.toggle('s',on);el.setAttribute('aria-pressed',on)}
 const s=bnShape(BN.pick),c=b.c[s.id]||{},best=Object.keys(c).sort((x,y)=>c[y]-c[x])[0];
 u.bsf.innerHTML='<div><h3>'+s.n+'</h3><p>'+(s.id===b.w?'Wanted today: pays 30 % more. ':'')+(best?'Best '+Math.round(c[best]*100)+' % in '+bnCol(best).n.toLowerCase()+'. ':'Not made yet. ')+(fr?fr+' full-pay piece'+(fr>1?'s':'')+' left.':'Tired arms: lower pay for '+mmss(max(0,BNPAY.win-(Date.now()-nx[max(0,nx.length-BNPAY.full)])))+'.')+'</p><div class="dots">'+BN_COLS.map(k=>c[k.id]?'<i class="h" title="'+k.n+'" style="background:'+bnC(k.g)+'"></i>':'<i title="'+k.n+'"></i>').join('')+'</div></div><button class="bg" type="button" data-a="go">Make it</button>'}
function bnStart(id){sfx('tap');bnNew(bnShape(id),null)}
/* the piece is done: quality, money, bonus, shelf */
function bnFinish(){let q=0;for(let i=0;i<6;i++)q+=BNW_[i]*(BN.sc[i]||0);q=clamp(q,0,1);const b=bnS(),sh=BN.sh,col=BN.col||'clear',j=BN.job,st=bnStars(q),w=!j&&sh.id===b.w,miss=j&&q<(+j.min||0),old=(b.c[sh.id]||{})[col]||0;
 const m0=max(1,b.m.t>0?1+b.m.v:1),pay=miss?Math.round(bnPay(q,sh)*.4):bnPay(q,sh,w);S.money+=pay;earnAway(pay);b.e.push(Date.now());b.n++;
 /* the bonus: a better piece gives more and lasts longer; several in a row add up to +50 % */
 if(q>=.4){b.m.v=min(.5,(b.m.t>0?b.m.v:0)*.75+.05+.2*q*q);b.m.t=min(600,b.m.t*.5+120+120*q)}
 if(q>old&&q>=.4)(b.c[sh.id]||(b.c[sh.id]={}))[col]=Math.round(q*1000)/1000;if(w){b.w0=b.w;b.w=null}
 BN.res={q,st,pay,col,w,miss,rec:q>old&&q>=.4,first:!old&&q>=.4,took:0,t:BN.el};BN.view='show';BN.t=0;BN.fade=RM?0:1;bnBack('show');sfx(st>=2?'level':'ready');setTimeout(()=>{if(BN.on&&BN.res)sfx('coin')},350);buzz(st>=2?[14,40,14]:12);if(st>=2)bnSpark(BN.shw.x,BN.shw.y*.6,30,'#ffe28a',{v:200});
 try{kitEv('bench',{shape:sh.id,q:Math.round(q*100)})}catch(e){}try{save()}catch(e){}bnResUi()}
const BNGOOD=['The gather was just right','An even bubble with a good wall','It ran true on the pipe','The outline is crisp','The colour is even all round','Annealed without strain'],BNBAD=['Wind the glass on until the needle is in the green','Stop when the glass meets the faint outline','Turn on the beat, so no side has time to sag','Trace the whole edge until the line is green','Roll it all the way round in the powder','Wait for a dull, dark red before the lehr'];
function bnResUi(){const u=BN.ui,r=BN.res,s=BN.sc;u.r.className='on res t'+(BN.tier<2?0:BN.tier<3?2:3);let hi=0,lo=0;for(let i=1;i<6;i++){if(s[i]>s[hi])hi=i;if(s[i]<s[lo])lo=i}
 const word=r.miss?'Not good enough yet':r.q>=.95?'A masterpiece':r.st===3?'Splendid work':r.st===2?'A fine piece':r.st===1?'It will do':'One for the cullet bin',c=bnCol(r.col),nm=BN.sh.n+(r.col==='clear'?' in clear glass':' in '+c.n.toLowerCase()),m=bnMult(),J=BN.job;
 u.br.innerHTML='<div class="r1"><div><h2>'+word+'</h2><div class="qp">'+nm+' · '+Math.round(r.q*100)+'\u00a0%</div></div><div class="sr" aria-label="'+r.st+' of 3 stars">'+'★'.repeat(r.st)+'<u>'+'★'.repeat(3-r.st)+'</u></div></div><div class="bq">'+BNS.map((n,i)=>'<div class="'+(s[i]>=.75?'':s[i]>=.5?'m':'p')+'"><u><i style="height:'+Math.round(8+92*s[i])+'%"></i></u>'+bnVerb(i)+'</div>').join('')+'</div><p>'+(s[hi]>=.6?BNGOOD[hi]+'. ':'')+(s[lo]<.85?(s[hi]>=.6?'Next time: ':'')+BNBAD[lo].charAt(0).toLowerCase()+BNBAD[lo].slice(1)+'.':'')+(BN.flaw==='crack'?' It cooled too long and cracked.':BN.flaw==='dent'?' It was still soft and got marks.':'')+(r.miss?' This job needs '+Math.round(J.min*100)+' %.':'')+'</p><div class="pay"><span class="c">+'+kr(r.pay)+'</span>'+(m>1?'<span class="u">Sales +'+Math.round((m-1)*100)+' % · '+mmss(bnS().m.t*1000)+'</span>':'')+(r.w?'<span>Wanted piece</span>':'')+(r.first?'<span>New on the shelf</span>':r.rec?'<span>Your best yet</span>':'')+'</div><div class="bb">'+(J?r.miss?'<button class="bw" type="button" data-a="done">Leave it</button><button class="bg g" type="button" data-a="again">Try again</button>':'<button class="bg g" type="button" data-a="done">Deliver</button>':'<button class="bw" type="button" data-a="done">Done</button><button class="bg" type="button" data-a="again">Make another</button>')+'</div>'}
/* leave the result card; a job that was good enough is handed over once, after the bench has closed */
function bnTake(close){const r=BN.res,j=BN.job;if(!r)return;BN.res=null;BN.st=-1;const ok=j&&!r.miss&&!r.took;r.took=1;if(close||ok)bnClose();if(ok&&typeof j.done==='function')try{j.done(r.q)}catch(e){console.error(e)}}

/* ===== 9. open, close, every picture ===== */
const bnOn=()=>!!BN.on;
function bnOpen(job){if(BN.on||G.mode!=='play')return false;if(!document.head||!stage.appendChild)return false;hideInfo();try{if(menu.classList.contains('on'))openMenu(false);if(G.mapOn)openMap(false);if(OB.open)obOpen(false)}catch(e){}
 const keep=BN.st>=0&&!BN.res&&(job?BN.job&&BN.job.id===job.id:!BN.job);/* a piece that was left half made goes on */
 bnBuild();BN.on=1;BN.ui.r.classList.add('on');G.go=null;J.on=false;for(const k in keys)keys[k]=0;BN.kk={};BN.lt=0;BN.H=0;bnSize();sfx('tick',200);
 if(keep){if(job)BN.job=job;BN.p.on=0;BN.kp=0;bnUi()}else if(job){bnS();bnNew(bnShape(job.shape),job)}else bnChoose();try{BN.c.focus({preventScroll:true})}catch(e){}return true}
function bnClose(){if(!BN.on)return;if(BN.res&&BN.job&&!BN.res.miss&&!BN.res.took){bnTake(1);return}if(BN.res){BN.res=null;BN.st=-1}BN.on=0;BN.p.on=0;BN.kk={};BN.ui.r.className='';/* the big pictures are let go */for(const k in BN.bg){BN.bg[k].width=1;delete BN.bg[k]}BN.went=1;sfx('tick',100);try{cv.focus({preventScroll:true})}catch(e){}}
function bnSize(){const b=BN.ui.r.getBoundingClientRect(),W=Math.round(b.width)||cssW,H=Math.round(b.height)||cssH,d=min(2,dpr||1);if(W===BN.W&&H===BN.H&&d===BN.d&&BN.c.width===Math.round(W*d))return;const k0=BN.k;BN.W=W;BN.H=H;BN.d=d;BN.c.width=Math.round(W*d);BN.c.height=Math.round(H*d);const L=bnLay();
 if(BN.sh&&BN.st>=0){const sh=BN.sh;BN.k=sh.dc?min(L.mx*.5/sh.L,L.mr/sh.rm):min(L.mx/sh.L,L.mr/sh.rm);if(k0&&BN.lg)BN.lg*=k0/BN.k;BN.tx=null;if(BN.tip){BN.tip.x=W/2;BN.tip.y=bnPotY()-H*.13}if(BN.view==='lehr'||BN.view==='show'||BN.res){bnBack('lehr');bnBack('show')}}}
function bnFrame(){if(BN.man)return;/* tests step the bench themselves */const now=performance.now();let dt=BN.lt?min(.05,(now-BN.lt)/1000):0;BN.lt=now;if(G.modal)dt=0;bnStepT(dt);bnDraw()}
function bnStepT(dt){if(BN.st<0)return;BN.fT=(BN.fT||0)+dt;BN.t+=dt;if(!BN.res)BN.el+=dt;BN.fade=max(0,BN.fade-dt*3.2);if(BN.msgT>0){BN.msgT-=dt}
 for(let i=BN.pt.length-1;i>=0;i--){const p=BN.pt[i];p.l-=dt;if(p.l<=0){BN.pt.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}
 if(BN.res||!dt)return;BN.stage.upd(dt);if(BN.stamp){BN.stamp.t+=dt;if(BN.stamp.t>.8){BN.stamp=null;if(BN.st<5)bnGo(BN.st+1);else bnFinish();return}}bnBtn();bnHint()}
function bnDraw(){if(BN.st<0&&!BN.res)return;bnSize();const q=BN.q,W=BN.W,H=BN.H;if(!q)return;q.setTransform(BN.d,0,0,BN.d,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';if(BN.res)bnDrShow(q);else{BN.stage.draw(q);if(!BN.done)bnHand(q)}
 for(const p of BN.pt){const a=clamp(p.l/p.m*1.6,0,1);q.globalAlpha=a;q.fillStyle=p.c;if(p.st){const r=p.r*3.4*Math.sin(clamp(p.l/p.m,0,1)*PI);q.beginPath();for(let i=0;i<8;i++){const an=i*PI/4,rr2=i%2?r*.24:r;q.lineTo(p.x+Math.cos(an)*rr2,p.y+Math.sin(an)*rr2)}q.fill()}else{circ(p.x,p.y,p.r,q);q.fill()}}q.globalAlpha=1;
 if(BN.stamp){/* the mark for the step */const s=BN.stamp,u=RM?1:clamp(s.t/.16,0,1),y=BN.L.por?H*.68:H*.3,sc=RM?1:1.5-.5*ease(u),c=s.q>=.75?'#1f7a72':s.q>=.5?'#b8740c':'#b8402c';q.save();q.translate(W/2,y);q.scale(sc,sc);if(!RM)q.rotate(-.04);q.globalAlpha=u;q.font='800 25px '+FONT;const w=q.measureText(s.w).width+48;q.fillStyle='rgba(0,0,0,.35)';bnRR(q,-w/2+2,-25,w,56,18);q.fill();q.fillStyle='#fbf8ec';bnRR(q,-w/2,-28,w,56,18);q.fill();q.strokeStyle=c;q.lineWidth=3;bnRR(q,-w/2+4,-24,w-8,48,14);q.stroke();q.fillStyle=c;q.textAlign='center';q.textBaseline='middle';q.fillText(s.w,0,1);q.textBaseline='alphabetic';q.restore();q.globalAlpha=1}
 if(BN.fade>0){q.fillStyle='rgba(20,12,8,'+(BN.fade*.85).toFixed(3)+')';q.fillRect(0,0,W,H)}}
/* the first times a pale hand shows the movement */
function bnHand(q){if((bnS().h[BN.st]|0)>1||BN.p.on||BN.t<.5||BN.kk.go)return;const L=BN.L,W=BN.W,H=BN.H,t=RM?.5:(BN.t%2.2)/2.2,s=BN.st;let x,y,pr=1;if(s===0){if(BN.a>.9)return;x=W/2+Math.sin(t*TAU*2)*W*.13*(t>.25?1:0);y=lerp(bnPotY()-10,bnPotY()+80,min(1,t*4))}else if(s===1){if(bnTm()<.5&&BNST[1].g()<.95){x=L.gx;y=L.gy+14}else{if(BNST[1].g()>.8)return;x=L.x0+L.mx*.6;y=L.ay+L.mr+34;pr=t>.2?1:.4}}else if(s===2){return}
 else if(s===3){if(BN.cutm){x=BNST[3].end()+4;y=lerp(L.ay-60,L.ay+80,t)}else{const i=clamp(Math.round(t*(BNN-1)),0,BNN-1);x=L.x0+i/(BNN-1)*BN.sh.L*BN.k;y=L.ay+BN.Rt[i]*BN.k}}else if(s===4){if(!BN.col)return;x=L.x0+L.mx*.55;y=L.by+34+Math.sin(t*TAU)*34}else return;
 q.save();q.translate(x,y);q.globalAlpha=.9;if(pr>.5){q.strokeStyle='rgba(255,255,255,.75)';q.lineWidth=2.4;circ(0,0,RM?15:11+8*((BN.t*1.4)%1),q);q.stroke()}q.rotate(-.35);q.fillStyle='rgba(10,20,22,.35)';bnRR(q,-6,1,17,50,8);q.fill();q.fillStyle='#fffaf0';q.strokeStyle='#1f3236';q.lineWidth=1.8;q.beginPath();q.moveTo(-6,5);q.quadraticCurveTo(-6,-4,0,-4);q.quadraticCurveTo(6,-4,6,5);q.lineTo(6,22);q.quadraticCurveTo(13,20,20,24);q.quadraticCurveTo(26,27,25,36);q.lineTo(22,50);q.quadraticCurveTo(20,56,12,56);q.lineTo(1,56);q.quadraticCurveTo(-5,56,-9,49);q.lineTo(-17,36);q.quadraticCurveTo(-17,29,-10,31);q.lineTo(-6,35);q.closePath();q.fill();q.stroke();q.restore()}
{const D0=draw;draw=function(){if(BN.on){bnFrame();return}D0()}}/* the works goes on behind the bench, it is only not drawn */
{const F0=frameGap;frameGap=function(now){if(!BN.on)return F0(now);if(QSV.on||BN.st<0||BN.res||G.modal)return GAP30;return 1000/60-2}}

/* ===== 10. the workshop on the map ===== */
/* until the map has its own plot for it, the workshop stands here as long as no old furnace is stored on the same ground */
function bnZoneOn(){if(BN.force)return true;try{for(const u of MBK){const m=S.mb&&S.mb[u];if(m&&m.p==='mbp0')return false}}catch(e){}return G.mode!=='intro'||true}
{const W0=setWorldH;setWorldH=function(){W0();if(bnZoneOn()&&WH<WHM)WH=WHM}}
{const R0=rebuildSolids;rebuildSolids=function(){R0();if(bnZoneOn()){SOLIDS.push({x:600,y:1150,w:164,h:112},{x:790,y:1150,w:236,h:44},{x:612,y:1332,w:128,h:52},{x:786,y:1290,w:140,h:50});navDirty=true}}}
{const M0=drawMB;drawMB=function(){M0();bnDrawZone()}}
function bnTick(dt){const b=bnS();if(b.m.t>0){b.m.t=max(0,b.m.t-dt);if(!b.m.t){b.m.v=0;if(!BN.on)toast('The bench bonus has ended. Make a new piece')}}
 const at=bnZoneOn()&&!G.mars&&near(P,BNR.x,BNR.y,BNR.r);if(!at){BN.stand=0;if(!near(P,BNR.x,BNR.y,90))BN.went=0;if(!G.go)BN.rw=0;return}
 if(BN.on||P.moving||P.stack.length||G.modal||G.mapOn||G.crane||END.on||G.mode!=='play')return;BN.stand+=dt;if(BN.rw||!BN.went&&BN.stand>.6){BN.rw=0;BN.went=1;bnOpen(null)}}
{const D0=deskTap;deskTap=function(wx,wy){if(bnZoneOn()&&!G.mars&&!G.crane&&(hyp(wx-BNR.x,wy-BNR.y)<BNR.r+10||wx>BNZ.x0+30&&wx<BNZ.x1-20&&wy>BNZ.y0+10&&wy<BNR.y-50)){if(near(P,BNR.x,BNR.y,BNR.r)&&!P.stack.length){BN.went=1;bnOpen(null);return true}goTo(BNR.x,BNR.y);BN.rw=1;return true}return D0(wx,wy)}}
{const H0=hitInfo;hitInfo=function(wx,wy){if(!G.mars&&bnZoneOn()&&wx>BNZ.x0&&wx<BNZ.x1&&wy>BNZ.y0&&wy<BNZ.y1)return{type:'bn',key:'bn',x:BNR.x,y:BNR.y-120};return H0(wx,wy)}}
{const I0=infoFor;infoFor=function(h){if(h&&h.type==='bn'){const m=bnMult(),k=bnShelfK();return{t:'Glassblower\'s workshop',d:'Here glass is still made by hand: gathered on a pipe, blown, turned, shaped, coloured and cooled slowly in the lehr. A good piece pays well and lifts all sales prices for a few minutes.',n:(m>1?'Now +'+Math.round((m-1)*100)+' % on sales for '+mmss(bnS().m.t*1000)+' · ':'')+(k>1?'Shelf +'+dsep(((k-1)*100).toFixed(1))+' % · ':'')+'Step on the ring to work'}}return I0(h)}}
function bnDrawZone(){if(!bnZoneOn())return;const Z=BNZ,t=BNTIER[clamp(era(),0,12)],P_=BNP[t],fu=t>=3;if(Z.x1<VX0||Z.x0>VX1||Z.y1<VY0||Z.y0>VY1)return;
 const b=bnS();lkPut(lkCache('bnz'+t+':'+b.n,Z.x1-Z.x0+20,Z.y1-Z.y0+70,-Z.x0+10,-Z.y0+60,q=>bnZoneBody(q,t)),0,0);
 /* the fire is alive */const f=RM?1:.92+.06*Math.sin(T*7.3)*Math.sin(T*3.7),gx=676,gy=1222;g.fillStyle=bnRG(g,gx,gy+3,2,21,['#fffbe0','#ffd98a','#ff8f2c']);g.beginPath();g.ellipse(gx,gy,20,18,0,0,TAU);g.fill();irGlow(gx,gy,110*f,86*f,'#ff9a3c',.5);irGlow(gx+4,gy+72,120*f,52*f,'#ff8a30',.3);
 /* the glassblower turns a bubble over the bench */const bx=676,by=1396,tb=T;lkTall(by,null,()=>{const a=gPer('bench','r',1);a.moving=false;drawPerson(a,bx-18,by,RM?0:Math.abs(Math.sin(tb*1.6))*.8,0,t<2?'#6a5a4a':t<3?'#4a6f78':'#2f8a80',false);up(bx,()=>{const s=RM?1:1+.12*Math.sin(tb*1.6),x=bx+62,y=by-40;g.strokeStyle='#2c2825';g.lineWidth=4;g.beginPath();g.moveTo(bx-14,y-3);g.lineTo(x-10,y);g.stroke();g.strokeStyle='#a39c92';g.lineWidth=1.6;g.stroke();irGlow(x,y,34,30,'#ff9a3c',.5);g.fillStyle=bnRG(g,x-4,y-5,1,15*s,['#fffbe0','#ffc862','#f0701e']);g.beginPath();g.ellipse(x,y,14*s,11*s,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(x-5,y-5,3.4,1.8,-.4,0,TAU);g.fill()})});
 padRing(BNR.x,BNR.y,BNR.r-2,'BENCH',bnBadge()&&!RM?.25+.25*Math.sin(T*3):0,null,'#1f7a72')}
function bnZoneBody(q,t){const Z=BNZ,P_=BNP[t],W=Z.x1-Z.x0,H=Z.y1-Z.y0,fu=t>=3;
 /* floor: brick, oak, pale boards or a white studio floor */
 q.save();lkRR(q,Z.x0,Z.y0,W,H,fu?18:4);q.clip();if(t<1)bnBrick(q,Z.x0,Z.y0,W,H,12,['#6f4c3a','#7c5744','#644334','#87604a'],'#3a261c');else if(t<3){const c=t<2?['#8a6440','#7c5836','#936c47','#6f4e30']:['#d8b888','#cdab7a','#e0c396','#c6a270'];for(let j=0,y=Z.y0;y<Z.y1;y+=15,j++)for(let x=Z.x0-hsh(j)*90,i=0;x<Z.x1;x+=96,i++){q.fillStyle=c[floor(hsh(i*3+j*7)*4)];q.fillRect(x,y,95,14);q.fillStyle='rgba(255,250,230,.12)';q.fillRect(x,y,95,1.4)}}
 else{q.fillStyle=bnLG(q,Z.x0,Z.y0,Z.x1,Z.y1,['#f4f8f7','#dfe9e8','#cfdddc']);q.fillRect(Z.x0,Z.y0,W,H);q.strokeStyle='rgba(80,120,120,.16)';q.lineWidth=1.4;for(let x=Z.x0+61;x<Z.x1;x+=61){q.beginPath();q.moveTo(x,Z.y0);q.lineTo(x,Z.y1);q.stroke()}for(let y=Z.y0+58;y<Z.y1;y+=58){q.beginPath();q.moveTo(Z.x0,y);q.lineTo(Z.x1,y);q.stroke()}}
 q.fillStyle=bnRG(q,676,1290,30,330,['rgba(255,190,110,.3)','rgba(255,170,90,.06)',t<2?'rgba(10,5,2,.34)':'rgba(30,50,50,.12)']);q.fillRect(Z.x0,Z.y0,W,H);q.restore();
 /* a low wall round the back and the west side */const wc=t<1?'#7a4c36':t<2?'#a88a68':t<3?'#e6e0d0':'#f4f8f8';lkBox(q,Z.x0,Z.y0-2,W,10,26,wc,{r:2});lkBox(q,Z.x0,Z.y0+8,9,H-14,14,wc,{r:2});if(fu){q.fillStyle=t===3?'#36c5d8':'#2bbfae';q.fillRect(Z.x0+8,Z.y0+4,W-16,2)}
 const sh=(x,y,rx,ry)=>{q.fillStyle='rgba(12,8,6,.34)';bnEl(q,x,y,rx,ry);q.fill()};
 /* the glory hole furnace */sh(684,1264,98,22);if(t<1){lkBox(q,592,1196,168,62,46,'#8a5238',{r:5});lkDome(q,676,1196-10,72,58,'#96603f');lkCyl(q,728,1186,12,96,'#7a4a34',{bands:[[84,8,'#5c3626',2]]})}else if(t<3){lkBox(q,600,1206,152,50,18,t<2?'#5a6468':'#9aa8ad',{r:5});lkCyl(q,676,1236,54,52,t<2?'#66726f':'#b4c0c4',{bands:[[6,5,'#3f494d',1.5],[42,5,'#3f494d',1.5]]});lkPipe(q,[[738,1160,40],[738,1222,40],[700,1222,40]],7,t<2?'#8c5a34':'#d9a441',{legs:1})}else{lkBox(q,598,1200,156,58,52,'#f3f7f7',{r:14});lkCyl(q,735,1196,10,80,'#dfe9e9')}
 q.fillStyle=t<3?'#3a2418':'#9fb4b6';bnEl(q,676,1222,27,25);q.fill();if(fu){q.strokeStyle=t===3?'#36c5d8':'#2bbfae';q.lineWidth=2.4;bnEl(q,676,1222,29,27);q.stroke()}else{q.strokeStyle='rgba(255,220,170,.35)';q.lineWidth=1.6;q.beginPath();q.arc(676,1222,26,PI,PI*1.6);q.stroke()}
 /* shelves with the player's best pieces */sh(908,1200,124,12);lkBox(q,792,1160,232,26,60,t<3?P_.b[1]:'#eef4f4',{r:3});const c=b0(),n=8;function b0(){const o=[],cc=bnS().c;for(const s in cc)for(const k in cc[s])o.push([s,k,cc[s][k]]);return o.sort((a,b)=>b[2]-a[2])}
 for(let r=0;r<2;r++){const y=r?1178:1146;q.fillStyle=t<3?'rgba(30,16,8,.55)':'rgba(120,160,164,.35)';lkRR(q,798,y-29,220,27,2);q.fill();for(let i=0;i<n;i++){const a=c[r*n+i];if(!a)continue;const m=bnThumb(a[0],a[1],52,52);q.drawImage(m,801+i*27,y-29,27,27)}q.fillStyle=t<3?P_.b[0]:'#ffffff';q.fillRect(796,y-2,224,3.4);if(fu){q.fillStyle='#7ff0e2';q.fillRect(796,y+1.4,224,1)}}
 if(!c.length)for(let i=0;i<3;i++)q.drawImage(bnThumb(['bottle','float','demijohn'][i],['iron','copper','clear'][i],52,52),806+i*30,1149,27,27);
 /* the blower's bench with its two arms */sh(680,1388,76,12);const bc=t<3?P_.b[0]:'#f0f6f5';lkBox(q,616,1350,120,30,20,bc,{r:3});for(const x of[612,732])lkBox(q,x,1330,9,62,34,lkL(bc,-.1),{r:2});for(let i=0;i<3;i++)bnTool(q,640+i*18,1326,24,i,P_.m);
 /* the marver and the jars of powder */sh(858,1340,82,12);lkBox(q,790,1294,132,38,28,t<3?'#6b757a':'#dfe8ea',{r:3,top:t<3?'#b9c4c8':'#f7fbfb'});BN_COLS.slice(1).forEach((k,i)=>{lkCyl(q,802+i*21,1306,6.5,11,k.w,{top:lkL(k.w,.25)});q.fillStyle=bnC(k.g);bnEl(q,802+i*21,1300,2.6,1.6);q.fill()});
 /* a stand with pipes, a water tub */sh(1010,1420,26,8);lkCyl(q,1008,1412,17,24,t<3?'#6e4a2c':'#cfdfe0',{open:t<3?'#4f7f8c':'#9fe0e6',bands:t<3?[[4,3,'#3a3633',1],[17,3,'#3a3633',1]]:[]});lkBox(q,582,1450,18,46,30,t<3?P_.b[1]:'#e2ecec',{r:3});for(let i=0;i<4;i++){q.strokeStyle='#2c2825';q.lineWidth=3.6;q.beginPath();q.moveTo(591,1444+i*12);q.lineTo(600,1396+i*12);q.stroke();q.strokeStyle='#a09a90';q.lineWidth=1.4;q.stroke()}
 if(t===4){lkCyl(q,940,1400,14,16,'#ffffff');lkPipe(q,[[940,1400,16],[940,1400,60],[905,1370,72],[884,1352,44]],7,'#eef6f5')}}
/* ===== 11. a small opener over the order book, until the dock has its own button. The dock sets BN.dock=1 and this one goes away ===== */
let bnBt=null,bnBk='';
function bnOpener(){const ob=document.getElementById('obBtn'),on=!BN.dock&&!BN.on&&!G.mars&&(bnS().n>0||!!(ob&&ob.classList&&ob.classList.contains('on')));if(!bnBt){if(!on)return;const st=document.createElement('style');st.textContent='#bnBtn{position:absolute;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);height:44px;padding:0 11px 0 8px;border-radius:14px;border:1px solid rgba(255,255,255,.85);background:linear-gradient(170deg,#fffffc,#e9eee2);box-shadow:0 4px 14px rgba(8,14,14,.38),inset 0 1px 0 #fff;font:inherit;font-size:12.5px;font-weight:800;color:#1f3236;display:none;align-items:center;gap:6px;cursor:pointer}#bnBtn.on{display:flex}#bnBtn em{font-style:normal;background:#1f7a72;color:#fff;border-radius:9px;min-width:18px;height:18px;line-height:18px;font-size:11px;text-align:center;padding:0 4px;box-sizing:border-box}#bnBtn em:empty{display:none}#bnBtn:focus-visible{outline:3px solid #e3a33c;outline-offset:2px}#stage.intro #bnBtn,#stage.cine #bnBtn,#stage.onmars #bnBtn{opacity:0!important;pointer-events:none!important}@media (max-height:520px){#bnBtn{left:130px;bottom:calc(env(safe-area-inset-bottom,0px) + 48px)}}';document.head.appendChild(st);bnBt=document.createElement('button');bnBt.id='bnBtn';bnBt.type='button';bnBt.setAttribute('aria-label','The glassblowing bench');
  bnBt.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1b6a63" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 21.5 11 13"/><path d="M11 13c-1.800-4 .4-9 5-9.500 3.500-.3 5 2 4.500 5-.6 4.500-5.500 6.500-9.500 4.500z" fill="#ffd38a"/></svg><span>Bench</span><em></em>';bnBt.onclick=()=>bnOpen(null);stage.appendChild(bnBt)}
 const n=bnBadge(),k=on+'|'+n;if(k!==bnBk){bnBk=k;bnBt.classList.toggle('on',on);bnBt.querySelector('em').textContent=n||''}}
{const T0=bnTick;let tt=0;bnTick=function(dt){T0(dt);if((tt-=dt)<0){tt=.4;bnOpener();const z=bnZoneOn();if(z!==BN.zo){if(BN.zo!=null){/* an old plant has taken or left the plot */setWorldH();rebuildSolids();bakeFloor()}BN.zo=z}}}}
Object.assign(CTAPI,{bn:{BN,BN_SHAPES,BN_COLS,BNST,BNPAY,BNA,BNR,BNZ,bnOpen,bnClose,bnOn,bnBadge,bnMult,bnShelfK,bnPay,bnFresh,bnS,bnShape,bnStepT,bnDraw,bnPrim,bnTick,bnGo,bnNew,bnTm,bnProf,bnFinish,bnThumb,bnStand,bnTol}});
try{setWorldH();rebuildSolids();bakeFloor()}catch(e){}
