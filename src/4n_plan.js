/* ---------- THE WORKS PLAN: a site plan in ink and watercolour on cream paper. The halls lie where they stand (ZONES), on the same
   slope as the works; the paint is one picture baked per stage of the works, the ink is drawn as lines over it, and only what
   changes (flows, loads, red pencil, names) is drawn anew each second. Three views share it:
   - layout: the works with its road of glass; tap a hall to walk there
   - line:   output or money: brush strokes from hall to hall, as wide as what goes through
   - width:  bottlenecks: how full each hall is (a wash that rises over the roof), and a red pencil ring round what holds the works back
   Units are the works' own; plY puts them on the slope. ---------- */
const PLI='#2c3638',PLRED='#b23a26',PLS_="font-family=\"Georgia,'Times New Roman',serif\"",PLB_='font-family="Rubik, system-ui, sans-serif"';
const plY=(x,y)=>y+VSL*x,plR=v=>Math.round(v);
const PL={key:'',vb:null,ink:'',img:'',hit:'',labs:[],dyn:'',z:null};
/* which halls are open yards, and what stands on them / what roof they have */
const PLYARD={skrap:'heaps',salg1:'van',salg2:'van',utlast:'rail',yard2p:'frames',sup:'tanks',dri:'silos'};
const PLCOL={rjsup:'#b9a06a',rj:'#c98f62',skrap:'#7fa58d',sup:'#9db4b8',ovn:'#d9825a',lf:'#dba35e',blokk:'#8fb3a0',strang:'#86b0b8',salg1:'#c9b787',gjv:'#dba972',vv:'#8fabba',tc:'#9ebfc2',stel:'#b9aac6',nett:'#a9bd8e',salg2:'#c9b787',kob:'#c79fab',utlast:'#c9b787',
 bench:'#e0a552',yard2p:'#7fb0a4',cr:'#a7c3cc',endl:'#dcae88',qa:'#a4bfd0',byp:'#a3bd96',rob:'#bfaacb',dri:'#9cc0b2',esf:'#d99a72',moe:'#e0b765',pls:'#bda3cc',ew:'#92bccb',strip:'#8fc4c6',mag:'#9ccbb8'};
/* a hand-drawn line: every stretch wanders a little */
function plLine(p,o){o=o||{};const r=seeded(o.s||7),a=o.a==null?3.2:o.a,st=o.st||90;let d='';const q=o.c?p.concat([p[0]]):p;
 for(let i=0;i<q.length-1;i++){const[x0,y0]=q[i],[x1,y1]=q[i+1],L=hyp(x1-x0,y1-y0)||1,n=max(1,Math.round(L/st)),nx=-(y1-y0)/L,ny=(x1-x0)/L;
  if(!i)d='M'+plR(x0+(r()-.5)*a)+' '+plR(y0+(r()-.5)*a);
  for(let k=1;k<=n;k++){const t=k/n,m=(k-.5)/n,e=k===n?(r()-.5)*a:(r()-.5)*a*1.2,w=(r()-.5)*a*1.9;d+='Q'+plR(lerp(x0,x1,m)+nx*w)+' '+plR(lerp(y0,y1,m)+ny*w)+' '+plR(lerp(x0,x1,t)+nx*e)+' '+plR(lerp(y0,y1,t)+ny*e)}}
 return d}
const plInk=(d,w,o,x)=>'<path d="'+d+'" fill="none" stroke="'+(x||PLI)+'" stroke-width="'+(w||4)+'" stroke-opacity="'+(o||.85)+'" stroke-linecap="round" stroke-linejoin="round"/>';
/* the ground outline of a hall and its roof */
function plGeo(z){const i=10,x0=z.x0+i,x1=z.x1-i,y0=z.y0+i,y1=z.y1-i,H=PLYARD[z.id]||z.mbp?0:min(74,(z.y1-z.y0)*.16),q=(x,y,h)=>[x,plY(x,y)-(h||0)];return{x0,x1,y0,y1,H,q,g:[q(x0,y0),q(x1,y0),q(x1,y1),q(x0,y1)],r:[q(x0,y0,H),q(x1,y0,H),q(x1,y1,H),q(x0,y1,H)]}}
/* what a plot is now: built, next to be built, laid down, cleared */
function plState(z){if(zoneClr(z))return'clr';if(z.mbp||z.mbu&&mbOn(z.mbu)||z.rj&&rjClosed())return'old';return zoneBuilt(z)&&!(z.id==='endl'&&!lv('endless'))&&!(z.id==='rob'&&!lv('robot'))?'on':'plot'}
/* the name in the hand of the draughtsman: "Plate works", without the plate's own prefixes */
function plName(z){let t=(zonePlate0(z).t||'').split(' · ');const drop=[t_('TOMT'),t_('LAGT NED'),t_('NEDLAGT'),t_('RYDDET TOMT')];t=t.filter(s=>s&&drop.indexOf(s)<0);
 const s=(z.id==='ovn'||z.id==='rj'?t[t.length-1]:t[0]||t_(z.n))||'';return s.charAt(0)+s.slice(1).toLowerCase()}

