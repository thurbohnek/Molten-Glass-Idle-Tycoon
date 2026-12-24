/* ================= 5p_people – the men of the glassworks, what they carry and the carts they push =================
   Tall, slim figures seen from the front and a little from above, light from the left. One drawing for all eras:
   0–2 collarless shirts, waistcoats and leather aprons, 3–4 overalls, 5–8 blue heat clothes and white coats, 9–14 pale work clothes.
   The colour of a man's job is always on him: neck cloth, cap, helmet or shoulders. The player is the manager, always in a jacket.
   Trunk, head and leg are baked at 3× (ppS: the key holds everything that changes the look); arms are drawn live. Feet stand at 0,0. */
const PPC=new Map();
function ppS(key,w,h,ax,ay,fn){let c=PPC.get(key);if(c)return c;const e=document.createElement('canvas');e.width=w*3;e.height=h*3;const q=e.getContext('2d');c={e,w,h,ax,ay};if(q){q.scale(3,3);q.translate(ax,ay);fn(q)}if(PPC.size>520)PPC.delete(PPC.keys().next().value);PPC.set(key,c);return c}
const ppE=(q,x,y,a,b,c,r)=>{q.fillStyle=c;q.beginPath();q.ellipse(x,y,a,b,r||0,0,TAU);q.fill()},ppR=(q,x,y,w,h,r,c)=>{q.fillStyle=c;lkRR(q,x,y,w,h,r);q.fill()};
const ppP=(q,c,...p)=>{q.fillStyle=c;q.beginPath();for(let i=0;i<p.length;i+=2)i?q.lineTo(p[i],p[i+1]):q.moveTo(p[i],p[i+1]);q.closePath();q.fill()};
/* light over everything painted so far: bright on the left, a soft shade on the right and at the bottom */
function ppShade(q,x0,x1,y0,y1,k){k=k||1;q.save();q.globalCompositeOperation='source-atop';let u=q.createLinearGradient(x0,0,x1,0);u.addColorStop(0,`rgba(255,248,226,${.12*k})`);u.addColorStop(.2,`rgba(255,248,226,${.42*k})`);u.addColorStop(.46,'rgba(255,248,226,0)');u.addColorStop(.62,'rgba(24,16,34,0)');u.addColorStop(1,`rgba(24,16,34,${.44*k})`);q.fillStyle=u;q.fillRect(x0-6,y0-6,x1-x0+12,y1-y0+12);
 u=q.createLinearGradient(0,y0,0,y1);u.addColorStop(.6,'rgba(24,16,34,0)');u.addColorStop(1,`rgba(24,16,34,${.26*k})`);q.fillStyle=u;q.fillRect(x0-6,y0-6,x1-x0+12,y1-y0+12);q.restore()}

/* ---- what a man wears ---- */
const wgHot=a=>a===TAPPER||a.r==='ovn'||a.r==='rj'||a.r==='skrap';
const wgClean=a=>{if(era()<7||a===P||a.boss)return false;for(const id of['endl','rob']){const z=ZN[id];if(z&&zoneBuilt(z)&&a.x>z.x0&&a.x<z.x1&&a.y>z.y0&&a.y<z.y1)return true}return false};
const PPHAIR=['#3a2a20','#5a4230','#8a6438','#9a948a','#201a18'];
function ppWear(a,vest){const e=era(),t=e<=2||tbAs0>0?0:e<=4?1:e<=8?2:3,L=personLook(a),k=(L.k|0)+(a.gi|0),m=a===P,b=!m&&!!a.boss,W={t,k,m,b,r:m?'m':b?'b':'w',col:lkL(vest,0),skin:lkL(L.skin,0),hair:m?PPHAIR[0]:PPHAIR[(k*3)%5],shoe:'#2a211c',glove:0,roll:0,len:2,hat:'',face:0};
 if(!m&&!b&&wgClean(a))return Object.assign(W,{r:'c',top:'#eef4f6',trou:'#dfe8eb',shoe:'#c4d0d5',glove:'#7fbdd2',len:3,hat:'hood'});
 if(t===0){W.face=m?1:k%3;/* 0 shaven, 1 moustache, 2 beard */
  if(m)Object.assign(W,{top:'#34404e',trou:'#5a5a62',len:7,tie:'#8c342c',vst:'#8a6f42',hat:'bowler',hc:'#23252b'});
  else if(b)Object.assign(W,{top:'#7a5d3e',trou:'#4a4038',len:6,tie:'#3c4d3a',vst:'#5a4a36',hat:'bowler',hc:'#5a4631'});
  else Object.assign(W,{top:['#ece2cb','#dcd6c6','#d6c9ab','#c9d2d6'][k%4],trou:['#5c5044','#4a4a4e','#6a5a44'][(k>>1)%3],vst:['#5d5142','#4c5a50','#6e543c'][k%3],apron:k%2?0:e===0?'#8f6a42':'#7a5230',roll:1,hat:k%5===3?'':'flat',hc:['#7d7060','#57504a','#8c6e48'][k%3]})}
 else if(t===1){if(m)Object.assign(W,{top:'#40537a',trou:'#33425f',len:4,tie:'#b23a2e',hat:'trilby',hc:'#a38a62'});
  else if(b)Object.assign(W,{top:'#b09a6c',trou:'#565049',len:8,tie:'#2f5a50',hat:'soft',hc:'#7d7258'});
  else Object.assign(W,{top:['#efe7d2','#d5dcdb','#e4d6b8'][k%3],bib:['#4a7093','#5a6f60','#6d6a72'][(k>>1)%3],roll:1,hat:k%4===3?'':'soft',hc:W.col}),W.trou=W.bib}
 else if(t===2){if(m)Object.assign(W,{top:'#2f4a72',trou:'#28374f',len:4,tie:e<=6?'#d0803a':0});
  else if(b)Object.assign(W,{top:'#f0f0ea',trou:'#4a5461',len:9,tie:e<=6?'#3a7a90':0,coat:1});
  else if(wgHot(a))Object.assign(W,{top:'#4f82b4',trou:'#3f6690',len:4,glove:'#d9a858',hat:'visor',hc:W.col,hot:1});
  else Object.assign(W,{top:k%4===2?'#7ba0bf':'#eef1ec',trou:'#66747e',len:k%3===1?7:3,coat:k%3===1,hat:k%3===0?'':'ccap',hc:'#f2f3ee'})}
 else{W.shoe='#e9eeee';if(m)Object.assign(W,{top:'#1f8f84',trou:'#34454f',len:4});else if(b)Object.assign(W,{top:'#cfdcdd',trou:'#50626c',len:5});
  else Object.assign(W,{top:'#e4ecec',trou:'#5a7480',yoke:1,hat:k%4===0?'':'ccap',hc:lkL(vest,.12),roll:k%3===1})}

 /* women are among the staff from 1959 on */if(t>=2&&!m&&(b?k%2:k%5===1||k%5===3)){W.fem=1+k%2;W.hair=['#6b4226','#2c1f1a','#b98448','#8c3f28'][(k>>1)%4]}
 return W}

