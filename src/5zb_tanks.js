/* ---------- Molten Glass: eras 1 and 2: regenerative tank, machine tank, early bottle machine, batch tower ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   Facts used (GLASS-FORSKNING.md, chapters 1–3 and 6): gas producers make gas from coal; regenerators are chambers of chequered
   brick and the flame changes side every 20–30 minutes; in a tank the batch goes in at one end and the glass comes out at the other,
   through a throat into a rounded working end with gathering holes; semi-automatic bottle machines from 1886 on; the automatic
   machine (1903, patent 1904) is a turning wheel with arms that suck up glass from the pot and cut it off with a knife. */

/* ===== which eras are mine, and borrowing the hand-era drawings =====
   tbOn: the two tank eras. tbAs0 (declared in 5z_glass.js) makes the era-0 drawings (mixing room, lehr pans, trays, carriers,
   barrows) answer in these eras too; it is only up while such a drawing runs. */
const tbOn=()=>!FUT()&&(era()===1||era()===2);
const tbBorrow=f=>function(...a){if(!tbOn())return f.apply(this,a);const o=tbAs0;tbAs0=1;try{return f.apply(this,a)}finally{tbAs0=o}};
const tbPlain=f=>function(...a){if(!tbAs0)return f.apply(this,a);const o=tbAs0;tbAs0=0;try{return f.apply(this,a)}finally{tbAs0=o}};
drawLadle=tbBorrow(drawLadle);drawKok=tbBorrow(drawKok);drawMould=tbBorrow(drawMould);drawBrick=tbBorrow(drawBrick);drawSack=tbBorrow(drawSack);
glowC=tbBorrow(glowC);drawCraneBridge=tbBorrow(drawCraneBridge);crnRunway=tbBorrow(crnRunway);drawHMStation=tbBorrow(drawHMStation);
SK.railV=tbBorrow(SK.railV);
barrowMan=tbBorrow(barrowMan);const tbMan=tbBorrow((...a)=>drawPerson(...a));/* a workman in the clothes of the time */
drawOreTrain=tbPlain(drawOreTrain);/* the sand comes by rail from era 1 on, as the engine draws it */
/* nothing is poured, nothing sparks in a glassworks */
{const S0=stream;stream=function(...a){if(tbOn())return;return S0(...a)}}
{const S0=spark;spark=function(...a){if(tbOn())return;return S0(...a)}}
{const S0=bolt;bolt=function(...a){if(tbOn())return;return S0(...a)}}
{const S0=emSparks;emSparks=function(){if(tbOn())return;return S0()}}

/* ===== small parts ===== */
/* a brick building block seen obliquely: footprint x0…x1, y0 (back)…y1 (front), height h; the top is flat brick */
function tbCourse(q,x,y,w,h,s,a){q.fillStyle=`rgba(44,20,12,${a||.28})`;for(let yy=y+s,k=0;yy<y+h;yy+=s,k++){q.fillRect(x,yy,w,.7);for(let xx=x+(k%2?s:s*2);xx<x+w;xx+=s*2)q.fillRect(xx,yy-s,.7,s)}}
function tbBlock(q,x0,y0,x1,y1,h,c){const H=h*OK,w=x1-x0;let gr=q.createLinearGradient(0,y0-H,0,y1-H);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);q.fillStyle=gr;q.fillRect(x0,y0-H,w,y1-y0);tbCourse(q,x0,y0-H,w,y1-y0,6,.2);
 gr=q.createLinearGradient(0,y1-H,0,y1);gr.addColorStop(0,c[1]);gr.addColorStop(1,c[2]);q.fillStyle=gr;q.fillRect(x0,y1-H,w,H);tbCourse(q,x0,y1-H,w,H,5,.32);
 q.fillStyle='rgba(255,230,205,.22)';q.fillRect(x0,y1-H-.8,w,1.6)}
const TBC=[['#b06a48','#9a5638','#6f3a28'],['#83756b','#74675e','#574b45']];/* warm brick, cold (laid down) brick */
function tbArch(q,x,yb,w,h){q.beginPath();q.moveTo(x-w,yb);q.lineTo(x-w,yb-h+w);q.arc(x,yb-h+w,w,PI,TAU);q.lineTo(x+w,yb);q.closePath()}
/* the chequer brick inside a regenerator, seen through an arch */
function tbCheck(q,x,yb,w,h){q.save();tbArch(q,x,yb,w,h);q.fillStyle='#1c100c';q.fill();q.clip();q.fillStyle='#6a3626';for(let j=0,y=yb-h;y<yb;y+=4,j++)for(let xx=x-w+(j%2?0:4);xx<x+w;xx+=8)q.fillRect(xx,y,4,3.2);q.restore()}
/* an iron buckstay: a post against the wall */
const tbStay=(q,x,y0,y1)=>{q.fillStyle='#26292e';q.fillRect(x-2.2,y0,4.4,y1-y0);q.fillStyle='rgba(255,255,255,.16)';q.fillRect(x-2.2,y0,1.2,y1-y0)};
const tbFl=(k,s)=>RM?1:.8+.2*Math.sin(T*k+(s||0));
const tbGlow=(g,x,y,r,a,c)=>{if(!(a>.01))return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c||'255,190,95'},${min(1,a).toFixed(3)})`);gr.addColorStop(1,`rgba(${c||'255,190,95'},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)};
/* which side the flame comes from: it changes over now and then (really every 20–30 minutes); k = 0 while the valve swings */
function tbFlame(t){if(RM)return{d:1,k:1};const P=9,u=t/P,f=u-floor(u);return{d:floor(u)%2?-1:1,k:clamp(min(f,1-f)*9,0,1)}}

/* the glass bath and the batch floating on it, inside a cut-away crown. The batch goes in at (west) x0; o.k = heat, o.s = unmelted share */
function tbBath(g,x0,y0,x1,y1,o){const gr=g.createLinearGradient(x0,0,x1,0),k=o.k;gr.addColorStop(0,mix('#7a2f12','#e8761f',k));gr.addColorStop(.55,mix('#a34a18','#ffb03e',k));gr.addColorStop(1,mix('#b85a1c','#ffd77a',k));g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);
 g.fillStyle='rgba(255,250,215,.28)';for(let i=0;i<6;i++){const ph=(hsh(i*5.3)+(RM?0:T*.02))%1,x=lerp(x0+20,x1-6,ph),y=lerp(y0+5,y1-5,hsh(i*2.9));g.beginPath();g.ellipse(x,y,11,1.3,0,0,TAU);g.fill()}
 const n=Math.round(20*clamp(o.s,0,1));for(let i=0;i<n;i++){const ph=(hsh(i*3.7)+(RM?0:T*.022))%1,q=1-ph,x=x0+4+ph*(x1-x0)*.62,y=lerp(y0+4,y1-4,hsh(i*7.1));g.fillStyle=`rgba(${mix3(q)},${(.35+.6*q).toFixed(2)})`;g.beginPath();g.ellipse(x,y,(3+6*q)*(.7+.6*hsh(i)),(2+3*q)*(.7+.6*hsh(i)),0,0,TAU);g.fill()}}
const mix3=q=>`${Math.round(lerp(255,226,q))},${Math.round(lerp(196,214,q))},${Math.round(lerp(120,190,q))}`;

/* ===== era 1: the regenerative tank furnace =====
   Long axis west–east inside the engine's furnace block (x 688–914, y 416–786): the dog-house (filling hole) at the west end, the tank with
   three ports on each long side, a chamber of chequer brick north and south of it, the rounded working end to the east. The crown is cut
   away so the glass, the floating batch and the flame can be seen. All coordinates are relative to the furnace's middle. */
/* soot and batch dust on the brick furnaces, from the engine's dirt layer (5k): boxes [x,y,w,h] in the drawing's own coordinates,
   with the openings (holes [x0,y0,x1,y1]) cut out so glass, flames and arches stay clear */
function glDirt(k,boxes,holes){if(!DIRT_W||!DIRT_ON||!DB.on||FUT())return;const g=ctx;for(let i=0;i<boxes.length;i++){const[x,y,w,h]=boxes[i];g.save();g.beginPath();g.rect(x,y,w,h);
 for(const[a,b,c,d]of holes||[]){const x0=max(a,x),y0=max(b,y),x1=min(c,x+w),y1=min(d,y+h);if(x1>x0&&y1>y0)g.rect(x0,y0,x1-x0,y1-y0)}g.clip('evenodd');
 try{dbObj(g,x,y,w,h,0,dbCl('gl'+k+i,'#8a4b34'),'b',{up:1})}catch(e){}g.restore()}}
const TB1={x0:-104,x1:44,y0:-62,y1:58,h:26,rise:26,port:[-74,-34,6],cut:[-88,-50,30,20],wx:52,wr:56,wh:36,gy:176};
function tbTank1Art(q,cold){const G=TB1,C=TBC[cold?1:0],gy=G.gy-(cold?40:0),H=G.h*OK,cw=G.x1-G.x0;
 q.fillStyle='rgba(0,0,0,.34)';SK.rr(q,G.x0-12,-gy-20,cw+42,2*gy+34,12);q.fill();SK.circ(q,G.wx+5,8,G.wr+8);q.fill();
 /* the chimney behind the north chamber, with the flue to it */
 if(!cold){const cx=88,cy=-136;SK.shadow(q,cx+5,cy+6,24,14,.35);q.fillStyle=C[2];q.fillRect(34,cy-14,46,16);for(let z=0;z<=196;z+=4)SK2.slice(q,cx,cy-z*OK,20-z*.035,'#7e4630','#b5714e');q.strokeStyle='rgba(40,20,14,.35)';q.lineWidth=1;for(let z=8;z<196;z+=9){q.beginPath();q.ellipse(cx,cy-z*OK,20-z*.035,6,0,0,PI);q.stroke()}
  SK2.slice(q,cx,cy-198*OK,16,'#6a3a2a','#a8664a');q.fillStyle='#120c0a';SK.circ(q,cx,cy-199*OK,9.5);q.fill()}
 /* north regenerator, its three ports down to the tank */
 const cham=(y0,y1)=>{tbBlock(q,-92,y0,34,y1,40,C);q.strokeStyle='#2c2f35';q.lineWidth=2.2;for(const x of[-90,-54,-14,32]){q.beginPath();q.moveTo(x,y0-40*OK);q.lineTo(x,y1);q.stroke()}};
 cham(-gy,-gy+56);const nb=-gy+56-40*OK,nk=-62-(G.h+8)*OK;
 for(const x of G.port){tbBlock(q,x-11,nb-4,x+11,nk+16,3,C);q.fillStyle='rgba(255,255,255,.08)';q.fillRect(x-11,nb-6,5,nk+18-nb)}
 /* the crown: a barrel vault along the tank; every brick ring is a straight band seen from above, light on its back */
 const yT=G.y0-H,yB=G.y1-H;const gr=q.createLinearGradient(0,yT-6,0,yB);gr.addColorStop(0,mix(C[0],'#000000',.38));gr.addColorStop(.32,C[0]);gr.addColorStop(.5,mix(C[0],'#ffffff',.16));gr.addColorStop(1,C[2]);
 q.fillStyle=gr;SK.rr(q,G.x0,yT-6,cw+10,yB-yT+6,3);q.fill();
 q.strokeStyle='rgba(44,20,12,.34)';q.lineWidth=.8;const row=[];for(let i=0;i<=16;i++){const th=i/16*PI;row.push((G.y0+G.y1)/2+(G.y1-G.y0)/2*Math.cos(th)-(G.h+G.rise*Math.sin(th))*OK)}
 for(let i=1;i<16;i++){q.beginPath();q.moveTo(G.x0,row[i]);q.lineTo(G.x1+8,row[i]);q.stroke();for(let x=G.x0+(i%2?7:14);x<G.x1+8;x+=14){q.beginPath();q.moveTo(x,row[i]);q.lineTo(x,row[i-1]);q.stroke()}}
 /* front wall with peep holes and the south ports */
 q.fillStyle=C[2];q.fillRect(G.x0,yB,cw+8,H);tbCourse(q,G.x0,yB,cw+8,H,5,.34);
 /* the cut in the crown: a toothed brick edge round the hole */
 {const[a,b,c,d]=G.cut;q.fillStyle=cold?'#3a332e':'#3a1a10';const hole=m=>{q.beginPath();q.moveTo(a-m,b-m);for(let x=a,k=0;x<c;x+=12,k++){q.lineTo(x,b-m-(k%2?3:0));q.lineTo(min(c,x+12),b-m-(k%2?3:0))}for(let y=b,k=0;y<d;y+=10,k++){q.lineTo(c+m+(k%2?4:0),y);q.lineTo(c+m+(k%2?4:0),min(d,y+10))}for(let x=c,k=0;x>a;x-=12,k++){q.lineTo(x,d+m+(k%2?3:0));q.lineTo(max(a,x-12),d+m+(k%2?3:0))}for(let y=d,k=0;y>b;y-=10,k++){q.lineTo(a-m-(k%2?4:0),y);q.lineTo(a-m-(k%2?4:0),max(b,y-10))}q.closePath()};
  q.fillStyle=mix(C[0],'#ffffff',.22);hole(6);q.fill();q.fillStyle=mix(C[2],'#000000',.35);hole(2);q.fill();
  if(cold){q.fillStyle='#2b2623';q.fillRect(a,b,c-a,d-b);q.fillStyle='rgba(120,190,165,.3)';q.fillRect(a+4,b+18,c-a-8,d-b-22);q.fillStyle='rgba(200,235,220,.22)';for(let i=0;i<6;i++)q.fillRect(a+10+i*18,b+22+hsh(i)*28,12,1.4)}}
 /* buckstays along the front and tie rods over the crown */
 for(const x of[-100,-54,-14,40]){q.strokeStyle='rgba(30,32,36,.9)';q.lineWidth=1.8;q.beginPath();q.moveTo(x,yT-6);q.lineTo(x,yB);q.stroke();tbStay(q,x,yB-7,G.y1)}
 /* the rounded working end: a round brick chamber, lower than the tank */
 for(let z=0;z<=G.wh;z+=3)SK2.slice(q,G.wx,-z*OK,G.wr,C[2],C[0]);
 q.strokeStyle='rgba(44,20,12,.4)';q.lineWidth=.8;for(let z=6;z<G.wh;z+=6){q.beginPath();q.arc(G.wx,-z*OK,G.wr,-.12,PI*.9);q.stroke()}
 for(let z=0;z<=14;z+=2){const r=G.wr*Math.sqrt(1-Math.pow(z/19,2));SK2.slice(q,G.wx,-(G.wh+z)*OK,r,C[1],mix(C[0],'#ffffff',.12))}
 q.strokeStyle='rgba(44,20,12,.28)';for(const r of[14,26,38]){SK.circ(q,G.wx,-(G.wh+10)*OK,r);q.stroke()}
 q.strokeStyle='#26292e';q.lineWidth=2.4;q.beginPath();q.arc(G.wx,-(G.wh-2)*OK,G.wr+.6,-.35,PI*.86);q.stroke();
 /* the dog-house: an open brick box outside the west wall; the batch is shovelled in here */
 q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-122,-20,26,54);tbBlock(q,-122,-24,-102,30,14,C);q.fillStyle='#2a1610';q.fillRect(-119,-22-9+4,17,40);
 /* the south regenerator in front, its arches open so the chequer brick shows, and its ports up to the tank */
 const sy0=gy-56,nb2=sy0-40*OK;for(const x of G.port){tbBlock(q,x-11,G.y1-2,x+11,nb2+10,3,C);q.fillStyle='rgba(255,255,255,.08)';q.fillRect(x-11,G.y1-4,5,nb2+12-G.y1)}
 cham(sy0,gy);for(let i=0;i<4;i++){const x=-76+i*32;q.fillStyle=mix(C[0],'#ffffff',.18);tbArch(q,x,gy-1,11,21);q.fill();tbCheck(q,x,gy-1,9,18.5)}}
