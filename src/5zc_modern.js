/* ---------- Molten Glass: eras 3 to 5 (and era 6's furnace): gob-feeder tank, boosted tank, float furnace, feeder channels,
   IS machine, supply plants, the tenders' panels ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   The engine's arc-furnace class ('eaf', eras 3–6) is a tank furnace here: a rectangular basin of glass that never empties, fired from
   ports on both sides in turn. From era 3 on the glass leaves it in raised, covered channels: the engine's ladles still do the
   counting, but on the screen each one is a brighter length of glass that runs through the channel (mcSlugs).
   Everything that stands still is baked once per look with vCache (5m_vehicles.js). */
/* function declarations, because the floor is baked once before this file has run */
function mcF(){const e=era();return e>=3&&e<=6}/* the tank furnace and its supplies */
function mcOld(){const e=era();return e>=3&&e<=7}/* the works before the future look */
function mcAll(){return era()>=3}/* channels, forehearth and bottle machine: from 1927 on */
const mcRunning=()=>!F.stop&&F.state!=='idle';
/* glass colour by era: [dark edge, body, hot, core], orange in 1927 and nearly white from the float furnace on */
const MCNG={3:['#b8430c','#f07a1c','#ffb347','#ffe6a0'],4:['#c85a12','#ff9a34','#ffcb6a','#fff0bc'],5:['#d87a28','#ffbc62','#ffdf9c','#fff3cc'],6:['#dc8a36','#ffc870','#ffe6a8','#fff6d8']};
const mcG=()=>MCNG[clamp(era(),3,6)];
/* ---------- the shared drawing tools of this file ---------- */
/* a wall of brick seen from the front: one body of colour, lit from the left, with soft courses – never a grid of outlines */
function mcBrk(q,x,y,w,h,col,o){o=o||{};const r=o.r||0,gr=q.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,lkL(col,.16));gr.addColorStop(.45,col);gr.addColorStop(1,lkL(col,-.3));q.save();lkRR(q,x,y,w,h,r);q.clip();q.fillStyle=gr;q.fillRect(x,y,w,h);
 const bw=o.bw||12,bh=o.bh||5.6;for(let j=0,yy=y;yy<y+h;yy+=bh,j++){for(let xx=x-(j%2)*bw/2;xx<x+w;xx+=bw){const k=hsh(xx*3.1+yy*7.7);q.fillStyle=k>.5?`rgba(255,226,190,${(k-.5)*.3})`:`rgba(30,8,0,${(.5-k)*.34})`;q.fillRect(xx+.5,yy+.5,bw-1,bh-1);q.fillStyle='rgba(20,8,2,.2)';q.fillRect(xx-.4,yy,.8,bh)}q.fillStyle='rgba(20,8,2,.22)';q.fillRect(x,yy-.4,w,.8)}
 if(o.foot!==0){const s=q.createLinearGradient(0,y,0,y+h);s.addColorStop(.25,'rgba(0,0,0,0)');s.addColorStop(1,`rgba(0,0,0,${o.foot||.36})`);q.fillStyle=s;q.fillRect(x,y,w,h)}q.restore()}
/* the top of a brick body */
function mcBrkT(q,x,y,w,h,col,r){const t=q.createLinearGradient(x,y,x+w*.7,y+h);t.addColorStop(0,lkL(col,.42));t.addColorStop(.6,lkL(col,.18));t.addColorStop(1,lkL(col,.02));q.save();lkRR(q,x,y,w,h,r||1.5);q.clip();q.fillStyle=t;q.fillRect(x,y,w,h);q.fillStyle='rgba(40,16,4,.14)';for(let a=x+9;a<x+w;a+=10)q.fillRect(a,y,.8,h);if(h>10)for(let b=y+7;b<y+h;b+=7)q.fillRect(x,b,w,.7);q.fillStyle='rgba(255,250,235,.45)';q.fillRect(x,y,w,1);q.restore()}
/* a brick block: footprint front edge at yb, top face d deep on the screen, front H high on the screen */
function mcBlk(q,x,yb,w,d,H,col,o){mcBrk(q,x,yb-H,w,H,lkL(col,-.12),o);mcBrkT(q,x,yb-H-d,w,d,col);q.fillStyle='rgba(255,240,215,.35)';q.fillRect(x+.5,yb-H-.4,w-1,1)}
/* smooth insulation panels in steel frames (the furnace of 1977) */
function mcPan(q,x,y,w,h,col,n){const gr=q.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,lkL(col,.4));gr.addColorStop(.5,col);gr.addColorStop(1,lkL(col,-.28));q.fillStyle=gr;q.fillRect(x,y,w,h);const s=q.createLinearGradient(0,y,0,y+h);s.addColorStop(0,'rgba(255,255,255,.16)');s.addColorStop(.3,'rgba(255,255,255,0)');s.addColorStop(1,'rgba(20,30,40,.36)');q.fillStyle=s;q.fillRect(x,y,w,h);
 for(let i=1;i<n;i++){const a=x+w*i/n;q.fillStyle='rgba(20,32,40,.3)';q.fillRect(a-.6,y+1,1.2,h-2);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(a+.6,y+1,.7,h-2)}}
/* an upright steel beam */
const mcPost=(q,x,y0,y1,w,col)=>{const gr=q.createLinearGradient(x-w/2,0,x+w/2,0);gr.addColorStop(0,lkL(col,.42));gr.addColorStop(.35,lkL(col,.12));gr.addColorStop(.5,lkL(col,-.35));gr.addColorStop(1,lkL(col,-.5));q.fillStyle='rgba(0,0,0,.24)';q.fillRect(x+w/2,y0+3,2.4,y1-y0-3);q.fillStyle=gr;q.fillRect(x-w/2,y0,w,y1-y0);q.fillStyle=lkL(col,.5);q.fillRect(x-w/2,y0,w,1.2)};
/* pieces of clear cold cullet with a lit edge; one of five colours */
const mcShard=(q,x,y,s,k)=>SK.chunk(q,x,y,s,hsh(k*3.3)*2,SK.SCRAPC[floor(hsh(k*1.7)*4.99)%5]);
/* a pile of batch floating on the glass: four baked lumps, white where they are cold, sinking and going clear as they melt */
const mcLump=(i,e)=>lkCache('mcLu'+i+(e>=6),30,24,15,12,q=>{const R=5+i*7;q.fillStyle='rgba(120,40,0,.4)';q.beginPath();q.ellipse(1.6,4,12,6.6,0,0,TAU);q.fill();for(let j=0;j<9;j++){const a=hsh(j*3.1+R)*TAU,r=hsh(j*5.3+R),x=Math.cos(a)*r*7,y=Math.sin(a)*r*3.4-1,s=4+3.6*hsh(j*7+R);const t=q.createRadialGradient(x-s*.4,y-s*.5,.3,x,y,s);t.addColorStop(0,'#fffdf4');t.addColorStop(.55,'#ece2cc');t.addColorStop(1,'#b9966a');q.fillStyle=t;q.beginPath();q.ellipse(x,y,s,s*.74,0,0,TAU);q.fill()}
 for(let j=0;j<(e>=6?9:4);j++)mcShard(q,(hsh(j*2.7+R)-.5)*15,(hsh(j*4.9+R)-.5)*7-1,1.5+hsh(j+R),j+i)});
/* one flame, baked: white at the port, yellow, then a soft orange end. It points down the screen from 0,0 */
const mcFlame=()=>lkCache('mcFlame',48,104,24,2,q=>{for(let i=0;i<10;i++){const k=i/9,w=19*(1-k*.8),l=98*(1-k*.52),t=q.createLinearGradient(0,0,0,l);const c=k<.4?'255,140,40':k<.75?'255,205,96':'255,250,222';t.addColorStop(0,`rgba(${c},${.12+.16*k})`);t.addColorStop(.45,`rgba(${c},${.1+.15*k})`);t.addColorStop(1,`rgba(${c},0)`);q.fillStyle=t;q.beginPath();q.moveTo(-w*.34,0);q.bezierCurveTo(-w*1.05,l*.3,-w*1.0,l*.72,0,l);q.bezierCurveTo(w*1.0,l*.72,w*1.05,l*.3,w*.34,0);q.fill()}});

/* ===== the tank furnace =====
   A long brick basin under a brick vault, seen from the front and a little above. The front half of the vault is cut away between its
   ribs, so the bath shows: batch drifts in from the dog-house (west), melts under the flames and leaves as clear glass through the
   throat (container tanks) or the waist and the canal (float). On the screen, from the top: the north regenerator and its port necks,
   the vault's back with the inside wall and its ports under it, the bath (y0…y1), the front rim, the front wall with buckstays, and the
   south regenerator in two halves with the skimming door between them. The feeder channel's glass lies at y 584. */
const mcGeo=e=>(e||era())>=5?{x0:694,x1:866,y0:546,y1:638,n:5,w0:884,w1:924}:{x0:702,x1:848,y0:546,y1:638,n:3,w0:862,w1:912};
const MCNH=54;/* the front wall: how far it comes down on the screen (foot at y 700) */
const MCNP={3:{b:'#9c5238',s:'#5a4f48',in:'#c4744a',stack:'#8f4c36'},4:{b:'#b4704c',s:'#4f7564',in:'#cd8458',stack:'#9a583e'},5:{b:'#cdbb9b',s:'#5f8dab',in:'#e6cfa8',stack:'#c3cbd0'},6:{b:'#d8c9ac',s:'#2f8a82',in:'#eed9b2',stack:'#d5dcdf',pan:'#cdd6d8'}};
const mcPort=(G,i)=>G.x0+(G.x1-G.x0)*(i+.5)/G.n;
const mcPHw=e=>e>=5?9:13;
function mcArch(q,x,y,hw,h){q.beginPath();q.moveTo(x-hw,y);q.lineTo(x-hw,y-h+hw*.7);q.quadraticCurveTo(x-hw,y-h,x,y-h);q.quadraticCurveTo(x+hw,y-h,x+hw,y-h+hw*.7);q.lineTo(x+hw,y);q.closePath()}
/* the round working end of a container tank: its rim's outline */
const mcWEnd=(q,G,d,o)=>{const x0=G.w0-6+d,x1=G.w1+2-d,y0=546+d,y1=624-d;q.beginPath();q.moveTo(x0,y0+(o||0));q.lineTo(x1-24,y0+(o||0));q.bezierCurveTo(x1+3,y0+(o||0),x1+3,y1+(o||0),x1-24,y1+(o||0));q.lineTo(x0,y1+(o||0));q.closePath()};
/* everything behind the glass: north regenerator, port necks, vault, inside back wall */
function mcBack(q,G,e){const{x0,x1,y0,n}=G,P_=MCNP[e],hw=mcPHw(e),L=x1-x0,cap=y0-26/* where the vault is cut */;
 /* north regenerator */mcBlk(q,x0+4,512,L-8,18,30,P_.b);for(let i=0;i<=n*2;i++)mcPost(q,x0+8+(L-16)*i/(n*2),476,500,3,P_.s);q.fillStyle=lkL(P_.s,.1);q.fillRect(x0+4,480,L-8,2);
 /* the vault from outside: a long half cylinder; light on its crest */
 {const t=q.createLinearGradient(0,cap-32,0,cap+4);t.addColorStop(0,lkL(P_.b,-.2));t.addColorStop(.3,lkL(P_.b,.34));t.addColorStop(.62,lkL(P_.b,.1));t.addColorStop(1,lkL(P_.b,-.12));q.fillStyle=t;q.beginPath();q.moveTo(x0-10,cap+4);q.lineTo(x0-10,cap-24);q.quadraticCurveTo(x0-10,cap-32,x0-2,cap-32);q.lineTo(x1+2,cap-32);q.quadraticCurveTo(x1+10,cap-32,x1+10,cap-24);q.lineTo(x1+10,cap+4);q.closePath();q.save();q.fill();q.clip();
  q.fillStyle='rgba(50,18,4,.17)';for(let j=0;j<6;j++){const y=cap-30+j*j*1.15+j*1.2;q.fillRect(x0-10,y,L+20,.8);for(let x=x0-10+(j%2)*7;x<x1+10;x+=14)q.fillRect(x,y,.8,2.4+j*2.3)}
  const s=q.createLinearGradient(x0-10,0,x1+10,0);s.addColorStop(0,'rgba(255,240,215,.2)');s.addColorStop(.5,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.34)');q.fillStyle=s;q.fillRect(x0-10,cap-34,L+20,40);q.restore()}
 /* port necks from the chamber down into the vault's back */
 for(let i=0;i<n;i++){const x=mcPort(G,i),w=hw+3;q.fillStyle='rgba(0,0,0,.26)';q.fillRect(x+w,cap-34,4,17);mcBrk(q,x-w,cap-36,2*w,20,lkL(P_.b,-.04),{foot:.22});mcBrkT(q,x-w,cap-44,2*w,9,P_.b,2)}
 /* the cut edge and the wall inside, lit by the melt */q.fillStyle=lkL(P_.in,.35);q.fillRect(x0-4,cap+1,L+8,5);q.fillStyle='rgba(120,40,0,.35)';for(let x=x0;x<x1;x+=9)q.fillRect(x,cap+1,.8,5)}
/* the inside: back wall with ports and the bath, cold (hot=0) and running (hot=1) */
function mcInside(q,G,e,hot){const{x0,x1,y0,y1,n}=G,P_=MCNP[e],C4=hot?MCNG[e]:['#33160c','#4c2110','#66311a','#7d4526'],L=x1-x0,cap=y0-20,hw=mcPHw(e);
 const w=q.createLinearGradient(0,cap,0,y0);w.addColorStop(0,hot?mix(P_.in,'#e8742a',.42):lkL(P_.in,-.6));w.addColorStop(1,hot?mix(P_.in,'#ffc05c',.6):lkL(P_.in,-.46));q.fillStyle=w;q.fillRect(x0-2,cap,L+4,y0-cap+2);q.fillStyle=hot?'rgba(150,50,0,.22)':'rgba(0,0,0,.25)';for(let j=1;j<4;j++)q.fillRect(x0,cap+j*5.4,L,.8);for(let x=x0+5;x<x1;x+=10)q.fillRect(x,cap,.8,y0-cap);
 const s=q.createLinearGradient(0,cap,0,cap+9);s.addColorStop(0,'rgba(60,14,0,.55)');s.addColorStop(1,'rgba(60,14,0,0)');q.fillStyle=s;q.fillRect(x0-2,cap,L+4,9);
 for(let i=0;i<n;i++){const x=mcPort(G,i);q.fillStyle=hot?'#ffdf9e':lkL(P_.in,-.3);mcArch(q,x,y0,hw+2,17);q.fill();q.fillStyle=hot?'#8a2f0c':'#150a07';mcArch(q,x,y0,hw,14.5);q.fill()}
 /* the glass: orange under the batch, nearly white and clear at the far end */
 const gr=q.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,C4[0]);gr.addColorStop(.36,C4[1]);gr.addColorStop(.7,C4[2]);gr.addColorStop(.88,C4[3]);gr.addColorStop(1,C4[2]);q.fillStyle=gr;q.fillRect(x0-16,y0,L+16,y1-y0+2);
 /* deeper and darker towards the back and along the walls; the vault mirrored in the surface */
 const d=q.createLinearGradient(0,y0,0,y1);d.addColorStop(0,hot?'rgba(150,46,0,.5)':'rgba(0,0,0,.5)');d.addColorStop(.2,hot?'rgba(190,70,0,.1)':'rgba(0,0,0,.1)');d.addColorStop(.6,'rgba(255,255,255,0)');d.addColorStop(1,hot?'rgba(120,34,0,.34)':'rgba(0,0,0,.4)');q.fillStyle=d;q.fillRect(x0-16,y0,L+16,y1-y0+2);
 if(hot)for(let i=0;i<n;i++){const x=mcPort(G,i),t=q.createLinearGradient(0,y0,0,y0+46);t.addColorStop(0,'rgba(255,246,210,.6)');t.addColorStop(1,'rgba(255,246,210,0)');q.fillStyle=t;q.beginPath();q.moveTo(x-hw,y0);q.lineTo(x+hw,y0);q.lineTo(x+hw*.5,y0+46);q.lineTo(x-hw*.6,y0+46);q.fill()}
 q.lineCap='round';for(let i=0;i<9;i++){const x=x0+L*(.42+.55*hsh(i*3.3)),y=y0+14+hsh(i*7.1)*(y1-y0-26),l=10+16*hsh(i*5);q.strokeStyle=hot?'rgba(255,255,244,.3)':'rgba(255,220,190,.14)';q.lineWidth=1.2+1.6*hsh(i);q.beginPath();q.moveTo(x-l/2,y);q.quadraticCurveTo(x,y+(i%2?3:-3),x+l/2,y);q.stroke()}q.lineCap='butt'}
/* everything in front of the glass: ribs, end walls, rim, front wall, south regenerator, dog-house */
function mcFront(q,G,e){const{x0,x1,y0,y1,n,w0,w1}=G,P_=MCNP[e],f=e>=5,hw=mcPHw(e),L=x1-x0,cap=y0-24,ft=y1+8+MCNH;
 /* ribs of the vault: lit on the left, warm from below on the right */
 for(let i=1;i<n;i++){const x=x0+L*i/n,w=f?5:7;q.fillStyle='rgba(120,34,0,.3)';q.fillRect(x+w/2,y0,5,y1-y0);const t=q.createLinearGradient(0,cap,0,y1);t.addColorStop(0,lkL(P_.b,.38));t.addColorStop(.3,lkL(P_.b,.14));t.addColorStop(1,lkL(P_.b,-.3));q.fillStyle=t;q.fillRect(x-w/2,cap,w,y1-cap+3);q.fillStyle='rgba(255,170,70,.55)';q.fillRect(x+w/2-1.4,cap+8,1.6,y1-cap-6);q.fillStyle='rgba(255,246,226,.4)';q.fillRect(x-w/2,cap,1,y1-cap);q.fillStyle='rgba(50,18,4,.3)';for(let y=cap+6;y<y1;y+=8)q.fillRect(x-w/2,y,w,.8)}
 /* end walls: the vault's gables */
 const gab=(x,w,k)=>{const t=q.createLinearGradient(0,cap-20,0,y1+8);t.addColorStop(0,lkL(P_.b,k+.24));t.addColorStop(1,lkL(P_.b,k-.12));q.fillStyle=t;lkRR(q,x,cap-20,w,y1+8-cap+20,3);q.fill();q.fillStyle='rgba(50,18,4,.2)';for(let y=cap-14;y<y1;y+=7)q.fillRect(x,y,w,.8);q.fillStyle='rgba(255,246,226,.35)';q.fillRect(x,cap-18,1.1,y1-cap+20)};
 gab(x0-11,11,.08);gab(x1,11,-.16);
 /* the dog-house: a pocket in the west wall where the batch goes in */
 q.fillStyle='#2a130b';lkRR(q,x0-14,y0+28,15,42,2);q.fill();{const t=q.createLinearGradient(x0-14,0,x0+1,0);t.addColorStop(0,'rgba(255,150,60,.1)');t.addColorStop(1,'rgba(255,160,60,.85)');q.fillStyle=t;q.fillRect(x0-14,y0+30,15,38)}mcBlk(q,x0-20,y1+4,12,5,14,P_.b);
 /* front rim and front wall */
 mcBrkT(q,x0-11,y1-1,L+22,9,P_.b);q.fillStyle='rgba(255,190,90,.55)';q.fillRect(x0,y1-1.6,L,1.4);
 if(P_.pan)mcPan(q,x0-11,y1+8,L+22,MCNH,P_.pan,8);else mcBrk(q,x0-11,y1+8,L+22,MCNH,lkL(P_.b,-.1),{foot:.44});q.fillStyle='rgba(255,240,215,.4)';q.fillRect(x0-10,y1+7.6,L+20,1);
 /* buckstays and the long steel beams that hold the walls together */
 const beam=(y,h)=>{const t=q.createLinearGradient(0,y,0,y+h);t.addColorStop(0,lkL(P_.s,.45));t.addColorStop(.4,P_.s);t.addColorStop(1,lkL(P_.s,-.5));q.fillStyle='rgba(0,0,0,.26)';q.fillRect(x0-12,y+h,L+24,2.4);q.fillStyle=t;q.fillRect(x0-12,y,L+24,h)};beam(y1+13,4.4);
 for(let i=0;i<=n;i++){const x=clamp(x0+L*i/n,x0-6,x1+6)+(i===0?-5:i===n?5:0);mcPost(q,x,y1-6,ft,f?5:6,P_.s)}
 /* south ports: necks rising from the chambers to the wall, each with a burner */
 for(let i=0;i<n;i++){const x=mcPort(G,i);if(n===3&&i===1)continue;if(n===5&&i===2)continue;const w=hw+2;q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+w,y1+24,4,26);const tp=q.createLinearGradient(0,y1+14,0,y1+32);tp.addColorStop(0,lkL(P_.b,-.06));tp.addColorStop(1,lkL(P_.b,.36));q.fillStyle=tp;q.beginPath();q.moveTo(x-w+2,y1+16);q.lineTo(x+w-2,y1+16);q.lineTo(x+w,y1+31);q.lineTo(x-w,y1+31);q.fill();mcBrk(q,x-w,y1+31,2*w,20,P_.b,{foot:.3});q.fillStyle='#2a120a';mcArch(q,x,y1+46,4.5,10);q.fill()}
 /* south regenerator: two low chambers with arched cleaning doors */
 for(const[a,b]of[[x0+2,784],[816,x1-2]]){mcBlk(q,a,ft+7,b-a,9,17,P_.b,{foot:.5});q.fillStyle=lkL(P_.s,.05);q.fillRect(a,ft-9,b-a,1.8);for(let x=a+9;x<b-6;x+=15){q.fillStyle='#1d110c';mcArch(q,x,ft+5,3.6,9);q.fill();q.fillStyle='rgba(255,220,180,.25)';q.fillRect(x-3.6,ft+4.4,7.2,.8)}}
 /* skimming door in the middle, with its sill */
 q.fillStyle=lkL(P_.s,-.45);lkRR(q,785,y1+9,30,42,2);q.fill();lkBox(q,788,y1+10,24,3,38,lkL(P_.s,.1),{r:2});q.fillStyle='#160d0a';q.fillRect(792,y1+27,16,16);const dg=q.createLinearGradient(0,y1+27,0,y1+43);dg.addColorStop(0,'rgba(255,140,40,.25)');dg.addColorStop(1,'rgba(255,190,90,.95)');q.fillStyle=dg;q.fillRect(793,y1+33,14,10);q.fillStyle='#23262b';q.fillRect(790,y1+43,20,3);
 /* the outlet end */
 if(f){/* waist, conditioning end, canal */const bx=(a,b,c,d,H)=>{if(P_.pan){mcPan(q,a,d,b-a,H,P_.pan,2);mcBrkT(q,a,c,b-a,d-c,P_.b)}else{mcBrk(q,a,d,b-a,H,lkL(P_.b,-.12),{foot:.42});mcBrkT(q,a,c,b-a,d-c,P_.b)}q.fillStyle='rgba(255,246,226,.4)';q.fillRect(a+.5,d-.4,b-a-1,1)};
  bx(w1,942,566,604,20);bx(x1+9,w0+2,560,612,40);bx(w0-8,w1+8,540,630,46);mcPost(q,w0-4,626,676,4.4,P_.s);mcPost(q,w1+4,626,676,4.4,P_.s)}
 else{/* round working end: the wall below its rim */const H=44;q.save();mcWEnd(q,G,0,H);q.rect(w0-6,590,w1-w0-16,30+H);const t=q.createLinearGradient(w0-6,0,w1+2,0);t.addColorStop(0,lkL(P_.b,.02));t.addColorStop(.3,lkL(P_.b,.12));t.addColorStop(1,lkL(P_.b,-.5));q.fillStyle=t;q.fill();q.beginPath();q.moveTo(w0-6,585);q.lineTo(w1+4,585);q.lineTo(w1+4,585+H);q.bezierCurveTo(w1+3,610+H,w1-8,624+H,w1-22,624+H);q.lineTo(w0-6,624+H);q.fill();q.clip();
  q.fillStyle='rgba(40,14,4,.24)';for(let j=0;j<9;j++){const y=614+j*6.4;q.beginPath();q.moveTo(w0-6,y);q.quadraticCurveTo(w1-10,y,w1+4,y-26);q.lineTo(w1+4,y-25);q.quadraticCurveTo(w1-10,y+1,w0-6,y+1);q.fill()}const s=q.createLinearGradient(0,630,0,668);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.42)');q.fillStyle=s;q.fillRect(w0-6,600,w1-w0+12,70);
  /* a steel hoop round it */q.strokeStyle=lkL(P_.s,-.3);q.lineWidth=5;q.beginPath();q.moveTo(w0-6,641);q.lineTo(w1-22,641);q.quadraticCurveTo(w1+4,638,w1+4,604);q.stroke();q.strokeStyle=lkL(P_.s,.3);q.lineWidth=2.6;q.stroke();q.restore();
  mcWEnd(q,G,0);const r=q.createLinearGradient(w0,546,w1,624);r.addColorStop(0,lkL(P_.b,.45));r.addColorStop(1,lkL(P_.b,.02));q.fillStyle=r;q.fill();q.strokeStyle='rgba(255,246,226,.4)';q.lineWidth=1;q.stroke();mcBlk(q,x1+9,650,w0-x1-10,60,24,lkL(P_.b,-.08))}
 }