/* ---- the trunk, from the shoulders (−27) to the hem ---- */
const ppBW=f=>f==='l'||f==='r'?11.5:16.5;
function ppBody(W,f){return ppS(['b',W.t,W.r,f,W.top,W.trou,W.len,W.vst,W.apron,W.bib,W.tie,W.col,W.coat,W.hot].join('|'),32,34,16,31,q=>{const sd=f==='l'||f==='r',bk=f==='u',d=f==='l'?-1:1,h=ppBW(f)/2,y0=-27,yb=-12+W.len,dk=c=>lkL(c,-.3);
 const shape=(o,y1)=>{q.beginPath();q.moveTo(-h+o+2.4,y0+o*.4);q.lineTo(h-o-2.4,y0+o*.4);q.quadraticCurveTo(h-o,y0+.6,h-o,y0+4);q.lineTo(h-o-(W.len>3?.8:.4),-15);q.lineTo(h-o+(W.len>3?1.1:0),y1);q.quadraticCurveTo(0,y1+1.4,-h+o-(W.len>3?1.1:0),y1);q.lineTo(-h+o+(W.len>3?.8:.4),-15);q.lineTo(-h+o,y0+4);q.quadraticCurveTo(-h+o,y0+.6,-h+o+2.4,y0+o*.4);q.closePath()};
 q.fillStyle=W.top;shape(0,yb);q.fill();q.save();shape(0,yb);q.clip();
 const coat=W.m||W.b;
 if(coat){if(bk){q.fillStyle='rgba(20,14,24,.3)';q.fillRect(-.5,-14,1,14);q.fillRect(-h,-14.4,2*h,.9);if(W.t===0){ppE(q,-2.6,-13,.8,.8,'#d8b262');ppE(q,2.6,-13,.8,.8,'#d8b262')}ppR(q,-4.4,y0-1,8.8,2.6,1.2,lkL(W.top,.12))}
  else if(sd){ppP(q,'#f6f1e4',d*1.6,y0-1,d*4.6,y0-1,d*4.2,y0+5);if(W.tie)ppR(q,d*3.5-.8,y0+.6,1.6,4.6,.6,W.tie);q.fillStyle=dk(W.top);q.fillRect(d*4.4-.4,y0+5,.9,20);ppR(q,-d*1-2.4,-14.6,4.8,1.2,.5,dk(W.top))}
  else{const v=W.vst?-14:-17;ppP(q,'#f8f4e8',-4.4,y0-1,4.4,y0-1,0,v);if(W.vst){ppP(q,W.vst,-3.6,y0+4,0,y0+8.4,3.6,y0+4,2.4,-11,-2.4,-11);for(let i=0;i<3;i++)ppE(q,0,y0+10+i*2,.45,.45,'#ecd9a8');q.strokeStyle='#f0cc74';q.lineWidth=.8;q.beginPath();q.moveTo(-2.4,-17);q.quadraticCurveTo(0,-13.6,2.5,-17.2);q.stroke()}
   if(W.tie)ppP(q,W.tie,-1.2,y0+.4,1.2,y0+.4,1.5,y0+6.4,0,y0+8,-1.5,y0+6.4);
   /* lapels, front edge, buttons, pockets */ppP(q,lkL(W.top,.2),-4.4,y0-.6,-6.6,y0+2,-5,y0+5,-6,y0+6,0,v+1,-.7,v-1.4);ppP(q,lkL(W.top,-.12),4.4,y0-.6,6.6,y0+2,5,y0+5,6,y0+6,0,v+1,.7,v-1.4);
   q.fillStyle=dk(W.top);q.fillRect(-.4,v+1,.9,20);ppE(q,1.6,v+3,.6,.6,'#e8dcc0');ppE(q,1.6,v+5.6,.6,.6,'#e8dcc0');ppR(q,-6.8,-13,4,1.1,.4,dk(W.top));ppR(q,2.9,-13,4,1.1,.4,dk(W.top));if(W.m&&W.t>0)ppR(q,3.4,-21.6,3,1.3,.4,'#f4efe2')}}
 else if(W.t===0){/* waistcoat over the shirt, belt, apron, neck cloth */if(bk)ppP(q,W.vst,-h+1.6,y0,h-1.6,y0,h-1,-10,-h+1,-10);else if(sd)ppP(q,W.vst,-h+1.4,y0,h-1.4,y0,h-1.2,-10,-h+1.2,-10);
  else{ppP(q,W.vst,-h+1.6,y0-.5,-2.4,y0-.5,0,y0+8,2.4,y0-.5,h-1.6,y0-.5,h-1,-10,-h+1,-10);for(let i=0;i<3;i++)ppE(q,0,y0+9.4+i*2.1,.55,.55,'#e8d9b4')}
  q.fillStyle='#33261c';q.fillRect(-h,-13.4,2*h,1.7);if(!bk&&!sd)ppR(q,-1.4,-13.8,2.8,2.5,.5,'#cfa95c');if(bk&&W.apron){q.fillStyle=W.apron;q.fillRect(-h,-13.6,2*h,1.5);ppE(q,0,-12.8,1.4,1.1,lkL(W.apron,.2))}}
 else if(W.bib){/* overalls */q.fillStyle=W.bib;q.fillRect(-h,-15.4,2*h,9);if(bk){ppP(q,W.bib,-6.4,y0,-4,y0,1.6,-15,-1.6,-15);ppP(q,W.bib,6.4,y0,4,y0,1.6,-15,-1.6,-15)}else if(sd){ppR(q,d>0?-2:-h+1.4,y0+5.4,h+.6,16,1.6,W.bib);q.fillRect(-1.1,y0-1,2.3,9)}else{ppR(q,-5.8,y0+5.2,11.6,16,1.8,W.bib);q.fillRect(-6,y0-1,2.2,8);q.fillRect(3.8,y0-1,2.2,8);ppR(q,-3,y0+7.4,6,4,1,lkL(W.bib,.16));q.fillStyle=dk(W.bib);q.fillRect(-3,y0+7.4,6,.7);for(const u of[-4.9,4.9])ppE(q,u,y0+6.6,.95,.95,'#f0cf72')}q.fillStyle=dk(W.bib);q.fillRect(-h,-13,2*h,.9)}
 else if(W.r==='c'){q.fillStyle='rgba(60,100,120,.35)';if(!bk&&!sd)q.fillRect(-.4,y0,.8,20);q.fillRect(-h,-13.4,2*h,.8);q.fillStyle=W.col;q.fillRect(-h,y0+6.4,2*h,2.4)}
 else{/* jackets and coats from 1959 on */const e0=dk(W.top);if(W.yoke){q.fillStyle=W.col;q.fillRect(-h,y0-1,2*h,7.6);q.fillStyle='#ffffff';q.fillRect(-h,y0+6.6,2*h,1)}else{q.fillStyle=W.col;q.fillRect(-h,y0+6,2*h,2.7)}
  if(!bk&&!sd){q.fillStyle=e0;q.fillRect(-.4,y0,.8,24);if(!W.hot)ppR(q,2.2,y0+10,4.4,3.6,.5,lkL(W.top,.3));else{ppR(q,-6.4,y0+10.4,4.4,3.6,.5,lkL(W.top,.2));ppR(q,2,y0+10.4,4.4,3.6,.5,lkL(W.top,.2))}ppR(q,3,y0+11,2.8,.9,.2,'#5a7480');ppR(q,-6.8,-13,4,1,.4,e0);ppR(q,2.8,-13,4,1,.4,e0)}else if(sd)ppR(q,-2.2,-13.4,4.6,1.1,.4,e0);
  if(!W.coat){q.fillStyle=e0;q.fillRect(-h,yb-1.6,2*h,.8)}}
 q.restore();
 if(!coat&&W.r!=='c'){/* neck cloth or collar in the colour of the job */if(W.t>=2)ppR(q,-4.7,y0-1.4,9.4,3,1.4,W.col);else if(bk||sd)ppR(q,-4.5,y0-1.8,9,3.5,1.7,W.col);else{ppP(q,W.col,-5,y0-1.6,5,y0-1.6,1.2,y0+4,0,y0+6.6,-1.2,y0+4);ppE(q,0,y0+1.6,1.3,1.1,lkL(W.col,-.2))}}
 if(W.apron&&!bk){/* the leather apron hangs over belt and thighs */const w=sd?6.4:11.6,x=sd?(d>0?-.2:-6.2):-w/2;ppR(q,x,-19.6,w,15.4,2,W.apron);q.fillStyle=lkL(W.apron,.3);q.fillRect(x+.8,-19.2,w-1.6,.9);q.fillStyle=dk(W.apron);q.fillRect(x,-13,w,1);if(!sd){q.fillRect(-.4,-9,.8,4.4);q.fillStyle=W.apron;q.fillRect(-5.2,y0+.2,1.5,8);q.fillRect(3.7,y0+.2,1.5,8)}}
 ppShade(q,-h,h,y0,yb+2)})}