/* the seven gathering holes round the working end (angles from the north-east round to the south) */
const TB1H=[-.62,-.22,.18,.58,.98,1.38,1.78];
function tbHole1(i){const G=TB1,a=TB1H[i];return[G.wx+Math.cos(a)*(G.wr-.5),Math.sin(a)*(G.wr-.5)-G.wh*.42*OK]}
function tbTank1(g,cx,cy,t,o){const G=TB1,k=clamp(o.heat==null?.6:o.heat,0,1),fire=o.fire!==false;const c=vCache('tbT1',-130,-275,290,465,q=>tbTank1Art(q,false));
 g.drawImage(c,cx+c.x0,cy+c.y0,c.w,c.h);g.save();g.translate(cx,cy);if(g===ctx)glDirt('t1',[[-92,-G.gy-22,126,78],[G.x0,G.y0-20,G.x1-G.x0+8,G.y1-G.y0+20],[-92,G.gy-78,126,78]],[[G.cut[0]-6,G.cut[1]-9,G.cut[2]+10,G.cut[3]+8],[-90,G.gy-32,34,G.gy]]);const[a,b,e,d]=G.cut,fl=tbFlame(t);
 /* inside: the far wall with its three ports, the bath, the flame across it */
 g.save();g.beginPath();g.rect(a,b,e-a,d-b);g.clip();g.fillStyle=mix('#5a2412','#c4541c',k);g.fillRect(a,b,e-a,16);tbCourse(g,a,b,e-a,16,5,.3);
 for(const x of G.port){tbArch(g,x,b+15,8,13);g.fillStyle=fire&&fl.d>0?`rgba(255,240,190,${(.5+.5*fl.k).toFixed(2)})`:'#6a2a14';g.fill()}
 tbBath(g,a,b+16,e,d,{k:.35+.65*k,s:o.solid==null?.5:o.solid});
 if(fire&&fl.k>.02)for(let i=0;i<3;i++){const x=G.port[i],w=RM?0:Math.sin(t*6+i*2)*3,len=(d-b)*(.86+.08*Math.sin(t*9+i*3)),y=fl.d>0?b+8:d,yy=y+fl.d*len*fl.k,gr=g.createLinearGradient(0,y,0,yy);
   gr.addColorStop(0,'rgba(255,252,228,.95)');gr.addColorStop(.35,'rgba(255,222,130,.72)');gr.addColorStop(.8,'rgba(255,170,70,.25)');gr.addColorStop(1,'rgba(255,150,50,0)');g.fillStyle=gr;
   g.beginPath();g.moveTo(x-6,y);g.bezierCurveTo(x-17+w,y+fl.d*len*.4,x-13+w,y+fl.d*len*.8,x+w*1.6,yy);g.bezierCurveTo(x+14+w,y+fl.d*len*.8,x+17+w,y+fl.d*len*.4,x+6,y);g.closePath();g.fill()}
 g.restore();
 for(const x of[-54,-14]){g.fillStyle='rgba(30,32,36,.9)';g.fillRect(x-.9,b-4,1.8,d-b+8)}
 /* the chequer brick glows on the side the flame has just heated */
 {const q=.3+.4*k;for(let i=0;i<4;i++)tbGlow(g,-76+i*32,G.gy-9,17,q*(fl.d>0?1:.45),'255,120,40');tbGlow(g,(a+e)/2,(b+d)/2,78,.2*k)}
 /* dog-house: the heap of batch in it, the glow of the filling hole behind */
 g.fillStyle=`rgba(255,${150+50*k|0},70,${(.55+.35*k).toFixed(2)})`;g.fillRect(-107,-22,6,30);g.fillStyle=BATCH2;g.beginPath();g.ellipse(-112,-4,7,15,0,0,TAU);g.fill();g.fillStyle=BATCH;g.beginPath();g.ellipse(-113,-7,4.6,9,0,0,TAU);g.fill();
 /* gathering holes */
 for(let i=0;i<TB1H.length;i++){const[x,y]=tbHole1(i),w=5.4*max(.45,Math.abs(Math.sin(TB1H[i]+.5))),h=12;g.fillStyle='#2a1610';tbArch(g,x,y+5,w+1.8,h+2);g.fill();const q=(.6+.4*k)*tbFl(5+i,i);g.fillStyle=`rgba(255,${200+40*k|0},${110+60*k|0},${q.toFixed(2)})`;tbArch(g,x,y+4,w,h);g.fill();tbGlow(g,x,y,17,.34*q)}
 g.restore()}
/* the blast of the engine's open hearth is gone: the same call now draws the tank (or the cold tank on a reserve plot) */
SK.smFurnace=function(g,x,y,t,o){o=o||{};if(o.cold){g.save();g.rotate(PI/2);g.scale(1.02,1.02);tbTank1Art(g,true);g.restore();return}
 tbTank1(g,x,y,t,Object.assign({solid:F.solid/max(1,fcap())+.25},o));if(era()===1&&x===F.x&&y===F.y)tbShop1()};

/* the men of era 1 at the working end, and the semi-automatic machine: a gatherer drops the glass into the first mould, a lever
   presses the neck, the piece is moved to the second mould and compressed air blows it up. The engine's tap drives them. */
function tbSemi(g,x,y,t,work){SK.shadow(g,x+3,y+9,31,17,.34);
 g.fillStyle='#2a2d31';for(const s of[-1,1])g.fillRect(x+s*20-3,y-2,6,14);SK2.cyl(g,x,y,26,8,15,'#3a3f45','#7c848d');SK2.cap(g,x,y-16*OK,26,'#565d65');g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=1;SK.circ(g,x,y-16*OK,20);g.stroke();
 const c=work?(t*.45)%1:0,ty=y-16*OK;
 /* two iron moulds: pressing (left), blowing (right) */
 for(const s of[-1,1]){const mx=x+s*12,h=s<0?(c<.5?1:0):(c>=.5?1:0);SK2.cyl(g,mx,ty,7,0,15,'#26292e','#69717a');SK2.cap(g,mx,ty-15*OK,7,'#3a3f46');if(work&&h){g.fillStyle=heat(.86);SK.circ(g,mx,ty-15*OK,3.4);g.fill();tbGlow(g,mx,ty-10,15,.5)}else{g.fillStyle='#121316';SK.circ(g,mx,ty-15*OK,3);g.fill()}}
 /* press post, plunger and hand lever; the air pipe to the blow head */
 const p=work&&c<.42?Math.sin(c/.42*PI):0,b=work&&c>.55?Math.min(1,(c-.55)*8):0;g.fillStyle='#22252a';g.fillRect(x-2,ty-46,4.4,44);g.fillRect(x-15,ty-46,31,3.4);
 g.fillStyle='#8a929b';g.fillRect(x-13.6,ty-43+p*14,3.2,20);g.fillRect(x+10.4,ty-43+b*9,3.2,20);g.fillStyle='#3a3f46';g.fillRect(x-16,ty-25+p*14,8,3);g.fillRect(x+8,ty-25+b*9,8,3);
 g.save();g.translate(x-12,ty-44);g.rotate(-.55+p*.6);g.fillStyle='#6b727a';g.fillRect(-20,-1.4,22,2.8);g.fillStyle='#5a4028';g.fillRect(-25,-2,7,4);g.restore();
 SK.hose(g,x+12,ty-43,x+34,ty-50,x+34,y+8,2.4,'#5a4a3a',t,null)}
const TBS={x:78,y:140};/* the machine stands south-east of the working end, inside the furnace's own solid block */
function tbShop1(){if(F.stop||!inView(F.x+100,F.y+40,190))return;const work=F.state==='tapping',t=RM?.4:T;
 tbSemi(g,F.x+TBS.x,F.y+TBS.y,t,work);
 /* three gatherers round the working end, one after the other at their holes */
 [[1,34,-4,'l'],[3,36,18,'l'],[4,34,32,'l']].forEach((q,i)=>{const[hx,hy]=tbHole1(q[0]),c=work?(t*.42+i/3)%1:0,out=work?clamp((c-.3)/.25,0,1):.6,px=F.x+hx+q[1],py=F.y+hy+q[2]+14,tx=lerp(F.x+hx,F.x+hx+q[1]*.42,out),ty=lerp(F.y+hy-1,F.y+hy+q[2]*.42,out);
  SK.line(g,px-(q[3]==='l'?8:-3),py-17,tx,ty,'#a2a9b1',2);if(work&&c>.22){g.fillStyle=heat(.92);SK.circ(g,tx,ty,3.4);g.fill();tbGlow(g,tx,ty,11,.45)}
  tbMan(gPer('tg'+i,q[3],0),px,py,0,0,['#6a5a4a','#4f5a52','#6d5548'][i],false)});
 /* the machine man at the lever; a second man lifts the bottle out */
 tbMan(gPer('tm','r',0),F.x+TBS.x-37,F.y+TBS.y+8,work&&!RM?Math.abs(Math.sin(T*3)):0,0,'#4a5a6a',false);
 const c=work?(t*.45)%1:0;tbMan(gPer('tt4','l',work&&c>.8),F.x+TBS.x+39,F.y+TBS.y+4,0,0,'#7a6a58',false);if(work&&c>.8)glassBottle(g,F.x+TBS.x+30,F.y+TBS.y-14,.55,.7)}

/* ===== era 2: the machine tank furnace and the rotary bottle machine =====
   An end-fired tank inside the engine's furnace circle: the two regenerators stand behind it (north), the flame goes in by one port,
   turns and leaves by the other. The batch goes in on the west side. The glass runs through a spout into a round revolving pot; the arms of
   the machine dip into it one by one, suck up glass, turn, blow the bottle and drop it on the tray side. */