/* the glass in the working end, cold and running */
function mcEndGlass(q,G,e,hot){const{x1,w0,w1}=G,C4=hot?MCNG[e]:['#33160c','#4c2110','#66311a','#7d4526'];const gr=q.createLinearGradient(w0,552,w1,616);gr.addColorStop(0,C4[1]);gr.addColorStop(.45,C4[2]);gr.addColorStop(1,C4[1]);
 if(e>=5){q.fillStyle='#3a1a0c';q.fillRect(x1+3,565,w0-x1+4,42);lkRR(q,w0-2,546,w1-w0+4,78,3);q.fill();q.fillRect(w1-2,575,26,20);q.fillStyle=gr;q.fillRect(x1+2,567,w0-x1+6,40);lkRR(q,w0,548,w1-w0,76,3);q.fill();q.fillRect(w1-4,577,30,17);q.fillStyle='rgba(120,40,0,.3)';q.fillRect(w0,548,w1-w0,5)}
 else{mcWEnd(q,G,7);q.fillStyle='#3a1a0c';q.fill();mcWEnd(q,G,8.5);q.fillStyle=gr;q.fill();q.fillStyle=C4[1];q.fillRect(w1-8,577,26,14);q.save();mcWEnd(q,G,8.5);q.clip();q.fillStyle='rgba(120,30,0,.32)';q.fillRect(w0-6,554,w1-w0+8,6);q.restore()}
 q.strokeStyle=hot?'rgba(255,255,240,.5)':'rgba(255,220,190,.16)';q.lineCap='round';q.lineWidth=1.8;q.beginPath();q.moveTo(w0+6,566);q.quadraticCurveTo(w0+20,560,w1-14,567);q.moveTo(w0+8,604);q.quadraticCurveTo(w0+18,609,w1-18,604);q.stroke();q.lineCap='butt'}
/* the chimney both chambers draw to */
function mcStack(q,e){const c=MCNP[e].stack,x=880,y=506;if(e>=5)lkCone(q,x,y,11,9.5,136,c,{bands:[[0,8,lkL(c,-.25)],[60,3],[122,6,MCNP[e].s]],open:'#17120f'});else{lkBox(q,x-14,y-8,28,16,16,c,{r:2});lkCone(q,x,y-2,11,8.5,136,c,{z:14,bands:[[40,2.4],[84,2.4],[127,8,lkL(c,-.2)]],open:'#17120f'});for(let i=6;i<130;i+=5){q.fillStyle='rgba(30,10,4,.16)';q.beginPath();q.ellipse(x,y-(i+16)*OK,11-i*.018,3.9,0,0,PI);q.ellipse(x,y-(i+17)*OK,11-i*.018,3.9,0,PI,0,true);q.fill()}}}
function mcTank(){const e=era(),G=mcGeo(),C4=mcG(),{x0,x1,y0,y1,n,w0,w1}=G,L=x1-x0,run=mcRunning(),cy=608,t=RM?0:T,hw=mcPHw(e);
 const k=clamp(.55+.45*(F.bath+F.solid)/fcap(),0,1)*(run?1:.6),lvE=lv('kull')>0&&e>=4,box=[640,430,960,716];
 lkPut(lkCache('mcFB'+e,box[2]-box[0],box[3]-box[1],-box[0],-box[1],q=>{mcBack(q,G,e)}),0,0);
 laHC('mcI'+e,670,520,950,650,k,(q,h)=>mcInside(q,G,e,h));
 g.save();g.beginPath();g.rect(x0-13,y0,L+13,y1-y0);g.clip();
 /* the melt turns slowly over: bright streaks that wander */if(!RM){g.strokeStyle=rgba('#fffdf0',.2*k);g.lineWidth=2.4;g.beginPath();for(let i=0;i<6;i++){const y=y0+16+i*(y1-y0-26)/5,o=((i*37+t*5)%80)-40;g.moveTo(x0+L*.48+o,y);g.quadraticCurveTo(x0+L*.62+o,y+(i%2?5:-5),x0+L*.76+o,y)}g.stroke()}
 /* the electrodes: molybdenum rods standing in the glass; you see them through it, with a warmer patch round each. No arc, no sparks */
 if(lvE)for(let i=0;i<n*2;i++){const x=x0+L*(i+.5)/(n*2)+(e>=5?2:0),q=RM?.8:.75+.25*Math.sin(t*1.1+i);for(const y of[y0+30,y1-18]){glowIn(x,y,17,'#fffbe0',.7*q*k);g.fillStyle='rgba(74,44,34,.5)';g.fillRect(x-1.7,y-9,3.4,16);g.fillStyle='rgba(255,240,215,.5)';g.fillRect(x-1.7,y-9,1,16)}}
 /* the batch: loose piles pushed in at the dog-house (container tanks), a wide even blanket that breaks up into floes (float) */
 {const f=e>=5,cov=clamp(.34+.26*F.solid/fcap(),.3,.6)*L*(f?1.1:1),sp=run&&!RM?.014:0,N=f?52:26;
  for(let i=N-1;i>=0;i--){const u=i/N+t*sp,p=u%1,c=floor(u)+i*17,sd=(hsh(c*3.1)-.5)*2,wy=f?min(1,.55+p*2):min(1,.3+p*1.7),y=(f?lerp(cy,(y0+y1)/2,min(1,p*3)):cy-p*12)+sd*wy*((y1-y0)/2-9),x=x0-8+p*cov,s=(f?.86:1.12)*(1-p*.72)*(.75+.5*hsh(c));
   if(p>.93)continue;const l=mcLump(((c%4)+4)%4,e);g.globalAlpha=clamp((1-p)*1.9,0,1);g.drawImage(l.e,x-l.ax*s,y-l.ay*s,l.w*s,l.h*s)}g.globalAlpha=1}
 g.restore();
 /* flames: one side fires while the other side's chambers take the waste heat, then they change over */
 {const P_=RM?0:t%28,side=P_<14?-1:1,ph=P_%14,a=(ph<.8?ph/.8:ph>13.2?(14-ph)/.8:1)*(run?1:0);G.side=side;G.fa=a;
  if(a>.02){const fl=mcFlame(),ga=g.globalAlpha,co=g.globalCompositeOperation;for(let i=0;i<n;i++){const x=mcPort(G,i);if(side<0){g.fillStyle=rgba('#fff3c8',.95*a);mcArch(g,x,y0,hw-1.5,12.5);g.fill()}
   const ln=(.8+(RM?0:.05*Math.sin(t*9+i*2.1)))*a,w=(e>=5?.62:.95)*(1+.14*min(4,lv('lans')))*(1+(RM?0:.05*Math.sin(t*6.3+i)));g.globalCompositeOperation='lighter';g.globalAlpha=ga*a*.8;g.save();g.translate(x,side<0?y0-5:y1-2);g.scale(w,-side*ln);g.drawImage(fl.e,-fl.ax,-fl.ay,fl.w,fl.h);g.restore();g.globalAlpha=ga;g.globalCompositeOperation=co}}}
 lkPut(lkCache('mcFF'+e,box[2]-box[0],box[3]-box[1],-box[0],-box[1],q=>mcFront(q,G,e)),0,0);
 laHC('mcE'+e,850,536,960,630,k,(q,h)=>mcEndGlass(q,G,e,h));
 if(e>=5){/* water-cooled stirrers in the waist, and the tweel: the gate that sets the flow */
  for(let i=0;i<2;i++){const y=578+i*18,a=t*(run?1.4:0)+i;g.strokeStyle='#5b636d';g.lineWidth=2.6;g.beginPath();g.moveTo(877-Math.cos(a)*5,y-Math.sin(a)*2.4);g.lineTo(877+Math.cos(a)*5,y+Math.sin(a)*2.4);g.stroke();g.fillStyle='#d9e0e6';g.fillRect(875.8,y-13,2.4,13)}
  lkPut(lkCache('mcTw'+e,30,60,15,58,q=>{for(const s of[-11,8])lkBox(q,s,-2,3,3,70,MCNP[e].s,{r:1});lkBox(q,-9,-5,17,3,30,'#dfe6ea',{r:1,z:14});lkBox(q,-13,-3,26,4,6,MCNP[e].s,{r:1,z:68})}),935,596)}
 glDirt('t'+e,[[x0+2,484,L-4,30],[x0-10,y1+12,L+20,MCNH-4]],[[786,y1,814,y1+58]]);
 /* the firing side's port necks glow; the south burners' flames show in their arches */
 if(G.fa>.02)for(let i=0;i<n;i++){const x=mcPort(G,i);if(G.side<0){glowIn(x,y0-52,13,'#ffa040',.5*G.fa)}else if(i!==(n>>1)){g.fillStyle=rgba('#ffc260',.95*G.fa);mcArch(g,x,y1+45,3.2,7.4);g.fill();glowIn(x,y1+42,13,'#ff9a3c',.6*G.fa)}}
 mcElec(G,lvE);mcCharger(G,e);
 /* what stands so high that people walk behind it: the chimney, and the north regenerator once more */
 lkUp(880,503,[866,418,894,506],()=>lkPut(lkCache('mcST'+e,44,118,22,106,q=>{q.translate(-880,-506);mcStack(q,e)}),880,506));
 lkTall(492,[x0,460,x1,492],()=>{const c=lkCache('mcFB'+e,box[2]-box[0],box[3]-box[1],-box[0],-box[1],q=>mcBack(q,G,e));g.drawImage(c.e,0,0,c.e.width,(492-box[1])*2,box[0],box[1],c.w,492-box[1])})}
/* a soft spot of light */
function glowIn(x,y,r,col,a){const c=glowSpr(col),ga=g.globalAlpha;g.globalAlpha=ga*min(1,a);try{g.drawImage(c,x-r,y-r,r*2,r*2)}catch(e){}g.globalAlpha=ga}
/* electrode holders low in the front wall: copper clamps on a busbar, fed from the boost transformer */
function mcElec(G,on){if(!on)return;const e=era(),L=G.x1-G.x0;lkPut(lkCache('mcEl'+e,340,120,-640,-630,q=>{const y=G.y1+28;lkPipe(q,[[G.x0-26,560,0],[G.x0-26,y,0],[G.x0-4,y,0]],5,'#3a3432');q.fillStyle='rgba(0,0,0,.3)';q.fillRect(G.x0-8,y+3,L+14,3);const b=q.createLinearGradient(0,y-2.5,0,y+3);b.addColorStop(0,'#f6cf9c');b.addColorStop(.5,'#c98a4e');b.addColorStop(1,'#7c4c22');q.fillStyle=b;q.fillRect(G.x0-8,y-2.5,L+14,5.5);
  for(let i=0;i<G.n*2;i++){const x=G.x0+L*(i+.5)/(G.n*2)+(e>=5?2:0);if(x>784&&x<816)continue;lkCyl(q,x,y-2,3.6,14,'#c98a4e',{top:'#f0c890'});lkCyl(q,x,y-10,2,10,'#aab3bb')}}),0,0)}
const cy0=608;
/* the batch charger at the dog-house: a hopper with a pusher that shoves pile after pile in (container tanks); a wide blanket feeder (float) */
function mcCharger(G,e){const x=G.x0-14,run=mcRunning()&&(F.state==='melt'||F.state==='refine'),f=e>=5,p=run&&!RM?.5-.5*Math.cos(T*(f?1.6:2.4)):.2,col=f?MCNP[e].s:'#6b8072';
 /* the pile in the mouth, then the pusher plate */{const l=mcLump(1,e),l2=mcLump(2,e);for(const[dy,c]of f?[[-13,l],[-4,l2],[5,l],[14,l2]]:[[-7,l],[6,l2]])lkPut(c,x-1+p*5,cy0+dy)}
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-16+8*p,cy0-(f?19:13),4,f?42:30);g.fillStyle='#8f98a3';g.fillRect(x-19+8*p,cy0-(f?22:16),4.4,f?42:30);g.fillStyle='#d6dde3';g.fillRect(x-19+8*p,cy0-(f?22:16),1.4,f?42:30);g.fillStyle='#4a525b';g.fillRect(x-34,cy0-2,16+8*p,5);g.fillStyle='#9aa3ad';g.fillRect(x-34,cy0-2,16+8*p,1.4);
 lkPut(lkCache('mcHo'+e,70,96,46,62,q=>{const h=f?46:38,w=f?22:28,d=f?52:36,yy=f?-22:-14;for(const a of[0,w-5])lkBox(q,-w-16+a,yy+d-6,5,6,18,'#59616b',{r:1});lkBox(q,-w-18,yy,w+4,d,h-14,col,{r:3,z:10});/* open top full of batch */const Y=yy-(h-4)*OK;q.fillStyle='#1b201d';lkRR(q,-w-15,Y+3,w-2,d-6,2);q.fill();q.save();lkRR(q,-w-15,Y+3,w-2,d-6,2);q.clip();for(let i=0;i<(f?9:6);i++){const l=mcLump(i%4,e);q.drawImage(l.e,-w/2-16-l.ax*.8+(hsh(i)-.5)*6,Y+4+i*(d-8)/(f?9:6)-l.ay*.6,l.w*.8,l.h*.8)}q.restore();if(!f)eaHaz(q,-w-16,yy+d-h*OK+2+13,w,3.4)}),x,cy0)}
{const X0=drawFurnace;drawFurnace=function(){if(!mcF())return X0();if(inView(F.x,F.y,260))mcTank()}}
/* shadows of the furnace: vault, chambers, working end, chimney (5o_depth's old furnace shapes are for eras 0–2 only) */
DPG.push(A=>{if(!mcF())return;const G=mcGeo();A(dpBox(G.x0-10,520,G.x1-G.x0+20,184,54));A(dpBox(G.w0-8,560,G.w1-G.w0+14,112,34));A(dpProf(880,506,[[0,12],[150,9]]));A(dpBox(G.x0-46,cy0-10,30,34,24))});
/* the round hearth under the old furnace becomes a rectangular floor (called from bakeOn, 2_gfx.js) */
function mcPlat(f){if(!mcF())return false;const old=era()<5,x=652,y=478,w=300,h=242;f.fillStyle='rgba(16,10,8,.26)';SK.rr(f,x+3,y+5,w,h,8);f.fill();f.fillStyle=old?'#75655a':'#8c8d8a';SK.rr(f,x,y,w,h,8);f.fill();f.save();SK.rr(f,x,y,w,h,8);f.clip();for(let j=0,b=y;b<y+h;b+=13,j++)for(let a=x-(j%2)*13;a<x+w;a+=26){const k=hsh(a*1.3+b*2.1);f.fillStyle=k>.5?`rgba(255,238,214,${(k-.5)*.2})`:`rgba(20,8,2,${(.5-k)*.26})`;f.fillRect(a+.6,b+.6,24.8,11.8)}f.restore();f.strokeStyle='rgba(255,240,216,.3)';f.lineWidth=2.4;SK.rr(f,x+1.4,y+1.4,w-2.8,h-2.8,7);f.stroke();return true}
{const X0=rebuildSolids;rebuildSolids=function(){X0();if(!mcF())return;const i=SOLIDS.findIndex(s=>s.r===98&&s.x===POS.F.x);if(i>=0)SOLIDS[i]={x:688,y:490,w:216,h:214}}}
/* no bucket over an open roof, no arcs, no sparks */
{const X0=drawBucketFlight;drawBucketFlight=function(){if(!mcF())return X0()}}
{const X0=arcVis;arcVis=function(){return mcF()?0:X0()}}
{const X0=furnAct;furnAct=function(){if(!mcF())return X0();return F.stop?.1:F.state==='melt'||F.state==='refine'?.8:.55}}
{const X0=emSparks;emSparks=function(){if(mcAll())return;return X0()}}
{const X0=spark;spark=function(...a){if(mcAll()&&!FUT())return;return X0(...a)}}
{const X0=bolt;bolt=function(...a){if(mcAll())return;return X0(...a)}}
{const X0=plume;plume=function(x,y,...a){if(mcAll()&&x===POS.pit.x&&y===POS.pit.y-30)return;if(mcF()&&x===F.x&&y===F.y-90){x=880;y=418}return X0(x,y,...a)}}
{const X0=stream;stream=function(x0,y0,x1,y1,w){if(mcAll()&&(F.L&&x1===F.L.x&&y1===F.L.y-6||x1===POS.pit.x&&y1===POS.pit.y-4))return;return X0(x0,y0,x1,y1,w)}}
/* the engine lights each ladle wherever its crane carries it: the light follows the channel instead (mcSlugs) */
{const X0=glowC;glowC=function(x,y,r,col,a){if(mcAll()){if(col===C.arc&&(x===POS.lf.x||x===F.x))return;if(r===90&&col===C.molten&&LADLES.some(l=>l.x===x&&l.y===y))return;if(x===POS.pit.x&&y===POS.pit.y)a*=.25;if(mcF()&&x===F.x&&y===F.y&&era()>=5)a*=.5}return X0(x,y,r,col,a)}}