/* ---- the head (centre 0,0) with hair, face and hat; bl = eyes shut, dn = looks down ---- */
function ppHead(W,f,bl,dn){return ppS(['h',W.t,W.r,f,W.skin,W.hair,W.hat,W.hc,W.face,W.k%2,W.t>1&&era()>=7,W.fem,bl,dn].join('|'),30,30,15,18,q=>{const sd=f==='l'||f==='r',bk=f==='u',ey=dn?1.2:0,S=W.skin,hr=W.hair,sh=lkL(S,-.24);
 q.save();if(f==='l')q.scale(-1,1);/* the profile is drawn looking right, the light is put on afterwards */
 if(W.fem&&W.hat!=='hood'){/* long hair, or tied at the back */if(W.fem===1)ppR(q,sd?-6.6:-6.4,-5,sd?8.4:12.8,13,4.4,lkL(hr,-.12));else if(!bk)ppE(q,sd?-6.6:0,sd?1.6:-1,sd?3:6.6,sd?3.4:6.6,hr)}
 ppR(q,-2.4,3.6,4.8,5,1.6,sh);/* neck */
 if(W.hat==='hood'){ppE(q,0,-.4,7,7.6,'#f1f6f7');if(!bk){const x=sd?2:0;ppE(q,x,.2,sd?4.4:4.9,4.8,S);ppR(q,x-(sd?3:4.9),1.2,sd?7.4:9.8,4.4,2,'#a9d3e0');q.fillStyle='#24181a';for(const s of sd?[1.2]:[-2,2])if(bl)q.fillRect(x+s-1,-.8+ey,2,.8);else ppE(q,x+s,-.7+ey,.95,1.25,'#24181a');q.fillStyle='rgba(190,232,245,.45)';lkRR(q,x-(sd?3.4:5),-3.2,sd?8:10,4.4,2);q.fill()}else{q.fillStyle='rgba(60,100,120,.3)';q.fillRect(-.4,-7,.8,14)}}
 else{ppE(q,sd?-.6:0,-.8,5.9,6.5,hr);/* hair all round */
  if(bk){ppE(q,-5.7,.8,1.1,1.6,S);ppE(q,5.7,.8,1.1,1.6,sh);ppE(q,0,4.4,3.6,2,sh)}
  else{ppE(q,sd?.9:0,.4,sd?4.9:5.3,6,S);if(!sd){ppE(q,-5.6,.8,1.1,1.6,S);ppE(q,5.6,.8,1.1,1.6,sh)}else{ppE(q,-1.9,.9,1.2,1.7,sh);ppP(q,S,4.9,-.6,7.2,2,5,2.4)}
   q.fillStyle='rgba(214,84,60,.2)';for(const s of sd?[3]:[-3.4,3.4]){q.beginPath();q.ellipse(s,2.4,1.5,1,0,0,TAU);q.fill()}
   for(const s of sd?[3.2]:[-2.1,2.1]){if(bl){q.fillStyle='#3a2420';q.fillRect(s-1.1,.1+ey,2.2,.8)}else{ppE(q,s,.1+ey,1,1.35,'#2a1c1a');ppE(q,s-.35,-.4+ey,.4,.4,'#ffffff')}q.fillStyle=lkL(hr,-.1);q.fillRect(s-1.4,-2.5+ey*.5,2.8,.8)}
   if(!sd)ppR(q,-.6,.6,1.4,2.2,.7,lkL(S,-.13));
   const mo=sd?3.4:0;if(W.face===2){q.fillStyle=hr;q.beginPath();if(sd){q.moveTo(-1.4,1.6);q.quadraticCurveTo(1,7.8,4.4,7);q.quadraticCurveTo(6,5,5.6,2.9);q.quadraticCurveTo(2.4,2.4,-1.4,1.6)}else{q.moveTo(-5.2,1.2);q.quadraticCurveTo(-4.6,8,0,8);q.quadraticCurveTo(4.6,8,5.2,1.2);q.quadraticCurveTo(2.8,3.4,0,2.9);q.quadraticCurveTo(-2.8,3.4,-5.2,1.2)}q.fill();ppR(q,mo-1.3,4,2.6,.9,.45,'#8a4438')}
   else{q.strokeStyle='rgba(126,52,42,.85)';q.lineWidth=.9;q.lineCap='round';q.beginPath();q.arc(mo,3,1.8,.5,PI-.5);q.stroke();if(W.face===1){if(sd)ppE(q,4.2,3,2,.95,hr,.15);else{ppE(q,-1.7,3.1,2.2,1,hr,-.22);ppE(q,1.7,3.1,2.2,1,hr,.22)}}}
   if(W.t>=2&&era()>=7&&W.r==='w'&&W.k%2){/* safety glasses */q.fillStyle='rgba(190,236,246,.5)';lkRR(q,sd?1.4:-4.4,-1.4,sd?4.6:8.8,3.2,1.2);q.fill();q.strokeStyle='#3b5a66';q.lineWidth=.6;q.stroke()}}
  if(W.fem&&bk){if(W.fem===1)ppR(q,-6.2,-4,12.4,12,4.4,hr);else ppE(q,0,2.6,3,3.4,lkL(hr,.1))}
  /* what is on the head */
  const c=W.hc,D=c&&lkL(c,-.34),shd=()=>{if(!bk){q.fillStyle='rgba(30,14,16,.26)';q.beginPath();q.ellipse(sd?1.4:0,-2.7,5.2,1.5,0,0,TAU);q.fill()}};
  if(W.hat==='bowler'){shd();ppE(q,0,-3.4,9,2.5,D);ppE(q,0,-3.9,8.8,2.1,lkL(c,.12));q.fillStyle=c;q.beginPath();q.moveTo(-5.9,-4);q.bezierCurveTo(-6.6,-14,6.6,-14,5.9,-4);q.quadraticCurveTo(0,-2.6,-5.9,-4);q.fill();q.strokeStyle=W.m?'#a98a52':'#33261a';q.lineWidth=1.7;q.beginPath();q.moveTo(-5.9,-5);q.quadraticCurveTo(0,-3.4,5.9,-5);q.stroke()}
  else if(W.hat==='trilby'){shd();ppE(q,0,-3.4,9.4,2.6,D);ppE(q,0,-3.9,9.1,2.1,lkL(c,.12));q.fillStyle=c;q.beginPath();q.moveTo(-5.9,-4);q.lineTo(-4.9,-11.4);q.quadraticCurveTo(-2.6,-13,0,-11);q.quadraticCurveTo(2.6,-13,4.9,-11.4);q.lineTo(5.9,-4);q.quadraticCurveTo(0,-2.6,-5.9,-4);q.fill();q.strokeStyle='#4a3a2e';q.lineWidth=2;q.beginPath();q.moveTo(-5.8,-5.2);q.quadraticCurveTo(0,-3.6,5.8,-5.2);q.stroke();ppE(q,0,-10.4,1.2,1.7,'rgba(30,18,12,.28)')}
  else if(W.hat==='flat'){shd();if(!bk)ppE(q,sd?4.6:0,-3.1,sd?4:5.4,1.5,D);q.fillStyle=c;q.beginPath();q.moveTo(-6.4,-3.6);q.bezierCurveTo(-9.4,-9.6,-3,-10.8,0,-10.4);q.bezierCurveTo(4,-10.8,9,-8.8,6.6,-3.7);q.quadraticCurveTo(0,-5.6,-6.4,-3.6);q.fill();q.strokeStyle=D;q.lineWidth=.8;q.beginPath();q.moveTo(-6,-3.9);q.quadraticCurveTo(0,-5.8,6.2,-4);q.moveTo(0,-10.2);q.lineTo(-3,-5);q.moveTo(0,-10.2);q.lineTo(3.4,-5);q.stroke();ppE(q,0,-10.3,1,.6,lkL(c,.3))}
  else if(W.hat==='soft'||W.hat==='ccap'){shd();if(!bk)ppE(q,sd?5:0,-3,sd?3.8:5.2,1.5,D);q.fillStyle=c;q.beginPath();q.moveTo(-6.3,-3.4);q.bezierCurveTo(-7,-11.4,7,-11.4,6.3,-3.4);q.quadraticCurveTo(0,-5.4,-6.3,-3.4);q.fill();q.strokeStyle=W.hat==='ccap'&&W.t===2?W.col:D;q.lineWidth=W.t===2?1.8:.9;q.beginPath();q.moveTo(-6.1,-4.4);q.quadraticCurveTo(0,-6.4,6.1,-4.4);q.stroke()}
  else if(W.hat==='visor'){/* helmet with a clear heat shield pushed up */shd();q.fillStyle=c;q.beginPath();q.moveTo(-6.8,-3.2);q.bezierCurveTo(-7.4,-12.6,7.4,-12.6,6.8,-3.2);q.quadraticCurveTo(0,-5,-6.8,-3.2);q.fill();ppR(q,-1,-11,2,6,1,lkL(c,.24));if(!bk){const x=sd?1.4:-6.6,w=sd?8.4:13.2;q.fillStyle='rgba(206,244,250,.72)';lkRR(q,x,-9.4,w,5,2.2);q.fill();q.strokeStyle='#eafcff';q.lineWidth=.8;q.stroke();ppP(q,'rgba(255,255,255,.8)',x+2,-9,x+4.4,-9,x+2.6,-4.8,x+.8,-4.8)}ppE(q,sd?-1:-6.6,-3.6,1.3,1.3,D);if(!sd)ppE(q,6.6,-3.6,1.3,1.3,D)}
  else{/* bare head: parted hair */q.fillStyle=hr;q.beginPath();q.moveTo(-5.9,-.6);q.bezierCurveTo(-7,-9.4,7.4,-9.6,sd?5.2:5.9,-1.4);if(bk){q.quadraticCurveTo(5,5,0,5);q.quadraticCurveTo(-5,5,-5.9,-.6)}else{q.quadraticCurveTo(4.6,-4.4,sd?2:-1.4,-4.6);q.quadraticCurveTo(-4.6,-4,-5.9,-.6)}q.fill();q.strokeStyle=lkL(hr,.32);q.lineWidth=.8;q.beginPath();q.moveTo(-3.6,-6.2);q.quadraticCurveTo(0,-8,3.4,-6.4);q.stroke()}}
 q.restore();q.save();q.globalCompositeOperation='source-atop';const u=q.createRadialGradient(-3,-6,1,-.6,-2,11);u.addColorStop(0,'rgba(255,250,232,.3)');u.addColorStop(.4,'rgba(255,250,232,0)');u.addColorStop(.62,'rgba(26,14,30,0)');u.addColorStop(1,'rgba(26,14,30,.42)');q.fillStyle=u;q.fillRect(-15,-18,30,30);q.restore()})}