const TB2={x0:-66,x1:18,y0:-98,y1:58,h:26,rise:26,cut:[-54,-108,6,14],pot:[42,58],pr:27,m:[92,4],mr:45,n:6};
function tbTank2Art(q,cold){const G=TB2,C=TBC[cold?1:0],H=G.h*OK,cx=(G.x0+G.x1)/2,W=(G.x1-G.x0)/2;
 q.fillStyle='rgba(0,0,0,.34)';SK.rr(q,G.x0-12,G.y0-66,W*2+36,G.y1-G.y0+78,12);q.fill();SK.circ(q,G.pot[0]+4,G.pot[1]+6,G.pr+7);q.fill();
 /* chimney */
 {const x=62,y=-122;SK.shadow(q,x+5,y+6,22,13,.35);for(let z=0;z<=214;z+=4)SK2.slice(q,x,y-z*OK,17-z*.028,cold?'#5f554e':'#7e4630',cold?'#8b8077':'#b5714e');q.strokeStyle='rgba(40,20,14,.35)';q.lineWidth=1;for(let z=8;z<214;z+=9){q.beginPath();q.ellipse(x,y-z*OK,17-z*.028,5,0,0,PI);q.stroke()}q.fillStyle='#120c0a';SK.circ(q,x,y-216*OK,7.6);q.fill()}
 /* the twin regenerators behind the tank */
 for(const s of[0,1]){const x0=G.x0-6+s*50;tbBlock(q,x0,G.y0-58,x0+46,G.y0-10,58,C);q.strokeStyle='#26292e';q.lineWidth=2;q.strokeRect(x0+1,G.y0-58-58*OK+1,44,47)}
 /* the crown: a barrel vault from north to south, its arch open to view at the front */
 const arch=(yy,k)=>{q.beginPath();q.moveTo(cx-W*k,yy);for(let i=0;i<=20;i++){const th=PI-i/20*PI;q.lineTo(cx+Math.cos(th)*W*k,yy-G.rise*k*Math.sin(th)*OK)}};
 const yN=G.y0-H,yS=G.y1-H;const gr=q.createLinearGradient(cx-W,0,cx+W,0);gr.addColorStop(0,mix(C[0],'#000000',.25));gr.addColorStop(.3,mix(C[0],'#ffffff',.2));gr.addColorStop(.6,C[0]);gr.addColorStop(1,mix(C[2],'#000000',.25));
 q.fillStyle=gr;arch(yN,1);q.lineTo(cx+W,yS);for(let i=0;i<=20;i++){const th=i/20*PI;q.lineTo(cx+Math.cos(th)*W,yS-G.rise*Math.sin(th)*OK)}q.lineTo(cx-W,yN);q.closePath();q.fill();
 q.strokeStyle='rgba(44,20,12,.32)';q.lineWidth=.8;for(let y=yN+8;y<yS;y+=8){arch(y,1);q.stroke()}
 /* the front wall under the arch */
 q.fillStyle=C[2];arch(yS,1);q.lineTo(cx+W,G.y1);q.lineTo(cx-W,G.y1);q.closePath();q.fill();q.save();q.clip();tbCourse(q,G.x0,yS-G.rise,W*2,G.rise+H,5,.36);q.restore();q.strokeStyle=mix(C[0],'#ffffff',.2);q.lineWidth=2.4;arch(yS,1);q.stroke();
 for(const x of[cx-W+14,cx+2]){q.fillStyle='#1c100c';tbArch(q,x,G.y1-3,5,13);q.fill()}
 {const[a,b,c,d]=G.cut,hole=m=>{q.beginPath();q.moveTo(a-m,b-m);for(let x=a,k=0;x<c;x+=12,k++){q.lineTo(x,b-m-(k%2?3:0));q.lineTo(min(c,x+12),b-m-(k%2?3:0))}for(let y=b,k=0;y<d;y+=10,k++){q.lineTo(c+m+(k%2?4:0),y);q.lineTo(c+m+(k%2?4:0),min(d,y+10))}for(let x=c,k=0;x>a;x-=12,k++){q.lineTo(x,d+m+(k%2?3:0));q.lineTo(max(a,x-12),d+m+(k%2?3:0))}for(let y=d,k=0;y>b;y-=10,k++){q.lineTo(a-m-(k%2?4:0),y);q.lineTo(a-m-(k%2?4:0),max(b,y-10))}q.closePath()};
  q.fillStyle=mix(C[0],'#ffffff',.22);hole(5);q.fill();q.fillStyle=mix(C[2],'#000000',.35);hole(2);q.fill();
  if(cold){q.fillStyle='#2b2623';q.fillRect(a,b,c-a,d-b);q.fillStyle='rgba(120,190,165,.3)';q.fillRect(a+4,b+20,c-a-8,d-b-24);q.fillStyle='rgba(200,235,220,.22)';for(let i=0;i<6;i++)q.fillRect(a+8+hsh(i)*24,b+30+i*14,14,1.4)}}
 /* iron frame: posts and tie rods */
 for(const y of[yN+14,(yN+yS)/2+4,yS-4]){q.strokeStyle='rgba(30,32,36,.92)';q.lineWidth=2;arch(y,1.03);q.stroke()}
 tbStay(q,G.x0-1,yS-8,G.y1);tbStay(q,G.x1+1,yS-8,G.y1);
 /* the dog-house on the west side */
 q.fillStyle='rgba(0,0,0,.3)';q.fillRect(G.x0-22,-22,24,46);tbBlock(q,G.x0-22,-24,G.x0-1,22,14,C);q.fillStyle='#2a1610';q.fillRect(G.x0-19,-28,18,34);
 /* spout and the revolving pot's brick seat */
 tbBlock(q,G.x1-6,34,G.pot[0]-6,62,22,C);const[px,py]=G.pot;SK2.cyl(q,px,py,G.pr+4,0,14,C[2],C[0]);SK2.cap(q,px,py-14*OK,G.pr+4,C[1]);q.strokeStyle='#26292e';q.lineWidth=2.6;SK.circ(q,px,py-14*OK,G.pr+3);q.stroke();
 q.fillStyle=cold?'#3a332e':'#2a1610';SK.circ(q,px,py-14*OK,G.pr);q.fill();if(cold){q.fillStyle='rgba(120,190,165,.35)';SK.circ(q,px,py-14*OK,G.pr-4);q.fill()}
 if(cold)tbMachine(q,G.m[0],G.m[1],.4,0,0)}
/* the machine: base, turning column, six arms. rot = its angle, glass 0…1 = the arms carry glass, t drives small things */
const TB2A=Math.atan2(TB2.pot[1]-TB2.m[1],TB2.pot[0]-TB2.m[0]);/* the angle at which an arm stands over the pot */
function tbMachine(g,x,y,rot,glass){const G=TB2,R=G.mr;
 SK.shadow(g,x+5,y+8,R*.98,R*.72,.36);SK2.cyl(g,x,y,30,0,9,'#2c3036','#6d757e');SK2.cap(g,x,y-9*OK,30,'#3d434a');g.strokeStyle='#8a929b';g.lineWidth=1.6;g.setLineDash([2.2,2.6]);SK.circ(g,x,y-9*OK,26);g.stroke();g.setLineDash([]);
 const L=[];for(let i=0;i<G.n;i++){const a=rot+i*TAU/G.n;let u=((a-TB2A)%TAU+TAU)%TAU/TAU;L.push([a,u])}
 const arm=([a,u])=>{const c=Math.cos(a),s=Math.sin(a),dip=u<.04?1-u/.04:u>.95?(u-.95)/.05:0,z=40-22*dip,hx=x+c*R,hy=y+s*R,sy=hy-z*OK;
  g.strokeStyle='#1d2024';g.lineWidth=8;g.beginPath();g.moveTo(x+c*10,y+s*10-44*OK);g.lineTo(hx,sy-6);g.stroke();g.strokeStyle='#5d656e';g.lineWidth=5;g.beginPath();g.moveTo(x+c*10,y+s*10-44*OK);g.lineTo(hx,sy-6);g.stroke();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+c*10,y+s*10-44*OK-1.6);g.lineTo(hx,sy-7.6);g.stroke();
  /* the vacuum cylinder on the arm, then what hangs under it on this part of the turn */
  g.fillStyle='#2c3036';g.fillRect(hx-6,sy-16,12,11);g.fillStyle='#8a929b';g.fillRect(hx-6,sy-16,12,2);g.fillStyle='#b98d47';g.fillRect(hx-6,sy-8,12,1.8);
  const on=glass>0&&u<.63;if(u>=.24&&u<.55){g.fillStyle='#22252a';SK.rr(g,hx-7,sy-5,14,19,2);g.fill();g.fillStyle='#4c535b';g.fillRect(hx-6,sy-4,5,17);if(on){g.fillStyle=heat(.8);g.fillRect(hx-.8,sy-3,1.6,15)}}
  else{g.fillStyle='#33373d';g.fillRect(hx-4,sy-5,8,4);if(on){if(u<.24){g.fillStyle=heat(.95-u);SK.rr(g,hx-3.4,sy-2,6.8,12,3);g.fill();tbGlow(g,hx,sy+4,15,.5)}else{g.save();g.translate(hx,sy+7);g.rotate(-PI/2);glassBottle(g,0,0,.72,.62);g.restore();tbGlow(g,hx,sy+6,13,.3)}}}};
 /* the wheel's rim ties the arms together; its far half goes behind the column, its near half in front */
 const rim=(a0,a1)=>{for(const[lw,c,dy]of[[6,'#1d2024',0],[3.6,'#626a73',0],[1,'rgba(255,255,255,.25)',-1.4]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.arc(x,y-40*OK-3+dy,R-11,a0,a1);g.stroke()}};rim(PI,TAU);
 L.filter(q=>Math.sin(q[0])<0).sort((a,b)=>Math.sin(a[0])-Math.sin(b[0])).forEach(arm);
 SK2.cyl(g,x,y,13,9,52,'#353a41','#8d959e');SK2.cap(g,x,y-52*OK,17,'#59616a');for(let i=0;i<G.n;i++){const a=rot+i*TAU/G.n;g.fillStyle='#22252a';SK.circ(g,x+Math.cos(a)*12,y-52*OK+Math.sin(a)*12,1.7);g.fill()}
 rim(0,PI);L.filter(q=>Math.sin(q[0])>=0).sort((a,b)=>Math.sin(a[0])-Math.sin(b[0])).forEach(arm);
 SK2.cap(g,x,y-55*OK,8,'#a8792f');g.fillStyle='rgba(255,240,200,.4)';SK.circ(g,x-2,y-56*OK-1,2.4);g.fill()}
let tbRot=0,tbRotT=0;
function tbTank2(g,cx,cy,t,o){const G=TB2,k=clamp(o.hot==null?.6:o.hot,0,1),c=vCache('tbT2',-100,-270,200,365,q=>tbTank2Art(q,false)),work=F.state==='tapping';
 g.drawImage(c,cx+c.x0,cy+c.y0,c.w,c.h);g.save();g.translate(cx,cy);if(g===ctx)glDirt('t2',[[G.x0-6,G.y0-90,96,80],[G.x0,G.y0-10,G.x1-G.x0,G.y1-G.y0+10]],[[G.cut[0]-5,G.cut[1]-8,G.cut[2]+9,G.cut[3]+7],[G.x0+6,G.y1-24,G.x1-6,G.y1]]);const[a,b,e,d]=G.cut,fire=k>0&&!F.stop,fl=tbFlame(t),mx=(a+e)/2;
 g.save();g.beginPath();g.rect(a,b,e-a,d-b);g.clip();g.fillStyle=mix('#5a2412','#c4541c',k);g.fillRect(a,b,e-a,18);tbCourse(g,a,b,e-a,18,5,.3);
 for(const s of[-1,1]){tbArch(g,mx+s*15,b+17,9,15);g.fillStyle=fire&&fl.d===s?`rgba(255,240,190,${(.5+.5*fl.k).toFixed(2)})`:'#6a2a14';g.fill()}
 tbBath(g,a,b+18,e,d,{k:.35+.65*k,s:F.solid/max(1,fcap())+.2});
 if(fire&&fl.k>.02){const s=fl.d,L=(d-b-26)*fl.k,w=RM?0:Math.sin(t*6)*2;g.lineCap='round';for(const[lw,al,cc]of[[21,.3,'255,150,50'],[13,.5,'255,205,105'],[6,.85,'255,250,220']]){g.strokeStyle=`rgba(${cc},${al})`;g.lineWidth=lw;g.beginPath();g.moveTo(mx+s*15,b+14);g.bezierCurveTo(mx+s*20+w,b+14+L*.7,mx+s*10,b+14+L,mx-w,b+12+L);if(lw>6)g.bezierCurveTo(mx-s*14,b+14+L,mx-s*19-w,b+14+L*.65,mx-s*16,b+20);g.stroke()}g.lineCap='butt'}
 g.restore();tbGlow(g,mx,(b+d)/2,72,.2*k);
 g.fillStyle=`rgba(255,${150+50*k|0},70,${(.55+.35*k).toFixed(2)})`;g.fillRect(G.x0-6,-27,5,30);g.fillStyle=BATCH2;g.beginPath();g.ellipse(G.x0-11,-9,6.6,13,0,0,TAU);g.fill();g.fillStyle=BATCH;g.beginPath();g.ellipse(G.x0-12,-12,4.4,8,0,0,TAU);g.fill();
 for(const x of[(G.x0+G.x1)/2-28,(G.x0+G.x1)/2+2]){g.fillStyle=`rgba(255,190,90,${(.45+.4*k).toFixed(2)})`;tbArch(g,x,G.y1-4,3.6,10);g.fill();tbGlow(g,x,G.y1-8,15,.3*k)}
 /* the revolving pot: the glass turns slowly past the arms */
 {const[px,py0]=G.pot,py=py0-14*OK,r=G.pr-2,q=clamp(.45+.55*k,0,1),gr=g.createRadialGradient(px,py,2,px,py,r);gr.addColorStop(0,mix('#8a4a20','#fff0b8',q));gr.addColorStop(.65,mix('#7a3a18','#ffbe55',q));gr.addColorStop(1,mix('#5a2a14','#e8791f',q));g.fillStyle=gr;SK.circ(g,px,py,r);g.fill();
  g.strokeStyle='rgba(255,252,225,.5)';g.lineWidth=1.5;const tt=RM?.5:t*.5;for(let i=0;i<4;i++){const an=tt+i*TAU/4;g.beginPath();g.arc(px,py,8+i*4,an,an+1.1);g.stroke()}
  g.fillStyle='#7e4630';g.beginPath();g.moveTo(px-r-6,py-15);g.lineTo(px-6,py-17);g.lineTo(px-10,py+7);g.lineTo(px-r-6,py+9);g.closePath();g.fill();g.strokeStyle='rgba(44,20,12,.5)';g.lineWidth=1;g.stroke();/* the spout's cover brick */
  tbGlow(g,px,py,40,.3*q)}
 g.restore();
 const dt=clamp(t-tbRotT,0,.1);tbRotT=t;if(!RM&&!F.stop)tbRot=(tbRot+dt*(work?1.25:F.state==='ready'?.35:.18))%TAU;
 /* the chute from the machine to the tray */
 const x=cx+G.m[0],y=cy+G.m[1],bx=cx+190-30;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+40,y+9,bx-x-42,9);g.fillStyle='#3a3f46';g.fillRect(x+40,y+4,bx-x-40,10);g.fillStyle='#6d757e';g.fillRect(x+40,y+4,bx-x-40,1.6);g.fillRect(x+40,y+12.4,bx-x-40,1.6);
 if(work){const ph=RM?.5:(t*1.2)%1;glassBottle(g,lerp(x+46,bx-4,ph),y+8,.5,.6)}
 tbMachine(g,x,y,tbRot,work?1:0);
 /* one machine man with an oil can, and one who watches the glass in the pot */
 tbMan(gPer('t2m','u',0),cx+84,cy+80,0,0,'#4a5a6a',false);tbMan(gPer('t2w','r',0),cx-22,cy+96,0,0,'#6a5a4a',false)}