/* ===== charging: cullet hopper and belt (eras 3–4), the long batch-and-cullet belt (eras 5–6) ===== */
/* cullet and batch lying on a belt between xa and xb; j numbers the pieces so that they ride along */
function mcHopper(){const cx=POS.drop.x,cy=POS.drop.y,f=clamp(S.chg/chgCap(),0,1),run=mcRunning()&&S.chg+F.solid>.01&&(F.state==='melt'||F.state==='refine'),xa=cx+24,xb=652;if(!inView(cx+110,cy,190))return;
 lkPut(lkCache('mcBe3',230,60,10,24,q=>{const L=xb-xa;q.fillStyle='rgba(0,0,0,.24)';q.fillRect(4,14,L,14);for(let x=14;x<L;x+=42){mcPost(q,x,8,24,4,'#59646a');lkBox(q,x-5,22,10,4,3,'#4a5358',{r:1})}
   const t=q.createLinearGradient(0,9,0,16);t.addColorStop(0,'#9fb0a4');t.addColorStop(.3,'#6b7f72');t.addColorStop(1,'#3b4a41');q.fillStyle='#8b9c90';q.fillRect(0,-11,L,3);q.fillStyle='#22282a';q.fillRect(0,-8,L,17);const b=q.createLinearGradient(0,-8,0,9);b.addColorStop(0,'rgba(0,0,0,.4)');b.addColorStop(.4,'rgba(255,255,255,.08)');b.addColorStop(1,'rgba(0,0,0,.2)');q.fillStyle=b;q.fillRect(0,-8,L,17);q.fillStyle=t;q.fillRect(0,9,L,7);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(0,9,L,1);for(let x=8;x<L;x+=14){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x,11,2,3)}}),xa,cy);
 {const ph=lePhase('mchop',run&&!RM)*22,L=xb-xa,n=floor(L/8),o=ph%8,k=floor(ph/8);for(let i=0;i<n;i++){const j=i-k,x=xa+i*8+o;mcShard(g,x+2,cy+(hsh(j*2.3)-.5)*10,2.3+1.7*hsh(j),j);if(hsh(j*5.7)>.4)mcShard(g,x+6,cy+(hsh(j*4.1)-.5)*11,2,j+5)}}
 /* the receiving hopper: four sloping steel plates in a frame, cullet inside */
 lkPut(lkCache('mcHp3',100,110,50,60,q=>{const c='#6f8678';for(const a of[-31,25])lkBox(q,a,22,6,6,18,'#4b5a51',{r:1});lkBox(q,-34,-28,68,54,24,c,{r:3,z:8});const Y=-28-32*OK;/* funnel */const P=(a,k)=>{q.fillStyle=lkL(c,k);q.beginPath();a.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.fill()},x0=-29,x1=29,y0=Y+5,y1=Y+49,u=13,v0=Y+22,v1=Y+37;P([[x0,y0],[x1,y0],[u,v0],[-u,v0]],-.3);P([[x0,y0],[-u,v0],[-u,v1],[x0,y1]],-.5);P([[x1,y0],[u,v0],[u,v1],[x1,y1]],.05);P([[x0,y1],[-u,v1],[u,v1],[x1,y1]],.2);q.fillStyle='#14181a';q.fillRect(-u,v0,2*u,v1-v0);eaHaz(q,-33,21-8*OK-7,66,4)}),cx,cy);
 const R=.4+.6*f;if(f>0){g.save();g.beginPath();g.rect(cx-29,cy-43,58,44);g.clip();g.fillStyle='#7d9a8c';SK.ell(g,cx,cy-19,28*R,20*R);g.fill();for(let i=0,n=Math.round(50*f)+3;i<n;i++){const a=hsh(i*3.1)*TAU,r=Math.sqrt(hsh(i*5.3));mcShard(g,cx+Math.cos(a)*r*27*R,cy-19+Math.sin(a)*r*19*R-(1-r)*7*f,3+2.2*hsh(i),i)}g.restore()}}
/* the layer on the long belt: the engine keeps the tonnes in cells along it; cullet first, batch on top of it after the batch chute */
function mcLayer(xa,xb,y,w,batch){const cap=csCap(),sp=5,pos=CSB.pos,o=((pos%sp)+sp)%sp,k0=floor(pos/sp),n=Math.ceil((xb-xa)/sp)+1,rc=era()>=6?1.4:1;if(y+60<VY0||y-60>VY1)return;
 for(let i=0;i<n;i++){const x=xa+i*sp+o;if(x>xb)break;if(x<VX0-8||x>VX1+8)continue;const d=clamp(CSB.m[csI(x)]/cap,0,1),j=i-k0;if(d<.015)continue;
  if(batch){const h=w*(.3+.16*d)*(.9+.2*hsh(j*3.3));g.fillStyle='#b9a888';SK.ell(g,x+1,y+1.6,4.4,h);g.fill();g.fillStyle=hsh(j*2.2)>.5?'#f6f0e2':'#e8dfca';SK.ell(g,x,y,4.2,h);g.fill()}
  for(let l=0;l<(batch?2*rc:4);l++){if(hsh(j*3.17+l*11.3)>d*1.15*(batch?.7*rc:1))continue;mcShard(g,x+hsh(j+l)*3,y+((l+.5)/(batch?2*rc:4)-.5+(hsh(j*1.7+l)-.5)*.2)*w*.82,2.1+2*hsh(j*5+l),j*4+l)}}}
function mcLongBelt(){const C=CSG,y=C.y,xEnd=664,st='#6f8fa0';
 if(inView((30+xEnd)/2,y,(xEnd-30)/2+60)){const w=24;
  /* open part along the cullet yard: a belt in a steel trough on legs */
  lkPut(lkCache('mcLB',380,80,-20,34,q=>{const x0=40,x1=C.xs+4;q.fillStyle='rgba(0,0,0,.24)';q.fillRect(x0+4,20,x1-x0,14);for(let x=62;x<x1;x+=40){mcPost(q,x,14,33,5,'#59707c');lkBox(q,x-6,30,12,5,3,'#4a5a62',{r:1})}
    q.fillStyle=lkL(st,.35);q.fillRect(x0,-18,x1-x0,4.4);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x0,-18,x1-x0,1);q.fillStyle='#24292c';q.fillRect(x0,-14,x1-x0,28);const b=q.createLinearGradient(0,-14,0,14);b.addColorStop(0,'rgba(0,0,0,.5)');b.addColorStop(.35,'rgba(255,255,255,.07)');b.addColorStop(1,'rgba(0,0,0,.24)');q.fillStyle=b;q.fillRect(x0,-14,x1-x0,28);
    const t=q.createLinearGradient(0,13,0,23);t.addColorStop(0,lkL(st,.4));t.addColorStop(.35,st);t.addColorStop(1,lkL(st,-.5));q.fillStyle=t;q.fillRect(x0,13,x1-x0,10);for(let x=48;x<x1;x+=20){q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.arc(x+.8,18.4,2.6,0,TAU);q.fill();q.fillStyle='#c3cdd3';q.beginPath();q.arc(x,18,2.2,0,TAU);q.fill()}
    lkBox(q,24,-18,20,40,16,'#5b7886',{r:3});lkBox(q,24,-4,16,14,14,'#3f86ac',{r:2,z:16})}),0,y);
  mcLayer(52,C.xs,y,w,false);
  /* the tail drum turns with the belt */g.fillStyle='#aab6bd';g.fillRect(46,y-13,4,26);g.fillStyle='#4a565c';g.fillRect(46,y-13+((((CSB.v>.5?CSB.pos:0)*.7)%26)+26)%26*.9,4,3);
  for(const d of CSB.drops){const k=(T-d.t)/.55;if(k<0||k>1)continue;for(let q=0;q<9;q++)mcShard(g,d.x+(hsh(q*3.1+d.t)-.5)*30,lerp(y-28,y,ease(min(1,k*1.6)))+(hsh(q*7.7+d.t)-.5)*w*.7,2.4+hsh(q)*2,q)}
  /* the covered gallery to the furnace: seen through its long window the belt runs on, with batch over the cullet */
  lkPut(lkCache('mcGB',310,60,0,30,q=>{q.fillStyle='#20262a';q.fillRect(0,-14,xEnd-C.xs,28)}),C.xs,y);mcLayer(C.xs,xEnd,y+1,w,true);
  lkPut(lkCache('mcGA',350,110,10,60,q=>{q.translate(-C.xc,0);const x0=C.xs-2,x1=xEnd,c='#b9c8cd';q.fillStyle='rgba(0,0,0,.24)';q.fillRect(x0+4,28,x1-x0,8);
    /* roof: a long half round, lit from above left */const t=q.createLinearGradient(0,-36,0,-12);t.addColorStop(0,lkL(c,-.08));t.addColorStop(.3,lkL(c,.55));t.addColorStop(.65,lkL(c,.1));t.addColorStop(1,lkL(c,-.3));q.fillStyle=t;lkRR(q,x0,-36,x1-x0,25,4);q.fill();q.fillStyle='rgba(20,40,50,.14)';for(let x=x0+8;x<x1;x+=8)q.fillRect(x,-35,.8,23);
    /* glass */const g1=q.createLinearGradient(0,-12,0,13);g1.addColorStop(0,'rgba(20,40,50,.42)');g1.addColorStop(.4,'rgba(170,215,230,.1)');g1.addColorStop(1,'rgba(190,230,240,.24)');q.fillStyle=g1;q.fillRect(x0,-12,x1-x0,26);q.fillStyle='rgba(255,255,255,.24)';for(let x=x0+10;x<x1-20;x+=48){q.beginPath();q.moveTo(x+12,-11);q.lineTo(x+20,-11);q.lineTo(x+9,13);q.lineTo(x+1,13);q.fill()}
    /* lower wall and legs */const b=q.createLinearGradient(0,13,0,30);b.addColorStop(0,lkL(c,.2));b.addColorStop(.3,lkL(c,-.12));b.addColorStop(1,lkL(c,-.5));q.fillStyle=b;q.fillRect(x0,13,x1-x0,16);q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x0,13,x1-x0,1);q.fillStyle='#5f8dab';q.fillRect(x0,22,x1-x0,2.6);for(let x=x0;x<=x1;x+=48)mcPost(q,min(x,x1-2),-13,33,4,'#7f97a3');
    /* the weigh house where the belt goes in */lkBox(q,C.xc,-18,C.xs-C.xc,48,40,'#8fa9b5',{r:3,win:[[.14,.2,.32,.4],[.54,.2,.32,.4]]});lkBox(q,C.xc+8,-12,20,16,12,'#c3d0d5',{r:2,z:40})}),C.xc,y);
  laLamp(g,C.xs-7,y+25,2.4,'#5fd38d',CSB.v>.5)}
 mcBatchHouse()}
/* the batch house over the cullet yard (eras 5–6): four raw-material silos, the weighing floor, the mixer tower, a covered belt down */
function mcBatchHouse(){const C=CSG;if(!inView(270,330,330))return;const run=CSB.v>.5,ph=lePhase('mcbh',run),y1=C.y-36;
 mcGal([[C.dx,240],[C.dx,y1]],run,ph);
 lkPut(lkCache('mcBH',420,300,-50,40,q=>{const c='#b7c6cb';
  /* four silos on the weighing floor */lkBox(q,150,138,206,100,36,c,{r:4});for(const[i,k]of[[0,'#dcc48c'],[1,'#ecece4'],[2,'#c8bca6'],[3,'#d4b09a']])mcSilo(q,178+i*50,186,20,118,mix(k,'#e2e8ea',.35),36);
  lkGrate(q,166,186-36*OK-118*OK-22,176,7,'#5d6d75');lkRail(q,166,186-154*OK-15,342,186-154*OK-15,0,'#e0b530');
  const yf=238-36*OK;for(let i=0;i<7;i++)lkWin(q,162+i*28,yf+6,13,9);
  /* dust filter with bag housings, and its stack */lkBox(q,64,120,84,68,48,lkL(c,.06),{r:3});for(let i=0;i<3;i++)lkCone(q,82+i*24,176,3,9,14,'#8fa0a8',{z:0});lkCone(q,86,140,9,8,96,'#c9d3d7',{z:48,bands:[[88,5,'#5f8dab']],open:'#1b1f22'});lkPipe(q,[[140,150,60],[182,150,60],[182,160,44]],8,'#9fb0b8');
  /* the mixer tower */lkBox(q,368,168,72,78,104,lkL(c,.1),{r:4});const y0=246;q.fillStyle='#5f8dab';q.fillRect(369,y0-8,70,4);lkWin(q,378,y0-60,12,8);lkWin(q,418,y0-60,12,8);q.fillStyle='rgba(0,0,0,.25)';SK.circ(q,406,y0-27.6,18);q.fill();q.fillStyle='#4a5f6a';SK.circ(q,404,y0-29,17.6);q.fill();q.fillStyle='#8fa6b0';SK.circ(q,403.4,y0-29.8,16.4);q.fill();q.fillStyle='#22303a';SK.circ(q,404,y0-29,13.6);q.fill();lkBox(q,386,190,34,20,12,'#8fa0a8',{r:2,z:104})}),0,0);
 {/* the mixer behind its round window */const my=217,a=ph*1.8+.6;g.fillStyle='#e9e1cd';g.beginPath();g.arc(404,my,12.6,.15,PI-.15);g.fill();g.strokeStyle='#7d8f98';g.lineWidth=3;g.beginPath();for(let i=0;i<3;i++){const b=a+i*TAU/3;g.moveTo(404,my);g.lineTo(404+Math.cos(b)*11.4,my+Math.sin(b)*11.4)}g.stroke();g.fillStyle='#d6dfe3';SK.circ(g,404,my,3.4);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(399,my-6,5,2.6,-.6,0,TAU);g.fill()}
 if(run)batchFall(404,y1-4,404,C.y-26,.8)}
{const X0=drawCharge;drawCharge=function(){if(!mcF())return X0();if(era()>=5)mcLongBelt();else mcHopper()}}
/* the engine's temperature robot (float era): an optical pyrometer on a stand that looks in through a peephole */
{const X0=drawTRob;drawTRob=function(){if(!mcF())return X0();if(!CS())return;const x=TROBP.x,y=TROBP.y;if(!inView(x,y,90))return;
 lkPut(lkCache('mcPy',90,80,30,54,q=>{for(const s of[-10,1,10]){q.strokeStyle='#2c363c';q.lineWidth=2.8;q.beginPath();q.moveTo(0,-14);q.lineTo(s,s===1?9:6);q.stroke();q.strokeStyle='#8b99a1';q.lineWidth=1;q.stroke()}lkCyl(q,0,-11,3.4,8,'#5b6a72');q.save();q.translate(0,-20);q.rotate(-2.45);const t=q.createLinearGradient(0,-6,0,6);t.addColorStop(0,'#8a979d');t.addColorStop(.6,'#dfe7ea');t.addColorStop(1,'#ffffff');q.fillStyle=t;lkRR(q,-10,-6,23,12,3);q.fill();q.fillStyle='#22303a';lkRR(q,12,-4,7,8,1);q.fill();q.fillStyle='#e0762c';q.fillRect(6,-6,2.4,12);q.restore();
   lkBox(q,18,-22,26,14,42,'#cdd7da',{r:3});q.fillStyle='rgba(0,0,0,.2)';q.fillRect(22,8,18,1)}),x,y);
 mcDial(x+31,y-6,7,clamp((gT(F.temp)-1100)/400,0,1));
 if(TROB.show>0&&TROB.n>0){const s=Math.round(gT(TROB.val)/5)*5+' °C',al=clamp(TROB.show/.6,0,1);ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(s).width+12;LBL.push({k:'trob',x:x+18,y:y-56,w,h:17,pr:0,ax:x,f:(lx,ly)=>{ctx.globalAlpha=al;ctx.fillStyle='#f8f3e4';rr(lx,ly,w,17,8);ctx.fill();txt(s,lx+w/2,ly+9,11,AMBR,800);ctx.globalAlpha=1}})}}}

/* ===== the cullet yard's crane: a grab instead of a lifting magnet ===== */
{const X0=crnMagnet;crnMagnet=function(c,st,tx,ty,x,my,mr,big,TB){if(!mcAll()||c.id!=='skrap')return X0(c,st,tx,ty,x,my,mr,big,TB);crnGrab({id:'skrap',load:0,state:c.load>0?'rise':c.state,h:c.h},st,x,my,mr*.95);if(c.load>0)for(let i=0;i<7;i++)mcShard(g,x+(hsh(i)-.5)*mr*1.4,my+(hsh(i*3)-.5)*mr,2.2+hsh(i*2)*1.6,i)}}
/* no casting crane over the shops any more: the glass runs in channels */
{const X0=drawCraneBridge;drawCraneBridge=function(c){if(mcAll()){if(c===CRANES[0])mcChannels();if(c.id==='ose')return}return X0(c)}}
{const X0=crnRunway;crnRunway=function(f,id,st){if(mcAll()&&id==='ose'&&!st)return;return X0(f,id,st)}}
{const X0=crnBeaconPt;crnBeaconPt=function(c){return mcAll()&&c.id==='ose'?{x:-9e4,y:0}:X0(c)}}

/* ===== the feeder channels =====
   From the working end (x 916) east past the forehearth (1180) to the junction at x 1262; one arm goes north to the bottle machine's
   feeder, one south to the sheet or float line. They stand on posts, so people walk under them (drawn after the people). */
const MCNX={x0:930,j:1262,z:16,n:[[1262,600],[1262,244],[1482,244]],s:[[1262,600],[1262,823],[1330,823]]};
/* where the drawn channel begins: at the tank's outlet, further west for the smaller furnaces after 1977 */
const mcWest=()=>era()>=7?882:MCNX.x0-10;
const MCNL=[MCNX.j-MCNX.x0,576,291];/* trunk, north arm, south arm */
function mcAt(b,s){if(s<=MCNL[0]||!b)return[MCNX.x0+min(s,MCNL[0]),600];s-=MCNL[0];const p=b===1?MCNX.n:MCNX.s;for(let i=1;i<p.length;i++){const l=Math.abs(p[i][0]-p[i-1][0])+Math.abs(p[i][1]-p[i-1][1]);if(s<=l||i===p.length-1){const k=min(1,s/l);return[lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)]}s-=l}}
const MCNS=[];let mcTm=0;
/* where on the channel each of the engine's ladles is now: branch and distance; it only moves forward */
function mcSlugs(){const dt=clamp(T-mcTm,0,.1);mcTm=T;const o=[];for(const L of LADLES){const q=MCNS[L.i]||(MCNS[L.i]={s:-1,b:0});if(!(L.steel>.01)||L.state==='tur'||L.state==='cast'){q.s=-1;continue}let b=0,s=60;
  const lfS=POS.lf.x-MCNX.x0;if(L.state==='carried'||L.state==='pit'||L.next==='pit'||L.next==='tur'){b=L.state==='pit'||L.next==='pit'?1:2;const to=b===1?POS.pitL:TUR,end=MCNL[0]+MCNL[b],k=L.state==='pit'?1:L.state==='carried'?1-clamp(hyp(L.x-to.x,L.y-to.y)/max(1,hyp(POS.lf.x-to.x,POS.lf.y-to.y)),0,1):0;s=lerp(lfS,end,k)}else s=clamp(L.x-MCNX.x0,0,lfS);
  if(q.s<0||s<q.s-40&&b===0||b&&q.b&&b!==q.b){q.s=s;q.b=b}else{q.b=b||q.b;q.s=RM?s:max(q.s,min(s,q.s+720*dt))}o.push([L,q])}return o}
/* the channel's looks by era: k steel casing, b cover blocks, m the gas pipe along it */
const mcChP=()=>{const e=era();return e>=8?{k:'#dfe7ea',b:'#f4f1e8',m:'#5cc3d4'}:e===7?{k:'#a9bcc2',b:'#e2d8c4',m:'#4fa79c'}:e>=5?{k:'#7f9cab',b:'#d8cbb0',m:'#d0a32e'}:e===4?{k:'#67807a',b:'#c59a74',m:'#c99a2e'}:{k:'#6a5e54',b:'#b98260',m:'#c99a2e'}};
function mcChanBake(q){const Z=MCNX.z,P_=mcChP(),W=11;
 const post=(x,y)=>{mcPost(q,x,y-Z+16,y+9,5,lkL(P_.k,-.12));lkBox(q,x-5,y+6,10,5,3,lkL(P_.k,-.3),{r:1})};
 /* a cover block with a lit top edge, and its little front */
 const blk=(x,y,w,h)=>{const k=hsh(x*3.1+y*1.7);q.fillStyle=lkL(P_.b,.06+.16*k);lkRR(q,x,y,w,h,1);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x+.5,y,w-1,.9);q.fillStyle='rgba(60,24,4,.3)';q.fillRect(x+.5,y+h-1,w-1,1)};
 const seg=(a,b)=>{const hz=a[1]===b[1],x0=min(a[0],b[0]),x1=max(a[0],b[0]),y0=min(a[1],b[1]),y1=max(a[1],b[1]);
  if(hz){for(let x=x0+12;x<x1;x+=46)post(x,y0+6);const Y=y0-Z,t=q.createLinearGradient(0,Y+9,0,Y+23);t.addColorStop(0,lkL(P_.k,.3));t.addColorStop(.3,lkL(P_.k,-.05));t.addColorStop(1,lkL(P_.k,-.52));
   q.fillStyle=lkL(P_.k,.3);q.fillRect(x0-W,Y-W,x1-x0+2*W,2*W);q.fillStyle='rgba(255,255,255,.45)';q.fillRect(x0-W,Y-W,x1-x0+2*W,1);q.fillStyle=t;q.fillRect(x0-W,Y+W-1,x1-x0+2*W,13);
   for(let x=x0-2;x<x1+6;x+=23){q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+1.6,Y+W,1.6,12);q.fillStyle=lkL(P_.k,.42);q.fillRect(x-.6,Y+W,2,12)}lkPipe(q,[[x0-W+2,Y+17,0],[x1+W-2,Y+17,0]],3.4,P_.m);
   for(let x=x0-9;x<x1+8;x+=15){blk(x,Y-9,13.8,5.4);blk(x,Y+3.4,13.8,5.6)}}
  else{for(let y=y0+16;y<y1-8;y+=92){lkBox(q,x0-16,y+4,32,5,16,lkL(P_.k,-.25),{r:1})}const g1=q.createLinearGradient(x0-W,0,x0+W,0);g1.addColorStop(0,lkL(P_.k,.5));g1.addColorStop(.5,lkL(P_.k,.18));g1.addColorStop(1,lkL(P_.k,-.3));q.fillStyle=g1;q.fillRect(x0-W,y0-Z-W,2*W,y1-y0+2*W);const t=q.createLinearGradient(0,y1-Z+9,0,y1-Z+24);t.addColorStop(0,lkL(P_.k,.3));t.addColorStop(1,lkL(P_.k,-.52));q.fillStyle=t;q.fillRect(x0-W,y1-Z+W-1,2*W,13);
   for(let y=y0-9;y<y1+8;y+=15){blk(x0-9,y-Z,5.4,13.8);blk(x0+3.6,y-Z,5.4,13.8)}lkPipe(q,[[x0+W+1,y0-Z+4,0],[x0+W+1,y1-Z-6,0]],3,P_.m)}};
 const S=MCNX.s,N=MCNX.n;if(B_('lf'))seg([1248,600],[MCNX.j-2,600]);else seg([mcWest()+10,600],[MCNX.j-2,600]);seg(N[1],N[2]);seg(N[0],N[1]);if(B_('strang')){seg(S[0],S[1]);seg(S[1],S[2])}if(B_('lf'))seg([mcWest()+10,600],[1106,600])}