/* ---- a leg from the hip to the sole, hip at 0,−13; seen from the side the shoe points right ---- */
function ppLeg(W,sd){return ppS(['l',W.trou,W.shoe,sd].join('|'),16,20,7,15,q=>{ppP(q,W.trou,-2.9,-13.4,2.9,-13.4,2.5,.6,-2.4,.6);q.fillStyle=lkL(W.trou,-.3);q.fillRect(-2.5,-.4,5,1);if(sd)ppR(q,-2.8,-.2,7.6,3.4,1.6,W.shoe);else ppR(q,-3,-.3,6,3.6,1.7,W.shoe);ppShade(q,-3,sd?5:3,-13,3)})}
/* a clear ring of warm light under the manager, so the player always finds him */
function ppMe(x,y){lkPut(ppS('me',56,34,28,17,q=>{const k=q.createRadialGradient(0,0,4,0,0,20);k.addColorStop(0,'rgba(255,200,90,.42)');k.addColorStop(1,'rgba(255,190,70,.12)');q.scale(1,.55);q.fillStyle=k;q.beginPath();q.arc(0,0,21,0,TAU);q.fill();q.lineWidth=5;q.strokeStyle='rgba(50,32,8,.34)';q.beginPath();q.arc(0,2,21,0,TAU);q.stroke();q.lineWidth=3.4;q.strokeStyle='#ffbe4a';q.beginPath();q.arc(0,0,21,0,TAU);q.stroke();q.lineWidth=1.2;q.strokeStyle='rgba(255,246,214,.9)';q.beginPath();q.arc(0,-.6,21,PI*.9,PI*1.7);q.stroke()}),x,y)}
/* an arm in two parts, live: sleeve, bare forearm when the sleeves are rolled up, hand or glove */
function ppArm(q,W,x0,y0,x1,y1,bx){const mx=(x0+x1)/2+(bx||0),my=(y0+y1)/2+.6,D=lkL(W.top,-.36),M=lkL(W.top,-.06);q.lineCap='round';q.lineJoin='round';const S=(c,w,o,full)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(x0+o,y0);q.lineTo(mx+o,my);if(full)q.lineTo(x1+o,y1);q.stroke()};
 if(W.roll){q.strokeStyle=lkL(W.skin,-.2);q.lineWidth=3.7;q.beginPath();q.moveTo(mx,my);q.lineTo(x1,y1);q.stroke();q.strokeStyle=W.skin;q.lineWidth=2.6;q.beginPath();q.moveTo(mx-.4,my);q.lineTo(x1-.4,y1);q.stroke()}
 S(D,5.3,.2,!W.roll);S(M,4.1,-.2,!W.roll);S('rgba(255,250,232,.42)',1.2,-1.2,!W.roll);q.lineCap='butt';const h=W.glove||W.skin;ppE(q,x1,y1,W.glove?2.7:2.4,W.glove?2.7:2.4,lkL(h,-.2));ppE(q,x1-.4,y1-.4,1.8,1.8,h)}