/* the engine's converter call: the pot furnace of era 0 (5z), the machine tank here, cold tanks and pots on the reserve plots.
   The era-7 furnace that uses the same call belongs to 5ze_late.js. */
let tbMB=0;
{const C0=SK2.converter,P0=SK2.convPt;
 SK2.converter=function(g,cx,cy,R,t,o){if(tbMB){if(o&&o.ld){g.save();g.translate(cx-18,cy+26);tbTank2Art(g,true);g.restore()}else potFurnace(g,cx,cy,R,0,{cold:true,hot:0});return}
  if(era()===2&&cx===F.x&&cy===F.y&&o&&o.ld)return tbTank2(g,cx,cy,t,o);return C0(g,cx,cy,R,t,o)};
 /* the batch and the cullet go in at the dog-house on the west side; nothing tilts */
 SK2.convPt=function(cx,cy,R,tl,s){if(era()===2&&cx===F.x&&cy===F.y&&s>1)return tl>0?[cx+190,cy]:[cx+TB2.x0-14,cy-6];return P0(cx,cy,R,tl,s)};
 const T0=SK2.convTap;SK2.convTap=function(cx,cy,R,tl){return era()===2&&cx===F.x&&cy===F.y?[cx+190,cy]:T0(cx,cy,R,tl)}}
{const M0=mbSprite;mbSprite=function(u){tbMB=1;try{return M0(u)}finally{tbMB=0}}}

/* ===== charging: barrows of cullet and the batch box at the dog-house =====
   Era 1 stands on the engine's box rack (S.chg in boxes of boxT): every box is a barrow standing ready. The engine's charging machine is a man
   who wheels one barrow to the dog-house and tips it. Era 2 uses the era-0 barrows (5z). */
const tbDog=()=>era()===1?[F.x-116,F.y-2]:[F.x+TB2.x0-14,F.y-6];
drawConvCharge=(f=>function(){if(!tbOn()||era()!==2)return f();const o=tbAs0;tbAs0=1;try{return f()}finally{tbAs0=o}})(drawConvCharge);
{const C0=drawCharge;drawCharge=function(){if(!tbOn())return C0();if(era()===2){const o=tbAs0;tbAs0=1;try{return C0()}finally{tbAs0=o}}
 const cx=POS.drop.x,cy=POS.drop.y;if(!inView(cx+120,cy,200))return;const nb=min(6,nBox()),full=S.chg/boxT*nb/nBox(),c=F.ch,d=tbDog();
 plankWay(g,[cx+128,cy+2],[d[0]-2,cy+2]);
 for(let i=0;i<nb;i++){const bx=cx+64+(i%3)*40,by=cy+(i<3?-31:35);cullBarrow(bx,by,0,clamp(full-i,0,1))}
 if(c){const k=clamp(c.t/c.dur,0,1),go=k<.42?ease(k/.42):k<.62?1:1-ease((k-.62)/.38),x=lerp(cx+128,d[0]-46,go),back=k>=.62;barrowMan('tc',back?x+28:x,cy+2,back?PI:0,null,k>=.42&&k<.62);
  cullBarrow(back?x+14:x+14,cy+2,back?PI:0,k<.5?1:0);if(k>=.42&&k<.62)SK.parts(9,2.2,5,T,(ff,a)=>SK.chunk(g,lerp(x+30,d[0]+2,ff),lerp(cy,d[1]-3,ff)-Math.sin(ff*PI)*9+(a-.5)*8,2.6,a,SK.SCRAPC[floor(a*4.99)%5]))}}}
{const H0=hmLadlePos;hmLadlePos=function(){if(!tbOn()||ET()!=='sm')return H0();const hp=POS.hmL,h=F.hmCh,d=tbDog();if(!h)return{x:hp.x,y:hp.y,lift:0,pour:0};
 const k=h.t/h.dur,f=k<.25?ease(k/.25):k>.82?1-ease((k-.82)/.18):1;return{x:lerp(hp.x,d[0]-24,f),y:lerp(hp.y,d[1]+52,f),lift:f,pour:k>.28&&k<.8?1:0,to:[d[0]+2,d[1]-3]}}}
/* shovelling the batch in: a man at the box throws it, a shovelful at a time */
{const P0=drawHMPour;drawHMPour=function(){if(!tbOn())return P0();if(!usesHM())return;const p=hmLadlePos();
 if(inView(550,720,260)&&!rjClosed()){SK.pipe(g,[[566,POS.torpA-2],[628,POS.hmL.y-22]],9,'#7a5a38',T,{cap:'butt'});if(G.torpPour){batchFall(G.torpPour[0],G.torpPour[1],600,714,.7);batchFall(606,717,p.x-8,p.y-4,.8)}}
 if(!p.pour||!p.to)return;const ph=RM?.5:(T*1.1)%1,mx=p.x-24,my=p.y+6;tbMan(gPer('tsh','r',0),mx,my+10,0,0,'#5f5346',false);
 const a=ph<.45?.7-ph*1.2:-.35;g.save();g.translate(mx+7,my-10);g.rotate(a);g.fillStyle='#6a4c30';g.fillRect(0,-1.2,22,2.4);g.fillStyle='#8a929b';SK.rr(g,20,-4,10,8,2);g.fill();if(ph<.5){g.fillStyle=BATCH;SK.circ(g,25,-2,4);g.fill()}g.restore();
 if(ph>=.42)batchFall(mx+34,my-16,p.to[0],p.to[1],.6)}}

/* ===== the batch wagons (eras 1–2): an iron tipping tub on a small wagon, on the track from the mixing room to the furnace hall ===== */
{const T0=SK2.torpedo;SK2.torpedo=function(g,x,y,L,load,t,o){if(!tbMB&&!tbOn())return T0(g,x,y,L,load,t,o);o=o||{};const w=L*.62,yy=y-15*OK,ro=o.tilt||0;
 SK.shadow(g,x+4,y+7,w*.62,11,.32);g.fillStyle='#4a3826';g.fillRect(x-w*.58,y-4,w*1.16,8);g.fillStyle='rgba(255,230,190,.14)';g.fillRect(x-w*.58,y-4,w*1.16,1.4);for(const s of[-1,1]){g.fillStyle='#26292e';g.fillRect(x+s*(w*.58+4)-4,y-2,8,4);
  const bx=x+s*w*.36,ph=x/5;g.fillStyle='#17181b';SK.circ(g,bx,y+5,5);g.fill();g.strokeStyle='#8a929b';g.lineWidth=1.2;SK.circ(g,bx,y+5,4);g.stroke();SK.line(g,bx-Math.cos(ph)*3.6,y+5-Math.sin(ph)*3.6,bx+Math.cos(ph)*3.6,y+5+Math.sin(ph)*3.6,'#8a929b',1)}
 for(const s of[-1,1]){g.fillStyle='#2c3036';g.beginPath();g.moveTo(x+s*w*.4-6,y-3);g.lineTo(x+s*w*.4,yy-4);g.lineTo(x+s*w*.4+6,y-3);g.closePath();g.fill()}
 g.save();g.translate(x,yy-3);g.rotate(ro*.42);const h=30;
 const gr=g.createLinearGradient(0,-h/2,0,h/2+6);gr.addColorStop(0,'#6d757e');gr.addColorStop(.55,'#50575f');gr.addColorStop(1,'#2a2e33');g.fillStyle=gr;g.beginPath();g.moveTo(-w/2,-h/2);g.lineTo(w/2,-h/2);g.lineTo(w/2-7,h/2+4);g.lineTo(-w/2+7,h/2+4);g.closePath();g.fill();g.strokeStyle='#1e2125';g.lineWidth=1.2;g.stroke();
 g.fillStyle='#22252a';for(const k of[-.3,0,.3])g.fillRect(k*w-1.2,1,2.4,h/2+2);g.fillStyle='rgba(0,0,0,.4)';for(let k=-5;k<=5;k++)SK.circ(g,k*w/11.6,3,.9),g.fill();
 g.fillStyle='#1d2024';SK.rr(g,-w/2+3,-h/2+2,w-6,15,3);g.fill();
 if(load>0){const f=clamp(load,0,1);g.save();SK.rr(g,-w/2+3,-h/2-8,w-6,25,3);g.clip();g.fillStyle=BATCH2;g.beginPath();g.ellipse(0,-h/2+13-4*f,(w/2-4)*(.6+.4*f),5+4*f,0,0,TAU);g.fill();g.fillStyle=BATCH;g.beginPath();g.ellipse(-3,-h/2+10-5*f,(w/2-12)*(.6+.4*f),3+4*f,0,0,TAU);g.fill();g.restore()}
 g.restore()}}
{const D0=drawTorps;drawTorps=function(){if(!tbOn())return D0();G.torpPour=null;if(rjClosed()||!inView(220,700,700))return;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring;
  SK2.torpedo(g,t.x,y,130,k,T,{tilt:pour?.7:0});if(pour)G.torpPour=[t.x+38,y-14];
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-52,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow)batchFall(-112,668,tc.x,POS.torpA-18,1)}}

/* ===== supply plants in eras 1–2: limestone bins, the gas producer house, later more gas producers and the reversing valve ===== */
const TBLP=[[972,134],[972,330],[640,330],[640,592]];/* the plank way from the limestone bins to the dog-house, between the pads */
{const B0=e1Belt;e1Belt=function(){return tbOn()?TBLP.slice(0,3).concat([[640,560]]):B0()}}
const tbPathPt=(P,k)=>{let L=0;const s=[];for(let i=1;i<P.length;i++){const d=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);s.push(d);L+=d}let u=k*L;for(let i=0;i<s.length;i++){if(u<=s[i]||i===s.length-1){const q=clamp(u/s[i],0,1);return[lerp(P[i][0],P[i+1][0],q),lerp(P[i][1],P[i+1][1],q),Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])]}u-=s[i]}};
/* a brick gas producer house: coal goes in through the hoppers on the roof, the gas leaves through the big main to the furnace */
function tbProdHouse(q){SK.shadow(q,8,30,54,16,.34);tbBlock(q,-44,-26,44,26,38,['#a8613f','#93523a','#6f3a28']);const yb=26,H=38*OK;
 q.fillStyle='#4f5660';q.fillRect(-48,-26-H-3,96,54);q.fillStyle='#5d6570';q.fillRect(-48,-26-H-3,96,26);q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=.8;for(let y=-26-H+3;y<yb-H;y+=6){q.beginPath();q.moveTo(-48,y);q.lineTo(48,y);q.stroke()}q.fillStyle='#3a4048';q.fillRect(-48,-26-H+22,96,3);
 for(const x of[-26,4]){q.fillStyle='#26292e';q.beginPath();q.moveTo(x-12,-H-20);q.lineTo(x+12,-H-20);q.lineTo(x+7,-H-4);q.lineTo(x-7,-H-4);q.closePath();q.fill();q.fillStyle='#4a5058';q.fillRect(x-12,-H-22,24,3);q.fillStyle='#17171a';q.beginPath();q.ellipse(x,-H-22,10,4,0,0,TAU);q.fill();for(let i=0;i<6;i++){q.fillStyle=i%2?'#2e2e33':'#1a1a1d';SK.circ(q,x-6+i*2.4,-H-23-(i%3),2.4);q.fill()}}
 for(const x of[-30,-8,14]){q.fillStyle='#e0cfb4';tbArch(q,x,yb-1,8,19);q.fill();q.fillStyle='#1c1410';tbArch(q,x,yb-1,6,16.5);q.fill()}
 for(let z=0;z<74;z+=4)SK2.slice(q,36,-14-z*OK-10,7,'#7e4630','#b5714e');q.fillStyle='#120c0a';SK.circ(q,36,-14-74*OK-10,4);q.fill()}