DPG.push(A=>{if(!mcAll())return;const Z=26,B=(a,b)=>A(dpBar(a[0],a[1],Z,b[0],b[1],Z,9)),S=MCNX.s,N=MCNX.n;B([mcWest()+10,600],[MCNX.j,600]);B(N[0],N[1]);B(N[1],N[2]);if(B_('strang')){B(S[0],S[1]);B(S[1],S[2])}if(B_('lf')){A(dpBox(POS.lf.x-64,POS.lf.y-22,128,44,44));A(dpBar(POS.lf.x-70,430,30,POS.lf.x+70,430,30,12))}});
function mcChannels(){if(!inView(1206,533,480))return;const fut=FUT(),Z=MCNX.z,c=mcG(),e=clamp(era(),3,8);
 vBlit(vCache('mcCH|'+e+'|'+(B_('strang')?1:0)+(B_('lf')?1:0)+(era()>=7),860,205,660,650,q=>mcChanBake(q)),0,0);
 const paths=B_('lf')?[[[mcWest(),600],[1114,600]],[[1244,600],[MCNX.j,600]],MCNX.n]:[[[mcWest(),600],[MCNX.j,600]],MCNX.n];if(B_('strang'))paths.push(MCNX.s);
 const slugs=mcSlugs(),crp=lePhase('chan',slugs.length>0),mvg=slugs.length>0;/* the glass creeps on only while some is on its way */
 g.lineCap='round';g.lineJoin='round';const S1=(dy)=>{g.beginPath();for(const p of paths)p.forEach((a,i)=>i?g.lineTo(a[0],a[1]-Z+dy):g.moveTo(a[0],a[1]-Z+dy))};
 S1(0);g.strokeStyle='#4a1a08';g.lineWidth=7.4;g.stroke();g.strokeStyle=c[0];g.lineWidth=5.6;g.stroke();S1(.4);g.strokeStyle=c[1];g.lineWidth=3.6;g.stroke();
 if(!RM){g.strokeStyle=rgba(c[3],.65);g.lineWidth=1.8;g.setLineDash([9,15]);g.lineDashOffset=-crp*16;S1(.2);g.stroke();g.setLineDash([])}
 /* a thin bright line along the back of the stream: the glass is round and wet */S1(-1.7);g.strokeStyle='rgba(255,252,232,.5)';g.lineWidth=.9;g.stroke();
 /* small burners keep the glass at temperature */
 const fl=RM||!mvg?.8:.65+.35*Math.sin(T*8);g.fillStyle=rgba('#7fc4ff',.85*fl);for(let x=960;x<1250;x+=36)if(x<1120||x>1240)g.fillRect(x,600-Z+13.6,2.4,3);for(let y=290;y<590;y+=40)g.fillRect(MCNX.j+8.4,y-Z,2.6,2.4);
 for(const[L,q]of slugs){const f=clamp(L.steel/max(1,L.sm),.2,1),pth=dy=>{g.beginPath();for(let i=0;i<=6;i++){const p=mcAt(q.b,max(0,q.s-i*7*f));i?g.lineTo(p[0],p[1]-Z+dy):g.moveTo(p[0],p[1]-Z+dy)}};pth(0);g.strokeStyle=c[2];g.lineWidth=6.6;g.stroke();g.strokeStyle=c[3];g.lineWidth=4.4;g.stroke();pth(-1.4);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.2;g.stroke();const p=mcAt(q.b,q.s);glowIn(p[0],p[1]-Z,28,c[2],.75*f);
  const t=tf(L.steel)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:p[0]-w/2,y:p[1]-Z-34,w,h:15,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,10,C.moltenhi,800,'center',3)})}
 g.lineCap='butt';g.lineJoin='miter';mcFeeder()}
{const X0=drawLadle;drawLadle=function(L){if(mcAll())return;return X0(L)}}
{const X0=drawLadleCar;drawLadleCar=function(){if(mcAll())return;return X0()}}
/* the floor under the channel instead of the ladle track (called from bakeOn, 2_gfx.js) */
function mcTrack(f){if(!mcAll())return false;const fut=FUT();f.fillStyle=fut?'rgba(120,140,150,.14)':'rgba(0,0,0,.16)';f.fillRect(958,574,166,52);SK.rr(f,1112,556,136,86,6);f.fill();
 /* the walkway under the channel */f.fillStyle=fut?'rgba(255,255,255,.5)':'rgba(245,197,24,.45)';for(const x of[POS.rail.w0,POS.rail.w1-4])for(let y=560;y<640;y+=14)f.fillRect(x,y,4,8);
 /* store of refractory blocks where the spare ladles stood: pallets with stacks */if(!fut){for(let j=0;j<4;j++){const y=702+j*38;f.fillStyle='rgba(0,0,0,.24)';f.fillRect(966,y+4,54,14);lkBox(f,964,y,52,14,4,'#8a6844',{r:1});for(let i=0;i<4;i++)for(let k=0;k<3;k++){if(k===2&&hsh(i*3+j*5)<.45)continue;const c=mix('#b98a68','#e0c4a4',hsh(i+j*5+k*2));mcBlk(f,966+i*12.2,y+12-4*OK-k*6.4,11.6,9,6.4,c,{foot:.2,bh:30,bw:40})}}}return true}

/* ===== the forehearth (engine: ladle furnace): a wide, fired stretch of the channel where heat and colour are set ===== */
const MCNFR=['#2f8f5a','#2f6fc0','#a8641e','#d9b23a','#7a4aa0','#cfe3df'];/* colour frit */
function mcLFBins(q,nb,P_){/* frit bins: six small hoppers with a glass front on a steel frame */
 for(const x of[-66,-4,62])mcPost(q,x,-34,14,5,lkL(P_.k,-.15));lkBox(q,-74,-20,148,16,5,P_.k,{r:2,z:28});
 for(let i=0;i<6;i++){const x=-60+i*24,on=i<nb,c=on?MCNFR[i]:'#59646a';q.fillStyle=lkL(P_.k,-.45);q.beginPath();q.moveTo(x-8,-20);q.lineTo(x+8,-20);q.lineTo(x+3,-8);q.lineTo(x-3,-8);q.fill();lkBox(q,x-10,-22,20,13,24,lkL(P_.k,.12),{r:2,z:22});const yf=-9-46*OK;laGl(q,x-6.4,yf+3,12.8,9.6,1.6,[lkL(c,.45),c,lkL(c,-.35)],on?.82:0,'#3a454b')}
 lkPipe(q,[[-62,-5,8],[62,-5,8]],5,lkL(P_.k,.1))}
drawLF=(X0=>function(){if(!mcAll())return X0();if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,220))return;const cx=POS.lf.x,cy=POS.lf.y,Z=MCNX.z,c=mcG(),L=LADLES.find(l=>l.state==='lf'),nb=2+min(4,floor(lv('lfq')/3)),e=clamp(era(),3,8),yt=cy-Z,P_=mcChP(),ph=lePhase('mclf',!!L);
 /* the hearth: a steel case on legs, refractory lips, the hot glass between them */
 lkPut(lkCache('mcLF'+e,150,110,75,60,q=>{for(const x of[-56,-20,16,52])mcPost(q,x,4,25,6,lkL(P_.k,-.2));lkBox(q,-65,-42,130,54,38,P_.k,{r:4,z:0});
   const Yt=-42;q.fillStyle=lkL(P_.k,.24);lkRR(q,-65,Yt,130,54,4);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(-62,Yt+.4,124,1);for(let x=-62;x<60;x+=15.4)for(const[y,h]of[[Yt+4,9],[Yt+37,10]]){const k=hsh(x*2.3+y);q.fillStyle=lkL(P_.b,.05+.16*k);lkRR(q,x,y,14.2,h,1.4);q.fill();q.fillStyle='rgba(255,255,255,.38)';q.fillRect(x+.6,y,13,1);q.fillStyle='rgba(60,24,4,.3)';q.fillRect(x+.6,y+h-1.2,13,1.2)}
   q.fillStyle='#3a1408';q.fillRect(-65,Yt+13,130,24);const C4=MCNG[clamp(e,3,6)],t=q.createLinearGradient(-65,0,65,0);t.addColorStop(0,C4[2]);t.addColorStop(.5,mix(C4[2],C4[3],.5));t.addColorStop(1,C4[1]);q.fillStyle=t;q.fillRect(-65,Yt+15,130,21);const d=q.createLinearGradient(0,Yt+15,0,Yt+36);d.addColorStop(0,'rgba(130,40,0,.45)');d.addColorStop(.3,'rgba(130,40,0,0)');d.addColorStop(1,'rgba(130,40,0,.16)');q.fillStyle=d;q.fillRect(-65,Yt+15,130,21);q.strokeStyle='rgba(255,255,240,.5)';q.lineWidth=1.3;q.lineCap='round';for(const[a,b,w]of[[-48,20,16],[-22,29,22],[30,21,18]]){q.beginPath();q.moveTo(a,Yt+b);q.lineTo(a+w,Yt+b);q.stroke()}q.lineCap='butt';
   /* front: gas manifold with taps, burner blocks */const y=12;for(let i=0;i<8;i++){q.fillStyle='rgba(0,0,0,.28)';lkRR(q,-58+i*15.4,y+2,9,8,1.4);q.fill();q.fillStyle='#1b1310';SK.circ(q,-53.5+i*15.4,y+6,2.6);q.fill()}lkPipe(q,[[-62,y+15,0],[62,y+15,0]],4,P_.m);for(let i=0;i<8;i++){q.fillStyle='#e8c25a';q.fillRect(-54.4+i*15.4,y+9.6,1.8,5)}
   /* the thermometer board */lkBox(q,28,26,34,6,34,lkL(P_.k,.1),{r:2})}),cx,cy);
 /* a streak of colour spreads from the feeder and is stirred in */
 const col=MCNFR[(floor(lv('lfq')/2))%nb];if(L){for(const[k,a]of[[1,.3],[.62,.34]]){g.fillStyle=rgba(col,a);g.beginPath();g.moveTo(cx-8,yt-7*k);g.quadraticCurveTo(cx+18,yt-11*k,cx+65,yt-10*k);g.lineTo(cx+65,yt+9*k);g.quadraticCurveTo(cx+18,yt+10*k,cx-8,yt-1);g.closePath();g.fill()}SK.parts(6,1.4,8,T,(f,a)=>{g.fillStyle=col;SK.circ(g,cx-4+(a-.5)*7,lerp(yt-24,yt-5,f),1.8);g.fill()})}
 /* stirrers on a beam over the glass: refractory rods with a paddle that goes round */
 for(let i=0;i<3;i++){const x=cx+18+i*17,a=RM?.6:ph*3.2+i*2;g.strokeStyle='rgba(120,40,0,.4)';g.lineWidth=3;g.beginPath();g.moveTo(x-Math.cos(a)*6+1,yt+2-Math.sin(a)*3+1);g.lineTo(x+Math.cos(a)*6+1,yt+2+Math.sin(a)*3+1);g.stroke();g.strokeStyle='#efe3cf';g.lineWidth=2.6;g.beginPath();g.moveTo(x-Math.cos(a)*6,yt+2-Math.sin(a)*3);g.lineTo(x+Math.cos(a)*6,yt+2+Math.sin(a)*3);g.stroke()}
 const fl=RM||!L?.8:.6+.4*Math.sin(T*9);g.fillStyle=rgba('#6fb9ff',.95*fl);for(let i=0;i<8;i++)g.fillRect(cx-55+i*15.4,cy+16.6,2.6,2.6);g.fillStyle=rgba('#ffd27a',.55*fl);for(let i=0;i<8;i++){const x=cx-54+i*15.4;g.fillRect(x-1,yt-13,2,5);g.fillRect(x-1,yt+10,2,4)}
 for(let i=0;i<3;i++)mcDial(cx+35+i*10,cy+22,3.6,.45+i*.1+(RM||!L?0:.08*Math.sin(T+i)));
 /* what stands over the hearth, and the frit bins with their feed screw: people walk behind */
 lkTall(cy-6,[cx-2,cy-76,cx+66,cy-20],()=>lkPut(lkCache('mcLS'+e,90,80,20,70,q=>{for(const x of[6,60]){mcPost(q,x,-52,-12,4,lkL(P_.k,-.2))}lkBox(q,2,-22,62,6,6,P_.k,{r:1.5,z:46});for(let i=0;i<3;i++){const x=18+i*17;const t=q.createLinearGradient(x-1.6,0,x+1.6,0);t.addColorStop(0,'#fffaf0');t.addColorStop(1,'#b9a888');q.fillStyle=t;q.fillRect(x-1.5,-42,3,27);lkCyl(q,x,-19,5,14,i===1?'#d3813a':'#6d8d9a',{z:48,dome:4})}lkCone(q,-4,-18,2.4,8,16,lkL(P_.k,.1),{z:14,open:'#22282a'})}),cx,cy));
 lkTall(434,[cx-76,372,cx+76,440],()=>lkPut(lkCache('mcLB'+e+nb,170,90,85,68,q=>mcLFBins(q,nb,P_)),cx,432));
 lkTall(cy-60,[cx-14,428,cx+10,cy-44],()=>lkPut(lkCache('mcLP'+e,40,160,20,20,q=>{lkPipe(q,[[2,0,0],[2,40,0],[-4,110,0]],9,lkL(P_.k,.15));lkCyl(q,2,14,7,10,'#d3813a');for(const y of[34,66,92]){q.fillStyle=lkL(P_.k,-.35);q.fillRect(-6-(y>60?2:0),y,14,2.4)}mcPost(q,8,52,112,4,lkL(P_.k,-.2))}),cx,432))})(drawLF);

/* ===== the bottle machine (engine: ingot pit): individual sections in a row, gobs in, bottles out onto a belt and into the lehr =====
   from the back to the front: the feeder bowl with its plunger and shears, scoops and troughs, the sections (blank mould behind, blow
   mould in front), the machine belt, and the lehr: a long insulated tunnel with windows, its mesh belt running east to the bottles. */
const MCNI={x0:-112,x1:112,feedX:-50,ySec:-44,yBelt:23,yL0:30,yL1:80,lx0:-96,lx1:112};
const mcIsC=()=>{const e=era();return e>=8?{f:'#e3eaed',l:'#eef3f4',a:'#4fc3d9'}:e===7?{f:'#7fb0a8',l:'#d3dedc',a:'#e3c04a'}:e>=5?{f:'#5f97b5',l:'#c3d0d5',a:'#e3c04a'}:e===4?{f:'#6f9488',l:'#a9b5a8',a:'#e3c04a'}:{f:'#5d7668',l:'#97a397',a:'#d8a93a'}};
function mcIsBake(q,n){const p=POS.pit,I=MCNI,X=p.x,Y=p.y,K=mcIsC(),pw=(I.x1-I.x0)/n,fut=FUT();
 lkBox(q,X-120,Y-78,240,163,4,fut?'#dbe3e6':'#7d8580',{r:4});q.fillStyle='rgba(0,0,0,.12)';for(let x=X-104;x<X+118;x+=18)q.fillRect(x,Y-78,1,158);
 /* air and hydraulic mains on brackets behind the machine */for(let i=0;i<=4;i++)mcPost(q,X+I.x0+6+i*(I.x1-I.x0-12)/4,Y-68,Y-34,4,lkL(K.f,-.35));lkPipe(q,[[X+I.x0,Y-46,24],[X+I.x1,Y-46,24]],5,fut?'#9fd8e6':'#d0a32e');lkPipe(q,[[X+I.x0,Y-42,10],[X+I.x1,Y-42,10]],5,'#9aa9b0');
 /* one machine body per section: a table with two mould places, a front with valves */
 for(let i=0;i<n;i++){const x=X+I.x0+i*pw;lkBox(q,x+.8,Y-31,pw-1.6,46,30,K.f,{r:2});const yt=Y-31-30*OK,yf=Y+15-30*OK;q.fillStyle='rgba(10,16,16,.42)';lkRR(q,x+pw*.12,yt+4,pw*.76,16,2);q.fill();lkRR(q,x+pw*.12,yt+24,pw*.76,18,2);q.fill();q.fillStyle='rgba(255,255,255,.16)';q.fillRect(x+pw*.14,yt+19.4,pw*.72,1);q.fillRect(x+pw*.14,yt+41.4,pw*.72,1);
  for(let k=0;k<3;k++){q.fillStyle=k===1?K.a:'#dfe6e8';q.fillRect(x+pw*(.22+k*.2),yf+4,max(1.6,pw*.09),4)}q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+pw*.2,yf+11,pw*.6,1.4)}
 /* the machine belt in its frame */const yb=Y+I.yBelt;lkBox(q,X-118,yb-7,236,11,14,'#8b979c',{r:1.5});const Yb=yb-7-14*OK;q.fillStyle='#252b2e';q.fillRect(X-116,Yb+1.6,232,8);q.fillStyle='rgba(255,255,255,.1)';for(let x=X-114;x<X+116;x+=5)q.fillRect(x,Yb+1.6,1,8)}
/* the lehr's tunnel. Windows in the front show the bottles cooling on the belt */
const MCLW=7;const mcLwx=i=>{const w=(MCNI.lx1-MCNI.lx0-10)/MCLW;return[MCNI.lx0+7+i*w,w-5]};
function mcLehrFloor(q){const I=MCNI;for(let i=0;i<MCLW;i++){const[x,w]=mcLwx(i),k=i/(MCLW-1),t=q.createLinearGradient(0,40,0,64);t.addColorStop(0,mix('#c8501a','#3d4a50',min(1,k*1.5)));t.addColorStop(1,mix('#ffb45a','#8b9a9e',min(1,k*1.4)));q.fillStyle=t;q.fillRect(x,40,w,25);q.fillStyle='rgba(30,20,14,.5)';q.fillRect(x,61.6,w,3.4)}}
function mcLehrRoof(q,e,fut){const I=MCNI,x0=I.lx0,w=I.lx1-I.lx0,c=mcIsC().l,yT=24,yF=40,yB=84;
 /* roof */const t=q.createLinearGradient(0,yT,0,yF);t.addColorStop(0,lkL(c,.05));t.addColorStop(.35,lkL(c,.55));t.addColorStop(1,lkL(c,.12));q.fillStyle=t;lkRR(q,x0,yT,w,yF-yT+3,4);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x0+4,yT+.6,w-8,1);
 /* front, with holes for the windows */q.save();q.beginPath();q.rect(x0,yF,w,yB-yF);for(let i=0;i<MCLW;i++){const[x,ww]=mcLwx(i);q.moveTo(x,41);q.lineTo(x,64);q.lineTo(x+ww,64);q.lineTo(x+ww,41);q.closePath()}q.clip('evenodd');const g1=q.createLinearGradient(x0,0,x0+w,0);g1.addColorStop(0,lkL(c,.12));g1.addColorStop(.5,lkL(c,-.08));g1.addColorStop(1,lkL(c,-.34));q.fillStyle=g1;q.fillRect(x0,yF,w,yB-yF);const s=q.createLinearGradient(0,64,0,yB);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.36)');q.fillStyle=s;q.fillRect(x0,64,w,yB-64);q.restore();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(x0,yF-.4,w,1);
 for(let i=0;i<MCLW;i++){const[x,ww]=mcLwx(i);q.strokeStyle='rgba(26,34,36,.75)';q.lineWidth=1.6;q.strokeRect(x,41,ww,23);q.fillStyle='rgba(225,245,250,.13)';q.fillRect(x,41,ww,23);q.fillStyle='rgba(255,255,255,.3)';q.beginPath();q.moveTo(x+ww*.55,41.6);q.lineTo(x+ww*.75,41.6);q.lineTo(x+ww*.5,63.4);q.lineTo(x+ww*.3,63.4);q.fill()}
 for(let i=0;i<=MCLW;i++){const x=i<MCLW?mcLwx(i)[0]-2.6:I.lx1-3;mcPost(q,x,yF,yB,3.4,lkL(c,-.2))}
 /* burner pipe at the hot end, fans on the roof at the cold end */lkPipe(q,[[x0+4,70,0],[x0+86,70,0]],3.4,'#d0a32e');for(const x of[52,86]){lkCyl(q,x,34,9,7,lkL(c,-.1));q.fillStyle='#2a353a';q.beginPath();q.ellipse(x,34-7*OK,6.6,2.5,0,0,TAU);q.fill();q.fillStyle='#cfd9dc';q.fillRect(x-6,34-7*OK-.5,12,1)}lkCone(q,-70,32,6,4.6,26,lkL(c,-.18),{open:'#1a1512'})}