const ppBlink=(a,k)=>(T+(a.gi||0)*1.7+k*.31)%4.3<.13&&!RM?1:0;

LK.drawPerson=function(a,x,y,bob,sw,vest){const W=ppWear(a,vest),f=personFace(a),sd=f==='l'||f==='r',d=f==='l'?-1:1,bk=f==='u',carry=a.stack&&a.stack.length>0,h=ppBW(f)/2,Y=-bob,q=g;
 q.save();q.translate(x,y);if(W.m)q.scale(1.07,1.07);shadow(0,2.6,11,4.6,.4);
 const lg=ppLeg(W,sd?1:0),leg=(ox,oy,r)=>{if(sd){q.save();q.translate(ox,Y*.5-13);q.scale(d,1);if(r)q.rotate(r);q.translate(0,13);lkPut(lg,0,0);q.restore()}else lkPut(lg,ox,Y*.35+oy)};
 const s=sw/4,hy=-12.4+Y;
 if(sd){if(!carry)ppArm(q,W,d*.6,-23+Y,d*(1+s*6.5),hy-Math.abs(s)*1.4,-d*1.2);else ppArm(q,W,d*1,-24+Y,d*9.4,-42+Y,d*2);leg(-d*.6,0,s*.42);leg(d*.6,0,-s*.42)}else{leg(-3.9,-Math.max(0,sw)*.8);leg(3.9,-Math.max(0,-sw)*.8)}
 lkPut(ppBody(W,f),0,Y);
 if(sd){if(carry)ppArm(q,W,-d*1.4,-24+Y,-d*8,-42+Y,-d*2.4);else ppArm(q,W,-d*.4,-23+Y,d*(.4-s*6.5),hy-Math.abs(s)*1.4,-d*1.4)}
 else if(carry){ppArm(q,W,-h+.6,-24+Y,-10.4,-42+Y,-3.4);ppArm(q,W,h-.6,-24+Y,10.4,-42+Y,3.4)}
 else{ppArm(q,W,-h+.4,-23.4+Y,-h-1.8,hy+s*1.8,-1.2);ppArm(q,W,h-.4,-23.4+Y,h+1.8,hy-s*1.8,1.2)}
 /* clipboard or ledger, later a tablet */
 if((W.b||W.m&&W.t===3)&&!bk&&!carry){const px=sd?d*7:h+.6,tb=W.t===3||era()>=8;lkPut(ppS('pad'+W.t+tb,14,16,7,8,p=>{if(tb){ppR(p,-4.4,-6,9,11.6,1.6,'#2c3f49');ppR(p,-3.5,-5,7.2,9.4,.8,'#a8ebe2');ppR(p,-2.6,-4,4,1.2,.4,'#ffffff');ppR(p,-2.6,-1.6,5.4,3.6,.5,'#2b9184')}else{ppR(p,-4.6,-6,9.4,12,1.2,W.t?'#8a6238':'#7c2f2a');ppR(p,-3.6,-4.8,7.4,10,.6,'#f8f3e4');p.fillStyle='#9a8d74';for(let i=0;i<4;i++)p.fillRect(-2.4,-2.6+i*2,i%2?3.4:5,.7);if(W.t)ppR(p,-1.8,-6.8,3.8,2,.8,'#c3ccd2')}ppShade(p,-5,5,-6,6,.6)}),px,-14+Y);ppE(q,px-(sd?d*2:-2.4),-11+Y,1.9,1.7,W.skin)}
 lkPut(ppHead(W,f,ppBlink(a,W.k),0),0,-34.4+Y);
 if(sd&&carry&&!bk){/* the near hand is in front of the hat brim */ppE(q,-d*8,-42+Y,2.2,2.2,W.glove||W.skin)}
 q.restore()};
