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
const MCNG={3:['#b8430c','#f07a1c','#ffb347','#ffe6a0'],4:['#c85a12','#ff9a34','#ffcb6a','#fff0bc'],5:['#e08a34','#ffc873','#ffe7ae','#fffbea'],6:['#e29a48','#ffd48a','#fff0c4','#fffdf4']};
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
 lkTall(503,[866,418,894,506],()=>lkPut(lkCache('mcST'+e,44,118,22,106,q=>{q.translate(-880,-506);mcStack(q,e)}),880,506));
 lkTall(492,[x0,460,x1,492],()=>{const c=lkCache('mcFB'+e,box[2]-box[0],box[3]-box[1],-box[0],-box[1],q=>mcBack(q,G,e));g.drawImage(c.e,0,0,c.e.width,(492-box[1])*2,box[0],box[1],c.w,492-box[1])})}
/* a soft spot of light */
function glowIn(x,y,r,col,a){const c=glowSpr(col),ga=g.globalAlpha;g.globalAlpha=ga*min(1,a);try{g.drawImage(c,x-r,y-r,r*2,r*2)}catch(e){}g.globalAlpha=ga}
/* electrode holders low in the front wall: copper clamps on a busbar, fed from the boost transformer */
function mcElec(G,on){if(!on)return;const e=era(),L=G.x1-G.x0;lkPut(lkCache('mcEl'+e,340,120,-640,-630,q=>{const y=G.y1+28;lkPipe(q,[[G.x0-26,560,0],[G.x0-26,y,0],[G.x0-4,y,0]],5,'#3a3432');q.fillStyle='rgba(0,0,0,.3)';q.fillRect(G.x0-8,y+3,L+14,3);const b=q.createLinearGradient(0,y-2.5,0,y+3);b.addColorStop(0,'#f6cf9c');b.addColorStop(.5,'#c98a4e');b.addColorStop(1,'#7c4c22');q.fillStyle=b;q.fillRect(G.x0-8,y-2.5,L+14,5.5);
  for(let i=0;i<G.n*2;i++){const x=G.x0+L*(i+.5)/(G.n*2)+(e>=5?2:0);if(x>784&&x<816)continue;lkCyl(q,x,y-2,3.6,14,'#c98a4e',{top:'#f0c890'});lkCyl(q,x,y-10,1.6,10,'#aab3bb')}}),0,0)}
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
function mcPlat(f){if(!mcF())return false;f.fillStyle=era()>=5?'rgba(210,216,214,.10)':'rgba(0,0,0,.18)';SK.rr(f,640,466,310,304,8);f.fill();f.strokeStyle='rgba(245,197,24,.35)';f.lineWidth=2;f.strokeRect(642,468,306,300);return true}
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
function mcHopper(){const cx=POS.drop.x,cy=POS.drop.y,f=clamp(S.chg/chgCap(),0,1),run=mcRunning()&&S.chg+F.solid>.01&&(F.state==='melt'||F.state==='refine');if(!inView(cx+110,cy,190))return;
 SK.belt(g,cx+22,cy,646,cy,16,T,{trestle:true,speed:run?22:0,items:(q,L,w,tt)=>{const o=run&&!RM?(tt*22)%9:0;for(let i=0,n=floor(L/9);i<n;i++){const j=i-floor(run&&!RM?tt*22/9:0),x=i*9+o;mcShard(q,x+3,(hsh(j*2.3)-.5)*w*.6,2+1.6*hsh(j),j);if(hsh(j*5.7)>.45)mcShard(q,x+7,(hsh(j*4.1)-.5)*w*.6,1.8,j+5)}}});
 /* the receiving hopper: a sloping steel funnel in a frame */
 SK.shadow(g,cx+4,cy+8,36,32,.32);SK.box(g,cx-31,cy-29,62,60,'#5b6a5f','#1b201d',4);g.fillStyle='#8d9c90';g.beginPath();g.moveTo(cx-28,cy-26);g.lineTo(cx+28,cy-26);g.lineTo(cx+14,cy-12);g.lineTo(cx-14,cy-12);g.closePath();g.fill();
 g.fillStyle='#3e4a42';g.beginPath();g.moveTo(cx-28,cy+26);g.lineTo(cx+28,cy+26);g.lineTo(cx+14,cy+14);g.lineTo(cx-14,cy+14);g.closePath();g.fill();g.fillStyle='#24291f';g.fillRect(cx-14,cy-12,28,26);
 const R=.45+.55*f;for(let i=0,n=Math.round(46*f);i<n;i++)mcShard(g,cx+(hsh(i*3.1)-.5)*50*R,cy+(hsh(i*5.3)-.5)*46*R,3+2.4*hsh(i),i)}
const mcBeltSp=()=>CSB.v>.5?CSB.pos:0;
/* the layer on the long belt: the engine keeps the tonnes in cells along it; cullet first, batch on top of it after the batch chute */
function mcLayer(xa,xb,y,w,batch){const cap=csCap(),sp=5,pos=CSB.pos,o=((pos%sp)+sp)%sp,k0=floor(pos/sp),n=Math.ceil((xb-xa)/sp)+1,rc=era()>=6?1.4:1;
 for(let i=0;i<n;i++){const x=xa+i*sp+o;if(x>xb)break;const d=clamp(CSB.m[csI(x)]/cap,0,1),j=i-k0;if(d<.015)continue;
  if(batch){g.fillStyle=hsh(j*2.2)>.5?'#efe8d8':'#e2d9c4';SK.ell(g,x,y,4.2,w*(.3+.16*d)*(.9+.2*hsh(j*3.3)));g.fill()}
  for(let l=0;l<(batch?2*rc:4);l++){if(hsh(j*3.17+l*11.3)>d*1.15*(batch?.7*rc:1))continue;mcShard(g,x+hsh(j+l)*3,y+((l+.5)/(batch?2*rc:4)-.5+(hsh(j*1.7+l)-.5)*.2)*w*.82,2.1+2*hsh(j*5+l),j*4+l)}}}
function mcLongBelt(){const C=CSG,y=C.y,xEnd=672;
 if(inView((30+xEnd)/2,y,(xEnd-30)/2+60)){const w=26;
  vBlit(vCache('mcLB|'+(era()>=6),20,y-52,680,110,q=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(40,y-14,xEnd-40,42);
   /* belt frame on short legs, idlers, drive at the tail */
   for(let x=62;x<C.xs;x+=40){q.fillStyle='#2f3a40';q.fillRect(x,y-24,6,50)}q.fillStyle='#6d8795';q.fillRect(40,y-19,xEnd-40,38);q.fillStyle='#9db4bf';q.fillRect(40,y-19,xEnd-40,2);q.fillStyle='#1d2124';q.fillRect(40,y-14,xEnd-40,28);
   q.fillStyle='#8f9ca4';for(let x=46;x<C.xs;x+=20){q.fillRect(x,y-18,3,4);q.fillRect(x,y+14,3,4)}
   q.fillStyle='rgba(245,197,24,.6)';for(let x=62;x<C.xc;x+=18){q.fillRect(x,y-32,10,2.4);q.fillRect(x,y+30,10,2.4)}
   q.fillStyle='#37474f';SK.rr(q,26,y-24,22,48,4);q.fill();q.fillStyle='#2f7fb0';SK.rr(q,30,y-20,14,18,3);q.fill()}),0,0);
  mcLayer(56,C.xs,y,w,false);
  /* tail drum turns with the belt */g.fillStyle='#aab6bd';g.fillRect(50,y-13,4,26);g.fillStyle='#4a565c';g.fillRect(50,y-13+(((mcBeltSp()*.7)%26)+26)%26*.9,4,3);
  for(const d of CSB.drops){const k=(T-d.t)/.55;if(k<0||k>1)continue;for(let q=0;q<9;q++)mcShard(g,d.x+(hsh(q*3.1+d.t)-.5)*30,lerp(y-28,y,ease(min(1,k*1.6)))+(hsh(q*7.7+d.t)-.5)*w*.7,2.4+hsh(q)*2,q)}
  /* the weigh-and-spread house, then the covered gallery to the furnace: a long window shows the belt */
  mcLayer(C.xs,xEnd,y,w,true);
  vBlit(vCache('mcGA',330,y-52,360,110,q=>{const a=C.xc,b=C.xs,x0=C.xs,x1=xEnd;q.fillStyle='rgba(0,0,0,.28)';q.fillRect(a+5,y-20,x1-a,58);
   for(const[yy,h,c]of[[y-34,21,'#b9c6cb'],[y+13,21,'#8fa0a8']]){q.fillStyle=c;q.fillRect(x0,yy,x1-x0,h);q.strokeStyle='rgba(30,45,52,.35)';q.lineWidth=1;q.beginPath();for(let x=x0+8;x<x1;x+=8){q.moveTo(x,yy);q.lineTo(x,yy+h)}q.stroke();q.strokeStyle='#31424a';q.strokeRect(x0+.5,yy+.5,x1-x0-1,h-1)}
   q.fillStyle='rgba(190,225,235,.16)';q.fillRect(x0,y-13,x1-x0,26);for(let x=x0;x<=x1;x+=48){q.fillStyle='#4f626b';q.fillRect(x-2,y-35,4,70);q.fillStyle='#dfe8ea';q.fillRect(x-2,y-35,1.2,70)}
   q.fillStyle='#6d8795';q.fillRect(a,y-28,b-a,56);q.strokeStyle='#22303a';q.strokeRect(a+.5,y-27.5,b-a-1,55);q.fillStyle='#dfe8ea';q.fillRect(a+4,y-24,b-a-8,10);q.fillStyle='#22303a';q.fillRect(a+4,y+12,b-a-8,10)}),0,0);
  /* the belt weigher's lamp */g.fillStyle=CSB.v>.5?'#5fd38d':'#7b858a';SK.circ(g,C.xs-9,y+17,2.6);g.fill()}
 mcBatchHouse()}