/* a standing bottle: glass with a dark rim, a clear middle and a light edge; k = heat (0–1), baked in eight steps */
const mcBotS=(h,ci)=>lkCache('mcBo'+h+ci,22,38,11,35,q=>{const s=14,col=GL.tint[ci],k=h/7,b=k>0?mix(col,k>.5?'#ffb24a':'#f0701c',min(1,k*1.8)):col,o=()=>{q.beginPath();q.moveTo(-s*.42,-1);q.lineTo(-s*.42,-s*1.12);q.quadraticCurveTo(-s*.42,-s*1.42,-s*.17,-s*1.6);q.lineTo(-s*.17,-s*2.1);q.lineTo(s*.17,-s*2.1);q.lineTo(s*.17,-s*1.6);q.quadraticCurveTo(s*.42,-s*1.42,s*.42,-s*1.12);q.lineTo(s*.42,-1);q.quadraticCurveTo(0,1.4,-s*.42,-1);q.closePath()};
 if(k>.35){q.fillStyle=`rgba(255,150,50,${.3*k})`;q.beginPath();q.ellipse(0,-s*.9,10.6,19,0,0,TAU);q.fill()}else{q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.ellipse(2,0,7,2,0,0,TAU);q.fill()}
 const t=q.createLinearGradient(-s*.42,0,s*.42,0);t.addColorStop(0,lkL(b,-.3));t.addColorStop(.22,lkL(b,.4));t.addColorStop(.6,lkL(b,k>.4?.3:.06));t.addColorStop(1,lkL(b,-.42));q.globalAlpha=.94;q.fillStyle=t;o();q.fill();q.globalAlpha=1;if(k>.55){const m=q.createLinearGradient(0,-s*2,0,0);m.addColorStop(0,'rgba(255,240,190,.2)');m.addColorStop(1,'rgba(255,248,215,.75)');q.fillStyle=m;o();q.fill()}
 q.fillStyle='rgba(255,255,255,.85)';lkRR(q,-s*.28,-s*1.12,1.8,s*.86,.9);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(s*.24,-s*1.05,1,s*.8);q.fillStyle=lkL(b,.3);lkRR(q,-s*.22,-s*2.16,s*.44,2.6,1);q.fill()});
function mcBottle(x,y,s,k,ci){const c=mcBotS(clamp(Math.round(k*7),0,7),ci==null?0:ci%5),z=s/14;g.drawImage(c.e,x-c.ax*z,y-c.ay*z,c.w*z,c.h*z)}
/* one half of an iron mould standing on the machine: d −1 left, 1 right */
const mcHalf=(w,h,d)=>lkCache('mcHf'+Math.round(w*4)+'|'+h+d,w+4,h+8,d<0?w+2:2,h+5,q=>{const x=d<0?-w:0,t=q.createLinearGradient(x,0,x+w,0);t.addColorStop(0,d<0?'#c3cbd0':'#4a5258');t.addColorStop(.5,'#6a7379');t.addColorStop(1,d<0?'#3a4146':'#262b2f');q.fillStyle=t;lkRR(q,x,-h,w,h,1.6);q.fill();q.fillStyle='#a7b1b7';lkRR(q,x,-h-2.4,w,4,1.4);q.fill();q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x,-h*.5,w,1);q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x+.4,-h-2.2,w-.8,.8)});
/* the feeder stands at the channel's end and is drawn over it (called last in mcChannels) */
function mcFeeder(){const p=POS.pit;if(!inView(p.x+MCNI.feedX,p.y-70,60))return;const e=clamp(era(),3,8),st=PIT.state,on=st!=='idle',pour=st==='pour',t=RM?3.3:lePhase('mcis',on),c=mcG(),gobs=e>=6?3:e>=4?2:1,fx=p.x+MCNI.feedX,fy=p.y-MCNX.z-56;
 /* the feeder bowl at the channel's end: a brick bowl in a steel ring, glass in it, the plunger over it, shears under it */
 lkPut(lkCache('mcFe'+e,60,80,30,50,q=>{const P_=mcChP();mcPost(q,20,-40,16,4,lkL(P_.k,-.2));lkCone(q,0,17,12,18.5,16,P_.k,{bands:[[11,5,lkL(P_.k,-.25),1]]});lkCyl(q,0,7,17.4,6,P_.b,{open:'#3a1408'});q.fillStyle='#ffc25a';q.beginPath();q.ellipse(0,19.4,6,2.2,0,0,TAU);q.fill()}),fx,fy);
 g.fillStyle=pour||on?c[2]:c[1];SK.ell(g,fx,fy+3.4,12.8,4.4);g.fill();g.fillStyle='rgba(255,255,255,.55)';SK.ell(g,fx-4,fy+2.4,3.4,.9);g.fill();const pl=RM?0:Math.sin(t*(pour?8:2))*2;lkPut(lkCache('mcPl',40,50,20,40,q=>{const u=q.createLinearGradient(-3.6,0,3.6,0);u.addColorStop(0,'#fffaf0');u.addColorStop(1,'#a8987c');q.fillStyle=u;q.fillRect(-3.4,-18,6.8,20);lkBox(q,-7,-22,30,5,6,'#7d8b92',{r:1.5});lkCyl(q,0,-18,5,14,'#d3813a',{z:8})}),fx,fy+2+pl);
 for(let q=0;q<gobs;q++){const gx=fx+(q-(gobs-1)/2)*7;if(pour){const d=RM?.4:(t*2.4+q*.08)%1;g.fillStyle=c[1];SK.ell(g,gx,fy+20+d*7,3,4.6);g.fill();g.fillStyle=c[3];SK.ell(g,gx-.6,fy+19+d*7,1.5,2.8);g.fill()}}
 g.strokeStyle='#e4eaed';g.lineWidth=2;const sh=pour&&!RM?Math.abs(Math.sin(t*7.5))*5:4;g.beginPath();g.moveTo(fx-15,fy+22);g.lineTo(fx-2-sh*.6,fy+22);g.moveTo(fx+15,fy+22);g.lineTo(fx+2+sh*.6,fy+22);g.stroke();}
function mcIS(){const p=POS.pit;if(!inView(p.x,p.y,200))return;const I=MCNI,n=slotsMax(),e=clamp(era(),3,8),fut=FUT(),st=PIT.state,on=st!=='idle',pour=st==='pour',pw=(I.x1-I.x0)/n,t=RM?3.3:lePhase('mcis',on),c=mcG(),X=p.x,Y=p.y,have=min(n,PIT.n+S.kok.slots),gobs=e>=6?3:e>=4?2:1;
 lkPut(lkCache('mcIS'+n+'|'+e,250,180,125,96,q=>{q.translate(-X,-Y);mcIsBake(q,n)}),X,Y);
 const tint=floor(lv('lfq')/2)%5,CY=2.6/* seconds from gob to gob in one section */,sx=i=>X+I.x0+(i+.5)*pw,fx=X+I.feedX,fy=Y-MCNX.z-56;
 /* the sections, each a little later than its neighbour */
 const y1b=Y-31,y2b=Y-8.5;for(let i=0;i<n;i++){const x=sx(i),has=i<have,w=min(pw*.3,6);if(!has){g.strokeStyle='rgba(255,255,255,.4)';g.setLineDash([2,2]);g.lineWidth=1;g.strokeRect(x-w,y1b-12,w*2,11);g.strokeRect(x-w,y2b-13,w*2,12);g.setLineDash([]);continue}
  const ph=pour||st==='solid'&&PIT.t<1?((t/CY+i*(n%2?2:3)/n+i*.13)%1):-1;
  /* blank mould (behind): closes on the gob; blow mould (in front): opens for the finished bottle */
  const o1=ph>=0&&(ph<.08||ph>.44&&ph<.6)?2.4:0,o2=ph>=0&&(ph>.42&&ph<.52||ph>.86)?3:0,A=mcHalf(w,13,-1),B=mcHalf(w,13,1);
  const pair=(yy,o,f)=>{if(f)f();lkPut(A,x-o,yy);lkPut(B,x+o,yy);if(!o&&ph>=0){g.fillStyle=rgba(c[2],.9);g.fillRect(x-.6,yy-14,1.2,13);g.fillStyle=c[2];g.beginPath();g.ellipse(x,yy-13.6,w*.42,1.2,0,0,TAU);g.fill()}else if(!o){g.fillStyle='#14181a';g.beginPath();g.ellipse(x,yy-13.4,w*.46,1.3,0,0,TAU);g.fill()}};
  pair(y1b,o1,()=>{if(ph>.08&&ph<.5){g.fillStyle=c[2];lkRR(g,x-w*.4,y1b-12,w*.8,11,2);g.fill()}});
  /* the parison swings over from the blank side to the blow side */if(ph>.44&&ph<.54){const a=(ph-.44)/.1,yy=lerp(y1b,y2b,a)-6-Math.sin(a*PI)*13;g.strokeStyle='#cfd6da';g.lineWidth=2;g.beginPath();g.moveTo(x,y1b+3);g.lineTo(x,yy);g.stroke();g.fillStyle=c[2];SK.ell(g,x,yy,w*.42,5);g.fill();g.fillStyle='rgba(255,255,255,.7)';SK.ell(g,x-w*.14,yy-1,.8,2.6);g.fill()}
  pair(y2b,o2,()=>{if(ph>.46&&ph<.9)mcBottle(x,y2b,min(6.4,w*1.25),.95-(ph-.46)*.4,tint)});
  if(ph>.88){/* take-out onto the belt */const a=(ph-.88)/.12;mcBottle(x,lerp(y2b,Y+I.yBelt-9,a)-Math.sin(a*PI)*7,min(6.4,w*1.25),.75,tint)}}
 /* troughs from the feeder to the blank moulds; the gob slides down */
 lkPut(lkCache('mcTg'+n+'|'+e,250,70,125,96,q=>{q.translate(-X,-Y);for(let i=0;i<n;i++){const x=sx(i),P_=()=>{q.beginPath();q.moveTo(fx+(x-fx)*.12,fy+24);q.quadraticCurveTo(x,fy+20,x,y1b-17)};q.lineCap='round';P_();q.strokeStyle='#3a4449';q.lineWidth=4.4;q.stroke();P_();q.strokeStyle=fut?'#dfe8eb':'#aab6bb';q.lineWidth=2.8;q.stroke();q.save();q.translate(-.6,-.7);P_();q.strokeStyle='rgba(255,255,255,.6)';q.lineWidth=.8;q.stroke();q.restore()}q.lineCap='butt'}),X,Y);
 if(pour&&!RM)for(let i=0;i<have;i++){const x=sx(i),ph=(t/CY+i*(n%2?2:3)/n+i*.13)%1,tr=ph<.1?ph/.1:-1;if(tr>=0)for(let q=0;q<min(gobs,2);q++){const a=max(0,tr-q*.22),u=1-a,ax=fx+(x-fx)*.12,gx=u*u*ax+2*u*a*x+a*a*x,gy=u*u*(fy+24)+2*u*a*(fy+20)+a*a*(y1b-15);g.fillStyle=c[1];SK.ell(g,gx,gy,3,4.4);g.fill();g.fillStyle=c[3];SK.ell(g,gx-.4,gy-.4,1.9,3.2);g.fill();g.fillStyle='#fff';SK.circ(g,gx-1,gy-1.6,.8);g.fill()}}
 /* bottles on the machine belt ride west, round the end and into the lehr */
 if(on){const mv=t*26,yb=Y+I.yBelt-10;for(let i=0;i<19;i++){const u=(i*12+mv)%228,x=X+114-u;if(hsh(floor((i*12+mv)/228)*7+i)<.86)mcBottle(x,yb,6,clamp(.85-u/600,0,1),tint)}}
 lkPut(lkCache('mcLf'+e,230,30,115,-38,mcLehrFloor),X,Y);
 if(on||S.kok.hot){const sp=t*9,ln=I.lx1-I.lx0-8,N=20,st2=ln/N;for(let r=0;r<2;r++)for(let i=0;i<N;i++){const u=(i*st2+r*st2/2+sp)%ln;mcBottle(X+I.lx0+4+u,Y+59+r*3.4,7,clamp(.8-u/ln*1.25,0,1),tint)}}
 lkPut(lkCache('mcLR'+e,250,100,125,-0,q=>mcLehrRoof(q,e,fut)),X,Y);
 /* burners under the lehr's hot end */const fl=RM||!on?.8:.7+.3*Math.sin(T*7);for(let i=0;i<4;i++){g.fillStyle=rgba('#ffb347',on?.95*fl:.35);g.fillRect(X+I.lx0+14+i*18,Y+73,6,3);if(on)glowIn(X+I.lx0+17+i*18,Y+74,9,'#ff9a3c',.5*fl)}
 /* status lines as in the engine */
 const y1=Y+84;if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),X,y1+18,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(X-30,y1+26,60,4);g.fillStyle=C.hazard;g.fillRect(X-30,y1+26,60*k,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),X,y1+18,11,C.danger,800,'center',3)}
{const X0=drawPit;drawPit=function(){if(!mcAll())return X0();mcIS()}}
DPG.push(A=>{if(!mcAll())return;const p=POS.pit,k=POS.koklag;A(dpBox(p.x-114,p.y-34,226,44,34));A(dpBox(p.x+MCNI.lx0,p.y+40,MCNI.lx1-MCNI.lx0,42,54));A(dpCyl(p.x+MCNI.feedX,p.y-52,14,44));A(mcOld()?dpBox(k.x-60,k.y+20,120,14,40):dpBox(k.x-60,k.y-30,120,64,18))});
/* an iron mould seen from the front: two halves with a seam, handles, the bottle's hollow in the top; hot = 0–1 */
const mcMouldS=h=>lkCache('mcMo'+h,30,32,15,20,q=>{const k=h/5;q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(2,8,11,3.4,0,0,TAU);q.fill();if(k>.2){q.fillStyle=`rgba(255,120,40,${.24*k})`;q.beginPath();q.ellipse(0,-1,14,13,0,0,TAU);q.fill()}for(const d of[-1,1]){q.fillStyle='#2c3236';lkRR(q,d<0?-12:8,-3,4,6,1.4);q.fill()}
 const c=k>0?mix('#666f76','#c25a26',k):'#666f76';lkCyl(q,0,6,8.6,24,c,{k:.36,bands:[[3,2,lkL(c,-.2),.6],[18,2,lkL(c,-.2),.6]]});q.fillStyle='rgba(0,0,0,.55)';q.fillRect(-.5,-6,1,15);const Y=6-24*OK;q.fillStyle=k>0?mix('#17191b','#ffb04a',min(1,k*.95)):'#15181a';q.beginPath();q.ellipse(0,Y,3.4,1.5,0,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(-.6,Y-3,.9,1.6)});
function mcMould(q,x,y,s,hot){const c=mcMouldS(clamp(Math.round((hot||0)*5),0,5));q.drawImage(c.e,x-c.ax*s,y-c.ay*s,c.w*s,c.h*s)}
{const X0=drawMould;drawMould=function(x,y,sc,hot){if(!mcOld())return X0(x,y,sc,hot);mcMould(ctx,x,y,sc*.95,hot)}}
{const X0=SK.mould;SK.mould=function(q,x,y,S,fill,hot,o){if(!mcOld())return X0(q,x,y,S,fill,hot,o);mcMould(q,x,y,S/9,hot||0)}}
{const X0=drawKok;drawKok=function(){if(!mcOld())return X0();const p=POS.koklag;if(inView(p.x,p.y,90)){const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  lkPut(lkCache('mcKR',140,100,70,52,q=>mcRack(q,-60,34,120,8,56,[43,22.5,3])),p.x,p.y);
  const mx=i=>p.x-47+(i%6)*18+(i%6>2?4:0);for(let i=0;i<nr;i++)mcMould(g,mx(i),p.y-16+floor(i/6)*20.5,.82,0);for(let i=0;i<nc;i++)mcMould(g,mx(i),p.y+24.5,.82,clamp(cool[i]/coolT(),0,1)*.7);labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-38,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){for(let i=0,n=min(S.kok.hot,12);i<n;i++)mcMould(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*18,.82,.8);labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+44,10,C.molten)}}}
/* the bottle machine's small stores: tins of mould grease with swabs, and flat cartons */
const mcTin=()=>lkCache('mcTin',30,34,14,20,q=>{q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(2,5,10,3.6,0,0,TAU);q.fill();lkCyl(q,0,3,7.6,13,'#3f8276',{k:.36,open:'#232629',bands:[[4,5,'#dcc27c',.3]]});q.strokeStyle='#8a6238';q.lineWidth=2.4;q.lineCap='round';q.beginPath();q.moveTo(1,-5);q.lineTo(8,-15);q.stroke();q.strokeStyle='#d6a66c';q.lineWidth=1.2;q.stroke();q.fillStyle='#ece4d0';q.beginPath();q.ellipse(1.4,-5.4,3,1.8,-.4,0,TAU);q.fill()});
const mcCart=()=>lkCache('mcCrt',34,34,16,18,q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(-9,3,22,5);for(let i=0;i<4;i++)lkBox(q,-10+(i%2)*.8,-3,20,9,4,i%2?'#c79e66':'#d8b27c',{r:.6,z:i*4.6});q.fillStyle='rgba(110,70,30,.5)';q.fillRect(-1,-14.6,2,9)});
{const X0=drawBrick;drawBrick=function(x,y,s,hole){if(!mcOld()||hole!==1)return X0(x,y,s,hole);const c=mcTin();ctx.drawImage(c.e,x-c.ax*s,y-c.ay*s,c.w*s,c.h*s)}}
{const X0=drawSack;drawSack=function(x,y,sc,kk,col){if(!mcOld()||col!==C.hette)return X0(x,y,sc,kk,col);const c=mcCart();ctx.drawImage(c.e,x-c.ax*sc,y-c.ay*sc,c.w*sc,c.h*sc)}}

/* ===== covered belts: baked pieces of 26, so a run of any length costs a few pictures; the batch shows moving in the gaps ===== */
function mcGalP(v,top){const e=era()>=5?1:0;return lkCache('mcGl'+v+top+e,v?28:28,v?30:36,v?14:1,v?2:14,q=>{const c=e?'#b4c4ca':'#87988a';
 if(!top){if(v){q.fillStyle='#39444a';q.fillRect(-8,0,16,26.6);q.fillStyle='#1c2023';q.fillRect(-5.5,0,11,26.6);q.fillStyle='rgba(255,255,255,.2)';q.fillRect(-8,0,1.2,26.6)}else{lkBox(q,20,-1,3.4,4,14,'#4a545a',{r:.5});q.fillStyle='#39444a';q.fillRect(0,-8,26.6,16);q.fillStyle='#1c2023';q.fillRect(0,-5.5,26.6,10);q.fillStyle='#22292d';q.fillRect(0,8,26.6,3)}return}
 if(v){const t=q.createLinearGradient(-9,0,9,0);t.addColorStop(0,lkL(c,.45));t.addColorStop(.45,lkL(c,.12));t.addColorStop(.52,lkL(c,-.12));t.addColorStop(1,lkL(c,-.42));q.fillStyle=t;lkRR(q,-9,0,18,26.4,0);q.rect(-3.4,8,6.8,10);q.fill('evenodd');q.strokeStyle='rgba(16,24,28,.7)';q.lineWidth=1.2;q.strokeRect(-3.4,8,6.8,10);q.fillStyle='rgba(210,235,245,.2)';q.fillRect(-3.4,8,6.8,10);q.fillStyle='rgba(20,30,34,.34)';q.fillRect(-9,25,18,1.4);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(-9,0,18,1)}
 else{const t=q.createLinearGradient(0,-10,0,9);t.addColorStop(0,lkL(c,.1));t.addColorStop(.3,lkL(c,.45));t.addColorStop(.6,c);t.addColorStop(1,lkL(c,-.35));q.fillStyle=t;lkRR(q,0,-10,26.4,20,0);q.rect(8,-3,10,6.4);q.fill('evenodd');q.strokeStyle='rgba(16,24,28,.7)';q.lineWidth=1.2;q.strokeRect(8,-3,10,6.4);q.fillStyle='rgba(210,235,245,.2)';q.fillRect(8,-3,10,6.4);q.fillStyle='rgba(20,30,34,.3)';q.fillRect(25,-9,1.4,18);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(0,-9,1,18)}})}
function mcGal(pts,on,ph){for(let s=1;s<pts.length;s++){const a=pts[s-1],b=pts[s],v=a[0]===b[0],x0=min(a[0],b[0]),y0=min(a[1],b[1]),L=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(!inView((a[0]+b[0])/2,(a[1]+b[1])/2,L/2+30))continue;const n=Math.round(L/26),st=L/n,P0=mcGalP(v,0),P1=mcGalP(v,1);
 for(let i=0;i<n;i++)lkPut(P0,v?a[0]:x0+i*st,v?y0+i*st:a[1]);
 if(on){g.strokeStyle='#efe6d2';g.lineWidth=5;g.lineCap='round';g.setLineDash([3,7]);g.lineDashOffset=RM?0:-(ph*24)%10;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.setLineDash([]);g.lineCap='butt'}
 for(let i=0;i<n;i++)lkPut(P1,v?a[0]:x0+i*st,v?y0+i*st:a[1])}}