/* ===== the paint ===== */
function plPaint(vb,zs,st){const K=min(1900/max(vb[2],vb[3]),.6),W=Math.round(vb[2]*K),H=Math.round(vb[3]*K),c=document.createElement('canvas'),c2=document.createElement('canvas');c.width=c2.width=W;c.height=c2.height=H;const g=c.getContext('2d'),o=c2.getContext('2d');if(!g||!o||!g.getImageData)return'';
 const r=seeded(41);g.setTransform(K,0,0,K,-vb[0]*K,-vb[1]*K);
 const poly=(p,j)=>{g.beginPath();p.forEach((q,i)=>{const x=q[0]+(r()-.5)*j,y=q[1]+(r()-.5)*j;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath()};
 /* a wash: three thin coats that do not quite meet, pigment gathered along the edge, and a few blooms */
 const wash=(p,col,a,n)=>{g.globalCompositeOperation='multiply';for(let i=0;i<3;i++){poly(p,16);g.fillStyle=rgba(col,a*(.3+.16*i));g.fill()}
  poly(p,5);g.strokeStyle=rgba(col,a*.55);g.lineWidth=9;g.lineJoin='round';g.stroke();g.save();poly(p,3);g.clip();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}
  for(let i=0;i<(n==null?5:n);i++){const x=lerp(x0,x1,r()),y=lerp(y0,y1,r()),R=(60+r()*150),lift=r()<.45,k=g.createRadialGradient(x,y,R*.1,x,y,R);g.globalCompositeOperation=lift?'screen':'multiply';if(lift){k.addColorStop(0,'rgba(255,250,235,.34)');k.addColorStop(1,'rgba(255,250,235,0)')}else{k.addColorStop(0,rgba(col,0));k.addColorStop(.82,rgba(col,a*.26));k.addColorStop(1,rgba(col,0))}g.fillStyle=k;g.fillRect(x-R,y-R,2*R,2*R)}g.restore();g.globalCompositeOperation='multiply'};
 const X0=vb[0]-100,X1=vb[0]+vb[2]+100,sx0=WXL+20,sx1=WW-20,Q=(x,y)=>[x,plY(x,y)];
 g.fillStyle='#fff';g.fillRect(X0,vb[1]-100,vb[2]+200,vb[3]+200);
 /* meadow, road, the works' ground, the river */
 for(let i=0;i<70;i++){const x=lerp(X0,X1,r()),y=lerp(vb[1],vb[1]+vb[3],r()),R=160+r()*320,k=g.createRadialGradient(x,y,0,x,y,R),c0=r()<.6?'#a9bd7c':r()<.5?'#c6c98a':'#8fae84';k.addColorStop(0,rgba(c0,.3));k.addColorStop(.75,rgba(c0,.2));k.addColorStop(1,rgba(c0,0));g.globalCompositeOperation='multiply';g.fillStyle=k;g.fillRect(x-R,y-R,2*R,2*R)}
 g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,253,244,.9)';poly([Q(sx0,0),Q(sx1,0),Q(sx1,WH),Q(sx0,WH)],8);g.fill();wash([Q(sx0,0),Q(sx1,0),Q(sx1,WH),Q(sx0,WH)],'#cdbf9a',.42,26);
 g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,252,243,.95)';poly([Q(X0,-150),Q(X1,-150),Q(X1,-60),Q(X0,-60)],4);g.fill();wash([Q(X0,-150),Q(X1,-150),Q(X1,-60),Q(X0,-60)],'#b5a78c',.4,8);
 {const w=[Q(QX,QY),Q(X1,QY),Q(X1,WH+3000),Q(QX,WH+3000)];g.globalCompositeOperation='source-over';g.fillStyle='#fdfaf0';poly(w,4);g.fill();wash(w,'#6fa3b4',.75,24);wash([Q(QX,QY),Q(QX+90,QY),Q(QX+70,WH+3000),Q(QX,WH+3000)],'#4f8799',.4,6)}
 /* shadows first, then the halls: north slope light, south slope and wall darker */
 for(const z of zs){const s=st[z.id],G=plGeo(z),y=PLYARD[z.id];if(s==='on'&&!y){const d=G.H*1.1;g.globalCompositeOperation='multiply';g.fillStyle='rgba(70,84,96,.26)';poly([G.q(G.x1,G.y0,G.H*.2),[G.g[1][0]+d,G.g[1][1]+d*.3],[G.g[2][0]+d,G.g[2][1]+d*.75],[G.g[3][0]+d*.6,G.g[3][1]+d*.6],G.g[3],G.g[2]],6);g.fill()}}
 for(const z of zs){const s=st[z.id],G=plGeo(z),col=PLCOL[z.id]||'#a9a291',y=PLYARD[z.id];
  if(s==='clr'){wash(G.g,'#8fb27a',.7,8);continue}if(s==='plot'){wash(G.g,'#cfc4a4',.25,2);continue}if(s==='old'){wash(G.g,'#8b8b88',.42,5);continue}
  g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,253,245,.92)';poly(G.r,2);g.fill();if(y){wash(G.g,col,.34,5);continue}
  poly([G.r[3],G.r[2],G.g[2],G.g[3]],1);g.fill();const m=(G.y0+G.y1)/2,a=G.q(G.x0,m,G.H*1.5),b=G.q(G.x1,m,G.H*1.5);poly([G.r[0],G.r[1],b,a],1);g.fill();
  wash([G.r[0],G.r[1],b,a],col,.42,4);wash([a,b,G.r[2],G.r[3]],col,.7,5);wash([G.r[3],G.r[2],G.g[2],G.g[3]],lkMixH(col,'#5b5a55',.45),.85,2)}
 /* the paint stops short of the paper's edge, unevenly */
 g.setTransform(1,0,0,1,0,0);const E=min(W,H)*.045;g.globalCompositeOperation='source-over';
 for(let i=0;i<460;i++){const t=i/460*2*(W+H);let x,y;if(t<W){x=t;y=0}else if(t<W+H){x=W;y=t-W}else if(t<2*W+H){x=t-W-H;y=H}else{x=0;y=t-2*W-H}const R=E*(.45+r()*1.1),k=g.createRadialGradient(x,y,R*.55,x,y,R);k.addColorStop(0,'rgba(255,255,255,1)');k.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=k;g.fillRect(x-R,y-R,2*R,2*R)}
 /* cream paper with its grain */
 const T_=document.createElement('canvas');T_.width=T_.height=128;const q=T_.getContext('2d'),im=q.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=236+r()*19;im.data[i]=im.data[i+1]=v;im.data[i+2]=v-3;im.data[i+3]=255}q.putImageData(im,0,0);
 o.fillStyle='#fbf3df';o.fillRect(0,0,W,H);for(let i=0;i<14;i++){const x=r()*W,y=r()*H,R=W*(.1+r()*.25),k=o.createRadialGradient(x,y,0,x,y,R);k.addColorStop(0,'rgba(196,160,96,.09)');k.addColorStop(1,'rgba(196,160,96,0)');o.fillStyle=k;o.fillRect(0,0,W,H)}
 o.globalCompositeOperation='multiply';o.drawImage(c,0,0);o.fillStyle=o.createPattern(T_,'repeat');o.fillRect(0,0,W,H);
 let u='';try{u=c2.toDataURL('image/jpeg',.88)}catch(e){}c.width=c2.width=1;return u}