/* what he carries stands on his hands above the hat and follows his walk a little */
function ppLoad(a,x,top,sp,mv){const n=a.stack.length;for(let i=0;i<n;i++){const it=a.stack[i];if(it.age<0)continue;const s=1+max(0,.18-it.age)*3,k=i*(sp/7),lag=mv&&!RM?Math.sin(a.walk-i*.24)*min(2.2,k*.13):0,ix=x-a.vx*.012*k*(1+k*.012)+lag,iy=top-i*sp;g.save();g.translate(ix,iy);if(s!==1)g.scale(s,s);drawItem(it,0,0,1);g.restore()}}
LK.drawWorker=function(a,vest,helmet,cap){const x=a.x,y=a.y,me=a===P,mv=a.moving,bob=mv?Math.abs(Math.sin(a.walk))*(RM?1:2.4):0,sw=mv?Math.sin(a.walk)*4.2:0,n=a.stack.length,sp=stackSp(n);if(me)ppMe(x,y+2);drawPerson(a,x,y,bob,sw,vest,helmet);const top=y-(me?53:49.5)-bob;ppLoad(a,x,top,sp,mv);
 if(cap&&n>=cap)txt(t_('MAKS'),x-a.vx*.012*(n-1)*(sp/7),top-7-n*sp,10,C.hazard,800,'center',3)};
/* at the desk: on a chair, seen from the front, the hands on the desk */
LK.drawSeated=function(h,col){const x=h.x,y=h.y,W=ppWear(h,col),c=['#7b5636','#5d6f66','#5a7a84','#d3e0e2'][W.t],m=RM?0:Math.sin(T*3.2+(h.gi||0)*1.7);shadow(x,y+7,11,5,.34);
 lkPut(ppS('chr'+W.t,26,36,13,25,q=>{ppR(q,-8.6,-22,17.2,22,W.t?5:2.5,c);if(!W.t){q.fillStyle='rgba(30,16,8,.45)';for(let i=-1;i<2;i++)q.fillRect(i*4.4-1,-19,2,17)}ppR(q,-9,-3,18,7,2.4,lkL(c,-.2));ppShade(q,-9,9,-22,4)}),x,y);
 {const b=ppBody(W,'d');/* the trunk down to the belt */g.drawImage(b.e,0,0,b.w*3,20*3,x-b.ax,y+5-b.ay,b.w,20)}
 lkPut(ppS('lap'+W.trou+W.shoe+(W.apron||'')+(W.len>5?W.top:''),24,24,12,8,q=>{for(const s of[-1,1]){ppR(q,s*4-3.1,-3,6.2,7,2.6,W.trou);ppP(q,lkL(W.trou,-.2),s*4-2.4,3,s*4+2.4,3,s*4+2.1,10,s*4-2.1,10);ppR(q,s*4-2.9,9,5.8,3.4,1.6,W.shoe)}if(W.len>5)ppR(q,-7.8,-4,15.6,6,2.4,W.top);if(W.apron)ppR(q,-6,-4,12,8.6,2,W.apron);ppShade(q,-7,7,-3,12)}),x,y-3);
 for(const s of[-1,1])ppArm(g,W,x+s*7.6,y-17,x+s*6.2,y-1-s*m*.7,s*2.6);
 lkPut(ppHead(W,'d',ppBlink(h,W.k),1),x,y-28.6)};