/* the batch house over the cullet yard (eras 5–6): four raw-material silos, the weighing floor, the mixer tower, a covered belt down */
function mcBatchHouse(){const C=CSG;if(!inView(270,330,330))return;const run=CSB.v>.5,y1=C.y-C.hw+2;
 vBlit(vCache('mcBH',50,-20,410,620,q=>{const G2=(x,y0,w,h,z,top,front)=>{const yt=y0-z*OK;q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+6,y0+8,w,h);q.fillStyle=front;q.fillRect(x,yt+h,w,y0-yt);q.fillStyle=top;q.fillRect(x,yt,w,h);q.strokeStyle='#2c3a42';q.lineWidth=1;q.strokeRect(x+.5,yt+.5,w-1,h+y0-yt-1);q.strokeStyle='rgba(30,45,52,.22)';q.beginPath();for(let xx=x+9;xx<x+w;xx+=9){q.moveTo(xx,yt+h);q.lineTo(xx,y0+h)}q.stroke();return yt};
  /* covered belt down to the long belt */
  q.fillStyle='rgba(0,0,0,.26)';q.fillRect(C.dx-11,246,32,y1-246);for(let y=300;y<y1-20;y+=70){q.fillStyle='#3c4b53';q.fillRect(C.dx-23,y,7,7);q.fillRect(C.dx+16,y,7,7)}
  q.fillStyle='#b9c6cb';q.fillRect(C.dx-17,240,34,y1-240);q.fillStyle='#8fa0a8';q.fillRect(C.dx+7,240,10,y1-240);q.fillStyle='#24303a';q.fillRect(C.dx-6,240,12,y1-240);q.strokeStyle='#31424a';q.strokeRect(C.dx-16.5,240.5,33,y1-241);
  /* weighing floor, silos on it */G2(150,138,206,96,34,'#a9b8be','#7f9098');
  for(const[i,c]of[[0,'#e4cf9c'],[1,'#f2f2ec'],[2,'#cfc6b4'],[3,'#d9b9a4']]){const x=178+i*50;SK2.cyl(q,x,178,20,34,150,mix(c,'#6a6a64',.35),mix(c,'#ffffff',.35),38);SK2.cap(q,x,178-150*OK,20,mix(c,'#ffffff',.3));q.fillStyle='#51636c';SK.circ(q,x,178-150*OK,5);q.fill()}
  /* walkway over the silo tops */q.fillStyle='#51636c';q.fillRect(160,83,186,4);q.fillStyle='#f5c518';q.fillRect(160,82,186,1.4);
  /* dust filter and its vent at the west end */G2(64,126,84,64,44,'#c3ced2','#93a3aa');SK2.cyl(q,88,150,10,44,130,'#8b98a0','#d5dde0',28);SK2.cap(q,88,150-130*OK,10,'#77858d');
  /* the mixer tower */const yt=G2(368,168,72,84,96,'#c3ced2','#8b9ba3');q.fillStyle='#5b6f79';SK.circ(q,404,yt+42,26);q.fill();q.strokeStyle='#22303a';q.lineWidth=2;SK.circ(q,404,yt+42,26);q.stroke()}),0,0);
 {const my=168-96*OK+42,a=run&&!RM?T*1.8:.6;g.fillStyle='#e6dfcc';SK.circ(g,404,my,21);g.fill();g.strokeStyle='#4a5a62';g.lineWidth=4;for(let i=0;i<3;i++){const b=a+i*TAU/3;g.beginPath();g.moveTo(404,my);g.lineTo(404+Math.cos(b)*19,my+Math.sin(b)*17);g.stroke()}g.fillStyle='#22303a';SK.circ(g,404,my,5);g.fill()}
 /* batch on the way down */if(run){const o=RM?0:(T*34)%8;g.fillStyle='#efe8d8';for(let y=268+o;y<y1-3;y+=8)SK.ell(g,404,y,4.4,3.2),g.fill();batchFall(404,y1-4,404,C.y-6,.8)}}
{const X0=drawCharge;drawCharge=function(){if(!mcF())return X0();if(era()>=5)mcLongBelt();else mcHopper()}}
/* the engine's temperature robot (float era): an optical pyrometer on a stand that looks in through a peephole */
{const X0=drawTRob;drawTRob=function(){if(!mcF())return X0();if(!CS())return;const x=TROBP.x,y=TROBP.y;if(!inView(x,y,90))return;SK.shadow(g,x+3,y+6,15,8,.3);for(const s of[-9,0,9])SK.line(g,x,y-12,x+s,y+7,'#39444b',2.4);
 g.save();g.translate(x,y-16);g.rotate(-2.45);g.fillStyle='#d9e2e5';SK.rr(g,-8,-5,20,10,3);g.fill();g.strokeStyle='#2c3a42';g.lineWidth=1;SK.rr(g,-8,-5,20,10,3);g.stroke();g.fillStyle='#22303a';g.fillRect(12,-3.4,5,6.8);g.restore();
 SK.box(g,884,690,26,30,'#c9d3d6','#2c3a42',3);g.fillStyle='#fffdf2';SK.circ(g,897,702,7.5);g.fill();g.strokeStyle='#2c3a42';g.lineWidth=1;SK.circ(g,897,702,7.5);g.stroke();const a=-2.4+clamp((gT(F.temp)-1100)/400,0,1)*3.2;SK.line(g,897,702,897+Math.cos(a)*6,702+Math.sin(a)*6,'#b8402c',1.4);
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
function mcChanBake(q,fut){const Z=MCNX.z,ca=fut?'#e8eef0':era()>=5?'#8fa3ad':'#7d6a58',cd=fut?'#aebbc2':era()>=5?'#5c6f79':'#4b3c30',bl=fut?'#f7fafb':era()>=5?'#d8cdb8':'#c49a76',post=(x,y)=>{q.fillStyle='rgba(0,0,0,.28)';SK.ell(q,x+3,y+3,8,4);q.fill();q.fillStyle=fut?'#c9d3d8':'#33393f';q.fillRect(x-2.5,y-Z+4,5,Z)};
 const seg=(a,b)=>{const hz=a[1]===b[1],x0=min(a[0],b[0]),x1=max(a[0],b[0]),y0=min(a[1],b[1]),y1=max(a[1],b[1]);q.fillStyle='rgba(0,0,0,.2)';if(hz)q.fillRect(x0,y0-6,x1-x0,16);else q.fillRect(x0-6,y0,18,y1-y0);
  if(hz){for(let x=x0+12;x<x1;x+=46){post(x,y0+4)}}else for(let y=y0+16;y<y1;y+=46){post(x0-9,y+4);post(x0+9,y+4)}
  if(hz){q.fillStyle=cd;q.fillRect(x0-11,y0-Z+9,x1-x0+22,9);q.fillStyle=ca;q.fillRect(x0-11,y0-Z-11,x1-x0+22,21)}else{q.fillStyle=cd;q.fillRect(x0-11,y1-Z+9,22,9);q.fillStyle=ca;q.fillRect(x0-11,y0-Z-11,22,y1-y0+21)}
  /* cover blocks with a slot left open over the glass */
  if(hz)for(let x=x0-9;x<x1+8;x+=15){q.fillStyle=bl;q.fillRect(x,y0-Z-8.5,13.6,5);q.fillRect(x,y0-Z+3,13.6,5)}else for(let y=y0-9;y<y1+8;y+=15){q.fillStyle=bl;q.fillRect(x0-8.5,y-Z,5,13.6);q.fillRect(x0+3.5,y-Z,5,13.6)}
  q.strokeStyle='rgba(20,16,12,.55)';q.lineWidth=1;if(hz)q.strokeRect(x0-10.5,y0-Z-10.5,x1-x0+21,28);else q.strokeRect(x0-10.5,y0-Z-10.5,21,y1-y0+28)};
 const S=MCNX.s,N=MCNX.n;seg(N[1],N[2]);seg(N[0],N[1]);if(B_('strang')){seg(S[0],S[1]);seg(S[1],S[2])}const lf=B_('lf');if(lf){seg([1248,600],[MCNX.j,600]);seg([mcWest()+10,600],[1106,600])}else seg([mcWest()+10,600],[MCNX.j,600])}
function mcChannels(){if(!inView(1206,533,480))return;const fut=FUT(),Z=MCNX.z,c=mcG(),e=clamp(era(),3,8);
 vBlit(vCache('mcCH|'+e+'|'+(B_('strang')?1:0)+(B_('lf')?1:0)+(era()>=7),860,205,660,650,q=>mcChanBake(q,fut)),0,0);
 const paths=B_('lf')?[[[mcWest(),600],[1114,600]],[[1244,600],[MCNX.j,600]],MCNX.n]:[[[mcWest(),600],[MCNX.j,600]],MCNX.n];if(B_('strang'))paths.push(MCNX.s);
 const slugs=mcSlugs(),crp=lePhase('chan',slugs.length>0);/* the glass creeps on only while some is on its way */
 g.lineCap='round';g.lineJoin='round';for(const p of paths){g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]-Z):g.moveTo(a[0],a[1]-Z));g.strokeStyle='#4a1a08';g.lineWidth=7;g.stroke();g.strokeStyle=rgba(c[1],.8);g.lineWidth=4.6;g.stroke();
  if(!RM){g.strokeStyle=rgba(c[2],.7);g.lineWidth=2;g.setLineDash([9,15]);g.lineDashOffset=-crp*16;g.stroke();g.setLineDash([])}}
 /* small burners keep the glass at temperature */
 const fl=RM?.8:.65+.35*Math.sin(T*8);g.fillStyle=rgba('#7fc4ff',.8*fl);for(let x=960;x<1250;x+=36)if(x<1120||x>1240)g.fillRect(x,600-Z-13,2.4,3.4);for(let y=290;y<590;y+=40)g.fillRect(MCNX.j+10.5,y-Z,3.4,2.4);
 for(const[L,q]of slugs){const f=clamp(L.steel/max(1,L.sm),.2,1);g.strokeStyle=rgba(c[3],.95);g.lineWidth=5.4;g.beginPath();for(let i=0;i<=6;i++){const p=mcAt(q.b,max(0,q.s-i*7*f));i?g.lineTo(p[0],p[1]-Z):g.moveTo(p[0],p[1]-Z)}g.stroke();const p=mcAt(q.b,q.s);glowIn(p[0],p[1]-Z,26,c[2],.75*f);
  const t=tf(L.steel)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:p[0]-w/2,y:p[1]-Z-34,w,h:15,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,10,C.moltenhi,800,'center',3)})}
 g.lineCap='butt';g.lineJoin='miter'}
{const X0=drawLadle;drawLadle=function(L){if(mcAll())return;return X0(L)}}
{const X0=drawLadleCar;drawLadleCar=function(){if(mcAll())return;return X0()}}
/* the floor under the channel instead of the ladle track (called from bakeOn, 2_gfx.js) */
function mcTrack(f){if(!mcAll())return false;const fut=FUT();f.fillStyle=fut?'rgba(120,140,150,.14)':'rgba(0,0,0,.16)';f.fillRect(958,570,166,60);f.fillRect(1116,560,128,80);f.strokeStyle=fut?'rgba(120,140,150,.3)':'rgba(245,197,24,.3)';f.lineWidth=2;f.strokeRect(1117,561,126,78);
 /* the walkway under the channel */f.fillStyle=fut?'rgba(255,255,255,.5)':'rgba(245,197,24,.45)';for(const x of[POS.rail.w0,POS.rail.w1-4])for(let y=560;y<640;y+=14)f.fillRect(x,y,4,8);
 /* store of refractory blocks where the spare ladles stood */if(!fut){f.fillStyle='rgba(0,0,0,.22)';f.fillRect(964,676,52,150);for(let j=0;j<8;j++)for(let i=0;i<3;i++){if(hsh(i*3+j)<.12)continue;const x=968+i*15,y=682+j*17;f.fillStyle='rgba(0,0,0,.3)';f.fillRect(x+2,y+2,13,13);f.fillStyle=mix('#b98a68','#e0c4a4',hsh(i+j*5));f.fillRect(x,y,13,13);f.fillStyle='rgba(255,255,255,.2)';f.fillRect(x,y,13,2)}}return true}