function lkMixH(a,b,t){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')}

/* ===== the ink ===== */
function plTree(x,y,s,k){const d=plLine([[x-s,y-s*.5],[x-s*.55,y-s*1.5],[x+s*.35,y-s*1.7],[x+s,y-s*.8],[x+s*.5,y-s*.1],[x-s*.4,y-s*.1]],{c:1,a:s*.5,s:k,st:40});return'<path d="'+d+'" fill="#8fa76b" fill-opacity=".42" stroke="'+PLI+'" stroke-opacity=".6" stroke-width="3"/>'+plInk('M'+plR(x)+' '+plR(y)+'v'+plR(s*.55),3.4,.6)}
function plHall(z,s,k){const G=plGeo(z),q=G.q,y=PLYARD[z.id];let h='';
 if(s==='plot'||s==='clr'){h+='<path d="'+plLine(G.g,{c:1,s:k,a:5})+'" fill="none" stroke="'+PLI+'" stroke-opacity=".5" stroke-width="3.6" stroke-dasharray="26 18"/>';if(s==='clr')for(let i=0;i<4;i++){const x=lerp(G.x0+50,G.x1-50,hsh(k+i*3.1)),w=lerp(G.y0+80,G.y1-30,hsh(k+i*7.7));h+=plTree(x,plY(x,w),26,k+i)}return h}
 if(s==='old'){h+='<path d="'+plLine(G.g,{c:1,s:k,a:5})+'" fill="none" stroke="'+PLI+'" stroke-opacity=".5" stroke-width="4"/>';/* the old furnace, cold, struck through with a few hatches */for(let i=1;i<7;i++){const x=lerp(G.x0,G.x1,i/7);h+=plInk(plLine([q(x,G.y0+30),q(x-60,G.y1-30)],{s:k+i,a:6}),2.4,.22)}return h}
 if(y){/* a yard: a fence with posts, and what is kept there */h+=plInk(plLine(G.g,{c:1,s:k,a:4}),4,.7);for(let i=0;i<4;i++){const a=G.g[i],b=G.g[(i+1)%4],n=Math.round(hyp(b[0]-a[0],b[1]-a[1])/70);let d='';for(let j=0;j<n;j++){const x=lerp(a[0],b[0],j/n),w=lerp(a[1],b[1],j/n);d+='M'+plR(x)+' '+plR(w)+'v-17'}h+=plInk(d,3,.6)}
  h+=plThing(y,z,G,k);return h}
 const m=(G.y0+G.y1)/2,a=q(G.x0,m,G.H*1.5),b=q(G.x1,m,G.H*1.5),e=era();
 h+=plInk(plLine([G.g[3],G.g[2],G.r[2],G.r[3]],{c:1,s:k,a:3}),4.4,.9)+plInk(plLine([G.r[3],a,G.r[0],G.r[1],b,G.r[2]],{s:k+1,a:3}),4.4,.9)+plInk(plLine([a,b],{s:k+2,a:4}),3.6,.75)+plInk(plLine([G.r[0],G.r[1]],{s:k+5,a:7}),1.8,.4);
 /* the roof: slates and skylights in the old days, saw teeth, then glass */
 let d='';const w=G.x1-G.x0,t=e<3?0:e<8?1:2;if(t===0){const n=Math.round(w/46);for(let i=1;i<n;i++){if(hsh(k*3+i)<.35)continue;const x=G.x0+w*i/n,u=hsh(k+i*2.3)*.55;const p0=q(x,lerp(m,G.y1,u),lerp(G.H*1.5,G.H,u)),v=min(1,u+.18+hsh(i)*.2),p1=q(x,lerp(m,G.y1,v),lerp(G.H*1.5,G.H,v));d+='M'+plR(p0[0])+' '+plR(p0[1])+'L'+plR(p1[0])+' '+plR(p1[1])}}
 else{const n=max(2,Math.round(w/(t===1?96:62)));for(let i=1;i<n;i++){const x=G.x0+w*i/n;const p0=q(x,m,G.H*1.5),p1=q(x,G.y1,G.H),p2=q(x-(t===1?22:0),G.y0,G.H);d+='M'+plR(p1[0])+' '+plR(p1[1])+'L'+plR(p0[0])+' '+plR(p0[1])+'L'+plR(p2[0])+' '+plR(p2[1])}}
 h+=plInk(d,2.4,t?.3:.38);
 /* windows along the wall */d='';for(let x=G.x0+34;x<G.x1-40;x+=58){const p=q(x,G.y1),t0=G.H*.68,b0=G.H*.26,dy=VSL*26;d+='M'+plR(x)+' '+plR(p[1]-b0)+'v'+-plR(t0-b0)+'l26 '+plR(dy)+'v'+plR(t0-b0)}h+=plInk(d,2.6,.6);
 return h+plThing('roof',z,G,k)}
/* small things drawn upright: chimneys with their smoke, heaps, tanks, a van, a railway wagon, frames of glass */
function plStack(x,y,h,w,k,smoke){let s='<path d="M'+plR(x-w)+' '+plR(y)+'L'+plR(x-w*.7)+' '+plR(y-h)+'H'+plR(x+w*.7)+'L'+plR(x+w)+' '+plR(y)+'Z" fill="#c98a68" fill-opacity=".75" stroke="'+PLI+'" stroke-width="4" stroke-linejoin="round"/>'+plInk('M'+plR(x-w*.9)+' '+plR(y-h*.92)+'H'+plR(x+w*.9),4.4,.9)+plInk('M'+plR(x+w*.25)+' '+plR(y-h*.85)+'L'+plR(x+w*.45)+' '+plR(y-6),3,.4);
 if(smoke){const p=[[x,y-h-8],[x+22,y-h-46],[x+8,y-h-78],[x+58,y-h-104],[x+52,y-h-142],[x+118,y-h-158]];s+=plInk(plLine(p,{s:k,a:22,st:26}),3.4,.45)+plInk(plLine(p.map(q=>[q[0]+18,q[1]+8]),{s:k+3,a:26,st:30}),2.4,.3)}return s}
function plThing(y,z,G,k){let h='';const q=G.q,cx=(G.x0+G.x1)/2,cy=(G.y0+G.y1)/2,on=PLI;const P=(x,w)=>q(lerp(G.x0,G.x1,x),lerp(G.y0,G.y1,w));
 if(y==='roof'){const smoky={ovn:2,bench:1,rj:1,esf:1,moe:1,pls:1,lf:1,gjv:1}[z.id],e=era();if(!smoky||e>=8&&z.id!=='ovn')return'';const n=z.id==='ovn'&&e<6?2:1;for(let i=0;i<n;i++){const p=q(lerp(G.x0,G.x1,.8-.16*i),lerp(G.y0,cy,.5),G.H*1.2);h+=plStack(p[0],p[1],z.id==='ovn'?190-i*40:104,z.id==='ovn'?20:13,k+i*9,smoky>0&&e<11)}return h}
 if(y==='heaps'){const c=['#6fa28a','#b98a4c','#86b4bd','#5f8f6b'];[[.3,.2],[.68,.3],[.32,.78],[.72,.86]].forEach(([a,b],i)=>{const p=P(a,b),w=78-i*6;h+='<path d="'+plLine([[p[0]-w,p[1]+12],[p[0]-w*.45,p[1]-42],[p[0]+8,p[1]-62],[p[0]+w*.5,p[1]-34],[p[0]+w,p[1]+12]],{c:1,s:k+i,a:9,st:36})+'" fill="'+c[i]+'" fill-opacity=".5" stroke="'+on+'" stroke-width="3.4" stroke-opacity=".8"/>';let d='';for(let j=0;j<9;j++){const x=p[0]+(hsh(k+i*9+j)-.5)*w,v=p[1]-hsh(j*3+i)*34;d+='M'+plR(x)+' '+plR(v)+'l8 -7l6 9'}h+=plInk(d,2.2,.5)});return h}
 if(y==='tanks'||y==='silos'){[[.24,.62],[.5,.62],[.76,.62]].forEach(([a,b],i)=>{const p=P(a,b),w=y==='silos'?30:27,H=y==='silos'?120:88-i*12;h+='<path d="M'+plR(p[0]-w)+' '+plR(p[1])+'v'+-H+'q'+w+' -26 '+2*w+' 0v'+H+'q'+-w+' 16 '+-2*w+' 0z" fill="#dfe6df" fill-opacity=".85" stroke="'+on+'" stroke-width="4"/>'+plInk('M'+plR(p[0]+w*.45)+' '+plR(p[1]-H*.85)+'v'+plR(H*.75)+'M'+plR(p[0]+w*.7)+' '+plR(p[1]-H*.8)+'v'+plR(H*.65),2.4,.4)});return h}
 if(y==='van'||y==='rail'){const at=y==='rail'?[[.3,.42],[.5,.46]]:[[.5,.68]];if(y==='rail'){const a=P(0,.25),b=[WW,plY(WW,lerp(G.y0,G.y1,.25))];h+=plInk(plLine([a,b],{s:k,a:2}),3,.7)+plInk(plLine([[a[0],a[1]+18],[b[0],b[1]+18]],{s:k+1,a:2}),3,.7);let d='';for(let x=a[0]+10;x<WW;x+=30)d+='M'+plR(x)+' '+plR(a[1]+VSL*(x-a[0])-6)+'l-6 30';h+=plInk(d,2.6,.5)}
  at.forEach(([a,b],i)=>{const p=P(a,y==='rail'?.25:b),w=y==='rail'?74:66,u=x=>VSL*x,x=p[0],v=p[1];h+='<path d="M'+plR(x-w)+' '+plR(v-u(w)-10)+'v-46L'+plR(x+w)+' '+plR(v+u(w)-56)+'v46z" fill="'+(i?'#8a9aa0':'#c06a4c')+'" fill-opacity=".55" stroke="'+on+'" stroke-width="4" stroke-linejoin="round"/>';for(const o of[-.6,.6])h+='<circle cx="'+plR(x+w*o)+'" cy="'+plR(v+u(w*o)-4)+'" r="12" fill="#fbf3df" stroke="'+on+'" stroke-width="4"/>'});return h}
 if(y==='frames'){for(let i=0;i<4;i++){const p=P(.22+.19*i,.8),w=30,H=78;h+='<path d="M'+plR(p[0]-w)+' '+plR(p[1])+'l12 '+-H+'l'+2*w+' '+plR(VSL*2*w)+'l-12 '+H+'z" fill="#a9d3cd" fill-opacity=".6" stroke="'+on+'" stroke-width="3.6"/>'+plInk('M'+plR(p[0]-8)+' '+plR(p[1]-14)+'l26 -40',2.4,.5)}
  /* the derrick */const p=P(.5,.42);h+=plInk('M'+plR(p[0]-62)+' '+plR(p[1]+20)+'L'+plR(p[0])+' '+plR(p[1]-150)+'L'+plR(p[0]+58)+' '+plR(p[1]+34)+'M'+plR(p[0])+' '+plR(p[1]-150)+'L'+plR(p[0]+14)+' '+plR(p[1]+8)+'M'+plR(p[0]+2)+' '+plR(p[1]-148)+'v96m-10 0h20',4,.8);return h}
 return h}
/* everything that does not move: road, river, fence, halls from the back to the front, trees, compass, title */
function plInkAll(vb,zs,st){let h='';const Q=(x,y)=>[x,plY(x,y)],X0=vb[0]+70,X1=vb[0]+vb[2]-70,B=vb[1]+vb[3]-70,k0=era()*31+zs.length;
 const inV=(x,y)=>x>X0&&x<X1&&y>vb[1]+80&&y<B;
 const run=(y,s,w,o,a,b)=>{const p=[];for(let x=max(X0,a==null?X0:a);x<=min(X1,b==null?X1:b);x+=80){const v=plY(x,y);if(v>vb[1]+60&&v<B)p.push([x,v])}return p.length>1?plInk(plLine(p,{s,a:4}),w,o):''};
 h+=run(-150,3,3.6,.6)+run(-60,4,3.6,.6);{let d='';for(let x=X0+20;x<X1;x+=130){const v=plY(x,-105);if(v>vb[1]+60&&v<B)d+='M'+plR(x)+' '+plR(v)+'l52 '+plR(52*VSL)}h+=plInk(d,3,.4)}
 /* the fence round the works */const xw=max(WXL+20,X0),xe=min(WW-20,X1);h+=run(0,5,3.4,.55,xw,xe);if(WXL+20>X0)h+=plInk(plLine([Q(xw,0),Q(xw,min(WH,B-VSL*xw))],{s:6,a:5}),3.4,.55);
 {const yb=WH;h+=run(yb,8,3.4,.55,xw,min(xe,QX))}
 /* quay and river: a firm edge, waves, a boat */if(QX<X1){const a=Q(QX,QY),yb=min(B,plY(QX,WH+900));if(a[1]<B){h+=run(QY,9,6,.85,QX,X1)+plInk(plLine([a,[QX,yb]],{s:10,a:6}),6,.85);let d='';for(let i=0;i<46;i++){const x=lerp(QX+60,X1-50,hsh(i*3.3)),v=lerp(plY(x,QY)+90,B-20,hsh(i*7.1+2));if(v<plY(x,QY)+70||v>B-10)continue;d+='M'+plR(x-34)+' '+plR(v)+'q17 -13 34 0t34 0'}h+=plInk(d,3,.42,'#2f6476');
  const bx=lerp(QX,X1,.55),by=plY(bx,QY)+210;if(B_('kai')&&by<B-60)h+='<path d="M'+plR(bx-150)+' '+plR(by-20)+'l40 62h200l54 -62z" fill="#a5573c" fill-opacity=".6" stroke="'+PLI+'" stroke-width="5" stroke-linejoin="round"/>'+plInk('M'+plR(bx-60)+' '+plR(by-20)+'v-60h80v60m-54 -60v-44h24v44',4.4,.85)}}
 /* trees and a few houses outside the fence */
 {const r=seeded(97),T=[];for(let i=0;i<150;i++){const x=lerp(X0,X1,r()),v=lerp(vb[1]+90,B,r()),y=v-VSL*x,s=22+r()*18;if(x>WXL-20&&x<WW+20&&y>-210&&y<WH+30||x>QX-60&&y>QY-60||y>-190&&y<-20)continue;T.push([x,v,s,i])}
  T.sort((a,b)=>a[1]-b[1]);for(const[x,v,s,i]of T){if(i%6===0){const w=40;h+='<path d="M'+plR(x-w)+' '+plR(v)+'v-34l'+w+' -36l'+w+' 36v34z" fill="#c98a68" fill-opacity=".45" stroke="'+PLI+'" stroke-width="3.4" stroke-opacity=".75" stroke-linejoin="round"/>'+plInk('M'+plR(x-w-6)+' '+plR(v-32)+'l'+(w+6)+' -42l'+(w+6)+' 42M'+plR(x-8)+' '+plR(v)+'v-20h14v20',3.2,.7)}else h+=plTree(x,v,s,i)}}
 const L=zs.slice().sort((a,b)=>a.y0+VSL*a.x0-b.y0-VSL*b.x0);L.forEach((z,i)=>{h+=plHall(z,st[z.id],k0+i*13)});
 return h}
/* the corner of the sheet: title, a compass, the scale */
function plTitle(vb){const s=min(vb[2],vb[3])/1000,yr=typeof E_().y==='string'?E_().y:'',x=vb[0]+vb[2]-64*s-10,y=vb[1]+vb[3]-64*s;let h='';
 const r=54*s,cx=x-r*.4,cy=y-r;h+='<g fill="none" stroke="'+PLI+'" stroke-width="'+3.4*s+'" stroke-opacity=".8"><circle cx="'+cx+'" cy="'+cy+'" r="'+r*.62+'"/><path d="M'+cx+' '+(cy-r)+'l'+r*.2+' '+r+'l'+-r*.2+' '+r*.8+'l'+-r*.2+' '+-r*.8+'z" fill="#fbf3df"/><path d="M'+cx+' '+(cy-r)+'l'+r*.2+' '+r+'h'+-r*.2+'z" fill="'+PLI+'" stroke="none"/></g><text x="'+cx+'" y="'+(cy-r*1.12)+'" text-anchor="middle" font-size="'+28*s+'" font-style="italic" fill="'+PLI+'" '+PLS_+'>N</text>';
 return h}

/* ===== build the sheet when the works has changed ===== */
function plSheet(){const zs=ZONES.filter(z=>{try{return zoneShown(z)}catch(e){return false}}),st={};for(const z of zs)st[z.id]=plState(z);
 /* the sheet has the shape of the window, so the land goes on to its edge */let asp=1;try{const sc=$('mapScroll');asp=clamp(sc.clientWidth/max(1,sc.clientHeight),.5,2)}catch(e){}asp=Math.round(asp*8)/8||1;
 const key=era()+'|'+asp+'|'+WXL+'|'+WH+'|'+(B_('kai')?1:0)+zs.map(z=>z.id+st[z.id]).join();if(key===PL.key)return false;PL.key=key;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const z of zs){x0=min(x0,z.x0);x1=max(x1,z.x1);y0=min(y0,plY(z.x0,z.y0));y1=max(y1,plY(z.x1,z.y1))}
 const vb=[x0-210,y0-330,x1-x0+420,y1-y0+520];{const w=vb[3]*asp,h=vb[2]/asp;if(w>vb[2]){vb[0]-=(w-vb[2])/2;vb[2]=w}else{vb[1]-=(h-vb[3])*.35;vb[3]=h}}vb.forEach((v,i)=>{vb[i]=Math.round(v)});PL.vb=vb;PL.zs=zs;PL.st=st;
 let img='';try{img=plPaint(vb,zs,st)}catch(e){}
 PL.ink='<g id="plBase" pointer-events="none">'+(img?'<image href="'+img+'" x="'+vb[0]+'" y="'+vb[1]+'" width="'+vb[2]+'" height="'+vb[3]+'" preserveAspectRatio="none"/>':'<rect x="'+vb[0]+'" y="'+vb[1]+'" width="'+vb[2]+'" height="'+vb[3]+'" fill="#fbf3df"/>')+plInkAll(vb,zs,st)+plTitle(vb)+'</g>';
 PL.hit='<g id="plHit">'+zs.map(z=>{const G=plGeo(z),p=[G.r[0],G.r[1],G.r[2],G.g[2],G.g[3],G.r[3]],id=MVZ[z.id];return'<path class="node" data-z="'+z.id+'"'+(id?' data-id="'+id+'"':'')+' tabindex="0" role="button" aria-label="'+plName(z)+'" d="M'+p.map(q=>plR(q[0])+' '+plR(q[1])).join('L')+'Z" fill="#fff" fill-opacity="0"/>'}).join('')+'</g>';
 return true}