/* ===== furnace supplies: batch plant, gas main and air blowers, boost transformer (eras 2–6; era 7 has its own in 5ze) ===== */
const mcSilo=(q,x,y,r,h,c,z)=>{lkCyl(q,x,y,r,h,c,{z,dome:r*.7,top:lkL(c,.12),bands:[[h*.32,1.6,lkL(c,-.22),.4],[h*.66,1.6,lkL(c,-.22),.4],[h-4,3,lkL(c,-.3),.8]]});const Y=y-(z+h+r*.7)*OK;lkCyl(q,x,Y+2,3.4,6,'#6b7a82');q.strokeStyle='rgba(40,50,56,.75)';q.lineWidth=1;q.beginPath();const lx=x+r*.55,yb=y-z*OK+r*.2,yt=y-(z+h)*OK+r*.2;q.moveTo(lx,yb);q.lineTo(lx,yt);q.moveTo(lx+4,yb-1);q.lineTo(lx+4,yt-1);for(let a=yt+3;a<yb;a+=4.5){q.moveTo(lx,a);q.lineTo(lx+4,a-1)}q.stroke()};
function mcSupply(){if(!inView(800,170,400))return;const e=era(),lim=F.lim,u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,G=mcF()?mcGeo():null,m5=e>=5;
 if(lv('kull')){/* cables in a tray from the transformer to the busbar at the furnace */
  if(G){const x=G.x0-26;lkPut(lkCache('mcCb'+m5,30,404,10,4,q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(-5,2,17,394);const t=q.createLinearGradient(-8,0,8,0);t.addColorStop(0,'#aab4ba');t.addColorStop(.12,'#4d565c');t.addColorStop(.88,'#3a4146');t.addColorStop(1,'#20262a');q.fillStyle=t;q.fillRect(-8,0,16,396);for(const o of[-4.4,0,4.4]){q.fillStyle='#141618';q.fillRect(o-1.9,0,3.8,396);q.fillStyle='rgba(224,160,100,.75)';q.fillRect(o-1.1,0,1,396)}q.fillStyle='#8d979d';for(let y=16;y<390;y+=34)q.fillRect(-8,y,16,2.6)}),x,166)}
  lkPut(lkCache('mcTR'+m5,130,170,60,130,q=>{q.translate(-716,-160);const c=m5?'#8fa6ae':'#6f8278';lkBox(q,664,64,102,104,5,'#97968f',{r:2});
   /* the tank with cooling ribs, the oil drum on top, three glazed bushings, a copper bar */
   for(const s of[0,1])for(let i=0;i<6;i++)lkBox(q,s?750:668,96+i*7,11,5,42,lkL(c,-.12),{r:1,z:5});
   lkBox(q,680,88,70,58,52,c,{r:3,z:5});for(let x=684;x<748;x+=7){const y=146-5*OK;q.fillStyle='rgba(0,0,0,.24)';q.fillRect(x+3,y-29,2,27);q.fillStyle='rgba(255,255,255,.22)';q.fillRect(x,y-29,1.4,27)}
   {const Y=74;const t=q.createLinearGradient(0,Y-8,0,Y+8);t.addColorStop(0,lkL(c,.55));t.addColorStop(.5,lkL(c,.1));t.addColorStop(1,lkL(c,-.45));q.fillStyle='#4c565b';q.fillRect(692,Y+4,4,10);q.fillRect(732,Y+4,4,10);q.fillStyle=t;lkRR(q,684,Y-8,60,15,7);q.fill();q.fillStyle='rgba(255,255,255,.4)';lkRR(q,689,Y-6,48,2.4,1);q.fill()}
   for(const x of[694,715,736]){const y=104;for(let i=0;i<5;i++)lkCyl(q,x,y-i*4.6,5.4-i*.5,3.4,i%2?'#c98f66':'#9a5f3e');lkCyl(q,x,y-23,2,8,'#d9a25a')}lkPipe(q,[[694,82,0],[736,82,0]],3,'#d9a25a');
   q.fillStyle='#f3c02c';q.beginPath();q.moveTo(715,118);q.lineTo(722,130);q.lineTo(708,130);q.fill();q.fillStyle='#23201c';q.beginPath();q.moveTo(716,120.5);q.lineTo(712.6,125.6);q.lineTo(715,125.6);q.lineTo(713.8,129);q.lineTo(717.6,124.2);q.lineTo(715.2,124.2);q.fill();
   /* a low fence in front */lkRail(q,666,167,764,167,2,'#c9d0d2')}),716,160);
  laLamp(g,757,150,2.4,'#5fd38d',u('kull')>.01);if(lim==='kull')limTag(666,60,98,108)}
 if(lv('o2')&&e<7){/* gas main along the back, air blowers in front of it, two pipes down to the burners */
  const n=min(3,1+floor(lv('o2')/7)),act=u('o2')>.01;
  if(G){const gy=468,k=G.n;lkPut(lkCache('mcGP'+k,210,350,20,10,q=>{q.translate(-G.x0,-150);const xe=858,Y=x=>gy;for(const[x,y2,w,c]of[[xe,gy,8,'#d0a32e'],[xe+15,gy-11,9,'#8fa9b8']]){q.save();q.translate(4,5);q.globalAlpha=.25;lkPipe(q,[[x,160,0],[x,y2,0],[G.x0+8,y2,0]],w,'#000000');q.restore();lkPipe(q,[[x,160,0],[x,y2,0],[G.x0+8,y2,0]],w,c);for(let y=196;y<y2-10;y+=52){lkBox(q,x-w/2-2,y+2,w+4,4,6,'#5b656b',{r:1});q.fillStyle=lkL(c,-.2);q.fillRect(x-w/2-1,y-10,w+2,3)}}
    for(let i=0;i<k;i++){const x=mcPort(G,i);lkPipe(q,[[x-6,gy,0],[x-6,gy+14,0]],4,'#d0a32e');lkPipe(q,[[x+5,gy-11,0],[x+5,gy+13,0]],4.6,'#8fa9b8')}}),G.x0,150);
   /* the reversing valve that sends the air to one side, then the other */const a=G0side()<0?.5:-.5,vx=G.x0+14;g.fillStyle='#2f3a41';SK.circ(g,vx,gy-6,8.4);g.fill();g.fillStyle='#8b99a1';SK.circ(g,vx-.8,gy-7,6.6);g.fill();SK.line(g,vx,gy-6,vx+Math.cos(a-PI/2)*13,gy-6+Math.sin(a-PI/2)*13,'#e0492f',3);g.fillStyle='#fff';SK.circ(g,vx-2,gy-8.4,1.6);g.fill()}
  else{const ip=lanceTop();SK.hose(g,866,164,880,300,ip.x,ip.y,4,'#c39a2e',T,null)}
  lkPut(lkCache('mcGM'+n+m5,180,160,84,120,q=>{q.translate(-860,-160);const c=m5?'#7ba0b2':'#6b8a7b';lkBox(q,786,58,150,102,5,'#8f9592',{r:2});
   /* the main and the air header on stands */for(const x of[798,862,922])lkBox(q,x,72,6,6,40,'#5d676c',{r:1});lkPipe(q,[[790,76,40],[930,76,40]],12,'#d0a32e');lkPipe(q,[[790,88,24],[930,88,24]],10,'#8fa9b8');for(const x of[812,858,904]){q.fillStyle='#8a6a18';q.fillRect(x,43.6,4,15)}
   for(let i=0;i<3;i++){const x=806+i*46,y=122;if(i>=n){q.strokeStyle='rgba(30,40,40,.4)';q.setLineDash([3,3]);lkRR(q,x-15,y+4,34,22,3);q.stroke();q.setLineDash([]);continue}
    /* a snail-shaped fan casing with its outlet rising to the header, a motor beside it on one bed */
    lkBox(q,x-17,y+12,44,16,7,'#5a646a',{r:2});lkBox(q,x+2,y-20,13,10,30,c,{r:1.5});for(const[o,k]of[[4,-.45],[2,-.2]]){q.fillStyle=lkL(c,k);SK.circ(q,x+o,y+o*.6,18);q.fill()}const t=q.createRadialGradient(x-8,y-9,2,x,y,19);t.addColorStop(0,lkL(c,.6));t.addColorStop(.55,c);t.addColorStop(1,lkL(c,-.28));q.fillStyle=t;SK.circ(q,x,y,18);q.fill();laFanP(q,x,y,9.5);lkCyl(q,x+22,y+19,6,14,'#d3813a')}}),860,160);
  for(let i=0;i<n;i++)laFan(806+i*46,122,9.5,act?9:0);
  mcDial(866,62,6.4,.1+.8*u('o2'));if(lim==='o2')limTag(786,56,150,104)}
 else if(lv('o2')){const vr=min(8,2+floor(lv('o2')/3));SK.loxTank(g,820,98,30);for(let i=0;i<vr;i++)SK.vaporiser(g,858+(i%4)*19,66+floor(i/4)*19,15,T,i);if(lim==='o2')limTag(786,56,150,104)}
 if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6)),on=u('kalk')>.01,ph=lePhase('mcbp',on),zx=644;
  /* the covered belt: west along the back of the hall, then down to the charger */
  if(G)mcGal([[984,192],[zx,192],[zx,m5?584:590]],on,ph);else{const ip=lanceTop();SK.belt(g,984,140,ip.x+10,ip.y+10,10,T,{trestle:true,speed:on?24:0})}
  lkPut(lkCache('mcBP'+n+m5,140,220,70,196,q=>{q.translate(-984,-196);const c=m5?'#b9c8cc':'#8fa092';
   for(let i=0;i<3;i++){const x=948+i*36,k=['#dcc48c','#e8e8e0','#c8bca6'][i];if(i>=n){q.strokeStyle='rgba(38,48,54,.5)';q.setLineDash([4,3]);q.beginPath();q.ellipse(x,86,15,6,0,0,TAU);q.stroke();q.setLineDash([]);continue}mcSilo(q,x,98,15.6,100,mix(k,m5?'#dfe6e8':'#9aa298',.35),0)}
   if(n>1){lkGrate(q,944,23,36*(n-1)+8,6,'#59666c');lkRail(q,944,30,952+36*(n-1),30,0,'#e0b530')}
   /* the weighing and mixing house under them */lkBox(q,930,112,108,34,46,c,{r:3,win:[[.06,.26,.13,.3],[.25,.26,.13,.3],[.62,.26,.13,.3],[.81,.26,.13,.3]]});const yf=146;q.fillStyle='#2b353a';lkRR(q,973,yf-26,22,26,2);q.fill();q.fillStyle='#10161a';q.fillRect(976,yf-22,16,22);q.fillStyle=m5?'#5f8dab':'#4f7564';q.fillRect(931,yf-7,41,5);q.fillRect(996,yf-7,41,5);lkBox(q,1000,118,28,14,10,'#7c8b90',{r:2,z:46});
   lkBox(q,975,150,18,40,16,m5?'#9fb0b6':'#74867a',{r:2})}),984,196);
  laLamp(g,1031,141,2.4,'#5fd38d',on);if(lim==='kalk')limTag(928,36,112,108)}}
const G0side=()=>(RM?0:T%28)<14?-1:1;
{const X0=drawSupply;drawSupply=function(){const e=era();if(e<3||e>7)return X0();mcSupply()}}
DPG.push(A=>{const e=era();if(e<3||e>6)return;if(lv('kull'))A(dpBox(680,92,70,54,46));if(lv('o2')){A(dpBar(790,78,40,930,78,40,6));for(let i=0,n=min(3,1+floor(lv('o2')/7));i<n;i++)A(dpBox(790+i*46,130,40,20,36))}if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6));for(let i=0;i<n;i++)A(dpCyl(948+i*36,90,15,100));A(dpBox(930,112,108,34,46));A(dpBar(984,192,12,644,192,12,8));A(dpBar(644,192,12,644,580,12,8))}
 if(e>=5){const C=CSG;A(dpBox(C.xc,C.y-24,C.xf-C.xc-70,54,30));A(dpBox(30,C.y-16,C.xs-30,34,14));A(dpBox(150,150,206,84,34));for(let i=0;i<4;i++)A(dpCyl(178+i*50,186,20,170));A(dpBox(368,168,72,78,96));A(dpBox(64,126,84,64,44));A(dpBar(404,246,24,404,C.y-20,20,14))}else A(dpBox(POS.drop.x-31,POS.drop.y-24,62,56,30))});

/* ===== beside the furnace: the cullet spill cart, the skimming chute, burner tips and electrodes ===== */
function mcSpill(){const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),big=era()===5||era()===6,w=big?88:52,d=big?46:32,H=big?20:17,yt=y-d/2-H/2+4;if(inView(x,y,120)){
  /* chute from the skimming door */if(mcF()){lkPut(lkCache('mcSC',30,130,14,6,q=>{const L=yt-706;for(const a of[26,64])if(a<L)lkBox(q,-9,a,18,4,8,'#59636a',{r:1});const t=q.createLinearGradient(-9,0,9,0);t.addColorStop(0,'#c3ccd2');t.addColorStop(.2,'#7d878e');t.addColorStop(.3,'#3a4147');t.addColorStop(.7,'#2a3035');t.addColorStop(.8,'#6a747a');t.addColorStop(1,'#40484e');q.fillStyle=t;q.fillRect(-9,0,18,L+7)}),x,706);
   if(mcRunning()&&(F.state==='melt'||F.state==='refine')){const o=RM?0:(T*16)%14;for(let q=708+o;q<yt+4;q+=14){const k=1-(q-708)/(yt-704);g.fillStyle=mix('#a9b59c','#ffb347',clamp(k*.8,0,1));SK.ell(g,x+(hsh(floor(q/14)+floor(RM?0:T*16/14))-.5)*5,q,3.4,2.4);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-1.6,q-1.6,2,1)}}}
  const col=big?'#5f9681':'#6d7f6f';
  lkPut(lkCache('mcSP'+big,120,90,60,50,q=>{if(!big)for(const a of[-1,1]){q.fillStyle='#191b1d';q.beginPath();q.arc(a*(w/2-9),d/2+7,6,0,TAU);q.fill();q.fillStyle='#8b949a';q.beginPath();q.arc(a*(w/2-9)-.6,d/2+6.4,2.6,0,TAU);q.fill()}
   const yT=-d/2-H/2+4,yF=yT+d;/* front plate, ribs, rim, dark inside */const t=q.createLinearGradient(-w/2,0,w/2,0);t.addColorStop(0,lkL(col,.2));t.addColorStop(.4,col);t.addColorStop(1,lkL(col,-.4));q.fillStyle=t;q.beginPath();q.moveTo(-w/2,yF-3);q.lineTo(w/2,yF-3);q.lineTo(w/2-(big?3:5),yF+H);q.lineTo(-w/2+(big?3:5),yF+H);q.fill();const s=q.createLinearGradient(0,yF,0,yF+H);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.36)');q.fillStyle=s;q.fillRect(-w/2,yF,w,H);for(let i=1;i<(big?6:4);i++){const a=-w/2+w*i/(big?6:4);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(a+1.6,yF+1,2,H-1);q.fillStyle=lkL(col,.35);q.fillRect(a-1.6,yF+1,3.2,H-1)}
   q.fillStyle=lkL(col,.34);lkRR(q,-w/2-1,yT-1,w+2,d+2,3);q.fill();q.fillStyle=lkL(col,-.62);lkRR(q,-w/2+4,yT+3.5,w-8,d-7,2);q.fill();const i2=q.createLinearGradient(0,yT,0,yT+12);i2.addColorStop(0,lkL(col,-.05));i2.addColorStop(1,lkL(col,-.5));q.fillStyle=i2;q.fillRect(-w/2+4,yT+3.5,w-8,H*.5);q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1.1;q.beginPath();q.moveTo(-w/2,yT+d-3);q.lineTo(-w/2,yT);q.lineTo(w/2-3,yT);q.stroke()}),x,y);
  const cy=yt+d/2+3,R=.35+.65*f;if(f>0){g.save();g.beginPath();g.rect(x-w/2+4,yt-14,w-8,d+10.5);g.clip();const up=8*f;g.fillStyle='#8a9a86';SK.ell(g,x,cy+2,(w/2-6)*R,(d/2-5)*R);g.fill();for(let i=0,n=Math.round((big?64:34)*f)+3;i<n;i++){const a=hsh(i*3.1)*TAU,r=Math.sqrt(hsh(i*5.3)),k=1-r;mcShard(g,x+Math.cos(a)*r*(w/2-8)*R,cy+Math.sin(a)*r*(d/2-6)*R-k*up,2.4+2*hsh(i),i)}g.restore()}
  if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*(RM?1:Math.sin(T*8)));g.lineWidth=3;SK.rr(g,x-w/2-5,yt-5,w+10,d+H+12,8);g.stroke()}
  txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14})}
 const sy=POS.slagp;if(inView(sy.x,sy.y,90))lkPut(lkCache('mcSH',150,100,75,50,q=>{for(let i=0;i<34;i++){const a=i/34*TAU+hsh(i)*.3,r=.8+.35*hsh(i*3);mcShard(q,Math.cos(a)*54*r,Math.sin(a)*34*r,4+4*hsh(i*2),i)}}),sy.x,sy.y);
 if(F.SB){/* a small front loader empties the cart */const k=F.SB.t/6,go=k<.4?ease(k/.4):k<.6?1:1-ease((k-.6)/.4),px=lerp(sy.x,x-w/2-34,go),py=lerp(sy.y,y+12,go),dr=k<.6?1:-1,old=era()<=4;dpB(px-22,py-6,44,14,24);g.save();g.translate(px,py);g.scale(dr,1);lkPut(lkCache('mcLd'+old,90,70,40,52,q=>{const c=old?'#5b8f68':'#e6ae28';for(const a of[-13,11]){q.fillStyle='#101214';q.beginPath();q.arc(a+1,1,8,0,TAU);q.fill()}lkBox(q,-24,-12,32,18,16,c,{r:3,z:6});lkBox(q,-10,-12,15,16,17,'#d8dfe2',{r:3,z:22,win:[[.12,.12,.76,.66,0]],top:lkL(c,.1)});lkCyl(q,-18,-8,2.2,16,'#4b5358',{z:20});for(const a of[-13,11]){const t=q.createRadialGradient(a-2,2,1,a,4,9);t.addColorStop(0,'#4a4f54');t.addColorStop(1,'#16181a');q.fillStyle=t;q.beginPath();q.arc(a,4,8.6,0,TAU);q.fill();q.fillStyle=lkL(c,.25);q.beginPath();q.arc(a-.5,3.4,3.4,0,TAU);q.fill()}lkPipe(q,[[2,4,12],[20,6,8]],4,lkL(c,-.15))}),0,0);
  g.fillStyle='#4b555b';g.beginPath();g.moveTo(18,-8);g.lineTo(22,8);g.lineTo(38,8);g.lineTo(40,3);g.lineTo(27,1);g.lineTo(24,-9);g.closePath();g.fill();g.fillStyle='#c4ced3';g.fillRect(22,7,17,1.6);if(k>.5)for(let i=0;i<9;i++)mcShard(g,26+hsh(i)*10,1-hsh(i*3)*6,2.7,i);g.restore()}}
/* the engine's electrode: from era 4 a silver-grey molybdenum rod in a copper holder; in era 3 a brass burner tip */
const mcRodS=b=>lkCache('mcRd'+b,28,16,13,7,q=>{q.fillStyle='rgba(0,0,0,.26)';lkRR(q,-10,2,21,4,2);q.fill();const L=(x,y,w,h,c)=>{const t=q.createLinearGradient(0,y,0,y+h);t.addColorStop(0,lkL(c,.25));t.addColorStop(.25,lkL(c,.65));t.addColorStop(.55,c);t.addColorStop(1,lkL(c,-.5));q.fillStyle=t;return[x,y,w,h]};
 if(b){q.fillRect(...L(-10,-4,8,8,'#b98634'));L(0,-4,0,8,'#cf9a42');q.beginPath();q.moveTo(-2,-4);q.lineTo(9,-2);q.lineTo(9,2);q.lineTo(-2,4);q.fill();q.fillStyle='#3a2a10';q.fillRect(8.6,-1.8,1.6,3.6);q.fillRect(-6,-4,1,8)}else{L(-7,-2.7,18,5.4,'#9aa5ae');lkRR(q,-7,-2.7,18,5.4,1.4);q.fill();q.fillRect(...L(-11,-4.2,6,8.4,'#c07f42'));q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-6,-4.2,1,8.4)}});