/* one round iron gas producer with its coal bell on top */
function tbProducer(q){SK.shadow(q,4,6,21,15,.34);SK2.cyl(q,0,0,18,0,52,'#474d54','#8f979f',17);SK2.cap(q,0,-52*OK,18,'#5b636c');q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=1;SK.circ(q,0,-52*OK,13);q.stroke();for(let i=0;i<8;i++){const a=i/8*TAU;q.fillStyle='#22252a';SK.circ(q,Math.cos(a)*15.4,-52*OK+Math.sin(a)*15.4,1.1);q.fill()}SK2.cyl(q,0,0,6,52,66,'#2c3036','#6d757e');SK2.cap(q,0,-66*OK,7,'#3a3f46');q.fillStyle='#17171a';SK.circ(q,0,-66*OK,4.6);q.fill();
 q.fillStyle='#1c1410';q.fillRect(-6,8,12,8);q.strokeStyle='#8f979f';q.lineWidth=1;q.strokeRect(-6,8,12,8)}
function tbLimeBin(q){SK.shadow(q,4,18,19,8,.3);q.fillStyle='#6a5238';q.fillRect(-16,-26,32,44);q.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<5;i++)q.fillRect(-16+i*6.8,-26,.9,44);q.fillStyle='#e9e4d6';q.beginPath();q.ellipse(0,-26,14,6.5,0,0,TAU);q.fill();q.fillStyle='#cfc8b6';for(let i=0;i<8;i++){SK.circ(q,-9+hsh(i)*18,-28+hsh(i*3)*5,1.7);q.fill()}q.strokeStyle='#4a3826';q.lineWidth=3;q.strokeRect(-16,-24,32,42);q.fillStyle='#26292e';q.fillRect(-17,-8,34,2.4);q.fillStyle='#1c1814';q.fillRect(-6,8,12,10);q.fillStyle='#e9e4d6';q.beginPath();q.ellipse(0,19,8,3,0,0,TAU);q.fill()}
{const S0=drawSupply;drawSupply=function(){if(!tbOn())return S0();if(!inView(800,240,470))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,e=era(),burn=F.state!=='tapping'&&!F.stop;
 /* the gas main: a brick-lined iron pipe from the producer house to the regenerator behind the furnace */
 const main=e===1?[[740,128],[740,430]]:[[740,128],[740,196],[728,196],[728,300],[752,330],[752,412]];
 SK.pipe(g,main,13,'#5b5048',T,{flow:burn?'#a08a62':null,dash:[5,16],speed:26,cap:'butt'});for(const y of[150,206,300,e===1?380:0])if(y){g.fillStyle='#26292e';const x=e===2&&y>196&&y<310?728:740;g.fillRect(x-9,y,18,4)}
 vBlit(vCache('tbPH',-56,-110,112,160,tbProdHouse),734,104);{const f=tbFl(6);for(const x of[-30,-8,14]){g.fillStyle=`rgba(255,140,50,${(.55*f).toFixed(2)})`;tbArch(g,734+x,129,4,9);g.fill();tbGlow(g,734+x,124,14,.3*f,'255,140,50')}}
 if(!RM)SK.parts(4,.35,19,T,(f,a)=>{g.fillStyle=`rgba(120,112,104,${.26*(1-f)})`;SK.circ(g,770+f*16,30-f*42+(a-.5)*6,4+f*11);g.fill()});
 /* limestone: bins and a man who wheels it on planks to the dog-house */
 if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6)),on=u('kalk')>.01;for(let i=1;i<TBLP.length;i++)plankWay(g,TBLP[i-1],TBLP[i]);for(let i=0;i<3;i++)if(i<n)vBlit(vCache('tbLB',-24,-44,54,76,tbLimeBin),948+i*36,104);
  const L=900,m=on?1+min(1,floor(lv('kalk')/8)):0;for(let i=0;i<m;i++){const ph=RM?.35+i*.8:(T*70/L+i)%2,go=ph<1,[x,y,a]=tbPathPt(TBLP,go?ph:2-ph);barrowMan('tl'+i,x,y,go?a:a+PI,go?'#e9e4d6':null)}
  if(F.lim==='kalk')limTag(928,68,112,56)}
 /* era 2: a row of round gas producers feeding the same main through the reversing valve */
 if(lv('o2')){const n=min(3,1+floor(lv('o2')/4)),on=u('o2')>.01;SK.pipe(g,[[812+(n-1)*46,150],[800,150],[800,176],[740,176]],11,'#5b5048',T,{flow:on?'#a08a62':null,dash:[5,14],speed:24,cap:'butt'});
  for(let i=0;i<n;i++){vBlit(vCache('tbGP',-26,-60,56,86,tbProducer),812+i*46,122);if(on)tbGlow(g,812+i*46,134,13,.4*tbFl(6,i),'255,140,50')}
  if(F.lim==='o2')limTag(786,56,150,104)}
 /* the reversing valve on the main: its lever swings over when the flame changes side */
 {const vx=e===1?740:752,vy=e===1?352:350,f=tbFlame(T);g.fillStyle='#26292e';SK.rr(g,vx-13,vy-11,26,22,4);g.fill();g.fillStyle='#5d656e';SK.circ(g,vx,vy,8);g.fill();g.save();g.translate(vx,vy);g.rotate(f.d*.7*f.k);g.fillStyle='#b98d47';g.fillRect(-1.6,-17,3.2,18);SK.circ(g,0,-17,3);g.fill();g.restore()}}}

/* ===== the skimmings tub (era 2 on: the engine's slag pot) =====
   Scum and broken glass raked off the furnace go into an iron tub and are wheeled away. */
{const D0=drawSlag;drawSlag=function(x,y,s,k){if(FUT())return D0(x,y,s,k);k=k||0;ctx.save();ctx.translate(x,y);ctx.scale(s,s);const p=SHAPES[k&7],c=['#5f7f70','#7a8a78','#8a7a58','#5a7480'][k&3];poly(p,.3);ctx.fillStyle='rgba(10,12,14,.6)';ctx.fill();poly(p,0);ctx.fillStyle=c;ctx.fill();ctx.fillStyle='rgba(232,226,206,.5)';ctx.beginPath();ctx.ellipse(-.2,-.25,.42,.24,.4,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(.15,.05,.3,.09);ctx.restore()}}
{const O0=drawOvnSide;drawOvnSide=function(){if(!tbOn())return O0();if(!slagOn()||!inView(780,900,320))return;const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),b=F.SB,sy=POS.slagp;
 const tub=(x,y,f)=>{SK.shadow(g,x+4,y+10,30,18,.34);g.fillStyle='#2a2e33';SK.rr(g,x-28,y-17,56,36,7);g.fill();g.fillStyle='#565e66';SK.rr(g,x-26,y-19,52,33,6);g.fill();g.fillStyle='#22252a';SK.rr(g,x-22,y-15,44,25,4);g.fill();for(let i=0;i<Math.round(f*20);i++)SK.chunk(g,x-17+(i%6)*6.8+hsh(i)*2,y-10+floor(i/6)*5.6+hsh(i*3)*2,4.2,hsh(i*7),['#6fa58f','#8fb5a8','#a08d62','#b9b6a4'][i%4]);g.fillStyle='#17181b';for(const s of[-1,1]){SK.circ(g,x+s*19,y+19,4.4);g.fill()}};
 for(let i=0;i<9;i++){const a=i/9*TAU;drawSlag(sy.x+Math.cos(a)*56,sy.y+Math.sin(a)*36,10,i)}
 if(!(b&&b.t/6>.42&&b.t/6<.6))tub(x,y,b&&b.t/6>=.6?0:f);
 if(b){const k=b.t/6,go=k<.4,p=go?ease(k/.4):k<.6?1:1-ease((k-.6)/.4),bx=lerp(sy.x,x+4,p),by=lerp(sy.y,y+44,p),an=go?Math.atan2(y+44-sy.y,x+4-sy.x):Math.atan2(sy.y-y-44,sy.x-x-4);barrowMan('tsk',bx,by,an,go?null:'#7f9a88',k>=.4&&k<.6)}
 if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=4;SK.rr(g,x-32,y-24,64,50,9);g.stroke()}
 txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+40,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-44,y:y+33,w:88,h:14})}}

/* ===== the finishing shop (eras 0–2; the engine's ladle furnace) =====
   The mouth of the bottle is heated again in a glory hole, fired with crude oil, and the finisher (the "gaffer") sits in his chair and shapes the lip
   with a tool. The trays of bottles stand on the table between the men while they work. */
function tbGloryArt(q){const C=TBC[0];SK.shadow(q,5,8,48,24,.36);for(let z=0;z<=42;z+=3)SK2.slice(q,0,-z*OK,40,C[2],C[0]);q.strokeStyle='rgba(44,20,12,.38)';q.lineWidth=.8;for(let z=6;z<42;z+=6){q.beginPath();q.arc(0,-z*OK,40,.05,PI-.05);q.stroke()}
 for(let z=0;z<=17;z+=2.4){const r=39*Math.sqrt(1-Math.pow(z/23,2));SK2.slice(q,0,-(42+z)*OK,r,C[1],'#c98a66')}q.strokeStyle='#26292e';q.lineWidth=2.6;q.beginPath();q.arc(0,-40*OK,40.4,0,PI);q.stroke();q.beginPath();q.arc(0,-6*OK,40.4,0,PI);q.stroke();
 SK2.cyl(q,0,-6,9,52,92,'#6a3a2a','#a8664a');q.fillStyle='#120c0a';SK.circ(q,0,-6-93*OK,5.6);q.fill()}
function tbChair(g,x,y,dir,k,work,c){/* a wooden seat with two long rails; the pipe or the snap case is rolled on them */
 SK.shadow(g,x+2,y+9,24,8,.28);g.fillStyle='#5a3e26';g.fillRect(x-20,y+2,40,5);for(const s of[-19,15])g.fillRect(x+s,y+2,4,12);tbMan(gPer(k,'d',0),x,y+2,0,0,c,false);g.fillStyle='#8a6a48';g.fillRect(x-23,y-8,5,20);g.fillRect(x+18,y-8,5,20);g.fillStyle='rgba(255,230,190,.25)';g.fillRect(x-23,y-8,1.4,20);g.fillRect(x+18,y-8,1.4,20);
 const r=work&&!RM?Math.sin(T*5+x)*3:0;SK.line(g,x-26,y+r*.3,x+24,y+r*.3,'#9aa2ab',2.2);const bx=x+dir*31;glassBottle(g,bx,y+r*.3,.62,work?.45:.05);if(work)tbGlow(g,bx+7,y,12,.4)}
drawLF=(f=>function(){if(FUT()||era()>2)return f();if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,220))return;const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),work=!!L,fy=cy-66,q=lv('lfq');
 /* the oil barrel on its stand and the feed pipe */
 {const x=cx+66,y=fy+2;SK.shadow(g,x+3,y+12,17,7,.3);g.fillStyle='#4a3826';g.fillRect(x-15,y+6,4,11);g.fillRect(x+11,y+6,4,11);g.fillStyle='#6a4c30';SK.rr(g,x-17,y-12,34,20,7);g.fill();g.fillStyle='rgba(255,230,190,.2)';SK.rr(g,x-14,y-10,28,4,2);g.fill();g.fillStyle='#26292e';g.fillRect(x-11,y-12,2.4,20);g.fillRect(x+8,y-12,2.4,20);SK.pipe(g,[[x-17,y+2],[cx+38,y+4]],3,'#7a828b',T)}
 vBlit(vCache('tbGH',-54,-90,112,140,tbGloryArt),cx,fy);
 for(let i=0;i<3;i++){const a=.62+i*.95,x=cx+Math.cos(a)*39,y=fy+Math.sin(a)*39-17,fl=tbFl(8+i,i),k=work?1:.6;g.fillStyle='#24120c';SK.circ(g,x,y,7.6);g.fill();g.fillStyle=`rgba(255,${200+30*k|0},120,${(.6*k+.35*fl).toFixed(2)})`;SK.circ(g,x,y,5.4);g.fill();tbGlow(g,x,y,21,.42*fl*k)}
 /* the table with the tray on it, and a rack of finished ones behind when the shop is good */
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(cx-36,cy-18,78,46);g.fillStyle='#6a4c30';SK.rr(g,cx-39,cy-23,78,46,3);g.fill();g.fillStyle='#8a6a48';SK.rr(g,cx-37,cy-21,74,40,2);g.fill();g.fillStyle='rgba(60,38,20,.35)';for(let i=1;i<5;i++)g.fillRect(cx-37,cy-21+i*8,74,.8);
 if(L)drawLadle(L);else{g.strokeStyle='rgba(60,38,20,.5)';g.lineWidth=1.2;g.setLineDash([4,3]);g.strokeRect(cx-29,cy-17,58,32);g.setLineDash([])}
 /* the finishers in their chairs; a third and fourth chair come with better finishing */
 tbChair(g,cx-70,cy+34,1,'tf0',work,'#4a5a6a');tbChair(g,cx+72,cy+34,-1,'tf1',work,'#6a5a4a');if(q>=6)tbChair(g,cx+2,cy+58,1,'tf2',work,'#56614f');
 /* the man who warms the necks at the glory hole, the bottle held in a snap case on a long rod */
 const c=work&&!RM?(T*.5)%1:.3,px=cx-34,py=fy+58,out=c>.6?(c-.6)/.4:0;SK.line(g,px+5,py-17,cx-27-out*8,fy+13+out*8,'#9aa2ab',2);if(out>0)glassBottle(g,cx-27-out*8,fy+13+out*8,.5,.6);tbMan(gPer('tfw','u',0),px,py,0,0,'#6d5548',false)})(drawLF);

/* ===== the mixing room after 1885 =====
   Without the batch tower the brick mixing room of era 0 stays (also when it stands closed later). With it: a tower where everything falls
   from the top down – bins, weigh car, rotating drum, batch wagon – with a bucket elevator from the sand skip and a drum dryer for the sand. */