/* ===== what changes ===== */
const plMid=(z,dy)=>{const G=plGeo(z),x=(z.x0+z.x1)/2;return[x,plY(x,lerp(G.y0,G.y1,PLYARD[z.id]&&PLYARD[z.id]!=='heaps'?.34:.5))-G.H*1.2+(dy||0)]};
/* a stroke of the brush: wider in the middle, with a dry edge */
function plBrush(p,w,col,o){const d=plLine(p,{s:o.s||5,a:min(14,w*.35),st:150});return'<path d="'+d+'" fill="none" stroke="#fdf8ea" stroke-opacity=".75" stroke-width="'+(w+12)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-opacity=".62" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-opacity=".5" stroke-width="'+w*.55+'" stroke-linecap="round" stroke-linejoin="round"/>'
 +(o.f?'<path class="plflow" d="'+d+'" fill="none" stroke="#fffdf4" stroke-opacity=".95" stroke-width="'+max(5,w*.22)+'" stroke-dasharray="4 56" stroke-linecap="round"/>':'')}
/* where glass is sold just now: the hall that stands for "Sale" */
function plSale(){let f=null;try{f=feedTo()}catch(e){}return f==='mag'&&B_('mag')?ZN.mag:(f==='tog'||f==='kai')&&B_('tog')?ZN.utlast:B_('stel')&&f!=='bil1'?ZN.salg2:ZN.salg1}
/* the red pencil: a ring gone round twice */
function plRing(z,k){const G=plGeo(z),[x,y]=[(G.r[0][0]+G.r[2][0])/2,(G.r[0][1]+G.g[2][1])/2],rx=(z.x1-z.x0)*.58,ry=(G.y1-G.y0+G.H)*.6,p=[];for(let i=0;i<=15;i++){const a=-2.2+i/14*TAU*1.04,s=1+.02*Math.sin(i*2.1);p.push([x+Math.cos(a)*rx*s,y+Math.sin(a)*ry*s+Math.cos(a)*rx*VSL])}const q=p.map(([u,v],i)=>[x+(u-x)*1.035+(i%3)*4,y+(v-y)*1.03-(i%2)*7]);
 return plInk(plLine(p,{s:k,a:9,st:500}),13,.75,PLRED)+plInk(plLine(q,{s:k+4,a:12,st:500}),8,.5,PLRED)}