/* ===== the forehearth (engine: ladle furnace): a wide, fired stretch of the channel where heat and colour are set ===== */
const MCNFR=['#2f8f5a','#2f6fc0','#a8641e','#d9b23a','#7a4aa0','#cfe3df'];/* colour frit */
drawLF=(X0=>function(){if(!mcAll())return X0();if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,220))return;const cx=POS.lf.x,cy=POS.lf.y,Z=MCNX.z,c=mcG(),fut=FUT(),L=LADLES.find(l=>l.state==='lf'),nb=2+min(4,floor(lv('lfq')/3)),e=clamp(era(),3,8),yt=cy-Z;
 vBlit(vCache('mcLF|'+e+'|'+nb,1090,370,180,290,q=>{const ca=fut?'#e8eef0':e>=5?'#8fa3ad':'#6f7c70',cd=fut?'#aebbc2':e>=5?'#5c6f79':'#414b43',bl=fut?'#f7fafb':e>=5?'#d8cdb8':'#c49a76';
  /* frit bins on a frame above, each with a small screw to the colour feeder */
  q.fillStyle='rgba(0,0,0,.26)';q.fillRect(cx-66,398,140,44);q.fillStyle=cd;q.fillRect(cx-72,424,144,12);q.fillStyle=ca;q.fillRect(cx-72,392,144,34);for(let i=0;i<6;i++){const x=cx-68+i*23;q.fillStyle='#22282a';SK.rr(q,x,396,20,24,3);q.fill();if(i<nb){q.fillStyle=MCNFR[i];SK.rr(q,x+2,398,16,20,2);q.fill();q.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<7;k++)q.fillRect(x+3+hsh(k+i*9)*13,399+hsh(k*3+i)*17,1.6,1.6)}}
  q.fillStyle=cd;q.fillRect(cx-9,436,18,60);q.fillStyle=ca;q.fillRect(cx-7,436,9,60);q.fillStyle=cd;q.beginPath();q.moveTo(cx-20,490);q.lineTo(cx+20,490);q.lineTo(cx+8,514);q.lineTo(cx-8,514);q.closePath();q.fill();q.fillStyle='rgba(255,255,255,.2)';q.fillRect(cx-20,490,40,2);
  /* the hearth */q.fillStyle='rgba(0,0,0,.3)';q.fillRect(cx-60,cy-20,130,56);for(const x of[-54,-20,16,48]){q.fillStyle='#2c3236';q.fillRect(cx+x,cy+12,7,20)}
  q.fillStyle=cd;q.fillRect(cx-64,yt+24,128,16);q.fillStyle=ca;SK.rr(q,cx-64,yt-26,128,52,4);q.fill();q.strokeStyle='#1e2426';q.lineWidth=1;q.strokeRect(cx-63.5,yt-25.5,127,65);for(let x=-60;x<58;x+=15){q.fillStyle=bl;q.fillRect(cx+x,yt-21,13.6,7);q.fillRect(cx+x,yt+14,13.6,7)}
  q.fillStyle='#3a1408';q.fillRect(cx-62,yt-14,124,28);
  /* gas manifolds */q.fillStyle='#d2a531';q.fillRect(cx-60,yt+27,120,3);q.fillRect(cx-60,yt-30,120,3)}),0,0);
 const gr=g.createLinearGradient(cx-62,0,cx+62,0);gr.addColorStop(0,c[2]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(cx-62,yt-12,124,24);
 /* a streak of colour spreads from the feeder and is stirred in */
 const col=MCNFR[(floor(lv('lfq')/2))%nb];if(L){g.fillStyle=rgba(col,.55);g.beginPath();g.moveTo(cx-6,yt-9);g.quadraticCurveTo(cx+22,yt-13,cx+62,yt-11);g.lineTo(cx+62,yt+11);g.quadraticCurveTo(cx+22,yt+12,cx-6,yt-3);g.closePath();g.fill();SK.parts(6,1.4,8,T,(f,a)=>{g.fillStyle=col;SK.circ(g,cx+(a-.5)*8,lerp(cy-86,yt-6,f),1.9);g.fill()})}
 for(let i=0;i<3;i++){const x=cx+18+i*17,a=RM?0:T*(L?3.2:1.1)+i*2;g.strokeStyle='#efe3cf';g.lineWidth=3;g.beginPath();g.moveTo(x-Math.cos(a)*6,yt-Math.sin(a)*6);g.lineTo(x+Math.cos(a)*6,yt+Math.sin(a)*6);g.stroke();g.fillStyle='#5a6166';SK.circ(g,x,yt,2.4);g.fill()}
 const fl=RM?.8:.6+.4*Math.sin(T*9);for(let i=0;i<8;i++){const x=cx-54+i*15.4;for(const s of[-1,1]){g.fillStyle=rgba('#6fb9ff',.9*fl);g.fillRect(x-1.2,yt+s*24-2.5,2.4,5);g.fillStyle=rgba('#ffd27a',.8);g.fillRect(x-1,yt+s*15-2,2,4)}}
 /* the thermometer board at the south side */
 SK.box(g,cx-58,cy+36,30,18,fut?'#eef3f5':'#3d4a45','#15191a',2);for(let i=0;i<3;i++){const x=cx-51+i*8;g.fillStyle='#fbf7ea';SK.circ(g,x,cy+45,3.3);g.fill();const a=-2.2+(i*.7+(RM?0:.12*Math.sin(T+i)));SK.line(g,x,cy+45,x+Math.cos(a)*2.8,cy+45+Math.sin(a)*2.8,'#b8402c',1)}})(drawLF);