const tbTW={w:72,yb:46,yt:-46,h:214};
function tbTowerArt(q){const G=tbTW,H=G.h*OK,x0=-G.w,x1=G.w,yb=G.yb,top=yb-H;SK.shadow(q,10,yb+3,G.w*1.15,20,.34);
 /* dark inside, then brick below and timber above */
 q.fillStyle='#1d1712';q.fillRect(x0,top,x1-x0,H);const gr=q.createLinearGradient(0,top,0,yb);gr.addColorStop(0,'#3a2c20');gr.addColorStop(1,'#1a1410');q.fillStyle=gr;q.fillRect(x0+4,top+2,x1-x0-8,H-4);
 q.fillStyle='rgba(0,0,0,.25)';for(let x=x0+10;x<x1;x+=9)q.fillRect(x,top,.8,H-30);
 const gb=q.createLinearGradient(0,yb-28,0,yb);gb.addColorStop(0,'#a8613f');gb.addColorStop(1,'#7e4630');q.fillStyle=gb;q.fillRect(x0,yb-28,x1-x0,28);tbCourse(q,x0,yb-28,x1-x0,28,5,.28);
 for(const x of[-52,-24]){q.fillStyle='#e0cfb4';tbArch(q,x,yb-5,7,16);q.fill();q.fillStyle='#2b3138';tbArch(q,x,yb-6,5.4,13.6);q.fill()}
 q.fillStyle='#e0cfb4';tbArch(q,40,yb,14,25);q.fill();q.fillStyle='#14100c';tbArch(q,40,yb,11.5,22);q.fill();
 /* the three bins under the roof: sand, soda ash, limestone */
 for(const[x,c,d]of[[-46,'#d8c595','#b39c68'],[0,'#f2efe6','#c9c5b8'],[46,'#cfc6b2','#a39a84']]){q.fillStyle='#4a3826';q.beginPath();q.moveTo(x-22,top+3);q.lineTo(x+22,top+3);q.lineTo(x+22,top+20);q.lineTo(x+5,top+38);q.lineTo(x-5,top+38);q.lineTo(x-22,top+20);q.closePath();q.fill();
  q.fillStyle=c;q.beginPath();q.moveTo(x-19,top+8);q.quadraticCurveTo(x,top+2,x+19,top+8);q.lineTo(x+19,top+19);q.lineTo(x+3.5,top+35);q.lineTo(x-3.5,top+35);q.lineTo(x-19,top+19);q.closePath();q.fill();
  q.fillStyle=d;for(let i=0;i<14;i++)q.fillRect(x-16+hsh(i*3+x)*32,top+8+hsh(i*7+x)*11,1.6,1.2);q.fillStyle='#26292e';q.fillRect(x-22,top+18,44,2);q.fillRect(x-6,top+36,12,4)}
 /* floor beams, the weigh car's rail, posts and braces */
 for(const y of[top+58,yb-30]){q.fillStyle='#6a4c30';q.fillRect(x0,y,x1-x0,5);q.fillStyle='rgba(255,230,190,.22)';q.fillRect(x0,y,x1-x0,1.2)}
 q.fillStyle='#8f979f';q.fillRect(x0+6,top+56.5,x1-x0-12,1.8);
 for(const x of[x0,-26,20,x1-6]){q.fillStyle='#7a5a3a';q.fillRect(x,top,6,H-28);q.fillStyle='rgba(255,230,190,.2)';q.fillRect(x,top,1.4,H-28)}
 /* the feed funnel over the drum and the drum's bearing blocks */
 q.fillStyle='#3a3f46';q.beginPath();q.moveTo(-60,top+63);q.lineTo(-32,top+63);q.lineTo(-40,top+76);q.lineTo(-52,top+76);q.closePath();q.fill();
 q.fillStyle='#2a2d33';q.fillRect(-36,yb-44,10,14);q.fillRect(24,yb-40,10,10);
 /* slate roof with a dust ventilator */
 const ry=G.yt-H;q.fillStyle='#4f5660';q.fillRect(x0-5,ry,x1-x0+10,G.yb-G.yt+4);q.fillStyle='#5d6570';q.fillRect(x0-5,ry,x1-x0+10,(G.yb-G.yt+4)/2);q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=.8;for(let y=ry+6;y<top+3;y+=6){q.beginPath();q.moveTo(x0-5,y);q.lineTo(x1+5,y);q.stroke()}
 q.fillStyle='#3a4048';q.fillRect(x0-5,ry+46,x1-x0+10,3);q.fillRect(-34,ry+39,68,11);q.fillStyle='#23272c';for(let x=-31;x<32;x+=6)q.fillRect(x,ry+40,2.6,9)}
function tbTower(g,cx,cy,t,o){const G=tbTW,H=G.h*OK,top=G.yb-H,run=o.run||0,on=run>0&&!o.closed,tt=RM?1.2:t;vBlit(vCache('tbTW',-90,-190,200,260,tbTowerArt),cx,cy);g.save();g.translate(cx,cy);
 /* weigh car: stops under each bin, then over the funnel */
 {const u=on?(tt*.16)%1:.02,st=[[-46,'#d8c595'],[0,'#f2efe6'],[46,'#cfc6b2'],[-46,'']],i=floor(u*4),q=u*4-i,a=st[i][0],b=st[(i+1)%4][0],x=q<.55?a:lerp(a,b,ease((q-.55)/.45)),fall=on&&i<3&&q<.45,n=i===3?(q<.45?3:0):i+(q>.2?1:0),y=top+50;
  if(fall){g.fillStyle=st[i][1];g.globalAlpha=.85;g.fillRect(x-2.4,top+39,4.8,y-top-42);g.globalAlpha=1}
  g.fillStyle='#17181b';SK.circ(g,x-7,y+5,2.8);g.fill();SK.circ(g,x+7,y+5,2.8);g.fill();g.fillStyle='#8a5a2a';g.fillRect(x-12,y-8,24,11);g.fillStyle='rgba(255,230,190,.3)';g.fillRect(x-12,y-8,24,1.4);
  for(let k=0;k<n&&k<3;k++){g.fillStyle=st[k][1];g.beginPath();g.ellipse(x,y-8-k*1.6,10-k*2,2.4,0,PI,TAU);g.fill()}
  if(on&&i===3&&q<.45){g.fillStyle=BATCH;g.globalAlpha=.8;g.fillRect(-48.4,y+4,4.8,22);g.globalAlpha=1}}
 /* the drum: an inclined iron barrel; the hoops and the paddle marks run round it */
 g.save();g.translate(-4,G.yb-52);g.rotate(.09);const L=66,R=15;{const gr=g.createLinearGradient(0,-R,0,R);gr.addColorStop(0,'#4d555e');gr.addColorStop(.35,'#a3abb4');gr.addColorStop(1,'#3a4048');g.fillStyle=gr;SK.rr(g,-L/2-4,-R,L+8,2*R,6);g.fill()}
 g.fillStyle='rgba(20,24,28,.45)';for(let i=0;i<6;i++){const a=((on?tt*1.9:0)+i/6*TAU)%TAU,v=-Math.cos(a);if(Math.sin(a)>0)g.fillRect(-L/2+6,v*R-.8,L-12,1.8)}
 g.fillStyle='#26292e';for(const x of[-L/2+4,0,L/2-7])g.fillRect(x,-R-1.4,3.4,2*R+2.8);g.fillStyle='#c79a3c';g.fillRect(8,-R-2.4,5,2*R+4.8);g.fillStyle='rgba(60,40,10,.6)';for(let i=0;i<8;i++){const k=((i/8+(on?tt*.5:0))%1);g.fillRect(8,-R-2.4+k*(2*R+3),5,1.2)}
 if(on){g.fillStyle=BATCH;g.beginPath();g.ellipse(L/2+5,2,3.4,8,0,0,TAU);g.fill()}g.restore();
 if(o.tapping){g.fillStyle=BATCH;g.globalAlpha=.85;g.beginPath();g.moveTo(32,G.yb-46);g.lineTo(37,G.yb-46);g.lineTo(46,G.yb-3);g.lineTo(34,G.yb-3);g.closePath();g.fill();g.globalAlpha=1;g.fillStyle=BATCH2;g.beginPath();g.ellipse(40,G.yb-2,11,3.4,0,PI,TAU);g.fill()}
 if(on)SK.parts(4,.8,23,t,(f,a)=>{g.fillStyle=`rgba(236,230,214,${.2*(1-f)*run})`;SK.circ(g,(a-.5)*58,G.yt-H+40-f*26,3+f*8);g.fill()});g.restore()}
/* the rotary sand dryer: a fire at one end of a long turning drum; wet sand in, dry sand out */
function tbDryer(on){const x=-372,y=212,tt=RM?0:T;SK.shadow(g,x+6,y+24,112,12,.32);g.fillStyle='#4a3f36';g.fillRect(x-60,y+10,14,16);g.fillRect(x+48,y+10,14,16);
 {const gr=g.createLinearGradient(0,y-18,0,y+16);gr.addColorStop(0,'#5b4a40');gr.addColorStop(.35,'#a89684');gr.addColorStop(1,'#43372f');g.fillStyle=gr;SK.rr(g,x-74,y-17,150,33,5);g.fill()}
 g.fillStyle='rgba(20,14,10,.4)';for(let i=0;i<6;i++){const a=((on?tt*1.2:0)+i/6*TAU)%TAU;if(Math.sin(a)>0)g.fillRect(x-70,y-.5-Math.cos(a)*16-.8,142,1.8)}
 g.fillStyle='#26292e';for(const k of[-56,52])g.fillRect(x+k,y-19,6,37);g.fillStyle='#8f979f';g.fillRect(x-6,y-19,5,37);
 /* the brick firebox and chimney (west), the feed hopper, the heap of dry sand (east) */
 g.save();g.translate(x-92,y);tbBlock(g,-20,-16,18,24,34,['#a8613f','#93523a','#6f3a28']);g.restore();const f=on?tbFl(8):.35;g.fillStyle='#1c100c';tbArch(g,x-93,y+23,8,14);g.fill();g.fillStyle=`rgba(255,150,60,${(.75*f).toFixed(2)})`;tbArch(g,x-93,y+23,5.6,10);g.fill();if(on)tbGlow(g,x-93,y+18,20,.4*f,'255,150,60');
 for(let z=0;z<56;z+=4)SK2.slice(g,x-100,y-30-z*OK,6.5,'#7e4630','#b5714e');g.fillStyle='#120c0a';SK.circ(g,x-100,y-30-56*OK,3.6);g.fill();if(on)SK.parts(3,.4,31,T,(q,a)=>{g.fillStyle=`rgba(110,104,98,${.28*(1-q)})`;SK.circ(g,x-100+q*14,y-66-q*34+(a-.5)*5,3+q*9);g.fill()});
 for(let i=0;i<34;i++){const a=hsh(i*1.7)*TAU,r=Math.sqrt(hsh(i*3.1));g.fillStyle=i%3?'#dcca9a':'#b9a26c';SK.circ(g,x+92+Math.cos(a)*r*17,y+16+Math.sin(a)*r*8-(1-r)*9,3.4);g.fill()}
 if(on){g.fillStyle='#e2d2a6';g.globalAlpha=.85;g.fillRect(x+76,y-3,8,14);g.globalAlpha=1}}
{const D0=drawCowpers;drawCowpers=function(){if(FUT()||!rjEra())return D0();tbDryer(rjRun()>0&&!rjClosed())}}
{const E0=SK2.elFurnace;SK2.elFurnace=function(g,x,y,t,o){if(FUT())return E0(g,x,y,t,o);tbTower(g,x,y,t,o||{})}}
{const R0=drawRJ;drawRJ=function(){if(FUT()||rjGone())return R0();if(!rjEra()){if(era()===0)return R0();const o=tbAs0;tbAs0=1;try{return R0()}finally{tbAs0=o}}
 if(!inView(-368,570,560))return;const cl=rjClosed(),run=rjRun();drawOreTrain();drawCoke();drawCowpers();
 const d=[RJX+40,RJY+tbTW.yb-2];SK.pipe(g,[[d[0],d[1]],[-200,608],[-150,640],[-112,668]],10,'#6a5238',T,{flow:RJ.tapping&&!RJ.overflow&&!cl?BATCH:null,dash:[3,3],speed:22,cap:'butt'});
 SK.pipe(g,[[-150,640],[-40,640]],8,'#6a5238',T,{flow:RJ.overflow>0&&!cl?BATCH:null,dash:[3,3],speed:22,cap:'butt'});
 tbTower(g,RJX,RJY,T,{run,tapping:RJ.tapping,closed:cl});
 /* the bucket elevator climbs from the skip to the bins under the roof */
 {const a=[POS.skip.x+8,POS.skip.y-18],b=[RJX-tbTW.w+4,RJY+tbTW.yb-tbTW.h*OK+6],mv=run>0&&S.rj.ore>0&&!cl;SK.line(g,a[0],a[1],b[0],b[1],'#3a2c20',17);SK.line(g,a[0],a[1],b[0],b[1],'#6a4c30',13);SK.line(g,a[0],a[1],b[0],b[1],'#23262b',7);
  const n=11,o=mv&&!RM?(T*.55)%1:0,an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let i=0;i<n;i++){const k=(i+o)/n;g.save();g.translate(lerp(a[0],b[0],k),lerp(a[1],b[1],k));g.rotate(an);g.fillStyle='#8f979f';g.fillRect(-4,-5,8,10);if(mv){g.fillStyle=i%3===1?'#f2efe6':'#d8c595';g.fillRect(-2.6,-3.6,5.6,7.2)}g.restore()}
  for(const k of[.3,.62]){const x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k);SK.line(g,x,y+7,x,y+34+k*50,'#5a3e26',4)}
  SK.box(g,b[0]-11,b[1]-12,24,20,'#6a4c30','rgba(0,0,0,.5)',3)}
 /* bagged batch goes down a plank way to the sale */
 {const x=-40,y0=640,y1=900,mv=RJ.overflow>0&&!cl;plankWay(g,[x,y0],[x,y1]);if(mv){const ph=RM?.3:(T*.22)%2;barrowMan('wsack',x,lerp(y0,y1,ph<1?ph:2-ph),ph<1?PI/2:-PI/2,ph<1?'#b89a6a':null)}
  for(let i=0;i<min(6,RJ.pig|0);i++)drawPig(x+24+(i%2)*14,y1-14-floor(i/2)*10,.62)}
 if(cl){g.save();const z0=ZN.rjsup,z1=ZN.rj;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(18,20,24,.42)';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.restore();g.globalAlpha=.85;SK.box(g,RJX-60,RJY-40,120,28,'rgba(16,19,26,.9)','rgba(255,255,255,.2)',8);txt(t_('NEDLAGT'),RJX,RJY-26,14,C.uidim,800);g.globalAlpha=1}
 else{const t=t_('SKIP')+' '+tf(S.rj.ore)+'/'+skipCap()+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'skip',x:POS.skip.x-w/2,y:POS.skip.y+44,w,h:15,pr:1,ax:POS.skip.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,RJ.starve>1.5?C.danger:C.ui,800,'center',3)})}}}