function plDyn(v,ns){const by={};for(const n of ns)by[n.id]=n;let h='';const st=PL.st,zs=PL.zs,L=PL.labs=[];
 const zst=z=>{const id=MVZ[z.id];let n=null;/* a hall that holds several stations (the supplies, the mixing side) shows the one that is worst off */for(const m of ns)if((MZ[m.id]||m.id)===z.id&&(!n||m.bad&&!n.bad||m.amb&&!n.bad&&!n.amb))n=m;if(z.id==='salg1'||z.id==='salg2'||z.id==='utlast'||z.id==='mag')n=null;else if(!n&&id)n=by[id]||null;let s=null;if(!n)try{s=status(z.id)}catch(e){}
  return{n,bad:n?n.bad:!!(s&&s.lv===2),amb:n?n.amb:!!(s&&s.lv===1),u:n?n.u:null,t:n&&n.st?n.st.t:s?s.t:''}};
 const sale=plSale(),inc=rate('v:salg');
 if(v==='layout'){/* the road of glass, as it is laid in the works */try{flowSync();for(const f of FLOW.paths){const p=f.p.map(q=>[q[0],plY(q[0],q[1])]);h+=plBrush(p,f.m?20:11,f.m?'#d9822b':'#a8895a',{f:f.m&&!RM,s:3})}}catch(e){}}
 if(v==='line'){const money=MMODE==='money',zOf=id=>id==='salg'?sale:ZN[MZ[id]||id];let i=0;const ed=[];
  for(const e of MEDG){const A=zOf(e[0]),B=zOf(e[1]);if(!A||!B||A===B||!by[e[0]]||!by[e[1]]||!by[e[0]].built||!st[A.id]||!st[B.id])continue;const v_=edgeV(e);if(v_<.005)continue;const val=e[1]==='salg'?rate('v:'+e[0]):v_*VALT(e[2]);ed.push([A,B,money?14+min(86,Math.log10(1+val)*7.4):14+min(80,Math.sqrt(v_)*7),money?'#c08a1e':PCOL[e[2]]||'#7d8590'])}
  ed.sort((a,b)=>b[2]-a[2]);for(const[A,B,w,c]of ed){const a=plMid(A,60),b=plMid(B,60),d=hyp(b[0]-a[0],b[1]-a[1]),k=min(150,d*.16)*(i%2?1:-1),mx=(a[0]+b[0])/2-(b[1]-a[1])/d*k,my=(a[1]+b[1])/2+(b[0]-a[0])/d*k,p=[];for(let j=0;j<=8;j++){const t=j/8,u=1-t;p.push([u*u*a[0]+2*u*t*mx+t*t*b[0],u*u*a[1]+2*u*t*my+t*t*b[1]])}
   h+=plBrush(p,w,plInkCol(c),{f:!RM,s:11+i});/* the arrow's head */const q=p[7],an=Math.atan2(b[1]-q[1],b[0]-q[0]),s=w*.55+26,P_=(r,f)=>plR(b[0]+Math.cos(an+f)*r)+' '+plR(b[1]+Math.sin(an+f)*r);h+='<path d="M'+P_(s*.9,0)+'L'+P_(s,2.3)+'L'+P_(s*.4,PI)+'L'+P_(s,-2.3)+'Z" fill="'+plInkCol(c)+'" fill-opacity=".85" stroke="#fdf8ea" stroke-width="6" stroke-linejoin="round"/>';i++}}
 let k=0;for(const z of zs){k++;const s=zst(z),on=st[z.id]==='on',G=plGeo(z),sel=PL.z===z.id&&v!=='layout';let sub='',col='#4d5f60',pr=on?3:1;
  if(v==='width'&&on&&s.u!=null){/* the wash rises over the roof with the load */const c=s.bad?'#c2452d':s.amb?'#d99a2b':'#3f9068',y=lerp(G.y1,G.y0,clamp(s.u,.03,1)),q=G.q,p=[q(G.x0,G.y1,G.H),q(G.x1,G.y1,G.H),q(G.x1,y,G.H),q((G.x0+G.x1)/2,y-14,G.H),q(G.x0,y,G.H)];h+='<path class="plmul" d="'+plLine(p,{c:1,s:k,a:5})+'" fill="'+c+'" fill-opacity=".5" stroke="'+c+'" stroke-opacity=".7" stroke-width="7"/>'}
  if(sel)h+='<path d="'+plLine([G.r[0],G.r[1],G.r[2],G.g[2],G.g[3],G.r[3]],{c:1,s:k,a:3})+'" fill="none" stroke="#1f7a72" stroke-width="13" stroke-opacity=".9" stroke-linejoin="round"/>';
  if(on&&s.bad){h+=plRing(z,k);pr=6}else if(on&&s.amb)pr=5;if(sel)pr=7;
  if(st[z.id]==='plot'){const nb=nextBuild();if(nb&&(ZN[nb.z]===z)){sub=kr(nb.cost);pr=4}else sub=''}
  else if(on){if(v==='line'){if(z===sale){sub=kr(inc,'/min');col='#8a5a08';pr=6}else if(s.n&&s.n.id!=='salg'){if(MMODE==='money'){const w=nodeVA(s.n.id);if(w.vin>.5||w.vout>.5){sub=(w.va>=0?'+':'')+kr(w.va,'/min');col=w.va>=0?'#2b6e4b':PLRED;pr=5}}else if(s.n.outR>.005){sub=tf(s.n.outR)+' t/min';pr=5}}}
   else if(v==='width'){if(s.bad){sub=t_('Flaskehals');col=PLRED}else if(s.amb){sub=t_('venter');col='#8a5a08'}else if(s.u!=null)sub=mvPct(s.u)}
   else if(s.bad){sub=t_('Flaskehals');col=PLRED}}
  if(st[z.id]==='clr'&&z.id==='rjsup')continue;/* (the meadow beside it carries the name) */
  const m=plMid(z);L.push({x:m[0],y:m[1],w:z.x1-z.x0,t:plName(z),sub,col,pr:pr+(z.id==='ovn'?.5:0),dim:!on,z:z.id})}
 /* you are here: a little figure in ink */{const x=P.x,y=plY(P.x,P.y);PL.me=[x,y]}
 PL.dyn=h}