/* ===== the bottle machine (engine: ingot pit): individual sections in a row, gobs in, bottles out onto a belt and into the lehr =====
   top to bottom: the feeder bowl with its plunger and shears, scoops and troughs, the sections (blank mould behind, blow mould in
   front), the machine belt, the lehr with its mesh belt running east to the bottle pile. */
const MCNI={x0:-112,x1:112,feedX:-50,ySec:-44,yBelt:12,yL0:30,yL1:80,lx0:-84,lx1:98};
function mcIsBake(q,n,e,fut){const p=POS.pit,I=MCNI,X=p.x,Y=p.y,frame=fut?'#e6edf0':e>=5?'#3f7fa0':e===4?'#5a7a70':'#3f5247',fd=fut?'#aebcc4':mix(frame,'#000000',.4),pw=(I.x1-I.x0)/n;
 q.fillStyle='rgba(0,0,0,.3)';SK.rr(q,X-118,Y-78,242,170,6);q.fill();q.fillStyle=fut?'#d5dde1':'#4b5257';SK.rr(q,X-120,Y-84,240,170,5);q.fill();q.strokeStyle=fut?'rgba(120,140,150,.35)':'rgba(0,0,0,.22)';q.lineWidth=1;for(let x=X-106;x<X+118;x+=18){q.beginPath();q.moveTo(x,Y-82);q.lineTo(x,Y+84);q.stroke()}
 /* air and hydraulic mains behind the machine */q.fillStyle=fut?'#9fd8e6':'#c0a03a';q.fillRect(X+I.x0,Y-51,I.x1-I.x0,3);q.fillStyle=fut?'#b9c6cc':'#7d8a90';q.fillRect(X+I.x0,Y-46,I.x1-I.x0,3);
 /* section frames */
 for(let i=0;i<n;i++){const x=X+I.x0+i*pw;q.fillStyle=fd;q.fillRect(x+1,Y+I.ySec+44,pw-2,9);q.fillStyle=frame;q.fillRect(x+1,Y+I.ySec,pw-2,45);q.fillStyle='rgba(255,255,255,.22)';q.fillRect(x+1,Y+I.ySec,pw-2,1.6);q.fillStyle='rgba(0,0,0,.32)';q.fillRect(x+3,Y+I.ySec+3,pw-6,39);q.fillStyle=fut?'#4fc3d9':'#e3c04a';q.fillRect(x+pw/2-2,Y+I.ySec+47,4,3)}
 /* machine belt */q.fillStyle='#23282b';q.fillRect(X-116,Y+I.yBelt,232,10);q.fillStyle=fut?'#c3cfd5':'#7f8b91';q.fillRect(X-116,Y+I.yBelt-1.5,232,1.8);q.fillRect(X-116,Y+I.yBelt+9.6,232,1.8);
 /* the turn-round and the mesh belt through the lehr */q.fillStyle='#23282b';q.fillRect(X-116,Y+I.yBelt,16,I.yL1-I.yBelt-2);q.fillStyle=fut?'#8f9ba1':'#6c6a62';q.fillRect(X-116,Y+I.yL0+5,232,I.yL1-I.yL0-10);q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=.8;q.beginPath();for(let x=X-114;x<X+116;x+=5){q.moveTo(x,Y+I.yL0+5);q.lineTo(x+4,Y+I.yL1-5)}q.stroke()}
function mcLehrRoof(q,e,fut){const p=POS.pit,I=MCNI,x0=p.x+I.lx0,x1=p.x+I.lx1,y0=p.y+I.yL0-10,h=I.yL1-I.yL0,w=x1-x0,c=fut?['#f3f7f8','#c5d0d6']:e>=5?['#c6d2d6','#7f929b']:['#8f9a8e','#4e5a51'];
 /* a flat insulated tunnel; a long window along the roof shows the bottles cooling on the belt */
 for(const[y,hh]of[[y0,13],[y0+h-15,15]]){const gr=q.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);q.fillStyle=gr;q.fillRect(x0,y,w,hh)}
 q.fillStyle=mix(c[1],'#000000',.3);q.fillRect(x0,y0+h,w,10);
 for(let i=0;i<=6;i++){const x=x0+i*w/6;q.fillStyle=mix(c[1],'#000000',.25);q.fillRect(x-2.4,y0-1,4.8,h+11);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x-2.4,y0-1,1.2,h+11)}
 const hg=q.createLinearGradient(x0,0,x1,0);hg.addColorStop(0,'rgba(230,110,30,.38)');hg.addColorStop(.5,'rgba(230,140,60,.10)');hg.addColorStop(.75,'rgba(120,180,210,.10)');hg.addColorStop(1,'rgba(120,180,210,.16)');q.fillStyle=hg;q.fillRect(x0,y0,w,h+10);
 /* two cooling fans at the cold end */for(const x of[x1-46,x1-16]){q.fillStyle='#39444a';SK.circ(q,x,y0+6,5.5);q.fill();q.strokeStyle='#dfe7ea';q.lineWidth=1.2;q.beginPath();q.moveTo(x-4,y0+6);q.lineTo(x+4,y0+6);q.moveTo(x,y0+2);q.lineTo(x,y0+10);q.stroke()}}