/* ================= goods moved between the halls: a man with a flat hand truck (3–4), a fork-lift (5–7), a driverless cart (8+) ================= */
{const PUSH={},who=h=>PUSH[h.gi]||(PUSH[h.gi]={gi:h.gi,r:h.r,stack:[],face:'d',moving:false}),FL=['#2f9d8f','#e0a03a','#5288b8'];
LK.drawAGV=function(h){const x=h.x,y=h.y,mv=hyp(h.vx,h.vy)>8,a=mv?Math.atan2(h.vy,h.vx):(h.ang||0),c=Math.cos(a),s=Math.sin(a),e=era(),Y=y+4,q=g,n=min(h.stack.length,6);h.ang=a;const col=(ROUTES[h.r]||{}).col||'#c9a35a',fc=Math.abs(c)>Math.abs(s)?(c>0?'r':'l'):s>0?'d':'u',wk=mv&&!RM?T*8+(h.gi||0):0;
 const load=(u,z)=>{rbPt(x,Y,a,u,0,z);const X=_px,V=_py;for(let i=0;i<n;i++)drawItem(h.stack[i],X,V-i*4,.8)};
 if(e<=4){const m=who(h);m.face=fc;const man=()=>{drawPerson(m,x-c*29,Y+1-s*(s>0?19:17),wk?Math.abs(Math.sin(wk))*1.6:0,wk?Math.sin(wk)*4:0,col);
   rbPt(x,Y,a,-21,0,20);if(s<.5)for(const v of[-1,1]){rbPt(x,Y,a,-21,v*7,18);ppE(q,_px,_py,2.3,2.2,'#d9a070')}};
  const bar=()=>{q.lineCap='round';for(const[w,k]of[[3.2,'#2f4740'],[1.8,'#6f9486']]){q.strokeStyle=k;q.lineWidth=w;q.beginPath();rbPt(x,Y,a,-18,-8,6);q.moveTo(_px,_py);rbPt(x,Y,a,-22,-8,19);q.lineTo(_px,_py);rbPt(x,Y,a,-22,8,19);q.lineTo(_px,_py);rbPt(x,Y,a,-18,8,6);q.lineTo(_px,_py);q.stroke()}q.lineCap='butt'};
  shadow(x+2,y+6,21,9,.32);if(s>=0){man();bar()}rbWh(x,Y,a,[-12,12],8.5,3.6,0);rbBox(x,Y,a,40,21,5,2.6,'#7a5636','#b08a5c');rbWh(x,Y,a,[-12,12],8.5,3.6,1);load(1,11);if(s<0){bar();man()}return}
 if(e<=7){shadow(x+2,y+6,23,10,.34);const k=FL[(h.gi|0)%3],m=who(h);m.face=fc;const front=()=>{for(const v of[-4,4]){rbPt(x,Y,a,18,v,0);rbBox(_px,_py,a,20,2.6,1.4,1,'#8d989a','#c3cccd')}for(const v of[-5.6,5.6]){rbPt(x,Y,a,8.6,v,0);rbBox(_px,_py,a,2.2,2.2,2,25,'#48565a','#8d9a9e')}rbPt(x,Y,a,8.6,0,0);rbBox(_px,_py,a,1.8,13,10,2,'#6d7a7e','#a3aeb2');load(17,8)};
  const body=()=>{rbWh(x,Y,a,[-14,3],8.6,4.6,0);rbPt(x,Y,a,-6,0,0);rbBox(_px,_py,a,27,18,3,6.6,k);rbPt(x,Y,a,-15,0,0);rbBox(_px,_py,a,9,18,9.6,6,k);const px=x-c*6,py=Y-7-s*6*RBSQ;q.save();q.beginPath();q.rect(px-24,py-52,48,41);q.clip();drawPerson(m,px,py+2,0,0,col);q.restore();
   rbWh(x,Y,a,[-14,3],8.6,4.6,1);/* the guard over his head */const p=[];for(const[u,v]of[[-14,-7.6],[3,-7.6],[3,7.6],[-14,7.6]]){rbPt(x,Y,a,u,v,8);const X=_px,V=_py;rbPt(x,Y,a,u,v,47);p.push(_px,_py);q.strokeStyle='#37474c';q.lineWidth=1.7;q.beginPath();q.moveTo(X,V);q.lineTo(_px,_py);q.stroke()}q.beginPath();for(let i=0;i<8;i+=2)i?q.lineTo(p[i],p[i+1]):q.moveTo(p[0],p[1]);q.closePath();q.fillStyle='rgba(196,232,236,.4)';q.fill();q.strokeStyle='#eef4f4';q.lineWidth=1.8;q.stroke()};
  if(s<-.15){front();body()}else{body();front()}return}
 shadow(x+1,y+5,22,9,.3);const bz=RM?0:mv?Math.sin(T*15+(h.gi||0))*.3:0;rbWh(x,Y,a,[-13,13],9,3.6,0);rbBox(x,Y+bz,a,42,21,3,6,'#d7e4e4','#f7fbfb');rbBox(x,Y+bz,a,42.6,21.6,4.4,1.6,'#2fa396','#2fa396');rbBox(x,Y+bz,a,36,16,9,2.4,'#9fc9c6','#c9ebe6');rbWh(x,Y,a,[-13,13],9,3.6,1);
 for(const v of[-6.4,6.4]){rbPt(x,Y+bz,a,21.4,v,6);if(s>-.5)ppE(q,_px,_py,1.5,1.4,mv?'#fff3c4':'#ffb84a')}load(0,14)}}