/* the bright colours of the products as paint */
const plInkCol=c=>lkMixH(c,'#8a5a30',.24);
/* names and numbers keep their size on the glass of the phone: laid out again when the zoom changes. The most important first;
   a name that would lie on another one waits until there is room (zoom in) */
function plLabels(){const g=document.getElementById('plLab');if(!g||!PL.vb)return;const k=mapK(),B=[],F=k<.12?11:12.5,L=PL.labs.slice().sort((a,b)=>b.pr-a.pr||b.w-a.w);let h='';const me=PL.me;
 if(me){const s=1/k;B.push([me[0]-13*s,me[1]-40*s,26*s,42*s])}
 for(const l of L){const fs=(l.dim?F-1.5:F)/k,wd=l.t.split(' '),mx=max(l.w*.98,70/k),cw=fs*.56;let ln=[''];for(const w of wd){const c=ln[ln.length-1];if(c&&(c.length+1+w.length)*cw>mx)ln.push(w);else ln[ln.length-1]=c?c+' '+w:w}if(ln.length>3)ln=[ln[0],ln.slice(1).join(' ')];
  const sf=(F-.5)/k,W=max(...ln.map(t=>t.length*cw),l.sub.length*sf*.58),H=ln.length*fs*1.08+(l.sub?sf*1.15:0);let ok=null;for(const dy of[0,-.55,.55,.9,-.9]){const b=[l.x-W/2,l.y-H/2+dy*H,W,H];if(!B.some(q=>b[0]<q[0]+q[2]&&q[0]<b[0]+W&&b[1]<q[1]+q[3]&&q[1]<b[1]+H)){ok=b;break}}
  if(!ok)continue;if(l.dim&&W>l.w*1.25)continue;B.push(ok);let y=ok[1]+fs*.86;h+='<g text-anchor="middle" stroke="#fdf6e4" stroke-opacity=".92" stroke-width="'+(3.6/k).toFixed(1)+'" stroke-linejoin="round" paint-order="stroke">';
  for(const t of ln){h+='<text x="'+plR(l.x)+'" y="'+plR(y)+'" font-size="'+fs.toFixed(1)+'" font-style="italic" font-weight="'+(l.dim?400:700)+'" fill="'+(l.dim?'#6d7672':PLI)+'" '+PLS_+'>'+t+'</text>';y+=fs*1.08}
  if(l.sub)h+='<text x="'+plR(l.x)+'" y="'+plR(y+sf*.06)+'" font-size="'+sf.toFixed(1)+'" font-weight="700" fill="'+l.col+'" '+PLB_+'>'+l.sub+'</text>';h+='</g>'}
 if(me){const s=1/k;h+='<g transform="translate('+plR(me[0])+' '+plR(me[1])+') scale('+s.toFixed(2)+')" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="0" cy="1" rx="9" ry="3.6" fill="#2c3638" fill-opacity=".3"/><path d="M-6 -1L-5 -15Q0 -20 5 -15L6 -1Z" fill="#e39a2c" stroke="'+PLI+'" stroke-width="1.8"/><circle cx="0" cy="-22" r="5.6" fill="#f6dcc0" stroke="'+PLI+'" stroke-width="1.8"/><path d="M-6.6 -24.5Q0 -32 6.6 -24.5Z" fill="'+PLI+'"/><text x="0" y="-33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8a4b08" stroke="#fdf6e4" stroke-width="3.4" paint-order="stroke" '+PLB_+'>'+t_('DEG')+'</text></g>'}
 g.innerHTML=h}