/* a standing bottle seen from the front: small, upright; k = heat */
function mcBottle(x,y,s,k,ci){const col=GL.tint[ci==null?0:ci%5];g.fillStyle=k>.45?mix('#ff8a2a','#fff0b0',(k-.45)*1.7):k>.03?mix(col,'#ff8a2a',k*2.2):col;g.fillRect(x-s*.42,y-s*1.25,s*.84,s*1.25);g.fillRect(x-s*.17,y-s*1.95,s*.34,s*.75);g.fillStyle=`rgba(255,255,255,${k>.3?.5:.45})`;g.fillRect(x-s*.26,y-s*1.1,s*.16,s*.9)}
function mcIS(){const p=POS.pit;if(!inView(p.x,p.y,200))return;const I=MCNI,n=slotsMax(),e=clamp(era(),3,8),fut=FUT(),st=PIT.state,on=st!=='idle',pour=st==='pour',pw=(I.x1-I.x0)/n,t=RM?3.3:T,c=mcG(),X=p.x,Y=p.y,have=min(n,PIT.n+S.kok.slots),gobs=e>=6?3:e>=4?2:1;
 vBlit(vCache('mcIS|'+n+'|'+e,X-126,Y-92,262,186,q=>mcIsBake(q,n,e,fut)),0,0);
 const tint=floor(lv('lfq')/2)%5,CY=2.6/* seconds from gob to gob in one section */,sx=i=>X+I.x0+(i+.5)*pw,fx=X+I.feedX,fy=Y-MCNX.z-56;
 /* belts run while there is ware on them */
 const mv=on?t*26:0;for(let i=0;i<19;i++){const u=(i*12+mv)%228,x=X+114-u;if(on&&hsh(floor((i*12+mv)/228)*7+i)<.86)mcBottle(x,Y+I.yBelt+8,4.4,clamp(.75-u/700,0,1),tint)}
 {const ln=230,sp=on?t*9:0;for(let i=0;i<23;i++){const u=(i*10+sp)%ln,x=X-112+u,k=clamp(.62-u/ln*.95,0,1);if(!(on||S.kok.hot))continue;for(let r=0;r<3;r++)mcBottle(x+(r%2)*4,Y+I.yL0+14+r*11.5,4.6,k,tint)}}
 vBlit(vCache('mcLR|'+e,X-100,Y+10,212,90,q=>mcLehrRoof(q,e,fut)),0,0);
 /* the sections, each a little later than its neighbour */
 for(let i=0;i<n;i++){const x=sx(i),y=Y+I.ySec,has=i<have,w=min(pw*.32,6.5);if(!has){g.strokeStyle='rgba(255,255,255,.28)';g.setLineDash([2,2]);g.lineWidth=1;g.strokeRect(x-w,y+6,w*2,12);g.strokeRect(x-w,y+25,w*2,14);g.setLineDash([]);continue}
  const ph=pour||st==='solid'&&PIT.t<1?((t/CY+i*(n%2?2:3)/n+i*.13)%1):-1,m='#3a3d42',mh='#7e868e';
  /* blank mould (behind): closes on the gob; blow mould (in front): opens for the finished bottle */
  const o1=ph>=0&&(ph<.08||ph>.44&&ph<.6)?2.4:0,o2=ph>=0&&(ph>.42&&ph<.52||ph>.86)?3:0;
  if(ph>=0){if(ph>.08&&ph<.5){g.fillStyle=mix(c[3],c[1],ph*2);g.fillRect(x-w*.55,y+6,w*1.1,11)}if(ph>.46){mcBottle(x,y+38,min(5,w),.9-(ph-.46)*.4,tint)}
   /* the parison swings over from the blank side to the blow side */if(ph>.44&&ph<.54){const a=(ph-.44)/.1;g.strokeStyle='#cfd6da';g.lineWidth=2;g.beginPath();g.moveTo(x,y+22);g.lineTo(x,y+22-Math.cos(a*PI)*11);g.stroke()}}
  for(const[yy,hh,o]of[[y+5,13,o1],[y+25,14,o2]])for(const s of[-1,1]){const bw=ph>=0?w*.55:w*.95,bx=s<0?x-o-w:x+o+w-bw;g.fillStyle=m;g.fillRect(bx,yy,bw,hh);g.fillStyle=mh;g.fillRect(bx,yy,bw,1.4);g.fillRect(s<0?bx:bx+bw-1,yy,1,hh)}
  if(ph>.88){/* take-out onto the dead plate */const a=(ph-.88)/.12;mcBottle(x,y+38+a*16,min(5,w),.7,tint)}
  /* the gob drops down its trough */
  const tr=ph>=0&&ph<.1?ph/.1:-1;g.strokeStyle=fut?'#b9c8ce':'#8d979c';g.lineWidth=2.2;g.beginPath();g.moveTo(fx+(x-fx)*.12,fy+22);g.quadraticCurveTo(x,fy+20,x,y+4);g.stroke();
  if(tr>=0&&!RM)for(let q=0;q<min(gobs,2);q++){const a=max(0,tr-q*.22),u=1-a,ax=fx+(x-fx)*.12,gx=u*u*ax+2*u*a*x+a*a*x,gy=u*u*(fy+22)+2*u*a*(fy+20)+a*a*(y+4);g.fillStyle=c[2];SK.ell(g,gx,gy,2.6,3.8);g.fill();g.fillStyle='#fff6d6';SK.circ(g,gx-.6,gy-.8,1.1);g.fill()}}
 /* feeder bowl: refractory bowl with glass, the plunger, the shears, gobs dropping as orange pills */
 g.fillStyle='rgba(0,0,0,.3)';SK.ell(g,fx+4,fy+13,20,9);g.fill();g.fillStyle=fut?'#c5d0d6':'#6d5442';SK.ell(g,fx,fy+8,18,12);g.fill();g.fillStyle=fut?'#f3f7f8':'#c49a76';SK.ell(g,fx,fy,18,13);g.fill();g.fillStyle=pour||on?c[2]:c[1];SK.ell(g,fx,fy,12.5,8.5);g.fill();const pl=RM?0:Math.sin(t*(pour?8:2))*2;g.fillStyle='#efe3cf';g.fillRect(fx-3.4,fy-15+pl,6.8,15);g.fillStyle='#8d8272';g.fillRect(fx-3.4,fy-15+pl,2,15);g.fillStyle='#3a4146';g.fillRect(fx-8,fy-18+pl,16,4);
 for(let q=0;q<gobs;q++){const gx=fx+(q-(gobs-1)/2)*7;if(pour){const d=RM?.4:(t*2.4+q*.08)%1;g.fillStyle=c[1];SK.ell(g,gx,fy+15+d*9,3,4.6);g.fill();g.fillStyle=c[3];SK.ell(g,gx-.6,fy+14+d*9,1.4,2.6);g.fill()}}
 g.strokeStyle='#cfd6da';g.lineWidth=2;const sh=pour&&!RM?Math.abs(Math.sin(t*7.5))*5:4;g.beginPath();g.moveTo(fx-14,fy+18);g.lineTo(fx-2-sh*.6,fy+18);g.moveTo(fx+14,fy+18);g.lineTo(fx+2+sh*.6,fy+18);g.stroke();
 /* burners at the lehr's hot end */const fl=RM?.8:.7+.3*Math.sin(t*7);for(let i=0;i<3;i++){g.fillStyle=rgba('#ffb347',on?.9*fl:.35);g.fillRect(X+I.lx0+14+i*16,Y+I.yL1-7,6,3)}
 /* status lines as in the engine */
 const y1=Y+84;if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),X,y1+18,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(X-30,y1+26,60,4);g.fillStyle=C.hazard;g.fillRect(X-30,y1+26,60*k,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),X,y1+18,11,C.danger,800,'center',3)}
{const X0=drawPit;drawPit=function(){if(!mcAll())return X0();mcIS()}}
/* an iron mould half pair, seen from above: two blocks round a bottle-shaped hollow */
function mcMould(q,x,y,s,hot){q.save();q.translate(x,y);q.scale(s,s);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-7,-7,17,18);for(const d of[-1,1]){q.fillStyle=hot>0?mix('#51565c','#b5542a',min(1,hot)):'#51565c';q.fillRect(d<0?-8.4:.5,-9,7.9,18);q.fillStyle='rgba(255,255,255,.28)';q.fillRect(d<0?-8.4:.5,-9,7.9,1.6);q.fillStyle='#2c3034';q.fillRect(d<0?-9.6:8.2,-3,1.6,6)}
 q.fillStyle=hot>0?mix('#17191b','#ff9a3c',min(1,hot*.8)):'#17191b';q.fillRect(-3.4,-2.4,6.8,9);q.fillRect(-1.5,-7.6,3,6);q.restore()}
{const X0=drawMould;drawMould=function(x,y,sc,hot){if(!mcOld())return X0(x,y,sc,hot);mcMould(ctx,x,y,sc*.95,hot)}}
{const X0=SK.mould;SK.mould=function(q,x,y,S,fill,hot,o){if(!mcOld())return X0(q,x,y,S,fill,hot,o);mcMould(q,x,y,S/9,hot||0)}}
{const X0=drawKok;drawKok=function(){if(!mcOld())return X0();const p=POS.koklag;if(inView(p.x,p.y,90)){const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);SK.shadow(g,p.x+4,p.y+6,62,34,.3);SK.box(g,p.x-60,p.y-30,120,64,'#6b5840','#241a10',3);for(let j=0;j<3;j++){g.fillStyle='rgba(0,0,0,.34)';g.fillRect(p.x-56,p.y-26+j*20,112,17);g.fillStyle='#8d7453';g.fillRect(p.x-56,p.y-9+j*20,112,2.4)}
  for(let i=0;i<nr;i++)mcMould(g,p.x-46+(i%6)*18.4,p.y-18+floor(i/6)*20,.82,0);for(let i=0;i<nc;i++)mcMould(g,p.x-46+(i%6)*18.4,p.y+22,.82,clamp(cool[i]/coolT(),0,1)*.6);labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){for(let i=0,n=min(S.kok.hot,12);i<n;i++)mcMould(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*18,.82,.6);labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+44,10,C.molten)}}}