function mcRod(x,y,s){const c=mcRodS(era()<=3?1:0);g.drawImage(c.e,x-c.ax*s,y-c.ay*s,c.w*s,c.h*s)}
/* a shelf rack in steel and timber, seen from the front: foot at yb, H high on the screen, shelves at the given heights */
function mcRack(q,x,yb,w,d,H,sh){lkBox(q,x,yb-d,w,d,3,'#4a4038',{r:1});q.fillStyle='rgba(16,10,6,.55)';q.fillRect(x+2,yb-H-d+4,w-4,H+d-6);for(const s of sh){const y=yb-s,t=q.createLinearGradient(0,y-9,0,y);t.addColorStop(0,'#b9905c');t.addColorStop(1,'#8f6b42');q.fillStyle=t;q.fillRect(x+1,y-9,w-2,9);q.fillStyle='#5c4228';q.fillRect(x+1,y,w-2,3.4);q.fillStyle='rgba(255,236,200,.5)';q.fillRect(x+1,y-.4,w-2,1);q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+1,y+3.4,w-2,4)}for(const a of[x,x+w/2-2,x+w-4])mcPost(q,a+2,yb-H-3,yb,4,'#5d6a66')}
{const X0=drawItem;drawItem=function(it,x,y,sc){if(it.k==='elek'&&mcOld())return mcRod(x,y,sc);if(it.k==='slag'&&mcOld()){mcShard(ctx,x-3*sc,y+2*sc,5*sc,(it.kk||0)+3);mcShard(ctx,x+3*sc,y-1*sc,5.5*sc,(it.kk||0)+8);mcShard(ctx,x,y-3*sc,3.6*sc,(it.kk||0)+5);return}return X0(it,x,y,sc)}}
{const X0=drawOvnSide;drawOvnSide=function(){if(!mcOld())return X0();if(!inView(780,900,320))return;if(slagOn())mcSpill();if(!isEAF())return;const x=POS.rack.x,y=POS.rack.y,b=era()<=3?1:0;
 lkPut(lkCache('mcER',100,80,50,44,q=>mcRack(q,-41,25,82,10,42,[23,3])),x,y);
 for(let i=0;i<12;i++){if(i>=S.elek)break;const px=x-31+(i%6)*11.8+(i%6>2?2.6:0),py=y-5+floor(i/6)*20,c=mcRodS(b);g.save();g.translate(px,py);g.rotate(-PI/2);g.drawImage(c.e,-c.ax*.72,-c.ay*.72,c.w*.72,c.h*.72);g.restore()}
 txt(t_('ELEKTRODER')+' '+Math.round(S.elek)+'/12',x,y-35,9.5,S.elek<2?C.danger:C.ui,800,'center',3);LOBS.push({x:x-46,y:y-42,w:92,h:14})}}
DPG.push(A=>{if(!mcOld())return;if(slagOn()){const b=era()===5||era()===6;A(dpBox(POS.pot.x-(b?44:26),POS.pot.y-(b?8:4),b?88:52,b?32:24,18))}if(isEAF())A(dpBox(POS.rack.x-40,POS.rack.y+12,80,12,30))});

/* the store of burner tips and electrodes: an open timber crate with its front board low, the goods in two layers */
{const X0=drawStore;drawStore=function(s){if(!mcOld()||s.store!=='elek')return X0(s);if(!s.open()||!inView(s.x,s.y,100))return;const x=s.x,y=s.y,n=ST.elek|0;dpB(x-58,y-22,116,50,18);
 lkPut(lkCache('mcSt',140,90,70,50,q=>{const c='#9a7448';lkBox(q,-60,-22,120,50,4,'#6b4d2e',{r:2});lkBox(q,-60,-24,120,5,26,c,{r:1});q.fillStyle='rgba(30,16,6,.5)';q.fillRect(-55,-34,110,50);lkBox(q,-60,-22,5,48,20,c,{r:1});lkBox(q,55,-22,5,48,20,c,{r:1})}),x,y);
 for(let i=0;i<min(n,16);i++){const c=i%8,r=floor(c/4),l=floor(i/8);mcRod(x-38+(c%4)*25.6+l*2,y-22+r*20-l*6,1.05)}
 lkPut(lkCache('mcStF',140,40,70,10,q=>{lkBox(q,-60,20,120,5,18,'#a67e50',{r:1});q.fillStyle='rgba(30,14,4,.35)';q.fillRect(-59,18.6,118,1);for(const a of[-56,-20,18,54]){q.fillStyle='#4e3820';q.fillRect(a-1.6,14,3.2,11);q.fillStyle='#d9dfe2';q.fillRect(a-.7,16,1.3,1.3);q.fillRect(a-.7,21,1.3,1.3)}}),x,y);
 labFix('st'+s.id,t_('ELEKTRODER')+' · '+n,x,y-40,9.5,C.ui)}}
/* ===== the tenders' panels (1927–1962: dials, valves and levers) and the first screens (1977–1991) ===== */
const mcDialS=r=>lkCache('mcDi'+r,r*2+6,r*2+6,r+3,r+3,q=>{q.fillStyle='rgba(0,0,0,.35)';SK.circ(q,.6,1,r+1.3);q.fill();const t=q.createLinearGradient(-r,-r,r,r);t.addColorStop(0,'#f6e4b4');t.addColorStop(.5,'#a8843c');t.addColorStop(1,'#4b3814');q.fillStyle=t;SK.circ(q,0,0,r+1.2);q.fill();q.fillStyle='#fbf7ea';SK.circ(q,0,0,r);q.fill();q.strokeStyle='#4a4438';q.lineWidth=max(.4,r*.09);for(let i=0;i<=6;i++){const a=-PI*1.15+i/6*PI*1.3;q.beginPath();q.moveTo(Math.cos(a)*r*.7,Math.sin(a)*r*.7);q.lineTo(Math.cos(a)*r*.92,Math.sin(a)*r*.92);q.stroke()}q.fillStyle='rgba(255,255,255,.5)';q.beginPath();q.ellipse(-r*.3,-r*.45,r*.5,r*.26,-.5,0,TAU);q.fill()});
function mcDial(x,y,r,k){lkPut(mcDialS(r),x,y);const a=-PI*1.15+clamp(k,0,1)*PI*1.3;SK.line(g,x,y,x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,'#b8402c',max(.8,r*.18));g.fillStyle='#1d2326';SK.circ(g,x,y,r*.2);g.fill()}
const mcWave=(s,on)=>on?.55+(RM?0:.12*Math.sin(T*.9+s*1.7)+.05*Math.sin(T*4.1+s)):.12;
/* a desk seen from the front: a cabinet with doors, a sloping panel on top (eras 3–8; 5zg_works draws every desk with this) */
function mcDesk(x,y,lab,on,arm,n){if(!inView(x,y,80))return;const e=era(),ns=max(1,n||1),hw=max(21,(ns*SEAT+14)/2),old=e<=4,scr=!old;dpB(x-hw,y-2,2*hw,13,15);
 lkPut(lkCache('mcDk'+hw+'|'+(old?0:e<=7?1:2),hw*2+8,44,hw+4,24,q=>{const c=old?'#5f7c70':e<=7?'#c3cfcd':'#eef3f4',W=2*hw;const t=q.createLinearGradient(-hw,0,hw,0);t.addColorStop(0,lkL(c,.12));t.addColorStop(.5,lkL(c,-.1));t.addColorStop(1,lkL(c,-.42));q.fillStyle=t;lkRR(q,-hw,-2,W,14,2);q.fill();const s=q.createLinearGradient(0,0,0,12);s.addColorStop(0,'rgba(0,0,0,.28)');s.addColorStop(.35,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.3)');q.fillStyle=s;q.fillRect(-hw,0,W,12);
   for(let i=0;i<ns;i++){const sx=(i-(ns-1)/2)*SEAT;q.fillStyle='rgba(0,0,0,.2)';q.fillRect(sx-9,3,18,.8);q.fillRect(sx-9,3,.8,7);q.fillRect(sx+8.6,3,.8,7);q.fillStyle=old?'#d8b064':'#7f918e';q.fillRect(sx-3,5.4,6,1.5)}
   const p=q.createLinearGradient(-hw,-13,hw*.4,1);p.addColorStop(0,lkL(c,.55));p.addColorStop(.5,lkL(c,.2));p.addColorStop(1,lkL(c,.02));q.fillStyle=p;lkRR(q,-hw-1,-13,W+2,13.5,2.5);q.fill();q.fillStyle='rgba(255,255,255,.6)';q.fillRect(-hw+1,-12.8,W-2,1);
   for(let i=0;i<ns;i++){const sx=(i-(ns-1)/2)*SEAT;if(old){q.strokeStyle='#d8b34a';q.lineWidth=1.4;SK.circ(q,sx,7.4,3.4);q.stroke()}else{lkBox(q,sx-9,-14,18,5,14,'#d6d1c2',{r:1.6});q.fillStyle='#4d5a5e';q.fillRect(sx-7,-3.4,14,2.8);q.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<6;k++)q.fillRect(sx-6+k*2.2,-2.7,1.4,.7)}}}),x,y);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;if(scr){g.fillStyle='#0c1a14';g.fillRect(sx-7,y-16.6,14,7.6);const c=on?(e<=6?'#62e28e':'#8fe4f2'):'#4d6a5c';g.fillStyle=c;for(let j=0;j<3;j++)g.fillRect(sx-5.6,y-15.4+j*2.2,3+7*hsh(j+i*3+(RM||!on?0:floor(T*.6))),1.1)}
  else{mcDial(sx-5.4,y-6.4,3.7,mcWave(i+x,on));mcDial(sx+4.4,y-6.4,3.7,mcWave(i*2+x+1,on))}}
 laLamp(g,x+hw-3.4,y+8,1.5,'#ffcf33',on);
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-4;SK.line(g,ax,y-3,ax+Math.cos(a)*12,y-3+Math.sin(a)*12,'#e6ebec',2.4);g.fillStyle='#d8432f';SK.circ(g,ax+Math.cos(a)*12,y-3+Math.sin(a)*12,2.8);g.fill();g.fillStyle='rgba(255,255,255,.6)';SK.circ(g,ax+Math.cos(a)*12-.8,y-3.8+Math.sin(a)*12,.9);g.fill()}
 txt(lab,x,y+20,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-18,w:2*hw+6,h:42})}
{const X0=drawCR;drawCR=function(){if(!AUTO())return;if(!mcOld())return X0();const b=CRB,w=b.x1-b.x0,h=b.y1-b.y0,scr=era()>=6;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return;
 vBlit(vCache('mcCR|'+era(),b.x0-10,b.y0-30,w+20,h+44,q=>{const wc=scr?'#cdd6d6':'#8f7a5c';q.save();SK.rr(q,b.x0,b.y0,w,h,5);q.clip();q.fillStyle=scr?'#aeb9b6':'#8a6a44';q.fillRect(b.x0,b.y0,w,h);
   if(scr){for(let j=0,y=b.y0;y<b.y1;y+=16,j++)for(let i=0,x=b.x0;x<b.x1;x+=20,i++){q.fillStyle=(i+j)&1?'rgba(255,255,255,.13)':'rgba(40,60,64,.06)';q.fillRect(x,y,19.2,15.2)}}else for(let y=b.y0,j=0;y<b.y1;y+=8,j++)for(let x=b.x0-hsh(j)*50;x<b.x1;x+=52){const k=hsh(x*.7+j*3);q.fillStyle=k>.5?`rgba(255,214,150,${(k-.5)*.3})`:`rgba(40,18,4,${(.5-k)*.4})`;q.fillRect(x,y,51.2,7.3);q.fillStyle='rgba(30,14,4,.4)';q.fillRect(x+51.2,y,.8,8)}
   const l=q.createLinearGradient(b.x0,0,b.x1,0);l.addColorStop(0,'rgba(0,0,0,.24)');l.addColorStop(.12,'rgba(255,240,210,.08)');l.addColorStop(1,'rgba(0,0,0,.14)');q.fillStyle=l;q.fillRect(b.x0,b.y0,w,h);const l2=q.createLinearGradient(0,b.y0+26,0,b.y0+48);l2.addColorStop(0,'rgba(0,0,0,.4)');l2.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=l2;q.fillRect(b.x0,b.y0+26,w,22);q.restore();
   /* low walls left and right with a glazed top, open in front */for(const x of[b.x0-3,b.x1-4])lkBox(q,x,b.y0+4,7,h-4,16,wc,{r:2});
   lkBox(q,b.x0-3,b.y1-6,34,8,16,wc,{r:2});lkBox(q,b.x1-31,b.y1-6,34,8,16,wc,{r:2});
   /* the instrument wall: a tall cabinet with six panels */lkBox(q,b.x0-3,b.y0+14,w+6,12,46,scr?'#a9b6b8':'#4d6358',{r:3,top:scr?'#dfe6e4':'#7c9486'});const yf=b.y0+26-46*OK;for(let i=0;i<6;i++){const x=b.x0+8+i*(w-16)/6,pw=(w-16)/6;q.fillStyle='rgba(0,0,0,.26)';lkRR(q,x+1,yf+1.4,pw-2,25.4,2);q.fill();q.fillStyle=scr?'#c6d0d0':'#5b7467';lkRR(q,x+1.6,yf+2,pw-4,24,2);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x+2.6,yf+2.2,pw-6,.9)}}),0,0);
 const pw=(w-16)/6,on=mcRunning();for(let i=0;i<6;i++){const x=b.x0+8+pw*(i+.5),y=b.y0+11.5;if(i%3===1){/* chart recorder: a pen draws on moving paper */g.fillStyle='#2a3430';g.fillRect(x-10.6,y-9.6,21.2,20.2);g.fillStyle='#f6f0dc';g.fillRect(x-9,y-8,18,17);g.strokeStyle=i>3?'#2f6f9e':'#b8402c';g.lineWidth=1.2;g.beginPath();for(let k=0;k<=8;k++){const v=mcWave(i+k*.35-(RM||!on?0:T*.4),on);k?g.lineTo(x-8+k*2,y+8-v*15):g.moveTo(x-8,y+8-v*15)}g.stroke()}
  else if(scr&&i%3===2){g.fillStyle='#3a4648';g.fillRect(x-11.6,y-8.6,23.2,18.2);g.fillStyle='#07140d';g.fillRect(x-10,y-7,20,15);g.fillStyle='#5fe08a';for(let k=0;k<4;k++)g.fillRect(x-8+k*4.4,y+6-9*mcWave(k+i,on),3,9*mcWave(k+i,on));g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x-9,y-6,7,5)}else{mcDial(x-6.4,y-2.5,5,mcWave(i,on));mcDial(x+6.4,y-2.5,5,mcWave(i+3,on));for(let k=0;k<3;k++)laLamp(g,x-6+k*6,y+8.6,1.6,'#ffcf33',on&&k===(RM?0:floor(T*.5+i)%3))}}
 desk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||F.state==='tapping',G.ctl==='furnace'?1:null,seatsAt('ovn'));desk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',null);if(B_('strang'))desk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 for(const d of ctlDesks())if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(26,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+22)/2);g.strokeStyle=rgba(C.good,.9);g.lineWidth=2.5;rr(d.x-hw,d.y-20,2*hw,48,8);g.stroke()}}}

/* ===== pictures on the upgrade tiles that still showed the old plant ===== */
{const X0=icon;icon=function(d,x,y){const id=d&&d.kind==='up'&&d.u?d.u.id:'';if(!mcOld()||['ladle','slagcap','slaggbil','kull','o2','lans','elekkran','osekran','magnet','kran','operator','solid'].indexOf(id)<0||id==='o2'&&era()>=7)return X0(d,x,y);
 ctx.save();ctx.translate(x,y);const q=ctx;q.lineCap='round';switch(id){
 case'ladle':case'osekran':q.fillStyle='#8a6248';q.fillRect(-12,-5,24,10);q.fillStyle='#ffb347';q.fillRect(-12,-2,24,4);if(id==='osekran'){q.strokeStyle=INK;q.lineWidth=2;q.beginPath();q.moveTo(-4,-10);q.lineTo(4,-10);q.moveTo(1,-13);q.lineTo(5,-10);q.lineTo(1,-7);q.stroke()}break;
 case'slagcap':case'slaggbil':q.fillStyle='#5c6a5e';q.beginPath();q.moveTo(-11,-4);q.lineTo(11,-4);q.lineTo(8,6);q.lineTo(-8,6);q.closePath();q.fill();for(let i=0;i<5;i++)mcShard(q,-7+i*3.5,-6-(i%2)*2,2.8,i);q.fillStyle=INK;circ(-5,8,2.4);q.fill();circ(5,8,2.4);q.fill();break;
 case'kull':q.fillStyle='#5f7f74';q.fillRect(-9,-4,18,12);q.fillStyle='#8d5a3c';for(const a of[-5,0,5])q.fillRect(a-1.4,-10,2.8,7);break;
 case'o2':q.strokeStyle='#b8860b';q.lineWidth=5;q.beginPath();q.moveTo(-11,5);q.lineTo(3,5);q.lineTo(3,-6);q.stroke();q.fillStyle='#4f93c8';q.beginPath();q.moveTo(3,-12);q.quadraticCurveTo(11,-4,3,-3);q.quadraticCurveTo(-5,-4,3,-12);q.fill();break;
 case'lans':q.fillStyle='#b98634';q.fillRect(-12,-3,11,6);q.fillStyle='#ff9a3c';q.beginPath();q.moveTo(0,-4);q.quadraticCurveTo(8,-5,13,0);q.quadraticCurveTo(8,5,0,4);q.closePath();q.fill();break;
 case'elekkran':mcRod(0,0,1);break;
 case'operator':q.fillStyle='#fbf7ea';circ(0,-1,9);q.fill();q.strokeStyle=INK;q.lineWidth=1.8;circ(0,-1,9);q.stroke();q.strokeStyle='#b8402c';q.beginPath();q.moveTo(0,-1);q.lineTo(5,-6);q.stroke();break;
 case'solid':q.fillStyle='#4e5a51';q.fillRect(-13,3,26,5);q.fillStyle='#8f9a8e';q.fillRect(-13,-10,26,4);q.fillStyle='#2f8f5a';for(const a of[-8,0,8]){q.fillRect(a-2,-2,4,6);q.fillRect(a-.9,-5,1.8,4)}break;
 default:/* grab */q.fillStyle='#c98a16';q.beginPath();q.moveTo(-10,0);q.lineTo(-1,-4);q.lineTo(-1,8);q.lineTo(-6,8);q.closePath();q.fill();q.beginPath();q.moveTo(10,0);q.lineTo(1,-4);q.lineTo(1,8);q.lineTo(6,8);q.closePath();q.fill();q.strokeStyle=INK;q.lineWidth=1.6;q.beginPath();q.moveTo(0,-11);q.lineTo(0,-4);q.stroke()}
 q.restore()}}