/* ===== the lehr in eras 1–2 =====
   The same brick tunnel as in 1885, longer and wider, with six rows of pans. In 1905 the hot half has its roof on and is fired from the side. */
SK.mould=tbBorrow(SK.mould);
const TBL={x0:-116,x1:132,y0:-62,y1:62,run:88};
{const P0=drawPit;drawPit=function(){if(!tbOn())return P0();const p=POS.pit;if(!inView(p.x,p.y,210))return;const e2=era()===2,x0=p.x+TBL.x0,x1=p.x+TBL.x1,y0=p.y+TBL.y0,y1=p.y+TBL.y1;
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),sk=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0,hotK=pour?1:st==='solid'?1-sk*.85:st==='strip'?.1:0,fire=st==='prep'?clamp(PIT.t/max(.01,PIT.dur),0,1):1;
 const tr=st==='solid'?ease(clamp(sk,0,1))*TBL.run:st==='strip'?TBL.run:0,take=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 SK.shadow(g,p.x+12,p.y+10,(x1-x0)*.54,(y1-y0)*.68,.3);g.fillStyle='#6e675c';SK.rr(g,x0-8,y0-14,x1-x0+16,y1-y0+28,5);g.fill();
 const fl=g.createLinearGradient(x0,0,x1,0);fl.addColorStop(0,'rgba(132,52,20,.96)');fl.addColorStop(.38,'#42291f');fl.addColorStop(1,'#2a2622');g.fillStyle=fl;g.fillRect(x0,y0,x1-x0,y1-y0);
 g.strokeStyle='rgba(150,150,150,.32)';g.lineWidth=1.1;for(let r=0;r<6;r++)for(const d of[-5,5]){const y=p.y-47.5+r*19+d;g.beginPath();g.moveTo(x0+28,y);g.lineTo(x1,y);g.stroke()}
 /* two fireboxes at the hot end, each with its stack */
 g.fillStyle='#7e4630';g.fillRect(x0-6,y0-6,34,y1-y0+12);tbCourse(g,x0-6,y0-6,34,y1-y0+12,6,.25);for(const s of[-1,1]){const y=p.y+s*30,fk=RM?1:.75+.25*Math.sin(T*7+s);g.fillStyle='#1c1410';g.fillRect(x0+2,y-12,20,24);g.fillStyle=`rgba(255,${150+60*fire|0},60,${(.35+.55*fire)*fk})`;g.fillRect(x0+4,y-10,16,20);tbGlow(g,x0+14,y,34,.35*fire*fk,'255,150,60')}
 for(let i=0;i<12&&i<slotsMax();i++){const cx=p.x-68+(i%4)*30,ln=floor(i/4);for(const s of[0,1]){const cy=p.y-47.5+(ln*2+s)*19;
  if(i<n){const x=cx+tr;if(take>0){lehrPan(g,x,cy,11,0,0);g.globalAlpha=1-take;lehrPan(g,x,cy-take*10,11,1,hotK*.5);g.globalAlpha=1}else lehrPan(g,x,cy,11,pour?min(1,f*1.4):st==='idle'||st==='prep'?0:1,hotK*.9)}
  else if(i<n+S.kok.slots)lehrPan(g,cx,cy,11,0,0);
  else{g.strokeStyle='rgba(244,241,234,.16)';g.setLineDash([3,3]);g.lineWidth=1;g.strokeRect(cx-11,cy-8,22,16);g.setLineDash([])}}}
 /* walls, tie bars; the hot part is roofed in 1905 except for a strip where the pans can be seen */
 for(const yy of[y0-6,y1-2]){g.fillStyle='#8a4b34';g.fillRect(x0,yy,x1-x0,8);g.fillStyle='rgba(50,24,16,.35)';for(let x=x0;x<x1;x+=9)g.fillRect(x,yy,.8,8);g.fillStyle='#a8613f';g.fillRect(x0,yy,x1-x0,2)}
 for(let x=x0+48;x<x1-8;x+=40){g.fillStyle='#2c2f35';g.fillRect(x,y0-6,3,y1-y0+12)}
 if(e2){for(const x of[x1-52,x1-22]){const gr=g.createLinearGradient(x,0,x+17,0);gr.addColorStop(0,'#6f3a28');gr.addColorStop(.5,'#b06a48');gr.addColorStop(1,'#7e4630');g.fillStyle=gr;g.fillRect(x,y0-8,17,y1-y0+16);tbCourse(g,x,y0-8,17,y1-y0+16,6,.22)}
  for(let i=0;i<3;i++){const x=x0+52+i*40;g.fillStyle='#3a3f46';g.fillRect(x-4,y1+4,8,9);g.fillStyle=`rgba(255,170,80,${(.7*fire*tbFl(9,i)).toFixed(2)})`;g.fillRect(x-2,y1+3,4,4)}SK.pipe(g,[[x0+30,y1+14],[x0+140,y1+14]],3,'#7a828b',T)}
 for(const yy of[y0-20,y1-26]){for(let z=0;z<34;z+=4)SK2.slice(g,x0+3,yy-z*OK+4,6.5,'#6a3a2a','#a8664a');g.fillStyle='#120c0a';SK.circ(g,x0+3,yy-34*OK+5,4);g.fill()}
 if(pour&&PIT.L){const L=PIT.L;SK.parts(8,1.1,3,T,(ff,a)=>{const tx=p.x-68+floor(a*3.99)*30,ty=p.y-28;glassBottle(g,lerp(L.x,tx,ff),lerp(L.y,ty,ff)-Math.sin(ff*PI)*12,.4,.55)})}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y1+24,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y1+32,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,y1+32,60*k,4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y1+24,11,C.danger,800,'center',3)}}

/* ===== smoke in the early eras: from the chimneys, thin black coal smoke – no rust-coloured fume ===== */
{const P0=plume;plume=function(x,y,col,amt,h,n,life,wind){if(FUT()||era()>4)return P0(x,y,col,amt,h,n,life,wind);const e=era();
 if(e<3&&x===RJX&&y===RJY-250)return;/* the mixing room makes no smoke */
 if(e<3&&x===-640&&y===120)return;if(e<3&&x===POS.pit.x&&y===POS.pit.y-30)return P0(x-112,y-70,SMK.grey,amt*.35,160,n,life,wind);
 if(e===0&&x===F.x&&y===F.y-90)return P0(x,y,SMK.black,amt*.6,h,n,life,wind);
 if(tbOn()&&x===F.x&&y===F.y-90)return P0(F.x+(e===1?88:62),F.y-(e===1?262:256),e===1?SMK.black:SMK.grey,amt*.6,h*.62,n,life,wind);
 return P0(x,y,col,amt,h,n,life,wind)}}