/* the sheet on the screen; the paint and the ink stay while only the changing layer is written */
function plRender(v,ns){const sv=$('mapSvg'),nw=plSheet();plDyn(v,ns);let d=document.getElementById('plDyn');
 if(nw||!d||!d.parentNode||PL.on!==PL.key){PL.on=PL.key;sv.setAttribute('viewBox',PL.vb.join(' '));sv.innerHTML=PL.ink+'<g id="plDyn" pointer-events="none"></g>'+PL.hit+'<g id="plLab" pointer-events="none"></g>';d=document.getElementById('plDyn');G.mvFit=1}
 if(d)d.innerHTML=PL.dyn;
 if(G.mvFit){G.mvFit=0;plOpen(v,ns)}plLabels()}
/* how the sheet is first shown: all of it when it is small, else near enough to read, over the player (or over the bottleneck) */
function plOpen(v,ns){const sc=$('mapScroll');MZ_=1;mapZoom(1,null,true);const k=mapK(),want=max(k,.135);mapZoom(want/k,null,true);let c=PL.me;if(v==='width'){const b=ns.find(n=>n.bad),z=b&&ZN[MZ[b.id]||b.id];if(z)c=plMid(z)}
 const K=mapK();sc.scrollLeft=(c[0]-PL.vb[0])*K-sc.clientWidth/2;sc.scrollTop=(c[1]-PL.vb[1])*K-sc.clientHeight/2}
/* the colours of the strokes that are on the sheet now */
function plLegend(){if(MMODE==='money')return'';const s=new Set();for(const e of MEDG)if(edgeV(e)>=.005&&mBuilt(e[0]))s.add(e[2]);return[...s].slice(0,8).map(p=>'<span class="plk"><i style="background:'+plInkCol(PCOL[p]||'#7d8590')+'"></i>'+t_(PNAME[p])+'</span>').join('')}
/* tap a hall: on the plan you walk there; in the other views it is picked out, and its card has the button */
function plPick(z){if(!z)return;PL.z=z.id;MSEL=z.id==='utlast'||z.id==='salg1'||z.id==='salg2'?'salg':MVZ[z.id]||'';if(mvView()==='layout'){plGo(z);return}G.mvPick=1;renderMap()}
function plGo(z){openMap(false);if(z){mvGoZone(z);sfx('tick',300)}}