/* the bottle machine's small stores: tins of mould grease with swabs, and flat cartons */
{const X0=drawBrick;drawBrick=function(x,y,s,hole){if(!mcOld()||hole!==1)return X0(x,y,s,hole);ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.28)';ell(1,4,9,4);ctx.fill();ctx.fillStyle='#3d6f66';ctx.fillRect(-7,-5,14,9);ctx.fillStyle='#d8c27a';ctx.fillRect(-7,-2,14,3);ctx.fillStyle='#232629';ell(0,-5,7,2.6);ctx.fill();ctx.strokeStyle='#b98b5a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(1,-5);ctx.lineTo(7,-12);ctx.stroke();ctx.restore()}}
{const X0=drawSack;drawSack=function(x,y,sc,kk,col){if(!mcOld()||col!==C.hette)return X0(x,y,sc,kk,col);ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-9,-4,21,12);for(let i=0;i<3;i++){ctx.fillStyle=i%2?'#c29a63':'#d3ad76';ctx.fillRect(-10,2-i*3.6,20,3.4);ctx.fillStyle='rgba(80,50,20,.4)';ctx.fillRect(-10,5-i*3.6,20,.7)}ctx.fillStyle='#e2c18e';ctx.fillRect(-10,-9,20,4);ctx.fillStyle='rgba(80,50,20,.5)';ctx.fillRect(-1,-9,2,4);ctx.restore()}}

/* ===== furnace supplies: batch plant, gas main and air blowers, boost transformer (eras 2–6; era 7 keeps the engine's oxygen tank) ===== */
function mcSupply(){if(!inView(800,170,400))return;const e=era(),lim=F.lim,u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,G=mcF()?mcGeo():null;
 if(lv('kull')){/* cables first, everything else stands over them */
  if(G){for(const[o,c]of[[-5,'#15171a'],[0,'#15171a'],[5,'#15171a']]){const x=729+o,y=G.y0-26;g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=5;g.beginPath();g.moveTo(x+2,166);g.lineTo(x+2,y);g.stroke();g.strokeStyle=c;g.lineWidth=3.6;g.beginPath();g.moveTo(x,164);g.lineTo(x,y);g.stroke();g.strokeStyle='#8a6a48';g.lineWidth=.9;g.stroke()}for(let y=200;y<500;y+=48){g.fillStyle='#4a5258';g.fillRect(720,y,18,4)}}
  vBlit(vCache('mcTR|'+(e>=5),656,40,120,140,q=>{const c=e>=5?'#8ba0a8':'#6d7d74',d=mix(c,'#000000',.38);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(674,72,94,100);q.fillStyle='#8b8a84';q.fillRect(666,68,98,100);q.fillStyle='#a09f98';q.fillRect(666,68,98,3);
   /* tank with cooling ribs, conservator, three bushings */q.fillStyle=d;q.fillRect(676,132,74,18);q.fillStyle=c;q.fillRect(676,86,74,48);for(let x=678;x<750;x+=6){q.fillStyle=mix(c,'#000000',.22);q.fillRect(x,134,3,15)}q.strokeStyle='#20272a';q.lineWidth=1;q.strokeRect(676.5,86.5,73,63);
   q.fillStyle=mix(c,'#ffffff',.2);SK.rr(q,682,74,48,11,5);q.fill();q.stroke();for(const x of[690,712,734]){for(let i=0;i<4;i++){q.fillStyle=i%2?'#c9a07a':'#8d5a3c';SK.ell(q,x,112-i*6,6-i*.7,3.2);q.fill()}q.fillStyle='#d9a25a';SK.circ(q,x,90,2.6);q.fill()}
   q.strokeStyle='rgba(60,68,72,.8)';q.lineWidth=1.4;q.strokeRect(668,70,94,96);for(let x=668;x<=762;x+=13.4){q.beginPath();q.moveTo(x,66);q.lineTo(x,72);q.moveTo(x,162);q.lineTo(x,168);q.stroke()}}),0,0);
  g.fillStyle=u('kull')>.01?'#5fd38d':'#6d7579';SK.circ(g,756,74,2.6);g.fill();if(lim==='kull')limTag(666,60,98,108)}
 if(lv('o2')&&e<7){/* gas main along the back, air blowers in front of it, one pipe down to the burners */
  const n=min(3,1+floor(lv('o2')/7)),act=u('o2')>.01,gy=G?G.y0-62:0;
  if(G){SK.pipe(g,[[866,164],[866,gy],[G.x0+4,gy]],8,'#c39a2e',T);for(let i=0;i<G.n;i++){const x=mcPort(G,i);SK.pipe(g,[[x-6,gy],[x-6,G.y0-20]],3.4,'#c39a2e',T)}SK.pipe(g,[[880,164],[880,gy-9],[G.x0+4,gy-9]],7,'#8ea6b4',T,{flow:act?'#e6f3fa':null,speed:act?26:0});
   /* the reversing valve that sends air to one side, then the other */const a=G0side()<0?.5:-.5;g.fillStyle='#39464d';SK.circ(g,G.x0+14,gy-5,8);g.fill();SK.line(g,G.x0+14,gy-5,G.x0+14+Math.cos(a-PI/2)*12,gy-5+Math.sin(a-PI/2)*12,'#e0492f',2.6)}
  else{const ip=lanceTop();SK.hose(g,866,164,880,300,ip.x,ip.y,4,'#c39a2e',T,null)}
  vBlit(vCache('mcGM|'+n+'|'+(e>=5),776,40,172,140,q=>{q.fillStyle='rgba(0,0,0,.24)';q.fillRect(790,62,150,104);q.fillStyle='#7f8583';q.fillRect(786,56,150,104);q.fillStyle='#989e9b';q.fillRect(786,56,150,3);
   q.fillStyle='#6b531a';q.fillRect(790,66,142,14);q.fillStyle='#c39a2e';q.fillRect(790,66,142,9);q.fillStyle='#f0d487';q.fillRect(790,67,142,2);for(const x of[812,858,904]){q.fillStyle='#4a3a12';q.fillRect(x,63,4,19)}
   for(let i=0;i<3;i++){const x=806+i*46,y=122;if(i>=n){q.strokeStyle='rgba(30,40,40,.35)';q.setLineDash([3,3]);q.strokeRect(x-14,y-18,38,38);q.setLineDash([]);continue}q.fillStyle='rgba(0,0,0,.28)';SK.ell(q,x+6,y+15,24,7);q.fill();const c=e>=5?'#6f95a8':'#5d7a6c';q.fillStyle=mix(c,'#000000',.35);q.fillRect(x+2,y-24,12,14);SK.circ(q,x,y+4,17);q.fill();q.fillStyle=c;SK.circ(q,x,y,17);q.fill();q.fillRect(x+3,y-24,10,12);q.strokeStyle='#1d2628';q.lineWidth=1;SK.circ(q,x,y,17);q.stroke();q.fillStyle='#434c50';SK.rr(q,x+16,y-6,13,12,2);q.fill()}}),0,0);
  for(let i=0;i<n;i++)SK.fan(g,806+i*46,122,9,T,act?10:0);
  /* gas meter */g.fillStyle='#fbf7ea';SK.circ(g,866,73,7);g.fill();g.strokeStyle='#22292b';g.lineWidth=1.4;SK.circ(g,866,73,7);g.stroke();{const a=-2.5+u('o2')*3+(RM?0:.08*Math.sin(T*3));SK.line(g,866,73,866+Math.cos(a)*5.4,73+Math.sin(a)*5.4,'#b8402c',1.4)}
  if(lim==='o2')limTag(786,56,150,104)}
 else if(lv('o2')){const vr=min(8,2+floor(lv('o2')/3));SK.loxTank(g,820,98,30);for(let i=0;i<vr;i++)SK.vaporiser(g,858+(i%4)*19,66+floor(i/4)*19,15,T,i);SK.pipe(g,[[848,150],[880,150],[880,218]],6,'#6fa8e8',T,{flow:u('o2')>.01?'#f4fbff':null,speed:u('o2')>.01?40:0});SK.valveSkid(g,858,218,44,34);const ip=lanceTop();SK.hose(g,880,252,920,300,ip.x,ip.y,4,'#6fa8e8',T,u('o2')>.01?'#f4fbff':null);if(lim==='o2')limTag(786,56,150,104)}
 if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6)),on=u('kalk')>.01;
  const it=(q,L,w,tt)=>{if(!on)return;const o=RM?0:(tt*24)%7;for(let x=o;x<L-2;x+=7){q.fillStyle=hsh(floor((x-tt*24)/7))>.5?'#efe8d8':'#dfd5bf';SK.ell(q,x,0,4,w*.3);q.fill()}};
  /* covered belt: west along the back of the hall, then down to the filling end */
  const run=(a,b)=>{SK.belt(g,a[0],a[1],b[0],b[1],11,T,{trestle:true,speed:on?24:0,items:it});const hz=a[1]===b[1];g.fillStyle=e>=5?'rgba(185,198,203,.95)':'rgba(128,140,128,.95)';if(hz){for(let x=min(a[0],b[0])+6;x<max(a[0],b[0])-10;x+=26)g.fillRect(x,a[1]-8,14,16)}else for(let y=a[1]+6;y<b[1]-10;y+=26)g.fillRect(a[0]-8,y,16,14)};
  const zx=644;if(G&&e<5){run([984,192],[zx,192]);run([zx,192],[zx,574])}else if(G){run([984,192],[zx,192]);run([zx,192],[zx,566])}else{const ip=lanceTop();SK.belt(g,984,140,ip.x+10,ip.y+10,10,T,{trestle:true,speed:on?24:0,items:it})}
  vBlit(vCache('mcBP|'+n+'|'+(e>=5),916,0,140,220,q=>{q.fillStyle='rgba(0,0,0,.26)';q.fillRect(936,84,112,104);const c=e>=5?['#c3ced2','#8ea0a8']:['#97a294','#5f6b60'];
   /* weighing and mixing floor below the silos */q.fillStyle=c[1];q.fillRect(930,150,108,34);q.fillStyle=c[0];q.fillRect(930,112,108,40);q.strokeStyle='#263036';q.lineWidth=1;q.strokeRect(930.5,112.5,107,71);q.fillStyle='#2f3a40';for(let i=0;i<4;i++)q.fillRect(940+i*25,160,14,10);q.fillStyle='rgba(255,226,150,.75)';for(let i=0;i<4;i++)q.fillRect(941+i*25,161,12,8);
   for(let i=0;i<3;i++){const x=948+i*36,k=['#e4cf9c','#f2f2ec','#cfc6b4'][i];if(i>=n){q.strokeStyle='rgba(38,48,54,.5)';q.setLineDash([4,3]);SK.circ(q,x,128,14);q.stroke();q.setLineDash([]);continue}SK2.cyl(q,x,132,16,0,112,mix(k,'#6a6a64',.4),mix(k,'#ffffff',.35),30);SK2.cap(q,x,132-112*OK,16,mix(k,'#ffffff',.25));q.fillStyle='#55636a';SK.circ(q,x,132-112*OK,4.4);q.fill()}
   if(n>1){q.fillStyle='#55636a';q.fillRect(948,60,36*(n-1),4)}}),0,0);
  g.fillStyle=on?'#5fd38d':'#6d7579';SK.circ(g,1031,178,2.4);g.fill();if(lim==='kalk')limTag(928,68,112,56)}}