/* ===== words: furnace hall, mixing room, finishing shop and lehr (all eras unless a later file says otherwise) ===== */
Object.assign(EN,{'LD-KONVERTER':'MACHINE TANK','LD-konverter':'Machine tank furnace','fase§LD-konverter':'Machine tank','kart§LD':'MACHINE TANK',
 'EL-RÅJERNSOVN':'BATCH TOWER','Elektrisk råjernsovn':'Batch tower','El-råjernsovn':'Batch tower','fase§El-råjernsovn':'Batch tower','kart§EL-RÅJERN':'BATCH TOWER',
 'Rent oksygen gjennom en lanse ovenfra. Mye råjern, litt skrap.':'A bigger tank feeds a turning pot, and a machine with arms sucks up the glass and blows the bottles by itself.',
 'Tre Søderberg-elektroder og lukket topp. Koksen er bare reduksjonsmiddel – energien er strøm.':'Sand, soda ash and limestone fall from bins into a weigh car and then into a turning drum. No more shovels: better mixed batch, and more of it.',
 'Ny råjernsovn: {0}!':'New in the mixing room: {0}!','Råjernsverk':'Mixing room','Ingen ekstern energi – oksidasjonen gir varmen':'A machine shapes the glass now','Større chargeringsbånd':'Bigger bucket elevator','Større bånd':'Bigger elevator','CHARGERER':'FILLING','Raffinerer … <span>{0} °C</span>':'Fining: the bubbles rise out … <span>{0} °C</span>','chargeringen':'the cullet place','Klar – full charge til ovnen':'Ready – plenty of cullet for the furnace',
 'Omleggingen: Råjernsverket legges ned – nå blir det skrap og lysbue':'The mixing room closes: from now on the batch comes ready mixed from the new batch plant','Råjernsverket ble lagt ned ved omleggingen. Stålet lages nå av skrap.':'The old mixing room is closed. The batch now comes ready mixed from the batch plant.',
 '{0} er revet · +{1} t skrap til skrapplassen':'{0} taken down · +{1} t of cullet to the cullet yard','+{0} t skrap':'+{0} t cullet','Mens ovnen smelter/blåser, trenger den mer enn anlegget klarer, så den går saktere. Snittet er lavere fordi ovnen også lader og tapper. Oppgrader anlegget til minst {0} t/min.':'While the furnace melts it needs more than this can deliver, so it melts slower. The average is lower because the furnace is also filled and emptied. Upgrade to at least {0} t/min.','Anlegget holder følge med ovnen. Snittet er lavere enn kapasiteten fordi ovnen også lader og tapper.':'This keeps up with the furnace. The average is lower than the capacity because the furnace is also filled and emptied.','{0} masseljern solgt · +{1}':'{0} sacks of washed sand sold · +{1}','{0} masseljern ligger klare for salg ved malmtoget':'{0} sacks of washed sand are ready for sale at the sand siding','{0} masseljern ligger igjen for salg.':'{0} sacks of washed sand are left for sale.',
 'malmtoget':'the sand siding','Råjernet går til salg (bryter)':'Washed sand goes to sale (switch)','Bryter: råjern til salg':'Switch: washed sand to sale','venter på råjern':'waiting for batch','Flaskehals: torpedovogner':'Bottleneck: the batch wagons',
 'Øseovn':'Finishing shop','øseovn':'finishing shop','Flaskehals: øseovn':'Bottleneck: the finishing shop','I øseovnen':'In the finishing shop','i øseovnen':'in the finishing shop','Kjører til øseovnen':'On the way to the finishing shop',
 'Bedre metallurgi':'Smoother lips','Raskere behandling':'Faster finishing','Ny øsekran':'Quicker carriers','øsekran':'carriers','Flaskehals: øsekranen':'Bottleneck: the carriers','øser':'trays','øsevogn':'tray cart','Øsevogna kommer':'The tray cart is on its way',
 'Kjører til øsestolen':'On the way to the tray stand','på øsestolen':'on the tray stand','på øsevogna':'on the tray cart','Henter tom øse':'Fetching an empty tray','Kjører tom øse til tappen':'Empty tray to the bottle shop','Under tappen – fylles':'At the furnace – filling','Under tappen – klar':'At the furnace – ready','Under tappen':'At the furnace',
 'Flaskehals: øse ({0})':'Bottleneck: tray ({0})','Flaskehals: øse':'Bottleneck: trays','Venter på tom øse':'Waiting for an empty tray','Flaskehals: venter på øse':'Bottleneck: waiting for a tray','Ingen tom øse under tappen':'No empty tray at the furnace','Trenger en tom øse under tappen':'An empty tray is needed at the furnace',
 'Støpeøse':'Bottle tray','blokkstøping':'the lehr','Bryteren står på Blokk':'The switch is set to Lehr','Kranen kjører selv igjen':'The carriers work by themselves again','venter på kranen':'waiting for the carriers',
 'Flaskehals: skrap til ovnen':'Bottleneck: cullet to the furnace','Venter på skrap':'Waiting for cullet','Ovnen mangler skrap':'The furnace is out of cullet','Hent skrap fra <span>skraphaugen</span>':'Fetch cullet from the <span>cullet heap</span>','Skrapkranen henter skrap selv.':'The cullet wheelers now fetch cullet by themselves.','Malmkranen henter malm selv.':'The sand wheelers now fetch sand by themselves.','skrapkran':'cullet wheelers','malmkran':'sand wheelers','Chargering full':'Cullet full','Chargeringen er full':'The cullet place is full','Chargerer':'Filling','chargerer':'filling','Klar for neste charge':'Ready for the next melt',
 'Raskere raffinering':'Faster fining','raffinerer':'fining','Raffinerer':'Fining','Kalk og dolo':'Limestone bins','Kalk / dolo':'Limestone','Tapper ovnen for deg':'Gathers the glass for you',
 'Selg støpeblokkene på <span>lastebilen</span>':'Sell the bottles at the <span>truck</span>','Sett kokillene på <span>bunnplata</span>':'Put the pans in the <span>lehr</span>','Bær varme kokiller til <span>kokillelageret</span>':'Carry hot pans to the <span>pan rack</span>','Hent {0} fra kokillelageret':'Fetch {0} from the pan rack','kokillelageret':'the pan rack','kokiller':'pans','varme kokiller':'hot pans','Kokiller {0}/{1}':'Pans {0}/{1}',
 'SLAGG':'SKIMMINGS','Slagg':'Skimmings','slagg':'skimmings','Slagg {0}/{1}':'Skimmings {0}/{1}','Slagg (pukk)':'Skimmings (rough cullet)','Større slaggpotte':'Bigger skimmings tub','Slaggbil':'Skimmings cart','slaggplassen':'the skimmings heap','slaggpotta':'the skimmings tub','Slaggpotte {0}/{1}':'Skimmings tub {0}/{1}',
 'Slaggpotta er full – ovnen står!':'The skimmings tub is full – the furnace has stopped!','Slaggpotta er full! {0} først':'The skimmings tub is full! {0} first','Slaggpotta er full – bær slagg til slaggplassen':'The skimmings tub is full – carry it to the skimmings heap','Hent {0} fra slaggpotta':'Fetch {0} from the skimmings tub'});
{const set=(gr,k,...v)=>{const o=IX[gr]&&IX[gr][k];if(!o)return;if(v.length>1){o[2]=v[0];o[3]=v[1]}else o[1]=v[0]};
 set('up','ladle','One more bottle tray. While one tray is at the lehr, the next can fill at the furnace.');
 set('up','slagcap','A bigger tub for the skimmings: scum and broken glass raked off the furnace. A full tub stops the furnace. A bigger tub also earns a little more.');
 set('up','slaggbil','A man with a cart empties the full tub at the skimmings heap by himself. The skimmings are sold as rough cullet.');
 set('up','kalk','Limestone makes the glass hard and keeps water from eating it. The furnace can’t melt faster than the limestone arrives.');
 set('up','lfq','Better finishers with better lip tools: a cork fits better and every bottle sells for more.');
 set('up','lft','One more glory hole and quicker men: each tray spends less time in the finishing shop.');
 set('up','osekran','Quicker carriers take the trays from the finishing shop to the lehr and bring the empty ones back.');
 set('up','furnace','A bigger furnace: more glass per melt. It also needs more cullet, batch and supplies.');
 set('zone','rjsup','Supplies for the mixing room: the soda ash store and the sand. The mixing room can’t mix faster than its supplies.');
 set('zone','lf','The finishing shop: the mouth of every bottle is heated again in a glory hole, and a finisher in his chair shapes the lip with a tool.');
 set('hire','ovn','Furnace hands empty the skimmings tub at the skimmings heap.');
 set('kind','slag','Skimmings: scum and broken glass raked off the furnace. Good enough to be sold as rough cullet.');
 set('ring','slagp','Skimmings heap','Empty the skimmings tub here. The skimmings are sold as rough cullet.');
 set('ring','pot','Skimmings tub','Fills up while the furnace melts. A full tub stops the furnace!');
 set('rje','0','The mixing room: sand, soda ash and limestone are weighed, spread on the floor and turned with shovels until the batch is even.');
 set('rje','1','The batch tower: a bucket elevator lifts the sand to bins under the roof. A weigh car takes the right weight from each bin and tips it into a turning drum, and the mixed batch drops straight into the wagons.');
 set('drop','box','Cullet barrows: broken glass stands ready in barrows and is wheeled to the dog-house, the opening where the tank is fed.');
 set('drop','conv','Cullet box: broken glass for the furnace. It is shovelled in together with the batch.');
 {const m=IX.misc;if(m.closed)m.closed[3]='The old mixing room is closed. The batch now comes ready mixed from the batch plant.';if(m.mb)m.mb[3]='Out of use: cold, no smoke or light. It costs a little upkeep every minute. Take it down to free the plot and get some cullet back.';if(m.dem){m.dem[2]='Take down';m.dem[3]='Pay to take down the old furnace: the plot is free, the upkeep stops and some cullet goes to the cullet yard.'}}
 set('era','1','The regenerative tank furnace: the glass melts in one long brick tank instead of in pots, so the furnace never has to stop to be filled. It burns gas made from coal. The flame changes side every 20 to 30 minutes, and the brick chambers on each side give the heat back to the air.');
 set('era','2','The machine tank furnace: glass runs from the tank into a shallow pot that turns slowly. The arms of the bottle machine dip into it one after the other, suck up glass, cut it off and blow the bottle.')}

/* words that are only true in 1895 (1) and 1905 (2) */
for(const e of[1,2]){const E=ERATXT[e]||(ERATXT[e]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};const X=(gr,o)=>{E.ix[gr]=Object.assign(E.ix[gr]||{},o)};
 Object.assign(E.en,{'Torpedovogner':'Batch wagons','Større torpedovogn':'Bigger batch wagon','Ekstra torpedovogn':'Extra batch wagon','Torpedovogna kommer':'The batch wagon is on its way','Venter på torpedovogn':'Waiting for a batch wagon',
  'Skrapkassa er full (litt kjøleskrap)':'Cullet place full','Flere chargeringskasser':'More cullet barrows','Flere kasser':'More barrows','KASSER':'BARROWS','kasser':'barrows','chargeringskassene':'the cullet barrows','+{0} % kasse':'+{0}% cullet',
  'Venter på <span>råjern</span> fra masovnen ({0} t klart)':'Waiting for <span>batch</span> from the mixing room ({0} t ready)','Ovnen smelter … <span>{0} °C</span>':'The tank is melting … <span>{0} °C</span>','Konverteren tippes: skrap og <span>råjern</span> chargeres':'The tank is fed: <span>batch</span> and cullet are shovelled in','Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The batch melts in the tank … <span>{0} °C</span>','blåser {0} %':'melting {0}%'});
 X('up',{kran:['Wheelers: men with barrows who take cullet from the heap to the furnace by themselves. Each level is a bigger load and a quicker man.'],charge:['More room for cullet at the furnace, so there is always some ready to go in.'],torp:['Wagons on rails take the batch from the mixing room to the furnace hall. A bigger wagon takes more per trip and runs a little faster.'],torpn:['One more batch wagon, so one can fill while another empties at the furnace hall.'],
  power:[e===1?'Better gas burners: a hotter flame over the glass, so the batch melts faster.':'More gas and a hotter flame over the glass, so the batch melts faster.'],operator:[e===1?'A foreman at the furnace. He starts the gathering as soon as a melt is ready, so you don’t have to walk there.':'A machine man. He starts the bottle machine as soon as a melt is ready, so you don’t have to walk there.'],koks:['Soda ash makes the sand melt at a much lower heat. It is brought in, stored and mixed into the batch.']});
 X('zone',{sup:[e===1?'Supplies for the tank furnace: gas from the producer house and limestone for the batch.':'Supplies for the tank furnace: more gas producers and limestone for the batch. The furnace never melts faster than the weakest supply.'],
  ovn:[e===1?'The furnace hall: batch and cullet go in at one end of the tank, clear glass is gathered at the other end. A press-and-blow machine and its men make the bottles.':'The furnace hall: the tank melts the glass, the turning pot brings it to the bottle machine, and the machine makes the bottles.'],
  blokk:['The lehr: a long brick tunnel, hot at one end and cool at the other. The bottles go slowly through it on iron pans, so they do not crack.']});
 X('ring',{tap:[e===1?'GATHER':'START',e===1?'Stand here when the glass is ready: the men gather it from the tank and the machine presses and blows the bottles.':'Stand here when the glass is ready: the bottle machine starts and fills the tray.']});
 X('kind',{ingot:[e===1?'Bottles: pressed and blown in iron moulds on a machine worked by men, then cooled slowly in the lehr.':'Bottles: made by the machine and cooled slowly in the lehr. The knife that cuts the glass leaves a round mark in the bottom.']});
 X('misc',{torp:['Batch wagon','A tipping wagon on rails that takes the batch from the mixing room to the furnace hall.'],hmL:['Batch chute','The wagons tip here. The batch is shovelled into the dog-house, the opening at the end of the tank.'],ladle:['Bottle tray','A wooden tray for the hot bottles. The carriers take it to the finishing shop and the lehr.']});
 X('drop',{conv:['Cullet box: broken glass for the furnace. It is shovelled into the dog-house together with the batch.']})}
Object.assign(ERATXT[2].en,{'Kraftigere O₂-lanse':'Hotter gas flame','Oksygenanlegg':'Gas producers','oksygen':'gas','O₂':'gas','+{0} % O₂':'+{0}% gas','Oksygen':'Gas',
 'TAPP':'START','Gå på <span>TAPP</span> for å tappe ovnen':'Step on <span>START</span> to run the bottle machine','Klar for tapping! Gå på TAPP':'Glass is ready! Step on START','Tapper stål i øsa!':'The machine fills the tray!','Tapper':'Machine man','Raskere tapping':'Faster bottle machine','v§Tapper':'Making bottles','tapper':'making bottles','Tapper snart':'Bottles soon','tapper snart':'bottles soon','Tapper ovnen for deg':'Starts the machine for you'});
Object.assign(ERATXT[2].ix.up,{o2:['Gas producers turn coal into gas for the flame. The furnace can’t melt faster than the gas arrives.']});
Object.assign(ERATXT[1].en,{'Tapper':'Foreman','Sterkere brennere':'Better gas burners'});
Object.assign(EN,{'Mangler {0}anlegg':'No {0} yet','KOKER':'FOAMING','v§TAPPER':'GATHERING','TAPPER':'FOREMAN'});
Object.assign(ERATXT[2].en,{'Større konverter':'Bigger tank','v§TAPPER':'MAKING BOTTLES','TAPPER':'MACHINE MAN','Klar – gå på TAPP':'Ready – step on START','Ovnen er klar – gå på TAPP':'The glass is ready – step on START'});

/* ===== upgrade pictures in the hand and early machine eras: trays, men with barrows and lips instead of ladles, cranes and alloys ===== */
{const I0=icon;icon=function(d,x,y){const id=d.u&&!d.u.person&&d.kind==='up'?d.u.id:'';if(FUT()||era()>2||!/^(ladle|osekran|kran|lfq|lft|o2)$/.test(id))return I0(d,x,y);const c=ctx;c.save();c.translate(x,y);
 const tray=(w,h)=>{c.fillStyle='#6a4c30';c.fillRect(-w/2,-h/2,w,h);c.fillStyle='#a27c52';c.fillRect(-w/2+1.4,-h/2+1.4,w-2.8,h-2.8)};
 if(id==='ladle'){tray(26,17);for(let i=0;i<3;i++)glassBottle(c,-1,-5+i*5,.34,0)}
 else if(id==='osekran'){c.fillStyle='#5a3e26';c.fillRect(-15,-5,30,2);c.fillRect(-15,3,30,2);tray(18,14);glassBottle(c,-1,-2.6,.32,0);glassBottle(c,-1,2.8,.32,0)}
 else if(id==='kran'){SK.line(c,2,4,13,-3,'#6a4c30',2.4);c.fillStyle='#8a6a48';c.beginPath();c.moveTo(-12,-5);c.lineTo(5,-5);c.lineTo(2,5);c.lineTo(-7,5);c.closePath();c.fill();c.fillStyle='#5fa58c';for(let i=0;i<4;i++)c.fillRect(-9+i*3.4,-8+(i%2)*1.5,3,3);c.fillStyle='#26292e';SK.circ(c,-8,7,3.6);c.fill();c.fillStyle='#9aa2ab';SK.circ(c,-8,7,1.4);c.fill()}
 else if(id==='o2'){c.fillStyle='#4a5058';SK.rr(c,-7,-7,14,17,2);c.fill();c.fillStyle='#7d858e';c.fillRect(-7,-7,4,17);c.fillStyle='#2c3036';c.fillRect(-4,-11,8,5);c.fillStyle='#ff9a3c';c.fillRect(-3,4,6,5)}
 else{glassBottle(c,-3,0,.8,0);const gr=c.createRadialGradient(10,0,0,10,0,8);gr.addColorStop(0,id==='lft'?'rgba(255,150,40,.95)':'rgba(255,210,120,.8)');gr.addColorStop(1,'rgba(255,150,40,0)');c.fillStyle=gr;SK.circ(c,10,0,8);c.fill();if(id==='lfq'){SK.line(c,13,-6,8,-1.6,'#7d858e',1.8);SK.line(c,13,6,8,1.6,'#7d858e',1.8)}}
 c.restore()}}