/* ===== an old tank on its reserve plot (engine: a laid-down arc furnace): the same tank, cold and empty ===== */
{const X0=mbSprite;mbSprite=function(u){const M=MBU[u];if(M.kind!=='eaf')return X0(u);const o=mbGeo(u),z=o.z,K=2,W2=z.x1-z.x0,H2=z.y1-z.y0,c=document.createElement('canvas');c.width=W2*K;c.height=H2*K;const q=c.getContext('2d'),e=M.e,G=mcGeo(e),s=.82;
 q.scale(K,K);q.translate(o.cx-z.x0-808*s,o.cy-z.y0-606*s);q.scale(s,s);mcBack(q,G,e);mcInside(q,G,e,0);for(let i=0;i<26;i++)mcShard(q,G.x0+6+hsh(i)*(G.x1-G.x0-12),G.y0+10+hsh(i*3)*(G.y1-G.y0-16),3,i);mcFront(q,G,e);mcEndGlass(q,G,e,0);
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(70,74,82,.5)';q.fillRect(0,0,c.width,c.height);q.fillStyle='rgba(12,14,18,.3)';q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='source-over';return c}}

/* ===== words ===== */
/* take the running era's words out first, so the general ones below are kept when the era changes; put back at the end */
while(eraTxtOld.length){const[o,k,v]=eraTxtOld.pop();o[k]=v}
/* names that are also read in the eras before (goals, building pads, the plan) */
Object.assign(EN,{
 'Lysbueovn':'Gob-feeder tank furnace','Omlegging':'Gob-feeder tank','Omlegging: lysbueovn':'Rebuild: gob-feeder tank furnace',
 'Råjernsverket legges ned. Stålet lages av skrap i lysbueovn.':'The mixing room closes and an automatic batch plant takes over. Drops of glass, called gobs, fall from the new furnace straight into the bottle machine.',
 'UHP-ovn':'Boosted tank furnace','UHP-lysbueovn':'Boosted tank furnace','Vannkjølte paneler, stor trafo, O₂-lanser og kullinjeksjon.':'Rods of molybdenum send electric current through the glass itself and help the flames: more glass from the same furnace.',
 'Båndchargering':'Float furnace','Båndchargert ovn':'Float furnace','Kontinuerlig chargering med forvarmingstunnel og flat bad.':'A long furnace with flames from both sides in turn. Batch and cullet come in on a belt as an even blanket, and the glass leaves through a canal.',
 'LYSBUEOVN':'GOB-FEEDER TANK','UHP-LYSBUEOVN':'BOOSTED TANK','BÅNDOVN':'FLOAT FURNACE','kart§EAF':'GOB TANK','kart§UHP EAF':'BOOSTED TANK','kart§BÅNDOVN':'FLOAT FURN.',
 'Omleggingen: Råjernsverket legges ned – nå blir det skrap og lysbue':'The rebuild: the mixing room closes. The new batch plant mixes the batch by itself',
 'Råjernsverket ble lagt ned ved omleggingen. Stålet lages nå av skrap.':'The mixing room closed at the rebuild. The batch plant weighs and mixes the batch now.',
 'Fra nå av styres verket fra kontrollrom':'From now on tenders run the works from panels',
 'Kraner, transportbånd og transportvogner flytter skrap, slagg, emner og ferdigvarer. Ingen bærer lenger.':'Cranes, belts and transport cars move cullet, batch and glass. Nobody carries any more.',
 'Hjelperne blir operatører ved pultene. Du går mellom pultene og tar over ovnen, strengen eller en kran ved å trykke på pulten – oppgraderinger kjøpes fortsatt på rutene.':'Your hands become machine tenders at panels with dials, valves and levers. Walk between the panels and tap one to run it yourself. You still buy upgrades on the pads.',
 'Det gamle verket står igjen, lagt ned. Trykk for å lukke.':'The old furnace still stands on its plot. Tap to close.',
 'Gå til kontrollrommet og styr ovnen selv (+10 % effekt)':'Go to the panels and run the furnace yourself (+10 % heat)',
 'Du styrer ovnen fra pulten (+10 % effekt, tapper straks)':'You run the furnace from the panel (+10 % heat, the glass flows as soon as it is ready)',
 /* only possible from era 3 on */
 'Kranfører':'Crane driver','Kontrollromsoperatør':'Furnace operator','Blokkoperatør':'Bottle machine operator','KRANPULT':'CRANE PANEL','PULT':'PANEL','KRANFØRER':'CRANE DRIVER','ØSEKRAN':'FEEDER',
 'Større skrapkurv':'Bigger cullet hopper','skrapkurv':'cullet hopper','+{0} % kurv':'+{0}% hopper','KURV':'HOPPER','Raskere chargeringsbånd':'Faster batch belt','Chargeringsbånd':'Batch and cullet belt','Større magnet':'Bigger grab','Kurvforvarming':'Cullet drying','Skrapsortering':'Cullet sorting',
 'Dørlansemanipulator':'Better burners','Dørlanse':'Better burners','Veggmonterte injektorer':'More burners','Kullinjeksjon':'Electric boost','Tappeautomatikk':'Automatic feeder',
 'chargeringskran':'cullet crane','skrapkran':'cullet crane','magnetkran':'cullet crane','Magnetkran':'Cullet crane','Skrapkranen henter skrap selv.':'The cullet crane now fetches cullet by itself.',
 'Flaskehals: chargeringsbåndet':'Bottleneck: batch belt','Flaskehals: chargeringskranen':'Bottleneck: cullet crane','Flaskehals: skraptilførsel':'Bottleneck: cullet supply','Venter på elektroder':'Waiting for spare parts',
 'Chargeringskranen legger skrapet langs hele chargeringsseksjonen – ingen trenger å bære skrap.':'The crane spreads the cullet along the open part of the belt. Nobody needs to carry cullet.',
 'Skrapet inn i ovnen: {0} °C':'Batch and cullet into the furnace: {0} °C','Avgass ved ovnen: ca. {0} °C':'Waste gas at the furnace: about {0} °C','Forvarming':'Covered belt','{0} t/min inn i ovnen':'{0} t/min into the furnace',
 'Kranen fyller ikke linja raskt nok – kjøp Skrapkran eller Større magnet.':'The crane cannot keep the belt full. Buy Cullet crane or Bigger grab.','Linja er full, men båndet går for sakte – kjøp Raskere chargeringsbånd.':'The belt is full but runs too slowly. Buy Faster batch belt.','Skrapplassen er tom – kjøp Skraptilførsel.':'The cullet yard is empty. Buy Cullet supply.','Skrapet på båndet går tilbake til skrapplassen':'The cullet on the belt goes back to the cullet yard','Stålnivå {0} %':'Glass level {0} %'});
{const U=IX.up,H=IX.hire,O=IX.op,M=IX.misc,R=IX.ring,D=IX.drop,X=IX.cs,A=IX.era,e2=(o,k,t)=>{if(o&&o[k])o[k][1]=t},e4=(o,k,a,b)=>{if(o&&o[k]){o[k][2]=a;o[k][3]=b}};
 e2(A,3,'The gob-feeder tank furnace: a brick basin that is never empty. Flames blow in from ports on one side, then on the other. Clear glass sinks through a throat to the working end and runs in covered channels to the machines, where shears cut it into gobs.');
 e2(A,4,'The boosted tank furnace: rods of molybdenum stand in the glass, and electric current heats it from the inside. The flames still do most of the work. No sparks and no noise, just more glass from the same basin.');
 e2(A,5,'The float furnace: long and flat, with flames across it from both sides in turn. Batch and cullet float in as a blanket at one end. The bubbles rise out on the way, and the glass leaves through a canal at the other end. About 45 % of the glass always stays in the basin, so new batch lands on hot glass.');
 e2(U,'magnet','A bigger grab on the cullet crane: more cullet in every lift.');e2(U,'forvarm','Warm air from the furnace dries the cullet before it is used. Dry cullet takes less fuel to melt.');e2(U,'sort','A sorting belt where metal, stones, china and glass of the wrong colour are picked out. Cleaner cullet gives clearer glass and a better price.');
 e2(U,'tapauto','The feeder starts by itself as soon as the glass is ready. Each level shortens the wait.');e2(U,'lans','Better burners in the ports, and later more of them: the furnace can use more gas and air.');e2(U,'kull','A transformer feeds current to molybdenum electrodes in the glass. The glass itself is the heater, so the heat comes where the flames cannot reach.');
 e2(O,'skrap','Crane drivers run the cullet crane from the panel and the cab. Each one gives a bigger lift and a little more speed.');e2(O,'ovn','Furnace operators watch the dials and set the valves. They also send the spill cart off in time, so it never stops the furnace.');e2(O,'blokk','Machine operators look after the bottle machine and the lehr. Each one makes the moulds change faster and sends one more transport car with bottles.');
 e2(D,'bucket','The cullet hopper: cullet from the yard goes in here. A belt takes it to the charger, which pushes it into the furnace pile by pile.');e2(D,'belt','A chute onto the batch belt: cullet dropped here goes straight to the furnace. The cullet crane does this job by itself.');
 e4(M,'ctl_furnace','Furnace panel','The furnace is run from here. Tap the panel (or TAKE OVER) to run it yourself: +10 % heat, and the glass flows as soon as it is ready. When you walk away, the operators take over again.');e4(M,'ctl_ladle','Feeder panel','The feeder channels are watched from here. They run by themselves.');e4(M,'ctl_skrap','Crane panel','The crane drivers sit here and in the cab. The cullet crane runs by itself.');e4(M,'pult','Operator panel','The operators run the station from here. Nobody carries: belts, cranes and transport cars move everything.');
 e4(M,'closed','','The mixing room closed at the rebuild. The batch plant weighs and mixes the batch now.');
 e4(M,'lcar','Feeder channel','Covered brick channels take the glass from the furnace to the machines. Small burners along the sides keep it at the right heat.');
 e4(X,'charge','Cullet belt','The open part of the belt, along the cullet yard. The crane spreads cullet over its whole length, and the belt carries it to the furnace.');e4(X,'conveyor','Batch and cullet belt','A long belt that never stops for long. Its speed follows how fast the furnace melts.');e4(X,'seal','Belt weigher','The cullet is weighed as it passes, so the right amount of batch can be added.');
 e4(X,'tunnel','Covered belt','A roof keeps rain off and dust in. Here batch and cullet lie together on their way to the furnace.');e4(X,'inj','Belt windows','Windows along the cover, so the operators can see that the belt is evenly full.');e4(X,'duct','Batch belt','A covered belt from the batch house. It lays mixed batch on top of the cullet.');
 e4(X,'filter','Batch house','Sand, soda ash, limestone and other raw materials wait in the silos. They are weighed and mixed here, day and night.');e4(X,'car','Blanket feeder','It spreads batch and cullet into an even blanket that floats on the glass. An even blanket melts evenly.');e4(X,'door','Skimming door','Foam and unmelted crumbs that float on the glass are raked out here.');
 e4(X,'pit','Spill container','Skimmings and spilt glass end up here. A loader takes the container away when it is full, and the glass is sold as cullet. A full container stops the furnace!');e4(X,'robot','Pyrometer','It looks in through a small hole and reads the heat from the colour of the glow. Nothing touches the glass.');e4(X,'crane','Cullet crane','A crane with a grab. It takes cullet from the yard and spreads it along the belt.');
 e2(IX.sw,'cast','Switch: Auto, bottles only, or only the sheet or float line. Stand on it to flip.');e2(IX.crane,'skrap','The cullet crane: a grab takes cullet from the yard to the furnace line.');e2(IX.crane,'ose','The feeder takes the glass from the furnace to the machines by itself.')}
/* words that hold from an era on: ERATXT 3–7, and 99 for all the later ones */
{const add=(es,en,ix)=>{for(const n of es){const E=ERATXT[n]||(ERATXT[n]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};Object.assign(E.en,en);for(const gr in ix||{})E.ix[gr]=Object.assign(E.ix[gr]||{},ix[gr])}},
 F3=[3,4,5,6],ALL=[3,4,5,6,7,99],OLD=[3,4,5,6,7];
 /* channels, forehearth, bottle machine, lehr */
 add(ALL,{'TAPP':'FEED','TRYKK':'FEED','Tapper snart':'Feeding soon','v§Tapper':'Feeding','v§TAPPER':'FEEDING','tapper snart':'feeding soon','tapper':'feeding','Charger tappet':'Melts made','TAPPER':'FEEDER MAN','Tapper':'Feeder man','Tapper ovnen for deg':'Opens the feeder for you','Raskere tapping':'Faster flow',
  'Klar – gå på TAPP':'Ready – step on FEED','Ovnen er klar – gå på TAPP':'The glass is ready – step on FEED','Klar for tapping! Gå på TAPP':'The glass is ready! Step on FEED','Gå på <span>TAPP</span> for å tappe ovnen':'Step on <span>FEED</span> to let the glass run','Tapper stål i øsa!':'Glass runs into the feeder channel!',
  'Ingen tom øse under tappen':'The feeder channel is full','Trenger en tom øse under tappen':'The feeder channel is still full','Venter på tom øse':'Waiting for room in the channel','Flaskehals: øse ({0})':'Bottleneck: feeder channel ({0})','Flaskehals: øse':'Bottleneck: feeder channel','Flaskehals: venter på øse':'Bottleneck: feeder channel','Flaskehals: øsekranen':'Bottleneck: feeder channel','Venter på øsekranen':'Glass on its way',
  'Ekstra øse':'Wider feeder channel','Støpeøse':'Glass in the channel','øser':'channel','Ny øsekran':'Faster feeder channel','øsekran':'feeder channel','øsevogn':'feeder channel','øseovn':'forehearth','ØSEOVN':'FOREHEARTH','FERDIGGJØRING':'FOREHEARTH','Øseovn':'Forehearth','Flaskehals: øseovn':'Bottleneck: forehearth','Bedre metallurgi':'Better colour control','Raskere behandling':'Faster forehearth',
  'Øsevogna kommer':'Glass on its way','Øsekrana kommer':'Glass on its way','Under tappen – fylles':'Filling from the furnace','Under tappen – klar':'Full, ready to run','Under tappen':'At the furnace','Kjører til øseovnen':'Running to the forehearth','I øseovnen':'In the forehearth','Kjører til øsestolen':'Running on','Henter tom øse':'Making room','Kjører tom øse til tappen':'Making room for more glass','på øsestolen':'waiting','på øsevogna':'in the channel','i øseovnen':'in the forehearth','på øsetårnet':'at the end of the channel','venter på kranen':'waiting for its turn','løftes':'running in the channel',
  'BLOKKSTØPING':'BOTTLE SHOP','Blokkstøping':'Bottle shop','blokkstøping':'bottle machine','Flaskehals: blokkstøping':'Bottleneck: the bottle machine','Stigstøper':'Making bottles','Stigstøping: stålet stiger i kokillene!':'Gobs drop into the moulds: bottles!','Strippekranen løfter av kokillene':'The bottles come out of the lehr',
  'Ben i kanalene: −{0} %':'Broken on the way: −{0}%','Flere kokiller':'More mould sections','Større kokiller':'Bigger moulds','Raskere størkning':'Faster lehr belt','Raskere kokillekran':'Faster mould change','Kanalsteinlager':'Mould swabs','Varmholdsmasse':'Cartons','kokiller':'moulds','varme kokiller':'hot moulds','kanalstein':'mould swabs','varmholdsmasse':'cartons',
  'KOKILLER · {0} klare':'MOULDS · {0} ready','Kokiller {0}/{1}':'Moulds {0}/{1}','Mangler kokiller!':'No moulds!','KANALSTEIN':'MOULD SWABS','HETTEPULVER':'CARTONS','Kanalstein klar':'Moulds swabbed','Murer kanaler …':'Changing moulds …','PLATE':'MOULDS','bunnplata':'the bottle machine','kokillelageret':'the mould store','Hent {0} fra kokillelageret':'Fetch {0} from the mould store',
  'Sett kokillene på <span>bunnplata</span>':'Put the moulds in the <span>bottle machine</span>','Bær varme kokiller til <span>kokillelageret</span>':'Carry hot moulds to the <span>mould store</span>','Blokkhjelper':'Machine operator','Ovnshjelper':'Furnace operator','Bryteren står på Blokk':'The switch is set to Bottles'},
  {up:{ladle:['A wider feeder channel: more glass can be on its way from the furnace at the same time.'],osekran:['The glass runs faster from the forehearth to the machines.'],lfq:['Finer control of heat and colour in the forehearth. Coloured glass grains, called frit, are fed in and stirred. Better glass gets a higher price.'],lft:['More burners and stirrers in the forehearth: the glass is ready for the machines sooner.'],operator:['A feeder man at the panel next to FEED. He starts the feeder for you, so you don’t have to walk there.'],
    kokup:['More sections in the bottle machine, so more bottles are made side by side.'],kokbig:['Bigger moulds: more glass in every gob.'],solid:['A longer mesh belt through the lehr: the bottles cool slowly but the lehr takes more of them.'],kran2:['Worn moulds are changed faster, so the machine stands still less.'],kanal:['Swabs and grease for the moulds. Well-swabbed moulds are ready sooner, and fewer bottles crack.'],hette:['Cartons for the bottles: fewer break on the way, more good bottles to sell.']},
   hire:{blokk:['Machine operators run the bottle machine and the lehr.'],ovn:['Furnace operators look after the furnace and the spill cart.']},
   zone:{lf:['The forehearth: a wide, heated stretch of the feeder channel. Here the glass gets the right heat and colour before it reaches the machines.'],blokk:['The bottle shop: gobs of glass fall into moulds in the individual section machine. The bottles ride a belt through the lehr, where they cool slowly so they do not crack.']},
   kind:{kokk:['Bottle moulds: iron moulds in two halves. First a rough shape is made, then the bottle is blown.'],kokv:['Hot moulds just out of the machine. They cool on the rack before they are used again.'],kanal:['Mould swabs: the moulds are swabbed with grease so the glass does not stick.'],hette:['Cartons: folded boxes with room for a dozen bottles.'],ingot:['Bottles: made by the bottle machine from gobs of glass and cooled slowly in the lehr.']},
   ring:{tap:['FEED','Stand here when the glass is ready, and it runs into the feeder channel.'],plate:['Bottle machine','Each section has two moulds: one for the rough shape and one where the bottle is blown.'],koklag:['Mould rack','Moulds wait here until the bottle machine needs them. Hot moulds cool here.'],st_kanal:['Mould swabs','Swabs and grease for the moulds of the bottle machine.'],st_hette:['Cartons','Stacks of flat cartons for the bottles.'],kokv:['Hot moulds','Moulds just out of the machine. They go to the rack to cool.']},
   misc:{ladle:['Glass in the feeder channel','A length of glass on its way from the furnace through the forehearth to a machine.'],tapdesk:['Feeder panel','The feeder man sits here and lets the glass run when it is ready.'],desk:['Bench','Operators who are not needed wait here.']}});
 /* spill, furnace supplies and the cullet yard while there is a flame-fired tank */
 add(OLD,{'SLAGG':'SPILL','Slagg':'Spill cullet','slagg':'spill cullet','Slagg {0}/{1}':'Spill {0}/{1}','Slaggpotte {0}/{1}':'Spill cart {0}/{1}','Slagg (pukk)':'Spill cullet','Større slaggpotte':'Bigger spill cart','Slaggbil':'Front loader','slaggplassen':'the spill yard',
  'Slaggpotta er full – ovnen står!':'The spill cart is full – the furnace has stopped!','Slaggpotta er full! {0} først':'The spill cart is full! {0} first','Slaggpotta er full – bær slagg til slaggplassen':'The spill cart is full – carry the spill to the spill yard','Hent {0} fra slaggpotta':'Fetch {0} from the spill cart',
  'Ovnen mangler skrap':'The furnace is out of cullet','Venter på skrap':'Waiting for cullet','Flaskehals: skrap til ovnen':'Bottleneck: cullet to the furnace','Hent skrap fra <span>skraphaugen</span>':'Fetch cullet from the <span>cullet heap</span>','Skrapkran':'Cullet crane','Skraptilførsel':'Cullet supply'},
  {up:{slagcap:['A bigger cart for skimmings and spilt glass. A full cart stops the furnace.'],slaggbil:['A front loader empties the cart at the spill yard by itself. The glass is sold as cullet.'],charge:['More room for cullet at the furnace, so there is always enough for the next melt.'],kran:['A crane with a grab takes cullet from the yard to the furnace. Each level is a bigger lift and a faster crane.'],yard:['More lorry loads of cullet to the yard: the heap refills faster and holds more.']},
   kind:{slag:['Spill cullet: skimmings and glass spilt round the furnace. It is sold and melted again.']},ring:{slagp:['Spill yard','The spill cart is emptied here. The glass is sold as cullet.'],pot:['Spill cart','Skimmings and spilt glass end up here. A full cart stops the furnace!'],y0:['Cullet heap','Refilled by cullet deliveries. The crane takes cullet from here.'],y1:['Cullet heap 2','Refilled by cullet deliveries. The crane takes cullet from here.']}});
 add(F3,{'Kalk og dolo':'Batch plant','kalk/dolo':'batch','Kalk / dolo':'Batch','Oksygenanlegg':'Gas main','oksygen':'gas and air','kull':'electric boost','Trafo':'Transformer','MVA':'MW','Mer effekt':'More heat','Klar for neste charge':'Ready for the next melt','Klar – full charge til ovnen':'Ready – enough cullet for the next melt',
  'ELEKTRODER':'ELECTRODES','elektroder':'electrodes','Elektrodekran':'Electrode hoist','Raffinerer':'Fining','Blåser':'Melting'},
  {up:{furnace:['A bigger basin: more glass in every melt. It also needs more cullet, batch and gas.'],power:['Hotter flames: the batch melts faster.'],refine:['Less time from melted batch to clear glass: the bubbles rise out faster.'],kalk:['The batch plant weighs and mixes sand, soda ash and limestone from its silos. A covered belt brings the batch to the furnace. The furnace never melts faster than the plant delivers.'],
    o2:['Gas for the flames and blowers for the air. Hot chambers beside the furnace warm the air first, and the flames change side about every 20 minutes.'],elekkran:['A small hoist brings new electrodes from the store to the furnace by itself.']},
   zone:{sup:['The furnace supplies: batch plant, gas main and air blowers, and later electric boost. The furnace never melts faster than the weakest one delivers.'],ovn:['The furnace hall: batch and cullet melt into clear glass at about 1450 °C, day and night. The basin is never empty.'],skrap:['The cullet yard: broken glass waits here to be melted again. Cullet melts more easily than raw batch and saves fuel.'],cr:['The furnace, the feeder channels and the glass lines are run from here. Take over a panel by tapping it.']},
   kind:{elek:['Molybdenum electrodes carry current into the glass. They wear slowly and must be renewed.']},ring:{rack:['Electrode rack','New electrodes for the furnace. With an empty rack the furnace melts slower.'],st_elek:['Electrode store','New molybdenum electrodes. They go to the rack by the furnace.']},
   misc:{cr:['Control room','The furnace, the feeder channels and the glass lines are run from here. You can take over a panel yourself.']}});
 add([3,4,5],{'KONTROLLROM':'PANEL ROOM','Kontrollrom':'Panel room'},{zone:{cr:['The panel room: dials, valves and levers for the furnace, the feeder channels and the glass lines. Tap a panel to run it yourself.']},misc:{cr:['Panel room','Machine tenders watch the dials here and turn valves and levers. You can take over a panel yourself.']}});
 add([5,6],{'KURV':'BELT','SLAGG':'SPILL','Slaggpotte {0}/{1}':'Spill container {0}/{1}'});
 /* 1927: no electrodes in the glass yet, so the parts that wear are the burner tips */
 add([3],{'ELEKTRODER':'BURNER TIPS','elektroder':'burner tips','{0} av {1} elektroder':'{0} of {1} burner tips','Venter på elektroder':'Waiting for burner tips','Ovnen mangler elektroder':'The furnace is out of burner tips','Elektrodekran':'Burner hoist','elektrodestativet':'the burner rack'},
  {up:{elekkran:['A small hoist brings new burner tips from the store to the furnace by itself.']},kind:{elek:['Burner tips: the brass nozzles where gas and air meet. They wear out and must be changed.']},ring:{rack:['Burner rack','Spare burner tips. With an empty rack the flames are weak and the furnace melts slower.'],st_elek:['Burner store','New burner tips. They go to the rack by the furnace.']}})}
eraTxt=-1;eraTexts();
/* the zone signs are painted into the floor: change the words before the floor is baked, not after */
{const X0=bakeOn;bakeOn=function(...a){eraTexts();return X0(...a)}}