const G0side=()=>(RM?0:T%28)<14?-1:1;
{const X0=drawSupply;drawSupply=function(){const e=era();if(e<2||e>7)return X0();mcSupply()}}

/* ===== beside the furnace: the cullet spill cart, the skimming chute, burner tips and electrodes ===== */
function mcSpill(){const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),big=era()===5||era()===6,w=big?88:52,h=big?58:40;if(inView(x,y,120)){
  /* chute from the skimming door */if(mcF()){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-7,700,20,y-h/2-694);g.fillStyle='#6b757b';g.fillRect(x-9,698,18,y-h/2-694);g.fillStyle='#2b3034';g.fillRect(x-6,698,12,y-h/2-694);
   if(mcRunning()&&(F.state==='melt'||F.state==='refine')){const o=RM?0:(T*16)%14;for(let q=700+o;q<y-h/2;q+=14){const k=1-(q-700)/(y-h/2-690);g.fillStyle=mix('#a9b59c','#ffb347',clamp(k*.8,0,1));SK.ell(g,x+(hsh(floor(q/14)+floor(RM?0:T*16/14))-.5)*5,q,3.4,2.4);g.fill()}}}
  SK.shadow(g,x+4,y+10,w*.58,h*.56,.32);if(!big){g.fillStyle='#15171a';for(const a of[-1,1])for(const b of[-1,1])g.fillRect(x+a*18-5,y+b*20-3,10,6)}
  SK.box(g,x-w/2,y-h/2,w,h,big?'#5f8f7a':'#5c6a5e','#1c2320',4);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x-w/2+2,y-h/2+1,w-4,2);g.fillStyle='#23292a';g.fillRect(x-w/2+5,y-h/2+5,w-10,h-10);
  g.save();g.beginPath();g.rect(x-w/2+5,y-h/2+5,w-10,h-10);g.clip();const R=.35+.65*f;if(f>0){g.fillStyle='#b9c2ab';SK.ell(g,x,y+3,(w/2-6)*R,(h/2-6)*R);g.fill()}for(let i=0,n=Math.round((big?60:30)*f);i<n;i++)mcShard(g,x+(hsh(i*3.1)-.5)*(w-12)*R,y+(hsh(i*5.3)-.5)*(h-12)*R,2.4+2*hsh(i),i);for(let i=0;i<8*f;i++){g.fillStyle='rgba(245,246,232,.7)';SK.ell(g,x+(hsh(i*9)-.5)*(w-18)*R,y+(hsh(i*4)-.5)*(h-16)*R,4,2.6);g.fill()}g.restore();
  if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*(RM?1:Math.sin(T*8)));g.lineWidth=3;SK.rr(g,x-w/2-4,y-h/2-4,w+8,h+8,8);g.stroke()}
  txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14})}
 const sy=POS.slagp;for(let i=0;i<30;i++){const a=i/30*TAU+hsh(i)*.3,r=.8+.35*hsh(i*3);mcShard(g,sy.x+Math.cos(a)*54*r,sy.y+Math.sin(a)*34*r,4+4*hsh(i*2),i)}
 if(F.SB){/* a small front loader empties the cart */const k=F.SB.t/6,go=k<.4?ease(k/.4):k<.6?1:1-ease((k-.6)/.4),px=lerp(sy.x,x-w/2-30,go),py=lerp(sy.y,y,go),d=k<.6?1:-1,old=era()<=4;g.save();g.translate(px,py);g.scale(d,1);SK.shadow(g,2,6,26,14,.3);g.fillStyle='#16181a';for(const[a,b]of[[-15,-14],[-15,8],[8,-14],[8,8]])SK.rr(g,a-5,b,13,6,2),g.fill();
  SK.box(g,-22,-10,32,20,old?'#4d7a58':'#e0a820','#1c2010',4);SK.box(g,-12,-7,13,14,'#2a3336','#111',2);g.fillStyle='rgba(170,215,235,.6)';g.fillRect(-1,-6,3,12);g.fillStyle='#6a7276';g.fillRect(10,-6,9,3);g.fillRect(10,3,9,3);SK.box(g,18,-13,9,26,'#7d878c','#22282a',2);if(k>.5)for(let i=0;i<8;i++)mcShard(g,22+hsh(i)*4,-9+i*2.6,2.6,i);g.restore()}}
/* the engine's electrode: from era 4 a silver-grey molybdenum rod in a holder; in era 3 a brass burner tip */
function mcRod(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-9,0,21,5);if(era()<=3){g.fillStyle='#8a6426';g.fillRect(-10,-4,8,8);g.fillStyle='#d9a94a';g.fillRect(-10,-4,8,3);g.fillStyle='#b98634';g.beginPath();g.moveTo(-2,-4);g.lineTo(9,-2);g.lineTo(9,2);g.lineTo(-2,4);g.closePath();g.fill();g.fillStyle='#f4d58c';g.fillRect(-1,-2.6,9,1.4)}else{g.fillStyle='#87919a';g.fillRect(-7,-2.6,18,5.2);g.fillStyle='#dfe6ea';g.fillRect(-7,-2,18,1.6);g.fillStyle='#b7793f';g.fillRect(-11,-4,6,8);g.fillStyle='#e0b27c';g.fillRect(-11,-4,6,2)}g.restore()}
{const X0=drawItem;drawItem=function(it,x,y,sc){if(it.k==='elek'&&mcOld())return mcRod(x,y,sc);if(it.k==='slag'&&mcOld()){mcShard(ctx,x-3*sc,y+2*sc,5*sc,(it.kk||0)+3);mcShard(ctx,x+3*sc,y-1*sc,5.5*sc,(it.kk||0)+8);ctx.fillStyle='rgba(235,238,222,.85)';ell(x,y-2*sc,4*sc,2.4*sc);ctx.fill();return}return X0(it,x,y,sc)}}
{const X0=drawOvnSide;drawOvnSide=function(){if(!mcOld())return X0();if(!inView(780,900,320))return;if(slagOn())mcSpill();if(!isEAF())return;const x=POS.rack.x,y=POS.rack.y;
 SK.shadow(g,x+4,y+8,42,24,.3);SK.box(g,x-40,y-24,80,48,'#6b5840','#241a10',3);for(let j=0;j<2;j++){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-36,y-20+j*22,72,17);g.fillStyle='#8d7453';g.fillRect(x-36,y-3+j*22,72,2.4)}for(let i=0;i<12;i++){const px=x-29+(i%6)*11.6,py=y-11+floor(i/6)*22;if(i<S.elek){g.save();g.translate(px,py);g.rotate(-PI/2);mcRodAt(.68);g.restore()}else{g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1;g.strokeRect(px-3,py-7,6,13)}}
 txt(t_('ELEKTRODER')+' '+Math.round(S.elek)+'/12',x,y-32,9.5,S.elek<2?C.danger:C.ui,800,'center',3);LOBS.push({x:x-46,y:y-39,w:92,h:14})}}