/* ================= stores and tools in the hand (sand, cullet, bottles and panes have their pictures in 5z_glass and 5zd_lines) ================= */
const ppI={
 /* scum skimmed off the melt: dull, bubbly glass */
 slag(q,k){const p=SHAPES[k&7],R=8.4,c=['#6f9a86','#93a58f','#a08e66','#6c8fa0'][k&3],P_=(o,f)=>{q.fillStyle=f;q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0]*R,a[1]*R+o):q.moveTo(a[0]*R,a[1]*R+o));q.closePath();q.fill()};P_(3,'rgba(16,10,8,.28)');P_(1.8,lkL(c,-.45));const u=q.createLinearGradient(-9,-7,8,7);u.addColorStop(0,lkL(c,.55));u.addColorStop(.5,c);u.addColorStop(1,lkL(c,-.3));P_(0,u);for(const[a,b,r]of[[2.4,1.2,1.4],[-1,2.4,1],[-3,-.6,1.2],[1,-2.4,.8]]){ppE(q,a,b,r,r*.8,lkL(c,-.35));ppE(q,a-.4,b-.4,r*.5,r*.4,'#f4fbf4')}},
 /* paper sacks of soda ash and limestone, wooden or paper bales by colour */
 sack(q,k,col){const c=lkL(col||(k?'#b9c3b8':'#efe7d4'),0);ppE(q,1.6,4.6,11.6,4.2,'rgba(16,10,8,.3)');q.fillStyle=c;q.beginPath();q.moveTo(-9,-6);q.quadraticCurveTo(-11.8,-8,-9.6,-8.8);q.quadraticCurveTo(0,-7,9.6,-8.8);q.quadraticCurveTo(11.8,-7.8,9,-6);q.quadraticCurveTo(12.4,0,10,5);q.quadraticCurveTo(0,7.4,-10,5);q.quadraticCurveTo(-12.4,0,-9,-6);q.fill();q.strokeStyle=lkL(c,-.4);q.lineWidth=.9;q.beginPath();q.moveTo(-8.6,-6);q.quadraticCurveTo(0,-4.6,8.6,-6);q.stroke();ppR(q,-5.4,-3.4,10.8,5.6,.8,k?'#5f8f7c':'#4f86a0');ppR(q,-4,-2.2,8,1.2,.4,'#ffffff');ppR(q,-4,0,5,1,.4,'#ffffff');ppShade(q,-11,11,-8,6)},
 /* a drum of colouring oxide */
 leg(q){ppE(q,2,4,10,4,'rgba(16,10,8,.28)');lkCyl(q,0,3.4,8,13,'#4a78a8',{k:.42,bands:[[3.4,2,'#e8eef0',.2],[8.4,2,'#e8eef0',.2]]});ppE(q,0,-4.9,5.4,2.2,'#2f5f96');ppE(q,-1.4,-5.4,2.6,.9,'#8fb8e4')},
 bottle(q,col){const c=lkL(col,0);ppR(q,-8.6,0,20,6,3,'rgba(16,10,8,.28)');ppR(q,-11,-6.2,19.4,10.6,5.2,c);ppR(q,-3,-6.2,2.6,10.6,.4,'#ffffff');ppR(q,7.6,-3.4,3,5,1.2,'#aab3ba');ppR(q,10,-4.4,2.6,7,1.2,'#5a666e');q.save();q.globalCompositeOperation='source-atop';const u=q.createLinearGradient(0,-6.4,0,4.6);u.addColorStop(0,'rgba(255,255,255,.2)');u.addColorStop(.25,'rgba(255,255,255,.6)');u.addColorStop(.5,'rgba(255,255,255,0)');u.addColorStop(1,'rgba(20,10,30,.5)');q.fillStyle=u;q.fillRect(-12,-7,26,12);q.restore()},
 /* a molybdenum electrode rod with a thread */
 rod(q){ppR(q,-12,0,27,5,2.4,'rgba(16,10,8,.28)');const u=q.createLinearGradient(0,-4,0,3);u.addColorStop(0,'#aeb9c4');u.addColorStop(.3,'#eef3f7');u.addColorStop(.55,'#93a1ae');u.addColorStop(1,'#46525e');q.fillStyle=u;lkRR(q,-14,-3.8,28,7,2.6);q.fill();q.fillStyle='rgba(30,40,50,.5)';for(let i=0;i<4;i++)q.fillRect(8.4+i*1.5,-3.4,.7,6.2);ppE(q,-13,-.3,1.4,3,'#d5dee5')},
 /* a pale fireclay block; with a hole: a feeder ring */
 brick(q,o){lkBox(q,-9.5,-4.5,19,7,8.6,'#e6cfa4',{r:1.6});if(o){ppE(q,0,-6.6,4.4,2.4,'#9a7a50');ppE(q,0,-6.1,3.2,1.5,'#4a3420')}else{q.fillStyle='rgba(120,84,44,.35)';q.fillRect(-9,.6,18,1);ppR(q,-4,-7.6,8,2,.8,'rgba(150,110,64,.45)')}},
 /* a transport roll with a woven sleeve */
 roll(q){ppR(q,-11,1,26,6,3,'rgba(16,10,8,.28)');ppR(q,-14,-2.6,28,4,1.8,'#97a5ae');ppR(q,-10,-6.4,20,12,3,'#f2eee2');q.strokeStyle='rgba(140,124,92,.5)';q.lineWidth=.7;q.beginPath();for(let i=-9;i<10;i+=3){q.moveTo(i,-6);q.lineTo(i+3,5.4)}q.stroke();q.save();q.globalCompositeOperation='source-atop';const u=q.createLinearGradient(0,-6.4,0,5.6);u.addColorStop(0,'rgba(255,255,255,.1)');u.addColorStop(.25,'rgba(255,255,255,.6)');u.addColorStop(.5,'rgba(255,255,255,0)');u.addColorStop(1,'rgba(40,24,34,.46)');q.fillStyle=u;q.fillRect(-14,-7,29,13);q.restore()},
 /* binder for the fibre: a small pail */
 spool(q){ppE(q,1.6,4,8.6,3.6,'rgba(16,10,8,.3)');lkCyl(q,0,3.4,7,10,'#f0f4f3',{k:.42,bands:[[3,3.4,'#e0a63c',.2]]});ppE(q,0,-3,5.6,2.2,'#e8c46a');ppE(q,-1.4,-3.4,2.4,.8,'#fbeab8')},
 tank(q){lkBox(q,-9,-3.5,18,8,11,'#dfeaf0',{r:2.4});ppR(q,-7,-1,14,4.4,1.4,'#5fb4d6');ppR(q,-6,-.6,8,1,.4,'rgba(255,255,255,.6)');lkCyl(q,0,-6,2.6,4,'#8d99a5',{k:.45})},
 /* a mould of cast iron in two halves, open at the top */
 mould(q,hot){lkBox(q,-8.5,-3,17,9,11,'#6d7a80',{r:2});q.fillStyle='rgba(16,20,26,.55)';q.fillRect(-.5,-9,1,15);ppE(q,0,-6,4.6,2.4,'#1f262b');for(const s of[-1,1])ppR(q,s*9.4-1.6,-3,3.2,5,1,'#4f5a60');if(hot>0){ppE(q,0,-5.7,3.8,1.9,rgba('#ff9a2e',hot));ppE(q,-.4,-6,2.2,1,rgba('#fff0b4',hot))}}};
/* put a baked thing at x,y, size s */
const ppPut=(key,x,y,s,fn)=>{const c=ppS('i|'+key,36,30,18,17,fn);ctx.drawImage(c.e,x-c.ax*s,y-c.ay*s,c.w*s,c.h*s)};
Object.assign(LK,{drawSlag(x,y,s,k){k=(k||0)&7;ppPut('slag'+k,x,y,s/8,q=>ppI.slag(q,k))},drawSack(x,y,s,k,col){k=k?1:0;ppPut('sack'+k+(col||''),x,y,s,q=>ppI.sack(q,k,col))},drawLeg(x,y,s){ppPut('leg',x,y,s,ppI.leg)},drawBottle(x,y,s,col){ppPut('bot'+col,x,y,s,q=>ppI.bottle(q,col))},
 drawRod(x,y,s){ppPut('rod',x,y,s,ppI.rod)},drawBrick(x,y,s,o){o=o?1:0;ppPut('brick'+o,x,y,s,q=>ppI.brick(q,o))},drawRoll(x,y,s){ppPut('roll',x,y,s,ppI.roll)},drawSpool(x,y,s){ppPut('spool',x,y,s,ppI.spool)},drawTank(x,y,s){ppPut('tank',x,y,s,ppI.tank)},drawMould(x,y,s,hot){const h=hot>0?Math.ceil(clamp(hot,0,1)*12)/12:0;ppPut('mould'+h,x,y,s,q=>ppI.mould(q,h))}});