const mcRodAt=s=>mcRod(0,0,s);

/* ===== the tenders' panels (1927–1962: dials, valves and levers) and the first screens (1977–1991) ===== */
function mcDial(x,y,r,k,face){g.fillStyle='#1d2326';SK.circ(g,x,y,r+1.1);g.fill();g.fillStyle=face||'#fbf7ea';SK.circ(g,x,y,r);g.fill();const a=-PI*1.15+clamp(k,0,1)*PI*1.3;SK.line(g,x,y,x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85,'#b8402c',max(.8,r*.18));g.fillStyle='#1d2326';SK.circ(g,x,y,r*.2);g.fill()}
const mcWave=(s,on)=>on?.55+(RM?0:.12*Math.sin(T*.9+s*1.7)+.05*Math.sin(T*4.1+s)):.12;
{const X0=desk;desk=function(x,y,lab,on,arm,n){if(!mcOld())return X0(x,y,lab,on,arm,n);if(!inView(x,y,80))return;const ns=max(1,n||1),hw=max(21,(ns*SEAT+14)/2),scr=era()>=6;shadow(x+2,y+11,hw+3,6,.3);
 /* a sloping steel panel on a cabinet */g.fillStyle=scr?'#7b8a90':era()===5?'#4b6b68':'#3f5148';rr(x-hw,y-2,2*hw,14,2);g.fill();g.fillStyle=scr?'#dfe5e2':era()===5?'#8fb0a8':'#74897b';rr(x-hw,y-12,2*hw,12,2);g.fill();g.strokeStyle='#1b2321';g.lineWidth=1;rr(x-hw+.5,y-11.5,2*hw-1,23,2);g.stroke();
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;if(scr){/* a green screen in a deep case, a keyboard */g.fillStyle='#c9c3b2';rr(sx-8,y-17,13,12,2);g.fill();g.fillStyle='#07140d';g.fillRect(sx-6.4,y-15.4,9.8,8);g.fillStyle=rgba('#5fe08a',on?.9:.35);for(let j=0;j<3;j++)g.fillRect(sx-5.4,y-14.4+j*2.4,3+5*hsh(j+i*3+(RM?0:floor(T*.6))),1.2);g.fillStyle='#4a5154';g.fillRect(sx-7,y-3.4,12,2.6);mcDial(sx+8,y-6,2.3,mcWave(i,on))}
  else{mcDial(sx-5,y-6.6,3.7,mcWave(i+x,on));mcDial(sx+4,y-6.6,3.7,mcWave(i*2+x+1,on));/* lever */const a=-PI/2+(on&&!RM?.35*Math.sin(T*.8+i*2):.3);SK.line(g,sx+9,y+1,sx+9+Math.cos(a)*7,y+1+Math.sin(a)*7,'#d9dfe0',1.6);g.fillStyle='#b8402c';SK.circ(g,sx+9+Math.cos(a)*7,y+1+Math.sin(a)*7,1.7);g.fill();/* hand wheel */g.strokeStyle='#d8b34a';g.lineWidth=1.3;SK.circ(g,sx-1,y+5,3.2);g.stroke();SK.line(g,sx-4,y+5,sx+2,y+5,'#d8b34a',1)}}
 g.fillStyle=rgba('#ffcf33',on?.95:.3);SK.circ(g,x+hw-4,y+8,1.8);g.fill();
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-4;SK.line(g,ax,y-2,ax+Math.cos(a)*12,y-2+Math.sin(a)*12,'#e6ebec',2.4);g.fillStyle='#e84d3a';SK.circ(g,ax+Math.cos(a)*12,y-2+Math.sin(a)*12,2.6);g.fill()}
 txt(lab,x,y+20,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-18,w:2*hw+6,h:42})}}
{const X0=drawCR;drawCR=function(){if(!AUTO())return;if(!mcOld())return X0();const b=CRB,w=b.x1-b.x0,h=b.y1-b.y0,scr=era()>=6;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return;
 vBlit(vCache('mcCR|'+era(),b.x0-8,b.y0-8,w+16,h+16,q=>{q.fillStyle=scr?'#c9cfc9':'#7b6242';SK.rr(q,b.x0,b.y0,w,h,6);q.fill();q.save();SK.rr(q,b.x0,b.y0,w,h,6);q.clip();if(scr){q.strokeStyle='rgba(60,70,70,.18)';for(let x=b.x0;x<b.x1;x+=20){q.beginPath();q.moveTo(x,b.y0);q.lineTo(x,b.y1);q.stroke()}for(let y=b.y0;y<b.y1;y+=20){q.beginPath();q.moveTo(b.x0,y);q.lineTo(b.x1,y);q.stroke()}}else for(let y=b.y0,j=0;y<b.y1;y+=9,j++){q.fillStyle=j%2?'rgba(255,220,160,.08)':'rgba(40,20,5,.14)';q.fillRect(b.x0,y,w,8.2);q.fillStyle='rgba(40,20,5,.4)';q.fillRect(b.x0+hsh(j)*w,y,1.2,8.2)}q.restore();
  q.strokeStyle=scr?'#6d7b80':'#4a3a26';q.lineWidth=4;SK.rr(q,b.x0,b.y0,w,h,6);q.stroke();
  /* the instrument wall */q.fillStyle='rgba(0,0,0,.3)';q.fillRect(b.x0+10,b.y0+24,w-20,7);q.fillStyle=scr?'#8d9a9d':'#2d3a35';q.fillRect(b.x0+8,b.y0-2,w-16,28);q.fillStyle=scr?'#e4e9e6':'#506259';q.fillRect(b.x0+8,b.y0-2,w-16,2.4);q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=1;for(let i=1;i<6;i++){const x=b.x0+8+i*(w-16)/6;q.beginPath();q.moveTo(x,b.y0);q.lineTo(x,b.y0+26);q.stroke()}}),0,0);
 const pw=(w-16)/6;for(let i=0;i<6;i++){const x=b.x0+8+pw*(i+.5),y=b.y0+12,on=mcRunning();if(i%3===1){/* chart recorder: a pen draws on moving paper */g.fillStyle='#f6f0dc';g.fillRect(x-9,y-8,18,17);g.strokeStyle=i>3?'#2f6f9e':'#b8402c';g.lineWidth=1.2;g.beginPath();for(let k=0;k<=8;k++){const v=mcWave(i+k*.35-(RM?0:T*.4),on);k?g.lineTo(x-8+k*2,y+8-v*15):g.moveTo(x-8,y+8-v*15)}g.stroke()}
  else if(scr&&i%3===2){g.fillStyle='#07140d';g.fillRect(x-10,y-7,20,15);g.fillStyle='#5fe08a';for(let k=0;k<4;k++)g.fillRect(x-8+k*4.4,y+6-9*mcWave(k+i,on),3,9*mcWave(k+i,on))}else{mcDial(x-5.5,y-2,5,mcWave(i,on));mcDial(x+6.5,y-2,5,mcWave(i+3,on));for(let k=0;k<3;k++){g.fillStyle=k===(RM?0:floor(T*.5+i)%3)&&on?'#ffcf33':'#5d6a63';SK.circ(g,x-6+k*6,y+9,1.7);g.fill()}}}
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
 add(F3,{'Kalk og dolo':'Batch plant','kalk/dolo':'batch','Kalk / dolo':'Batch','Oksygenanlegg':'Gas main','oksygen':'gas and air','kull':'electric boost','Trafo':'Transformer','MVA':'MW','Mer effekt':'More heat','Charger':'Melts','Klar for neste charge':'Ready for the next melt','Klar – full charge til ovnen':'Ready – enough cullet for the next melt',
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
