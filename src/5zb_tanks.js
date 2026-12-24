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

/* ===== small parts ===== (bricks, arches, roofs, planks: the gk… tools in 5z_glass.js) */
/* the chequer brick inside a regenerator, seen through an arch; w = half its width */
function tbCheck(q,x,yb,w,h,k){gkArch(q,x,yb,w*2,h,-1,{e:2.6,col:'#c08a68'});q.save();q.beginPath();q.moveTo(x-w,yb);q.lineTo(x-w,yb-h+w);q.arc(x,yb-h+w,w,PI,TAU);q.lineTo(x+w,yb);q.closePath();q.clip();for(let j=0,y=yb-h;y<yb;y+=4,j++)for(let i=0,X=x-w+(j%2?0:4);X<x+w;X+=8,i++){q.fillStyle=k<0?'#5a4e47':gkV(q,y,y+3.2,'#c4693a','#6e3020');q.fillRect(X,y,4.6,3)}q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x-w,yb-h,2.4,h);q.restore()}
/* an iron buckstay: a post against the wall */
const tbStay=(q,x,y0,y1)=>{q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+2,y0+1,2.4,y1-y0);q.fillStyle=gkH(q,x-2.4,x+2.4,'#8b9199','#4a4f56','#24272b');q.fillRect(x-2.4,y0,4.8,y1-y0);q.fillStyle='#24272b';q.fillRect(x-3.6,y0-1.6,7.2,2.6)};
const tbFl=(k,s)=>RM?1:.8+.2*Math.sin(T*k+(s||0));
/* a glow from the sprite store (light added on what is there) */
const tbGC={};const tbGlow=(g,x,y,r,a,c)=>{if(!(a>.01))return;c=c||'255,190,95';const h=tbGC[c]||(tbGC[c]='#'+c.split(',').map(v=>(+v).toString(16).padStart(2,'0')).join('')),o=g.globalCompositeOperation,ga=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=ga*min(1,a*.8);g.drawImage(glowSpr(h),x-r,y-r,2*r,2*r);g.globalCompositeOperation=o;g.globalAlpha=ga};
/* which side the flame comes from: it changes over now and then (really every 20–30 minutes); k = 0 while the valve swings */
function tbFlame(t){if(RM)return{d:1,k:1};const P=9,u=t/P,f=u-floor(u);return{d:floor(u)%2?-1:1,k:clamp(min(f,1-f)*9,0,1)}}
/* a soft gas flame, baked once pointing down from (0,0), 100 long */
function tbFlameSpr(g,x,y,w,len,d,sw){const c=lkCache('gkflame',64,112,32,6,q=>{for(const[W,L,a,b]of[[25,100,'rgba(255,140,44,.5)','rgba(255,120,30,0)'],[17,88,'rgba(255,196,90,.72)','rgba(255,150,50,0)'],[9,70,'rgba(255,250,222,.98)','rgba(255,214,120,0)']]){q.fillStyle=gkV(q,0,L,a,a,b);q.beginPath();q.moveTo(-W*.3,-3);q.bezierCurveTo(-W*1.15,L*.35,-W*.9,L*.75,0,L);q.bezierCurveTo(W*.9,L*.75,W*1.15,L*.35,W*.3,-3);q.closePath();q.fill()}});g.save();g.translate(x,y);g.transform(1,0,sw||0,d,0,0);g.drawImage(c.e,-32*w,-6*len/100,64*w,112*len/100);g.restore()}
/* the glass bath and the batch floating on it, inside a cut-away crown. The batch goes in at (west) x0; o.k = heat, o.s = unmelted share */
function tbBath(g,x0,y0,x1,y1,o){const k=Math.round(o.k*5)/5,w=x1-x0,h=y1-y0;gkB('bath'+w+'x'+h+k,x0,y0,[1,1,w+1,h+1],q=>{q.fillStyle=gkH(q,0,w,mix('#6e2a10','#e06a18',k),mix('#a34a18','#ffa634',k),mix('#b85a1c','#ffd77a',k));q.fillRect(0,0,w,h);q.fillStyle=gkV(q,0,h*.4,'rgba(70,18,4,.5)','rgba(70,18,4,0)');q.fillRect(0,0,w,h*.4);q.fillStyle=gkV(q,h*.6,h,'rgba(255,246,196,0)','rgba(255,246,196,.4)');q.fillRect(0,h*.6,w,h*.4)},g);
 g.fillStyle='rgba(255,250,215,.3)';for(let i=0;i<6;i++){const ph=(hsh(i*5.3)+(RM?0:T*.02))%1,x=lerp(x0+14,x1-10,ph),y=lerp(y0+5,y1-5,hsh(i*2.9));g.beginPath();g.ellipse(x,y,10,1.2,0,0,TAU);g.fill()}
 const n=Math.round(20*clamp(o.s,0,1));for(let i=0;i<n;i++){const ph=(hsh(i*3.7)+(RM?0:T*.022))%1,q=1-ph,x=x0+6+ph*w*.62,y=lerp(y0+5,y1-4,hsh(i*7.1)),a=(3+6*q)*(.7+.6*hsh(i)),b=(2+3*q)*(.7+.6*hsh(i))*.7;g.globalAlpha=.4+.6*q;g.fillStyle='#a8501c';g.beginPath();g.ellipse(x+.6,y+1.4,a,b,0,0,TAU);g.fill();g.fillStyle=`rgb(${mix3(q)})`;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(x-a*.25,y-b*.35,a*.45,b*.35,0,0,TAU);g.fill()}g.globalAlpha=1}
const mix3=q=>`${Math.round(lerp(255,226,q))},${Math.round(lerp(196,214,q))},${Math.round(lerp(120,190,q))}`;
/* the toothed edge of a hole cut in the crown: [x0,y0,x1,y1] */
function tbCutEdge(q,cut,B,cold){const[a,b,c,d]=cut,hole=m=>{q.beginPath();q.moveTo(a-m,b-m);for(let x=a,k=0;x<c;x+=12,k++){q.lineTo(x,b-m-(k%2?3:0));q.lineTo(min(c,x+12),b-m-(k%2?3:0))}for(let y=b,k=0;y<d;y+=10,k++){q.lineTo(c+m+(k%2?4:0),y);q.lineTo(c+m+(k%2?4:0),min(d,y+10))}for(let x=c,k=0;x>a;x-=12,k++){q.lineTo(x,d+m+(k%2?3:0));q.lineTo(max(a,x-12),d+m+(k%2?3:0))}for(let y=d,k=0;y>b;y-=10,k++){q.lineTo(a-m-(k%2?4:0),y);q.lineTo(a-m-(k%2?4:0),max(b,y-10))}q.closePath()};
 if(!cold)gkWarm(q,(a+c)/2,(b+d)/2,(c-a)*.95,.5);q.fillStyle=lkL(B,.34);hole(6);q.fill();q.strokeStyle='rgba(46,20,12,.4)';q.lineWidth=.8;for(let x=a-4;x<c+8;x+=7){q.beginPath();q.moveTo(x,b-9);q.lineTo(x,b);q.moveTo(x,d);q.lineTo(x,d+9);q.stroke()}q.fillStyle=lkL(B,-.5);hole(1.6);q.fill();
 if(cold){q.fillStyle='#231f1c';q.fillRect(a,b,c-a,d-b);q.fillStyle=gkV(q,b+18,d,'#33443d','#6f9c8b');q.fillRect(a+3,b+18,c-a-6,d-b-20);q.fillStyle='rgba(220,245,235,.28)';for(let i=0;i<7;i++)q.fillRect(a+8+hsh(i*3)*(c-a-28),b+24+hsh(i)*(d-b-34),13,1.2)}}
/* a dog-house: an open brick box outside the west wall, batch in it, where the batch and the cullet are shovelled in */
function tbDogArt(q,x,y,w,d,B,cold){gkBlock(q,x,y,w,d,18,{col:B,top:'#2a1610'});q.fillStyle=lkL(B,.2);q.fillRect(x,y-18*OK,w,2.6);q.fillRect(x,y-18*OK,2.8,d);q.fillStyle=lkL(B,-.05);q.fillRect(x,y+d-18*OK-2.6,w,2.8);if(!cold)gkHeap(q,x+w*.5,y+d*.62-18*OK,w*.36,d*.22,16,BATCH,4,40)}

/* ===== era 1: the regenerative tank furnace =====
   Long axis west–east inside the engine's furnace block (x 688–914, y 416–786): the dog-house (filling hole) at the west end, the tank with
   three ports on each long side, a chamber of chequer brick north and south of it, the rounded working end to the east. The crown is cut
   away so the glass, the floating batch and the flame can be seen. All coordinates are relative to the furnace's middle. */
/* soot and batch dust on the brick furnaces, from the engine's dirt layer (5k): boxes [x,y,w,h] in the drawing's own coordinates,
   with the openings (holes [x0,y0,x1,y1]) cut out so glass, flames and arches stay clear */
function glDirt(k,boxes,holes){if(!DIRT_W||!DIRT_ON||!DB.on||FUT())return;const g=ctx;for(let i=0;i<boxes.length;i++){const[x,y,w,h]=boxes[i];g.save();g.beginPath();g.rect(x,y,w,h);
 for(const[a,b,c,d]of holes||[]){const x0=max(a,x),y0=max(b,y),x1=min(c,x+w),y1=min(d,y+h);if(x1>x0&&y1>y0)g.rect(x0,y0,x1-x0,y1-y0)}g.clip('evenodd');
 try{dbObj(g,x,y,w,h,0,dbCl('gl'+k+i,'#8a4b34'),'b',{up:1})}catch(e){}g.restore()}}
const TB1={x0:-104,x1:44,y0:-62,y1:58,h:44,rise:26,port:[-74,-34,6],cut:[-88,-50,30,20],wx:54,wy:32,wr:54,wk:.5,wh:62};
function tbTank1Art(q,cold){const G=TB1,B=cold?GKC.cold:GKC.brick,H=G.h*OK,cw=G.x1-G.x0,x0=G.x0,yT=G.y0-H,yB=G.y1-H;
 q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-112,-122,176,304,8);q.fill();lkBox(q,-108,-70,158,136,4,cold?'#7d746a':GKC.stone,{r:3});
 /* the chimney behind the north chamber, with the flue to it */
 if(!cold){gkBlock(q,34,-150,44,22,18,{col:GKC.brick2});upQ(q,88,()=>gkStack(q,88,-128,20,12,206,GKC.brick2,{hoops:[60,120,170],lit:1}))}
 /* north regenerator and its three ports down to the tank */
 const cham=(y,h)=>{gkBlock(q,-92,y,126,56,h,{col:B});q.fillStyle=lkL(B,.16);q.fillRect(-94,y+56-h*OK-1.4,130,3.2);q.strokeStyle='rgba(38,41,46,.95)';q.lineWidth=2.4;for(const x of[-88,-52,-12,30]){q.beginPath();q.moveTo(x,y-h*OK);q.lineTo(x,y+56-h*OK);q.stroke();tbStay(q,x,y+56-h*OK,y+56)}};
 cham(-176,62);for(const x of G.port){lkBox(q,x-11,-122,22,44,30,lkL(B,-.06),{r:1});gkBrick(q,x-11,-122-30*OK,22,44,5,.8)}
 /* the crown: a barrel vault along the tank, brick rings from end to end, light on its back */
 const cyl=()=>{q.beginPath();q.rect(x0,yT-2,cw+8,yB-yT+2)};q.fillStyle=gkV(q,yT-2,yB,lkL(B,-.34),lkL(B,.02),lkL(B,.34),lkL(B,.12),lkL(B,-.16));cyl();q.fill();q.save();cyl();q.clip();
 {const row=[];for(let i=0;i<=17;i++){const th=i/17*PI;row.push((yT+yB)/2+(yB-yT)/2*Math.cos(th))}for(let i=0;i<17;i++){const y=row[i+1],h=row[i]-y;for(let j=-1,X=x0+(i%2?0:7);X<x0+cw+10;X+=14,j++){const v=hsh(j*3.1+i*7.7);if(v>.66||v<.24){q.fillStyle=v>.5?'rgba(255,214,172,.17)':'rgba(46,16,8,.2)';q.fillRect(X,y,13,h-.8)}q.fillStyle='rgba(46,20,12,.32)';q.fillRect(X-.4,y,.8,h)}q.fillStyle='rgba(46,20,12,.36)';q.fillRect(x0,y-.4,cw+10,.8)}}
 q.fillStyle=gkH(q,x0,G.x1+8,'rgba(255,238,212,.18)','rgba(255,238,212,0)','rgba(20,8,4,.35)');q.fillRect(x0,yT-2,cw+8,yB-yT+2);q.restore();
 /* front wall with peep holes */
 q.fillStyle=gkH(q,x0,G.x1+8,lkL(B,.06),lkL(B,-.1),lkL(B,-.36));q.fillRect(x0,yB,cw+8,H);gkBrick(q,x0,yB,cw+8,H,4.4);q.fillStyle='rgba(255,226,196,.4)';q.fillRect(x0,yB-.8,cw+8,1.6);
 tbCutEdge(q,G.cut,B,cold);for(const x of[-54,-14]){if(!cold)gkWarm(q,x,yB+13,14,.6);gkArch(q,x,yB+18,7,9,cold?-1:.7,{e:1.8})}
 for(const x of[-98,-76,-34,6]){q.strokeStyle='rgba(38,41,46,.9)';q.lineWidth=2;q.beginPath();q.moveTo(x,yT-2);q.lineTo(x,G.cut[1]-9);q.moveTo(x,G.cut[3]+9);q.lineTo(x,yB);q.stroke();tbStay(q,x,yB-3,G.y1)}
 /* the rounded working end: a round brick chamber with a low domed crown */
 const end=()=>{const{wx,wy,wr:r,wk,wh}=G;lkCyl(q,wx,wy+4,r*1.1,7,cold?'#7d746a':GKC.stone,{k:wk});lkCone(q,wx,wy,r,r*.985,wh,B,{k:wk});gkBrickC(q,wx,wy,r,r*.985,3,wh,wk,6);gkHoop(q,wx,wy,wh-8,r+1.6,wk,4);lkCyl(q,wx,wy,r+3,5,cold?'#9a8f84':'#b7a48b',{k:wk,z:wh*.42-14,top:cold?'#a69b90':'#cbb799'});gkBrickC(q,wx,wy,r,r*.985,wh*.42-9,wh-9,wk,6);gkHoop(q,wx,wy,6,r+1.4,wk,3.4);
  const y=wy-wh*OK,g1=q.createRadialGradient(wx-r*.4,y-13,3,wx,y,r*1.15);g1.addColorStop(0,lkL(B,.5));g1.addColorStop(.45,lkL(B,.1));g1.addColorStop(1,lkL(B,-.42));q.fillStyle=g1;const D=()=>{q.beginPath();q.ellipse(wx,y,r+1,(r+1)*wk,0,0,PI);q.bezierCurveTo(wx-r,y-r*wk*.9-8,wx-r*.5,y-r*wk-14,wx,y-r*wk-14);q.bezierCurveTo(wx+r*.5,y-r*wk-14,wx+r,y-r*wk*.9-8,wx+r+1,y);q.closePath()};D();q.fill();q.save();D();q.clip();for(let j=1;j<6;j++){const u=1-j/6;q.strokeStyle='rgba(46,20,12,.34)';q.lineWidth=.8;q.beginPath();q.ellipse(wx,y-13*(1-u*u)-3,r*u,r*u*wk,0,0,TAU);q.stroke();const n=Math.round(r*u/2.4);for(let i=0;i<n;i++){const a=(i+(j&1)*.5)/n*TAU,X=wx+Math.cos(a)*r*u,Y=y-13*(1-u*u)-3+Math.sin(a)*r*u*wk;q.beginPath();q.moveTo(X,Y);q.lineTo(X+Math.cos(a)*9,Y+Math.sin(a)*9*wk+1.4);q.stroke()}}q.restore();
  for(let i=0;i<TB1H.length;i++){const[X,Y]=tbHole1(i,1),s=Math.sin(TB1H[i]);gkSoot(q,X,Y-8,13,20,.5);if(!cold)gkWarm(q,X,Y,24,.55);gkArch(q,X,Y+7,4+8*s,15,cold?-1:.75,{col:cold?'#a39a90':'#d0936c'})}};if(cold)end();else upQ(q,G.wx,end);
 tbDogArt(q,-124,-24,22,54,B,cold);
 /* the south regenerator in front, its arches open so the chequer brick shows, and its ports up to the tank */
 const s=cold?-42:0;for(const x of G.port){lkBox(q,x-11,54,22,70+s,24,lkL(B,-.04),{r:1});gkBrick(q,x-11,54-24*OK,22,70+s,5,.8)}
 cham(120+s,52);for(let i=0;i<4;i++)tbCheck(q,-72+i*31+(i>1?2:0),175+s,9,23,cold?-1:1);gkWear(q,-126,-216,236,396,cold?.9:.5,3)}
/* the five gathering holes round the working end (from the east round to the south-west) */
const TB1H=[.1,.56,1.12,1.68,2.22];
function tbHole1(i,raw){const G=TB1,a=TB1H[i],d=Math.cos(a)*(G.wr-.5);return[G.wx+d,G.wy+Math.sin(a)*(G.wr-.5)*G.wk-G.wh*.42*OK-(raw?0:VSL*d)]}/* raw: before the end is set upright */
function tbTank1(g,cx,cy,t,o){const body=()=>{const g=ctx;tbTank1Live(g,cx,cy,t,o)};if(g!==ctx)return tbTank1Live(g,cx,cy,t,o);irGlow(cx+TB1.wx+14,cy+72,96,34,'#ff8a2e',.3*gkFl(3));irGlow(cx-30,cy+186,80,20,'#ff7a28',.22);lkTall(cy+TB1.y1,[cx-110,cy-210,cx+104,cy+50],body)}
function tbTank1Live(g,cx,cy,t,o){const G=TB1,k=clamp(o.heat==null?.6:o.heat,0,1),fire=o.fire!==false;gkB('tank1',cx,cy,[132,275,130,200],q=>tbTank1Art(q,false),g);
 g.save();g.translate(cx,cy);if(g===ctx)glDirt('t1',[[-92,-214,126,94],[G.x0,-90,G.x1-G.x0+8,148],[-92,88,126,88]],[[G.cut[0]-8,G.cut[1]-11,G.cut[2]+12,G.cut[3]+11],[-90,144,34,176]]);const[a,b,e,d]=G.cut,fl=tbFlame(t);
 /* inside: the far wall with its three ports, the bath, the flame across it */
 g.save();g.beginPath();g.rect(a,b,e-a,d-b);g.clip();gkB('t1far'+Math.round(k*4),a,b,[0,0,e-a,17],q=>{const c=mix('#5a2412','#c4541c',Math.round(k*4)/4);q.fillStyle=gkV(q,0,17,lkL(c,-.3),lkL(c,.12));q.fillRect(0,0,e-a,17);gkBrick(q,0,0,e-a,17,4.4);for(const x of G.port)gkArch(q,x-a,15,14,13,.15,{e:2})},g);
 if(fire&&fl.d>0)for(const x of G.port){g.globalAlpha=fl.k;gkB('port1',x,b+15,[8,14,8,1],q=>gkArch(q,0,0,13,12.4,1,{e:.1}),g);g.globalAlpha=1}
 tbBath(g,a,b+16,e,d,{k:.35+.65*k,s:o.solid==null?.5:o.solid});
 if(fire&&fl.k>.02)for(let i=0;i<3;i++){const x=G.port[i],len=(d-b-8)*(.92+.06*Math.sin(t*9+i*3))*fl.k;tbFlameSpr(g,x,fl.d>0?b+10:d,.62,len,fl.d,RM?0:Math.sin(t*6+i*2)*.07)}
 g.restore();for(const x of[-54,-14]){g.fillStyle='rgba(30,32,36,.9)';g.fillRect(x-.9,b-4,1.8,d-b+8)}
 /* the chequer brick glows on the side the flame has just heated */
 {const q=.3+.4*k;for(let i=0;i<4;i++)tbGlow(g,-72+i*31+(i>1?2:0),165,17,q*(fl.d>0?1:.45),'255,120,40');tbGlow(g,(a+e)/2,(b+d)/2,78,.3*k);tbGlow(g,-103,-12,18,.7*(.5+.5*k)*tbFl(7),'255,150,60')}
 for(let i=0;i<TB1H.length;i++){const[x,y]=tbHole1(i);tbGlow(g,x,y,17+6*Math.sin(TB1H[i]),(.45+.35*k)*tbFl(5+i,i))}
 g.restore()}
/* the blast of the engine's open hearth is gone: the same call now draws the tank (or the cold tank on a reserve plot) */
SK.smFurnace=function(g,x,y,t,o){o=o||{};if(o.cold){g.save();g.rotate(PI/2);g.scale(1.02,1.02);tbTank1Art(g,true);g.restore();return}
 tbTank1(g,x,y,t,Object.assign({solid:F.solid/max(1,fcap())+.25},o));if(era()===1&&x===F.x&&y===F.y)tbShop1()};

/* the men of era 1 at the working end, and the semi-automatic machine: a gatherer drops the glass into the first mould, a lever
   presses the neck, the piece is moved to the second mould and compressed air blows it up. The engine's tap drives them. */
function tbSemi(x,y,t,work){const g=ctx;gkB('semi',x,y,[44,64,54,28],q=>{q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(4,8,33,13,0,0,TAU);q.fill();for(const s of[-1,1])lkBox(q,s*19-4,2,8,7,14,GKC.iron2,{r:1});lkCyl(q,0,2,27,9,GKC.iron,{z:12,k:.42,bands:[[2,3,GKC.iron2]],top:'#7b838c'});q.strokeStyle='rgba(20,22,26,.5)';q.lineWidth=1;q.beginPath();q.ellipse(0,2-21*OK,20,8,0,0,TAU);q.stroke();
  /* press post, cross-head, air pipe */lkCyl(q,0,-3,3.4,62,'#6b727a',{z:20});lkBox(q,-17,-7,34,6,6,GKC.iron,{z:78,r:1.5});lkPipe(q,[[12,-5,84],[34,-5,84],[34,6,0]],2.8,GKC.brass)});
 const c=work?(t*.45)%1:0,ty=y+2-21*OK,p=work&&c<.42?Math.sin(c/.42*PI):0,b=work&&c>.55?Math.min(1,(c-.55)*8):0;
 for(const s of[-1,1]){const mx=x+s*12,h=work&&(s<0?c<.5:c>=.5);gkB('smould',mx,ty,[10,20,10,6],q=>lkCyl(q,0,0,6.8,18,'#4c535b',{bands:[[2,2.4,GKC.iron2],[13,2.4,GKC.iron2]],open:'#121316'}));if(h){gkGob(g,mx,ty-18*OK,3.6,4.4,0,1);tbGlow(g,mx,ty-9,16,.6)}
  const d=s<0?p*13:b*9;gkB('sram',mx,ty-34+d,[6,10,6,14],q=>{q.fillStyle=gkH(q,-2,2,'#c9d0d8','#6b727a');q.fillRect(-1.8,-9,3.6,18);lkBox(q,-4.6,6,9.2,4,3,GKC.iron2,{r:1})})}
 g.save();g.translate(x-14,ty-42);g.rotate(-.55+p*.6);SK.line(g,0,0,-22,0,'#7b838c',2.6);SK.line(g,-18,0,-26,0,GKC.wood2,4);g.restore()}
const TBS={x:78,y:140};/* the machine stands south-east of the working end, inside the furnace's own solid block */
function tbShop1(){if(F.stop||!inView(F.x+100,F.y+40,190))return;const work=F.state==='tapping',t=RM?.4:T,b0=F.y+TB1.y1+1;dpB(F.x+TBS.x-24,F.y+TBS.y-8,48,18,30);
 lkTall(F.y+TBS.y+6,null,()=>up(F.x+TBS.x,()=>tbSemi(F.x+TBS.x,F.y+TBS.y,t,work)));
 /* three gatherers round the working end, one after the other at their holes */
 [[0,38,16,'l'],[1,38,34,'l'],[2,26,58,'l']].forEach((q,i)=>{const[hx,hy]=tbHole1(q[0]),c=work?(t*.42+i/3)%1:0,out=work?ease(clamp((c-.3)/.25,0,1))*(1-ease(clamp((c-.86)/.14,0,1))):.55,px=F.x+hx+q[1],py=F.y+hy+q[2]+14,tx=lerp(F.x+hx,F.x+hx+q[1]*.45,out),ty=lerp(F.y+hy,F.y+hy+q[2]*.4,out);
  lkTall(max(py,b0+i),null,()=>{tbMan(gPer('tg'+i,q[3],0),px,py,0,0,['#6a5a4a','#4f5a52','#6d5548'][i],false);gkPipe(ctx,px-7,py-17,tx,ty);if(work&&c>.22&&c<.9)gkGob(ctx,tx,ty,4,5.4,Math.atan2(ty-py+17,tx-px),1)})});
 /* the machine man at the lever; a second man lifts the bottle out */
 lkTall(F.y+TBS.y+8,null,()=>tbMan(gPer('tm','r',0),F.x+TBS.x-39,F.y+TBS.y+8,work&&!RM?Math.abs(Math.sin(T*3)):0,0,'#4a5a6a',false));
 const c=work?(t*.45)%1:0;lkTall(F.y+TBS.y+7,null,()=>{tbMan(gPer('tt4','l',work&&c>.8),F.x+TBS.x+43,F.y+TBS.y+6,0,0,'#7a6a58',false);if(work&&c>.8)gkBotS(ctx,F.x+TBS.x+31,F.y+TBS.y-4,.8,.75,GKBC[0])})}

/* ===== era 2: the machine tank furnace and the rotary bottle machine =====
   An end-fired tank inside the engine's furnace circle: the two regenerators stand behind it (north), the flame goes in by one port,
   turns and leaves by the other. The batch goes in on the west side. The glass runs through a spout into a round revolving pot; the arms of
   the machine dip into it one by one, suck up glass, turn, blow the bottle and drop it on the tray side. */
const TB2={x0:-66,x1:18,y0:-98,y1:58,h:44,rise:30,cut:[-54,-108,6,14],pot:[44,50],pr:27,pz:26,m:[94,14],mr:50,mk:.68,n:6,u:80}/* u: the pot and the machine stand upright round this column */;
function tbTank2Art(q,cold){const G=TB2,B=cold?GKC.cold:GKC.brick,H=G.h*OK,cx=(G.x0+G.x1)/2,W=(G.x1-G.x0)/2,yN=G.y0-H,yS=G.y1-H;
 q.fillStyle='rgba(0,0,0,.3)';lkRR(q,G.x0-10,G.y0-56,W*2+30,G.y1-G.y0+68,8);q.fill();lkBox(q,G.x0-6,G.y0,W*2+12,G.y1-G.y0+6,4,cold?'#7d746a':GKC.stone,{r:3});
 upQ(q,62,()=>gkStack(q,62,-116,19,11,216,cold?GKC.cold2:GKC.brick2,{hoops:[60,124,180],lit:!cold}));gkBlock(q,34,-132,16,18,20,{col:B});
 /* the twin regenerators behind the tank */
 for(const s of[0,1]){const x=G.x0-6+s*50;gkBlock(q,x,-158,46,50,86,{col:B});q.fillStyle=lkL(B,.18);q.fillRect(x-1.4,-108-86*OK-1.6,49,3.4);for(const X of[x+4,x+42])tbStay(q,X,-108-86*OK+3,-112);q.strokeStyle='rgba(38,41,46,.9)';q.lineWidth=2.2;for(const X of[x+4,x+42]){q.beginPath();q.moveTo(X,-158-86*OK);q.lineTo(X,-108-86*OK);q.stroke()}}
 /* the crown: a barrel vault from north to south, its arch open to view at the front */
 const arch=yy=>{q.beginPath();q.moveTo(cx-W,yy);for(let i=0;i<=20;i++){const th=PI-i/20*PI;q.lineTo(cx+Math.cos(th)*W,yy-G.rise*Math.sin(th)*OK)}},back=()=>{for(let i=0;i<=20;i++){const th=i/20*PI;q.lineTo(cx+Math.cos(th)*W,yS-G.rise*Math.sin(th)*OK)}};
 const body=()=>{arch(yN);q.lineTo(cx+W,yS);back();q.lineTo(cx-W,yN);q.closePath()};q.fillStyle=gkH(q,cx-W,cx+W,lkL(B,-.06),lkL(B,.42),lkL(B,.12),lkL(B,-.14),lkL(B,-.48));body();q.fill();q.save();body();q.clip();
 for(let j=0,y=yN+2;y<yS+2;y+=7,j++){for(let i=0;i<14;i++){const a0=PI-(i+(j&1)*.5)/14*PI,X=cx+Math.cos(a0)*W,Y=y-G.rise*Math.sin(a0)*OK,v=hsh(i*3.1+j*7.7);if(v>.7||v<.24){const a1=a0-PI/14;q.fillStyle=v>.5?'rgba(255,214,172,.17)':'rgba(46,16,8,.2)';q.beginPath();q.moveTo(X,Y);q.lineTo(cx+Math.cos(a1)*W,y-G.rise*Math.sin(a1)*OK);q.lineTo(cx+Math.cos(a1)*W,y-G.rise*Math.sin(a1)*OK+6.4);q.lineTo(X,Y+6.4);q.fill()}q.fillStyle='rgba(46,20,12,.32)';q.fillRect(X-.4,Y,.8,7)}q.strokeStyle='rgba(46,20,12,.36)';q.lineWidth=.8;arch(y);q.stroke()}q.restore();
 /* the front wall under the arch */
 const fr=()=>{arch(yS);q.lineTo(cx+W,G.y1);q.lineTo(cx-W,G.y1);q.closePath()};q.fillStyle=gkH(q,cx-W,cx+W,lkL(B,.08),lkL(B,-.08),lkL(B,-.36));fr();q.fill();q.save();fr();q.clip();gkBrick(q,G.x0,yS-G.rise,W*2,G.rise+H,4.4);q.restore();q.strokeStyle=lkL(B,.36);q.lineWidth=3;arch(yS);q.stroke();q.strokeStyle='rgba(46,20,12,.35)';q.lineWidth=.8;for(let i=1;i<20;i++){const th=i/20*PI,X=cx+Math.cos(th)*W,Y=yS-G.rise*Math.sin(th)*OK;q.beginPath();q.moveTo(X,Y-1.6);q.lineTo(X,Y+1.8);q.stroke()}
 tbCutEdge(q,G.cut,B,cold);for(const x of[cx-22,cx+22]){if(!cold)gkWarm(q,x,G.y1-12,20,.6);gkArch(q,x,G.y1-5,11,17,cold?-1:.65,{col:'#d0936c'})}
 for(const y of[yN+6,yS-3]){q.strokeStyle='rgba(38,41,46,.95)';q.lineWidth=2.6;arch(y);q.stroke()}tbStay(q,G.x0+1,yS-2,G.y1);tbStay(q,G.x1-1,yS-2,G.y1);
 tbDogArt(q,G.x0-24,-24,23,46,B,cold);
 /* spout and the revolving pot's brick seat with its iron ring */
 gkBlock(q,G.x1-6,44,G.pot[0]-G.x1-4,22,G.pz+6,{col:B});upQ(q,G.u,()=>{const[px,py]=G.pot;lkCyl(q,px,py+3,G.pr+8,5,cold?'#7d746a':GKC.stone,{k:.5});lkCone(q,px,py,G.pr+4,G.pr+4,G.pz,B,{k:.5});gkBrickC(q,px,py,G.pr+4,G.pr+4,0,G.pz-4,.5,6);gkHoop(q,px,py,G.pz-6,G.pr+5,.5,5);q.fillStyle=lkL(B,.24);q.beginPath();q.ellipse(px,py-G.pz*OK,G.pr+4,(G.pr+4)*.5,0,0,TAU);q.fill();q.fillStyle='#24120c';q.beginPath();q.ellipse(px,py-G.pz*OK,G.pr,G.pr*.5,0,0,TAU);q.fill();
 if(cold){q.fillStyle='#4f7466';q.beginPath();q.ellipse(px,py-G.pz*OK+1.4,G.pr-3,(G.pr-3)*.46,0,0,TAU);q.fill();tbMachine(q,G.m[0],G.m[1],.4,0)}});gkWear(q,-96,-216,196,290,cold?.9:.5,5)}
/* the machine: base, turning column, six arms. rot = its angle, glass 0…1 = the arms carry glass */
const TB2A=2.32;/* the angle at which an arm stands over the pot */
function tbMachine(g,x,y,rot,glass){const G=TB2,R=G.mr,K=G.mk,zt=52;
 gkB('rmbase',x,y,[48,20,56,34],q=>{q.fillStyle='rgba(0,0,0,.32)';q.beginPath();q.ellipse(6,7,42,22,0,0,TAU);q.fill();lkCyl(q,0,2,33,7,GKC.stone,{k:.56});lkCyl(q,0,0,28,12,GKC.iron,{z:6,k:.54,bands:[[2,3,GKC.iron2],[8,2,GKC.brass]]});irRiv(q,0,0,13,28,.54,14)},g);
 const L=[];for(let i=0;i<G.n;i++){const a=rot+i*TAU/G.n;L.push([a,((a-TB2A)%TAU+TAU)%TAU/TAU])}
 const arm=([a,u])=>{const c=Math.cos(a),s=Math.sin(a),dip=u<.04?1-u/.04:u>.95?(u-.95)/.05:0,z=zt-24*dip,hx=x+c*R,hy=y+s*R*K,sy=hy-z*OK,ax=x+c*11,ay=y+s*11*K-(zt+3)*OK;
  SK.line(g,ax,ay+1.4,hx,sy-7,'#1b1d21',8);SK.line(g,ax,ay,hx,sy-9,'#6b737c',5);SK.line(g,ax,ay-1.6,hx,sy-10.6,'rgba(255,255,255,.42)',1.2);
  /* the vacuum cylinder on the arm, then what hangs under it on this part of the turn */
  const on=glass>0&&u<.63;
  if(u>=.24&&u<.55){gkB('rmmould',hx,sy,[9,8,9,18],q=>{lkCyl(q,0,13,6.6,26,'#565d66',{bands:[[3,2.6,GKC.iron2],[19,2.6,GKC.iron2]]});q.strokeStyle='rgba(0,0,0,.65)';q.lineWidth=1.1;q.beginPath();q.moveTo(0,15.4);q.lineTo(0,-.6);q.stroke()},g);if(on){g.fillStyle='rgba(255,176,70,.9)';g.fillRect(hx-.6,sy,1.2,14);if(g===ctx)tbGlow(g,hx,sy+7,14,.45)}}
  else if(on){if(u<.24){gkGob(g,hx,sy+6,4.2,7.4,PI/2,1-u)}else gkBotS(g,hx,sy+16,.72,.75,GKBC[0])}
  gkB('rmhead',hx,sy,[10,26,10,6],q=>{lkCyl(q,0,1,6.4,7,GKC.brass);lkCyl(q,0,0,5.6,20,GKC.iron,{z:8,bands:[[2,2,GKC.iron2],[16,2,'#8a929b']]})},g)};
 const rim=(a0,a1)=>{for(const[lw,c,dy]of[[5.4,'#1b1d21',1],[3.2,'#737b84',0],[1,'rgba(255,255,255,.4)',-1.1]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.ellipse(x,y-(zt+4)*OK+dy,R-12,(R-12)*K,0,a0,a1);g.stroke()}},by=(a,b)=>Math.sin(a[0])-Math.sin(b[0]);
 rim(PI,TAU);L.filter(q=>Math.sin(q[0])<0).sort(by).forEach(arm);
 gkB('rmcol',x,y,[24,66,24,16],q=>{lkCyl(q,0,0,13,46,GKC.iron,{z:18,bands:[[4,3,GKC.iron2],[36,3,GKC.iron2]]});lkCyl(q,0,0,18,9,'#6b737c',{z:56,k:.5});irRiv(q,0,0,61,18,.5,12);lkCyl(q,0,0,8,16,GKC.iron2,{z:65});lkDome(q,0,-81*OK,8,9,GKC.brass)},g);
 rim(0,PI);L.filter(q=>Math.sin(q[0])>=0).sort(by).forEach(arm)}
let tbRot=0,tbRotT=0;
function tbTank2(g,cx,cy,t,o){const work=F.state==='tapping',x=cx+TB2.m[0],y=cy+TB2.m[1];const dt=clamp(t-tbRotT,0,.1);tbRotT=t;if(!RM&&!F.stop)tbRot=(tbRot+dt*(work?1.25:F.state==='ready'?.35:.18))%TAU;
 if(g!==ctx){tbTank2Live(g,cx,cy,t,o);upQ(g,cx+TB2.u,()=>tbMachine(g,x,y,tbRot,work?1:0));return}
 irGlow(cx-24,cy+72,70,24,'#ff8a2e',.3*gkFl(3));dpB(x-28,y-12,56,26,40);lkTall(cy+TB2.y1,[cx-86,cy-206,cx+76,cy+50],()=>tbTank2Live(ctx,cx,cy,t,o));
 /* the chute from the machine to the tray */
 const bx=cx+160,cs=VSL*(x+40-cx-TB2.u)/(bx-x-40);g.save();g.transform(1,cs,0,1,0,-cs*bx);gkB('rmchute',x,y,[0,8,84,24],q=>{const w=bx-x-40;q.fillStyle='rgba(0,0,0,.28)';q.fillRect(44,8,w,9);for(const X of[50,38+w])lkBox(q,X,6,4,5,8,GKC.iron2,{r:.5});lkBox(q,40,2,w,12,4,GKC.wood,{z:6,r:1,front:GKC.iron2});q.fillStyle='#2a2118';q.fillRect(41,-3,w-2,8);q.fillStyle='#8b929a';q.fillRect(40,-4.4,w,1.4);q.fillRect(40,5.6,w,1.4)});
 if(work){const ph=RM?.5:(t*1.2)%1;glassBottle(ctx,lerp(x+48,bx-6,ph),y+1,.6,.62)}g.restore();
 lkUp(cx+TB2.u,cy+TB2.y1+2,null,()=>tbMachine(ctx,x,y,tbRot,work?1:0));
 /* one machine man with an oil can, and one who watches the glass in the pot */
 lkTall(cy+82,null,()=>tbMan(gPer('t2m','u',0),cx+92,cy+82,0,0,'#4a5a6a',false));lkTall(cy+97,null,()=>tbMan(gPer('t2w','r',0),cx+4,cy+97,0,0,'#6a5a4a',false))}
function tbTank2Live(g,cx,cy,t,o){const G=TB2,k=clamp(o.hot==null?.6:o.hot,0,1);gkB('tank2',cx,cy,[100,275,100,95],q=>tbTank2Art(q,false),g);
 g.save();g.translate(cx,cy);if(g===ctx)glDirt('t2',[[G.x0-6,-210,96,102],[G.x0,-130,G.x1-G.x0,G.y1+130]],[[G.cut[0]-8,G.cut[1]-11,G.cut[2]+12,G.cut[3]+11],[G.x0+6,G.y1-26,G.x1-6,G.y1]]);const[a,b,e,d]=G.cut,fire=k>0&&!F.stop,fl=tbFlame(t),mx=(a+e)/2,kq=Math.round(k*4);
 g.save();g.beginPath();g.rect(a,b,e-a,d-b);g.clip();gkB('t2far'+kq,a,b,[0,0,e-a,19],q=>{const c=mix('#5a2412','#c4541c',kq/4);q.fillStyle=gkV(q,0,19,lkL(c,-.3),lkL(c,.12));q.fillRect(0,0,e-a,19);gkBrick(q,0,0,e-a,19,4.4);for(const s of[-1,1])gkArch(q,(e-a)/2+s*15,17,17,15,.15,{e:2})},g);
 if(fire){g.globalAlpha=fl.k;gkB('port2',mx+fl.d*15,b+17,[10,16,10,1],q=>gkArch(q,0,0,16,14.4,1,{e:.1}),g);g.globalAlpha=1}
 tbBath(g,a,b+18,e,d,{k:.35+.65*k,s:F.solid/max(1,fcap())+.2});
 if(fire&&fl.k>.02){const s=fl.d,L=(d-b-26)*fl.k,w=RM?0:Math.sin(t*6)*2;g.lineCap='round';for(const[lw,al,cc]of[[23,.2,'255,130,40'],[17,.3,'255,166,64'],[11,.45,'255,214,120'],[5,.85,'255,250,220']]){g.strokeStyle=`rgba(${cc},${al})`;g.lineWidth=lw;g.beginPath();g.moveTo(mx+s*15,b+14);g.bezierCurveTo(mx+s*20+w,b+14+L*.7,mx+s*10,b+14+L,mx-w,b+12+L);if(lw>6)g.bezierCurveTo(mx-s*14,b+14+L,mx-s*19-w,b+14+L*.65,mx-s*16,b+20);g.stroke()}g.lineCap='butt'}
 g.restore();tbGlow(g,mx,(b+d)/2,74,.3*k);tbGlow(g,G.x0-1,-14,18,.7*(.5+.5*k)*tbFl(7),'255,150,60');for(const s of[-22,22])tbGlow(g,(G.x0+G.x1)/2+s,G.y1-13,20,(.35+.35*k)*tbFl(6,s));
 /* the revolving pot: the glass turns slowly past the arms */
 upQ(g,G.u,()=>{const[px,py0]=G.pot,py=py0-G.pz*OK+1.4,r=G.pr-2,kk=Math.round(clamp(.45+.55*k,0,1)*4)/4;gkB('rpot'+kk,px,py,[r+1,r*.5+1,r+1,r*.5+1],q=>{const gr=q.createRadialGradient(-4,-3,1,0,0,r);gr.addColorStop(0,mix('#8a4a20','#fff6cc',kk));gr.addColorStop(.55,mix('#7a3a18','#ffbe55',kk));gr.addColorStop(1,mix('#5a2a14','#e06a14',kk));q.scale(1,.5);q.fillStyle=gr;q.beginPath();q.arc(0,0,r,0,TAU);q.fill()},g);
  g.strokeStyle='rgba(255,252,225,.6)';g.lineWidth=1.3;const tt=RM?.5:t*.5;for(let i=0;i<4;i++){const an=tt+i*TAU/4;g.beginPath();g.ellipse(px,py,8+i*4,(8+i*4)*.48,0,an,an+1.1);g.stroke()}
  gkB('spout',px-G.pr-4,py,[10,14,26,12],q=>{gkBlock(q,-8,-6,26,13,9,{col:GKC.brick,s:4})},g);tbGlow(g,px,py,42,.5*kk)});
 g.restore()}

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
  cullBarrow(back?x+14:x+14,cy+2,back?PI:0,k<.5?1:0);if(k>=.42&&k<.62)SK.parts(9,2.2,5,T,(ff,a)=>gkShard(g,lerp(x+30,d[0]+2,ff),lerp(cy-12,d[1]-6,ff)-Math.sin(ff*PI)*9+(a-.5)*8,3.2,floor(a*20),GKSH[floor(a*7.99)]))}}}
{const H0=hmLadlePos;hmLadlePos=function(){if(!FUT()&&era()<3&&ET()==='conv'){/* pushed over the floor, not lifted */const r=H0(),f=r.lift||0;if(!f)return r;const mx=convMouth()[0];return Object.assign(r,{x:lerp(POS.hmL.x,mx-46,f),y:lerp(POS.hmL.y,F.y+42,f)})}if(!tbOn()||ET()!=='sm')return H0();const hp=POS.hmL,h=F.hmCh,d=tbDog();if(!h)return{x:hp.x,y:hp.y,lift:0,pour:0};
 const k=h.t/h.dur,f=k<.25?ease(k/.25):k>.82?1-ease((k-.82)/.18):1;return{x:lerp(hp.x,d[0]-24,f),y:lerp(hp.y,d[1]+52,f),lift:f,pour:k>.28&&k<.8?1:0,to:[d[0]+2,d[1]-3]}}}
/* shovelling the batch in: a man at the box throws it, a shovelful at a time */
{const P0=drawHMPour;drawHMPour=function(){if(!tbOn()&&!(era()===0&&!FUT()))return P0();if(!usesHM())return;const p=hmLadlePos();
 if(era()===0){const p=hmLadlePos();if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220))batchFall(G.torpPour[0],G.torpPour[1],p.x,p.y-16,1)}else if(inView(550,720,260)&&!rjClosed()){gkB('hmchute',566,POS.torpA,[12,16,90,90],q=>gkChute(q,[[0,-2],[62,POS.hmL.y-22-POS.torpA]],11,13));if(G.torpPour){batchFall(G.torpPour[0],G.torpPour[1],600,714,.7);batchFall(606,717,p.x-8,p.y-4,.8)}}
 if(!p.pour||!p.to)return;const ph=RM?.5:(T*1.1)%1,to=p.to,mx=p.x-34,my=p.y+8,a=ph<.45?.7-ph*1.2:-.35;
 lkTall(max(my+4,F.y+gkPF+5),null,()=>{const g=ctx;tbMan(gPer('tsh','r',0),mx,my,0,0,'#5f5346',false);g.save();g.translate(mx+7,my-18);g.rotate(a);SK.line(g,-4,0,24,0,GKC.wood2,2.6);SK.line(g,-4,-.7,24,-.7,'rgba(255,226,184,.4)',.8);g.fillStyle=gkV(g,-4,4,'#c2c9d0','#6b737c');lkRR(g,22,-4,11,8,2);g.fill();if(ph<.5)gkHeap(g,27,0,5,1.6,9,BATCH,2,8);g.restore();if(ph>=.42)batchFall(mx+36,my-26,to[0],to[1],.7)})}}

/* the same wagon on the stretch where the track runs north: seen from its end, the tub is a long trough. go = the way it has rolled */
function tbWagV(g,x,y,n,go){gkB('bwv'+n,x,y,[34,82,38,56],q=>{q.fillStyle='rgba(0,0,0,.32)';lkRR(q,-17,-44,42,96,8);q.fill();
  for(const Y of[-30,30])for(const s of[-1,1]){const X=s*15-3;q.fillStyle='#121316';lkRR(q,X,Y-6,6,13,2.4);q.fill();q.fillStyle='rgba(190,198,206,.4)';q.fillRect(X+1.2,Y-4.6,1.2,10)}
  lkBox(q,-13,-46,26,92,6,GKC.wood,{z:5,r:1.5,front:GKC.wood2});for(const Y of[-49,43])lkBox(q,-4,Y,8,6,5,GKC.iron2,{z:5,r:1.5});
  lkBox(q,-20,-39,40,76,24,'#7f8891',{z:11,r:7,front:'#59616a'});const t=-39-35*OK;q.fillStyle='#1b1d21';lkRR(q,-16.5,t+3.5,33,69,6);q.fill();
  if(n){q.save();lkRR(q,-16.5,t+3.5,33,69,6);q.clip();const k=q.createLinearGradient(-16,0,16,0);k.addColorStop(0,'#fbf7ec');k.addColorStop(.5,BATCH);k.addColorStop(1,BATCH2);q.fillStyle=k;lkRR(q,-6.5-n*2.4,t+10,13+n*4.8,62-(4-n)*4,6+n);q.fill();for(let i=0;i<26+n*14;i++){q.fillStyle=i%3?'rgba(150,134,100,.35)':'rgba(255,255,255,.8)';q.fillRect((hsh(i*3.1)-.5)*(11+n*4.4),t+12+hsh(i*5.7)*(54-(4-n)*4),1.3,1)}q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-16.5,t+3.5,33,4);q.restore()}
  q.strokeStyle='#c2c9d0';q.lineWidth=1.6;lkRR(q,-18.6,t+1.4,37.2,73.2,7);q.stroke();const yf=37-11*OK,H=24*OK;for(const X of[-12,0,12]){q.fillStyle='rgba(20,22,26,.55)';q.fillRect(X-1.4,yf-H+2,2.8,H-3);q.fillStyle='rgba(255,255,255,.2)';q.fillRect(X-1.4,yf-H+2,.8,H-3)}irRivL2(q,-15,yf-3,15,6)},g);
 /* the axles turn: a bright spoke passes the front of each wheel */
 const p=(go/5.4)%PI;for(const Y of[-30,30])for(const s of[-1,1]){const h=Math.cos(p)*4.6;if(Math.sin(p)>0)SK.line(g,x+s*15-2.4,y+Y+h,x+s*15+2.4,y+Y+h,'rgba(200,208,214,.7)',1)}}
/* ===== the batch wagons (eras 1–2): an iron tipping tub on a small wagon, on the track from the mixing room to the furnace hall ===== */
{const T0=SK2.torpedo;SK2.torpedo=function(g,x,y,L,load,t,o){if(!tbMB&&!tbOn())return T0(g,x,y,L,load,t,o);o=o||{};const n=load>.02?1+Math.round(clamp(load,0,1)*3):0,ro=o.tilt||0;if(o.v)return tbWagV(g,x,y,n,o.go||0);
 gkB('bwfr',x,y,[56,12,60,20],q=>{q.fillStyle='rgba(0,0,0,.32)';q.beginPath();q.ellipse(4,9,52,8,0,0,TAU);q.fill();lkBox(q,-46,-6,92,13,6,GKC.wood,{z:5,r:1.5,front:GKC.wood2});for(const s of[-1,1]){lkBox(q,s*50-4,-3,8,6,5,GKC.iron2,{z:5,r:1.5});q.fillStyle=gkH(q,s*28-7,s*28+7,'#8b9199','#34383e');q.beginPath();q.moveTo(s*28-7,1);q.lineTo(s*28-1.6,-17);q.lineTo(s*28+1.6,-17);q.lineTo(s*28+7,1);q.fill()}},g);
 for(const s of[-1,1]){const bx=x+s*29;gkB('bwwh',bx,y+6,[8,8,8,8],q=>{const r=q.createRadialGradient(-2,-2,1,0,0,6.4);r.addColorStop(0,'#8b929a');r.addColorStop(1,'#1f2226');q.fillStyle='#121316';q.beginPath();q.arc(0,0,6.6,0,TAU);q.fill();q.fillStyle=r;q.beginPath();q.arc(0,0,5.4,0,TAU);q.fill()},g);const p=x/5.4;SK.line(g,bx-Math.cos(p)*4.4,y+6-Math.sin(p)*4.4,bx+Math.cos(p)*4.4,y+6+Math.sin(p)*4.4,'rgba(18,19,22,.8)',1.3)}
 g.save();g.translate(x,y-16);g.rotate(ro*.42);gkB('bwtub'+n,0,0,[46,30,46,16],q=>{const h=14;q.fillStyle='#1b1d21';q.beginPath();q.ellipse(0,-h,41,9,0,0,TAU);q.fill();if(n)gkHeap(q,0,-h+2,37,6.4,6+n*6,BATCH,3,110);const P=()=>{q.beginPath();q.moveTo(-42,-h);q.quadraticCurveTo(0,-h+17,42,-h);q.quadraticCurveTo(38,h-2,22,h);q.quadraticCurveTo(0,h+3,-22,h);q.quadraticCurveTo(-38,h-2,-42,-h);q.closePath()};q.fillStyle=gkH(q,-42,42,'#5e666f','#a9b1ba','#6b737c','#30343a');P();q.fill();q.save();P();q.clip();q.fillStyle=gkV(q,-h,h+3,'rgba(255,255,255,.1)','rgba(0,0,0,.45)');q.fillRect(-44,-h,88,34);for(const X of[-20,0,20]){q.fillStyle='rgba(20,22,26,.6)';q.fillRect(X-1.6,-h,3.2,32);q.fillStyle='rgba(255,255,255,.2)';q.fillRect(X-1.6,-h,.8,32)}q.restore();q.strokeStyle='#c2c9d0';q.lineWidth=1.8;q.beginPath();q.moveTo(-42,-h);q.quadraticCurveTo(0,-h+17,42,-h);q.stroke();irRivL2(q,-30,2,30,6)},g);g.restore()}}
{const D0=drawTorps;drawTorps=function(){if(!tbOn())return D0();G.torpPour=null;if(rjClosed())return;
 for(const t of TORPS){const[tx,y,a]=tlOf(t),v=Math.abs(Math.sin(a))>.5;if(!inView(tx,y,90))continue;const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring;
  dpB(tx-(v?20:48),y-(v?44:8),v?40:96,v?88:18,24);SK2.torpedo(g,tx,y,130,k,T,{tilt:pour?.7:0,v,go:t.x});if(pour)G.torpPour=[tx+38,y-14];
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:tx-w/2,y:y-(v?74:52),w,h:15,pr:0,ax:tx,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow){const p=tlPt(0,1);batchFall(372,1776,p[0],p[1]-18,1)}}}

/* ===== supply plants in eras 1–2: limestone bins, the gas producer house, later more gas producers and the reversing valve ===== */
const TBLP=[[972,134],[972,330],[640,330],[640,592]];/* the plank way from the limestone bins to the dog-house, between the pads */
{const B0=e1Belt;e1Belt=function(){return tbOn()?TBLP.slice(0,3).concat([[640,560]]):B0()}}
const tbPathPt=(P,k)=>{let L=0;const s=[];for(let i=1;i<P.length;i++){const d=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);s.push(d);L+=d}let u=k*L;for(let i=0;i<s.length;i++){if(u<=s[i]||i===s.length-1){const q=clamp(u/s[i],0,1);return[lerp(P[i][0],P[i+1][0],q),lerp(P[i][1],P[i+1][1],q),Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])]}u-=s[i]}};
/* a brick gas producer house: coal goes in through the hoppers on the roof, the gas leaves through the big main to the furnace */
function tbProdHouse(q){q.fillStyle='rgba(0,0,0,.28)';lkRR(q,-46,-24,102,58,4);q.fill();lkBox(q,-48,-28,96,58,4,GKC.stone,{r:2});gkBlock(q,-44,-26,88,52,56,{});const H=56*OK;q.fillStyle=gkH(q,-44,44,'#c9b397','#75654f');q.fillRect(-45,26-H+5,90,2.6);
 for(const x of[-30,-8,14]){gkSoot(q,x,6,13,20,.6);gkWarm(q,x,18,17,.6);gkArch(q,x,25,11,19,.5,{e:3});q.fillStyle='#2a2d33';q.fillRect(x-6.4,18,12.8,1.8)}
 const R=gkRoof(q,-44,-26,88,52,56,22,4);for(const x of[-24,6]){const y=R.yr+12;lkCone(q,x,y,7,13,20,GKC.iron,{bands:[[15,3,GKC.iron2]],open:'#17171a'});gkCoal(q,x,y-20*OK,10,3.4,8,x+40)}gkStack(q,34,-16,7.5,5.5,112,GKC.brick2,{hoops:[84]});gkWear(q,-50,-100,102,132,.8,6)}
/* one round iron gas producer with its coal bell on top */
function tbProducer(q){q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(4,5,23,10,0,0,TAU);q.fill();lkCyl(q,0,2,20,5,GKC.brick2,{k:.42});lkCyl(q,0,0,17.5,60,GKC.iron,{z:5,k:.4,bands:[[4,4,GKC.iron2],[30,3,GKC.iron2],[54,4,GKC.iron2]]});for(const z of[11,37,61])irRiv(q,0,0,z,18,.4,9);lkCone(q,0,0,13,6,10,GKC.iron,{z:65});lkCyl(q,0,0,6.4,12,GKC.iron2,{z:74,bands:[[8,3,GKC.brass]],open:'#121316'});gkWarm(q,0,2,13,.6);gkArch(q,0,8,10,10,.5,{e:2,col:'#8a9098'});gkWear(q,-20,-56,40,66,.7,3)}
function tbLimeBin(q){q.fillStyle='rgba(0,0,0,.28)';lkRR(q,-15,-10,37,34,3);q.fill();lkBox(q,-16,-14,32,32,44,GKC.wood,{r:1,top:'#3a281a',front:GKC.wood2});const H=44*OK;gkWood(q,-16,18-H,32,H,4.6,0,lkL(GKC.wood,.02));gkHeap(q,0,2-H+4,13.4,8,15,GKC.lime,3,50);q.fillStyle=lkL(GKC.wood,.16);q.fillRect(-16,18-H,32,2.6);for(const X of[-16,12.4]){q.fillStyle=gkH(q,X,X+3.6,lkL(GKC.wood,.24),GKC.wood2);q.fillRect(X,18-H,3.6,H)}q.fillStyle='#3a3e44';q.fillRect(-16,8,32,2);q.fillRect(-16,-3,32,2);q.fillStyle='#16110d';q.fillRect(-6,10,12,8);q.fillStyle=lkL(GKC.lime,-.1);q.beginPath();q.ellipse(0,19,9,3,0,0,TAU);q.fill();gkWear(q,-18,-40,36,62,.4,2)}
{const S0=drawSupply;drawSupply=function(){if(!tbOn())return S0();if(!inView(800,240,470))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,e=era(),n2=lv('o2')?min(3,1+floor(lv('o2')/4)):0;
 /* limestone: bins and a man who wheels it on planks to the dog-house */
 const nk=lv('kalk')?min(3,1+floor(lv('kalk')/6)):0;if(nk)for(let i=1;i<TBLP.length;i++)plankWay(g,TBLP[i-1],TBLP[i]);
 /* the gas main: a brick-lined iron pipe on trestles from the producer house to the regenerator behind the furnace */
 const main=e===1?[[740,136],[740,424]]:[[740,136],[740,196],[728,206],[728,300],[752,330],[752,440]],z=16,D=p=>p.map(a=>[a[0]-740,a[1]-136,z]);
 gkB('gmain'+e+n2,740,136,[24,30,210,330],q=>{const p=D(main);if(n2)lkPipe(q,D([[812+(n2-1)*46,150],[800,150],[800,176],[740,176]]),10,'#6d5f54');for(let y=26;y<main[main.length-1][1]-136;y+=46){const X=(e===2&&y+136>206&&y+136<304?728:e===2&&y+136>326?752:740)-740;lkBox(q,X-9,y-2,18,5,12,GKC.iron2,{r:1})}lkPipe(q,p,13,'#75665a');for(let y=14;y<main[main.length-1][1]-136;y+=32){const Y=y+136;if(e===2&&(Y>188&&Y<214||Y>294&&Y<336))continue;const X=(e===2&&Y>206&&Y<304?728:e===2&&Y>326?752:740)-740;q.fillStyle=gkH(q,X-8.6,X+8.6,'#5c5049','#a39282','#3a322c');q.fillRect(X-8.4,y-z*OK,16.8,4);for(const s of[-6,0,6]){q.fillStyle='rgba(20,16,14,.7)';q.fillRect(X+s-.7,y-z*OK+1.2,1.5,1.5)}}});
 lkTall(130,[690,30,778,126],()=>{gkB('prodh',734,104,[56,112,62,40],tbProdHouse);const f=tbFl(6);for(const x of[-30,-8,14])tbGlow(g,734+x,122,16,.55*f,'255,140,50');if(!RM)SK.parts(4,.35,19,T,(f,a)=>{g.fillStyle=`rgba(120,112,104,${.3*(1-f)*min(1,f*6)})`;SK.circ(g,768+f*16,12-f*36+(a-.5)*6,4+f*11);g.fill()})});
 for(let i=0;i<nk;i++)lkTall(122,null,()=>gkB('limeb',948+i*36,104,[20,46,26,26],tbLimeBin));
 if(nk){const L=900,m=u('kalk')>.01?1+min(1,floor(lv('kalk')/8)):0;for(let i=0;i<m;i++){const ph=RM?.35+i*.8:(T*70/L+i)%2,go=ph<1,[x,y,a]=tbPathPt(TBLP,go?ph:2-ph);barrowMan('tl'+i,x,y,go?a:a+PI,go?'#e9e4d6':null)}if(F.lim==='kalk')limTag(928,68,112,56)}
 /* a row of round gas producers feeding the same main through the reversing valve */
 if(n2){const on=u('o2')>.01;for(let i=0;i<n2;i++)lkTall(130,null,()=>{gkB('prodr',812+i*46,122,[24,70,28,18],tbProducer);if(on)tbGlow(g,812+i*46,125,14,.5*tbFl(6,i),'255,140,50')});if(F.lim==='o2')limTag(786,56,150,104)}
 /* the reversing valve on the main: its lever swings over when the flame changes side */
 {const vx=e===1?740:752,vy=e===1?352:350,f=tbFlame(T);gkB('gvalve',vx,vy,[20,16,22,18],q=>{q.fillStyle='rgba(0,0,0,.28)';lkRR(q,-13,-4,32,18,3);q.fill();lkBox(q,-15,-10,30,20,12,GKC.iron,{r:3});irRivBox(q,-15,2.6,30,7.4);lkCyl(q,0,-2,8,5,GKC.brass,{z:12,k:.6})});g.save();g.translate(vx,vy-12);g.rotate(f.d*.7*f.k);SK.line(g,0,0,0,-18,'#2a2d33',4);SK.line(g,-.5,0,-.5,-18,GKC.brass,2.4);g.fillStyle='#e8c878';SK.circ(g,0,-18,3);g.fill();g.restore()}}}

/* ===== the skimmings tub (era 2 on: the engine's slag pot) =====
   Scum and broken glass raked off the furnace go into an iron tub and are wheeled away. */
{const D0=drawSlag;drawSlag=function(x,y,s,k){if(FUT())return D0(x,y,s,k);k=k||0;ctx.save();ctx.translate(x,y);ctx.scale(s,s);const p=SHAPES[k&7],c=['#5f7f70','#7a8a78','#8a7a58','#5a7480'][k&3];poly(p,.3);ctx.fillStyle='rgba(10,12,14,.6)';ctx.fill();poly(p,0);ctx.fillStyle=c;ctx.fill();ctx.fillStyle='rgba(232,226,206,.5)';ctx.beginPath();ctx.ellipse(-.2,-.25,.42,.24,.4,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(.15,.05,.3,.09);ctx.restore()}}
{const O0=drawOvnSide;drawOvnSide=function(){if(!tbOn())return O0();if(!slagOn()||!inView(780,900,320))return;const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),b=F.SB,sy=POS.slagp;
 const tub=(x,y,f)=>{const n=Math.round(f*4);dpB(x-28,y-14,56,28,18);lkTall(y+16,null,()=>gkB('stub'+n,x,y,[36,34,40,28],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-27,-10,62,34,5);q.fill();for(const X of[-18,18]){lkCyl(q,X,16,5,4,'#1d1f23')}lkBox(q,-29,-15,58,33,18,GKC.iron,{z:4,r:4,front:'#4a4f56'});irRivBox(q,-29,18-22*OK,58,18*OK);const Y=-15-22*OK;q.fillStyle='#1c1e22';lkRR(q,-25,Y+3.5,50,26,2);q.fill();if(n){q.save();q.beginPath();q.rect(-25,Y-14,50,43.5);q.clip();gkCullet(q,0,Y+19,24,9,4+n*5,9,3.6);q.restore()}q.fillStyle='rgba(255,255,255,.25)';q.fillRect(-25,Y+29,50,1.1)}))};
 gkB('scum',sy.x,sy.y,[74,52,74,52],q=>{for(let i=0;i<9;i++){const a=i/9*TAU;gkCullet(q,Math.cos(a)*56,Math.sin(a)*36+4,10,4.4,13,i*3,3)}});
 if(!(b&&b.t/6>.42&&b.t/6<.6))tub(x,y,b&&b.t/6>=.6?0:f);
 if(b){const k=b.t/6,go=k<.4,p=go?ease(k/.4):k<.6?1:1-ease((k-.6)/.4),bx=lerp(sy.x,x+4,p),by=lerp(sy.y,y+44,p),an=go?Math.atan2(y+44-sy.y,x+4-sy.x):Math.atan2(sy.y-y-44,sy.x-x-4);barrowMan('tsk',bx,by,an,go?null:'cullet2',k>=.4&&k<.6)}
 if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=4;SK.rr(g,x-34,y-32,68,56,9);g.stroke()}
 txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+40,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-44,y:y+33,w:88,h:14})}}

/* ===== the finishing shop (eras 0–2; the engine's ladle furnace) =====
   The mouth of the bottle is heated again in a glory hole, fired with crude oil, and the finisher (the "gaffer") sits in his chair and shapes the lip
   with a tool. The trays of bottles stand on the table between the men while they work. */
const TBGH=i=>{const a=(.2+i*.3)*PI;return[Math.cos(a)*39,10+Math.sin(a)*39*.48-27*OK,Math.sin(a)]};
function tbGloryArt(q){const B=GKC.brick,r=40,k=.48;q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(6,16,48,24,0,0,TAU);q.fill();gkStack(q,0,-6,11,8,118,GKC.brick2,{hoops:[96],lit:1});lkCyl(q,0,14,r*1.12,6,GKC.stone,{k:.5});lkCone(q,0,10,r,r*.98,52,B,{k});gkBrickC(q,0,10,r,r*.98,2,52,k,6);gkHoop(q,0,10,44,r+1.4,k,4);gkHoop(q,0,10,6,r+1.4,k,3.4);
 const y=10-52*OK,g1=q.createRadialGradient(-16,y-14,2,0,y,r*1.15);g1.addColorStop(0,lkL(B,.52));g1.addColorStop(.45,lkL(B,.1));g1.addColorStop(1,lkL(B,-.44));q.fillStyle=g1;const D=()=>{q.beginPath();q.ellipse(0,y,r,r*k,0,0,PI);q.bezierCurveTo(-r,y-26,-r*.5,y-34,0,y-34);q.bezierCurveTo(r*.5,y-34,r,y-26,r,y);q.closePath()};D();q.fill();q.save();D();q.clip();q.strokeStyle='rgba(46,20,12,.36)';q.lineWidth=.8;for(let j=1;j<6;j++){const u=1-j/6.4,Y=y-28*Math.sqrt(1-u*u)*.9;q.beginPath();q.ellipse(0,Y,r*u,r*u*k,0,0,PI);q.stroke();for(let i=0;i<=8;i++){const a=(i+(j&1)*.5)/8*PI;q.fillStyle='rgba(46,20,12,.32)';q.fillRect(Math.cos(a)*r*u,Y+Math.sin(a)*r*u*k,.8,5)}}q.restore();lkCone(q,0,-2,12,9,14,GKC.brick2,{z:52});gkBrickC(q,0,-2,12,9,52,66,.36,5);
 for(let i=0;i<3;i++){const[X,Y,s]=TBGH(i);gkSoot(q,X,Y-9,15,22,.6);gkWarm(q,X,Y,26,.65);const g2=q.createRadialGradient(X,Y,1,X,Y,9);g2.addColorStop(0,'#fff8dc');g2.addColorStop(.6,'#ffb748');g2.addColorStop(1,'#d8560f');q.fillStyle='#3a2018';q.beginPath();q.ellipse(X,Y,(7+3*s)*.95,10.4,0,0,TAU);q.fill();q.fillStyle='#c98864';q.beginPath();q.ellipse(X,Y,(6.4+2.6*s)*.95,9.4,0,0,TAU);q.fill();q.fillStyle=g2;q.beginPath();q.ellipse(X,Y,(4+2.6*s)*.95,6.8,0,0,TAU);q.fill()}gkWear(q,-48,-92,96,130,.55,7)}
function tbChair(g,x,y,dir,k,work,c){/* a wooden seat with two long rails; the pipe or the snap case is rolled on them */
 dpB(x-22,y-6,44,18,14);lkTall(y+13,null,()=>{const g=ctx;gkB('chairb',x,y,[30,20,32,20],q=>{q.fillStyle='rgba(0,0,0,.28)';lkRR(q,-23,-2,54,18,3);q.fill();for(const s of[-21,16])lkBox(q,s,-4,5,18,12,GKC.wood2,{r:1});lkBox(q,-18,-3,36,14,3,GKC.wood,{z:9,r:1.5,front:GKC.wood2})});tbMan(gPer(k,'d',0),x,y+2,0,0,c,false);
  gkB('chairr',x,y,[30,20,32,20],q=>{for(const s of[-24,18]){lkBox(q,s,-9,6,24,4,GKC.wood,{z:15,r:1,front:GKC.wood2});q.fillStyle='#8b929a';q.fillRect(s+.6,-8.6-19*OK+1,4.8,22)}});
  const r=work&&!RM?Math.sin(T*5+x)*3:0,py=y-7+r*.3;gkPipe(g,x-dir*27,py,x+dir*25,py);const bx=x+dir*34;glassBottle(g,bx,py,.62,work?.45:.05);if(work)tbGlow(g,bx+7,py,13,.45)})}
drawLF=(f=>function(){if(FUT()||era()>2)return f();if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,220))return;const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),work=!!L,fy=cy-66,q=lv('lfq');
 /* the oil barrel on its stand and the feed pipe */
 gkB('oilb',cx+66,fy+2,[42,26,28,24],q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(-14,10,38,9);lkPipe(q,[[-16,8,8],[-36,8,8]],3,GKC.iron);for(const X of[-14,10])lkBox(q,X,2,5,12,10,GKC.wood2,{r:1});q.fillStyle=gkV(q,-18,6,lkL(GKC.wood,.34),GKC.wood,lkL(GKC.wood2,-.4));q.beginPath();q.moveTo(-18,-15);q.quadraticCurveTo(0,-20,18,-15);q.lineTo(18,4);q.quadraticCurveTo(0,9,-18,4);q.closePath();q.fill();q.strokeStyle='rgba(40,20,8,.4)';q.lineWidth=.8;for(const u of[-10,-5,0]){q.beginPath();q.moveTo(-18,u);q.lineTo(18,u);q.stroke()}for(const X of[-12,9]){q.fillStyle=gkV(q,-18,6,'#8b929a','#2a2d33');q.fillRect(X,-17,3,23)}q.fillStyle=lkL(GKC.wood2,-.1);q.beginPath();q.ellipse(18,-5.4,3.4,9.6,0,0,TAU);q.fill()});
 irGlow(cx,fy+40,70,24,'#ff8a2e',.3*(work?1:.6)*gkFl(4));
 lkTall(fy+30,[cx-40,fy-60,cx+40,fy+10],()=>{gkB('glory',cx,fy,[56,104,62,48],tbGloryArt);for(let i=0;i<3;i++){const[X,Y]=TBGH(i);tbGlow(ctx,cx+X,fy+Y,24,.7*tbFl(8+i,i)*(work?1:.6))}});
 /* the table with the tray on it */
 dpB(cx-38,cy-14,76,34,12);gkB('gtable',cx,cy,[46,34,50,36],q=>{q.fillStyle='rgba(0,0,0,.3)';lkRR(q,-37,-14,84,44,3);q.fill();for(const X of[-38,32])for(const Y of[-14,17])lkBox(q,X,Y,6,6,10,GKC.wood2,{r:1});lkBox(q,-41,-20,82,46,5,GKC.wood,{z:9,r:2,front:GKC.wood2});gkWood(q,-39,-27,78,41,8,0,lkL(GKC.wood,.05))});{const l=L||LADLES.find(l=>l.state!=='carried'&&hyp(l.x-cx,l.y-cy)<14);if(l)drawLadle(l)}/* (also the tray that is done and waits for the carriers) */
 /* the finishers in their chairs; a third chair comes with better finishing */
 tbChair(g,cx-70,cy+34,1,'tf0',work,'#4a5a6a');tbChair(g,cx+72,cy+34,-1,'tf1',work,'#6a5a4a');if(q>=6)tbChair(g,cx+2,cy+58,1,'tf2',work,'#56614f');
 /* the man who warms the necks at the glory hole, the bottle held in a snap case on a long rod */
 const c=work&&!RM?(T*.5)%1:.3,px=cx-36,py=fy+58,out=c>.6?Math.sin((c-.6)/.4*PI):0,[hx,hy]=TBGH(2),tx=cx+hx-out*8,ty=fy+hy+out*11;lkTall(py,null,()=>{const g=ctx;gkPipe(g,px+6,py-18,tx,ty);if(out>.1)gkBotS(g,tx,ty+6,.6,.6,GKBC[0]);tbMan(gPer('tfw','u',0),px,py,0,0,'#6d5548',false)})})(drawLF);

/* ===== the mixing room after 1885 =====
   Without the batch tower the brick mixing room of era 0 stays (also when it stands closed later). With it: a tower where everything falls
   from the top down – bins, weigh car, rotating drum, batch wagon – with a bucket elevator from the sand skip and a drum dryer for the sand. */
const tbTW={w:72,yb:46,yt:-46,h:214};
function tbTowerArt(q,lit){const G=tbTW,H=G.h*OK,x0=-G.w,x1=G.w,w=x1-x0,yb=G.yb,top=yb-H;lkBox(q,x0-6,G.yt,w+12,G.yb-G.yt+6,5,GKC.stone,{r:2});
 /* the front is open: boards at the back in lamp light, then the brick foot below */
 q.fillStyle='#1d1712';q.fillRect(x0,top,w,H);gkWood(q,x0+3,top+2,w-6,H-4,8,1,'#5a4330');{const l=q.createRadialGradient(6,top+72,6,0,top+70,92);l.addColorStop(0,lit?'rgba(255,206,130,.55)':'rgba(180,190,200,.12)');l.addColorStop(.5,lit?'rgba(255,170,90,.12)':'rgba(0,0,0,.1)');l.addColorStop(1,'rgba(10,6,4,.5)');q.fillStyle=l;q.fillRect(x0,top,w,H)}q.fillStyle='rgba(0,0,0,.4)';q.fillRect(x0,top,w,5);q.fillRect(x0+6,top,5,H);
 q.fillStyle=gkH(q,x0,x1,lkL(GKC.brick,.2),GKC.brick,lkL(GKC.brick2,-.25));q.fillRect(x0,yb-30,w,30);gkBrick(q,x0,yb-30,w,30,4.4);q.fillStyle=gkH(q,x0,x1,'#c9b397','#75654f');q.fillRect(x0-1,yb-32,w+2,3);
 for(const x of[-54,-28]){if(lit)gkWarm(q,x,yb-14,15,.4);gkArch(q,x,yb-7,11,16,lit?.35:-1,{e:3,col:'#d8c5a6'})}gkArch(q,40,yb,24,26,-1,{e:4,col:'#d8c5a6'});
 /* the three bins under the roof: sand, soda ash, limestone */
 for(const[x,c]of[[-46,'#d8c491'],[0,'#efece2'],[46,'#cfc4a8']]){const P=e=>{q.beginPath();q.moveTo(x-21-e,top+4-e);q.lineTo(x+21+e,top+4-e);q.lineTo(x+21+e,top+21);q.lineTo(x+5+e,top+39);q.lineTo(x-5-e,top+39);q.lineTo(x-21-e,top+21);q.closePath()};q.fillStyle=gkH(q,x-23,x+23,lkL(GKC.wood,.2),GKC.wood2);P(2);q.fill();q.fillStyle='#1e150f';P(-1);q.fill();q.save();P(-1);q.clip();q.fillStyle=gkH(q,x-20,x+20,lkL(c,.3),c,lkL(c,-.35));q.beginPath();q.moveTo(x-21,top+13);q.quadraticCurveTo(x,top+3,x+21,top+13);q.lineTo(x+21,top+40);q.lineTo(x-21,top+40);q.fill();for(let i=0;i<30;i++){q.fillStyle=hsh(i*3+x)>.5?lkL(c,.4):lkL(c,-.3);q.fillRect(x-18+hsh(i*5+x)*36,top+12+hsh(i*7+x)*24,1.4,1)}q.restore();q.fillStyle='#3a3e44';q.fillRect(x-23,top+19,46,2.4);irRivL2(q,x-20,top+19.6,x+20,6);lkBox(q,x-6,top+37,12,4,4,GKC.iron,{r:1})}
 /* floor beams, the weigh car's rail, posts and braces */
 for(const y of[top+58,yb-34]){q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x0,y+6,w,4);q.fillStyle=gkV(q,y,y+6,lkL(GKC.wood,.24),GKC.wood2);q.fillRect(x0,y,w,6)}q.fillStyle='#a9b1ba';q.fillRect(x0+6,top+56.5,w-12,1.8);
 for(const x of[x0,-26,20,x1-7]){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+7,top+4,2.6,H-36);q.fillStyle=gkH(q,x,x+7,lkL(GKC.wood,.32),GKC.wood,lkL(GKC.wood2,-.2));q.fillRect(x,top,7,H-30)}
 lkCone(q,-46,top+77,5,15,20,GKC.iron,{bands:[[15,3,GKC.iron2]],open:'#1a1c20'});lkBox(q,-37,yb-44,11,9,9,GKC.iron2,{r:1});lkBox(q,23,yb-40,11,6,6,GKC.iron2,{r:1});
 /* a lamp under the middle floor */q.fillStyle='#22252a';q.fillRect(6,top+64,1.4,8);q.beginPath();q.moveTo(1,top+75);q.lineTo(6.7,top+70);q.lineTo(12.4,top+75);q.fill();q.fillStyle=lit?'#fff0bc':'#8d8a78';q.beginPath();q.arc(6.7,top+76,2.4,0,PI);q.fill();
 const R=gkRoof(q,x0,G.yt,w,G.yb-G.yt,G.h,34,6);{const y=R.yr;lkBox(q,-34,y-6,68,14,16,GKC.wood2,{r:1});q.fillStyle='#241912';for(let i=0;i<4;i++)q.fillRect(-31,y+8-2.6-i*2.1,62,1.1);gkRoof(q,-34,y-6,68,14,16,8,4)}gkWear(q,x0-6,-190,w+12,240,.45,8)}
function tbTower(g,cx,cy,t,o){const G=tbTW,run=o.run||0,on=run>0&&!o.closed,lit=on?1:0;if(on)irGlow(cx-40,cy+54,60,18,'#ffb45a',.22);const fn=()=>{gkB('tower'+lit,cx,cy,[92,206,96,62],q=>tbTowerArt(q,lit));tbTowerLive(ctx,cx,cy,t,o,on,run)};lkTall(cy+G.yb,[cx-76,cy-170,cx+76,cy+20],fn)}
function tbTowerLive(g,cx,cy,t,o,on,run){const G=tbTW,H=G.h*OK,top=G.yb-H,tt=RM?1.2:t;g.save();g.translate(cx,cy);
 /* weigh car: stops under each bin, then over the funnel */
 {const u=on?(tt*.16)%1:.02,st=[[-46,'#d8c595'],[0,'#f2efe6'],[46,'#cfc6b2'],[-46,'']],i=floor(u*4),q=u*4-i,a=st[i][0],b=st[(i+1)%4][0],x=q<.55?a:lerp(a,b,ease((q-.55)/.45)),fall=on&&i<3&&q<.45,n=i===3?(q<.45?3:0):i+(q>.2?1:0),y=top+50;
  if(fall){g.fillStyle=st[i][1];g.globalAlpha=.85;g.fillRect(x-2.4,top+41,4.8,y-top-46);g.globalAlpha=1}
  for(let k=0;k<n&&k<3;k++){g.fillStyle=st[k][1];g.beginPath();g.ellipse(x,y-7-k*1.6,10-k*2,2.6,0,PI,TAU);g.fill()}
  gkB('wcar',x,y,[15,12,15,10],q=>{for(const X of[-7,7]){q.fillStyle='#15161a';q.beginPath();q.arc(X,5,3,0,TAU);q.fill();q.fillStyle='#8b929a';q.beginPath();q.arc(X-.4,4.6,1.2,0,TAU);q.fill()}q.fillStyle=gkH(q,-13,13,'#e0b45c','#b07d30','#6e4c1c');q.beginPath();q.moveTo(-13,-8);q.lineTo(13,-8);q.lineTo(9,4);q.lineTo(-9,4);q.fill();q.fillStyle='rgba(255,246,214,.6)';q.fillRect(-13,-8,26,1.2)});
  if(on&&i===3&&q<.45){g.fillStyle=BATCH;g.globalAlpha=.8;g.fillRect(-48.4,y+4,4.8,20);g.globalAlpha=1}}
 /* the drum: an inclined iron barrel; the hoops and the paddle marks run round it */
 g.save();g.translate(-4,G.yb-54);g.rotate(.09);const L=66,R=15;gkB('mdrum',0,0,[44,20,44,20],q=>{q.fillStyle=gkV(q,-R,R,'#59616a','#c0c8d0','#7b838c','#34383e');lkRR(q,-37,-R,74,2*R,7);q.fill();irRivL2(q,-32,-2,32,6);q.fillStyle='rgba(20,22,26,.25)';q.fillRect(-37,8,74,7)});
 g.fillStyle='rgba(20,24,28,.4)';for(let i=0;i<6;i++){const a=((on?tt*1.9:0)+i/6*TAU)%TAU,v=-Math.cos(a);if(Math.sin(a)>0)g.fillRect(-L/2+6,v*R-.8,L-12,1.8)}
 gkB('mhoop',0,0,[44,20,44,20],q=>{for(const x of[-29,-2,26]){q.fillStyle=gkV(q,-R-1.6,R+1.6,'#6b737c','#2a2d33');q.fillRect(x,-R-1.6,4,2*R+3.2)}q.fillStyle=gkV(q,-R-2.6,R+2.6,'#f0cd80','#a87a30','#5a3e16');q.fillRect(8,-R-2.6,5.4,2*R+5.2)});
 g.fillStyle='rgba(60,40,10,.6)';for(let i=0;i<8;i++){const k=((i/8+(on?tt*.5:0))%1);g.fillRect(8,-R-2.4+k*(2*R+3),5.4,1.2)}
 if(on){g.fillStyle=BATCH;g.beginPath();g.ellipse(L/2+5,2,3.4,8,0,0,TAU);g.fill()}g.restore();
 if(o.tapping)batchFall(35,G.yb-46,40,G.yb-3,1.1);
 if(on)SK.parts(4,.8,23,t,(f,a)=>{g.fillStyle=`rgba(236,230,214,${.2*(1-f)*min(1,f*6)*run})`;SK.circ(g,(a-.5)*58,G.yt-H+6-f*26,3+f*8);g.fill()});g.restore()}
/* the rotary sand dryer: a fire at one end of a long turning drum; wet sand in, dry sand out */
function tbDryer(on){const x=112,y=1320,tt=RM?0:T;gkB('dryer',x,y,[126,84,130,40],q=>{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(-108,14,206,16);for(const X of[-58,46])gkBlock(q,X,2,20,24,12,{col:GKC.stone,s:5});lkCyl(q,-64,10,3,1,GKC.iron);
  q.fillStyle=gkV(q,-19,16,'#6b5a4c','#cbb9a4','#8a7868','#3a2f27');lkRR(q,-74,-19,152,35,6);q.fill();for(const X of[-40,-14,12,38]){q.fillStyle='rgba(30,22,16,.35)';q.fillRect(X,-19,1,35);irRivL2(q,X-3,-14,X-3,4)}for(const X of[-56,50]){q.fillStyle=gkV(q,-21,18,'#8b929a','#33373d');q.fillRect(X,-21,8,39)}q.fillStyle=gkV(q,-21,18,'#e8c47a','#6e4c1c');q.fillRect(-7,-21,6,39);
  /* the brick firebox and chimney (west), the heap of dry sand (east) */gkStack(q,-98,-14,8,6,84,GKC.brick2,{hoops:[60],lit:1});gkBlock(q,-114,-18,40,42,40,{});gkWarm(q,-94,16,22,.6);gkArch(q,-94,23,14,16,.55,{e:3});lkCone(q,-66,-10,5,12,14,GKC.iron,{z:32,open:'#6e5a38'});gkHeap(q,94,17,22,9,26,'#dcca9a',5)});dpB(x-114,y-18,40,42,40);dpB(x-74,y-8,152,30,34);
 if(on){g.fillStyle='rgba(20,14,10,.35)';for(let i=0;i<6;i++){const a=((tt*1.2)+i/6*TAU)%TAU;if(Math.sin(a)>0)g.fillRect(x-46,y-1.5-Math.cos(a)*16-.8,94,1.6)}tbGlow(g,x-94,y+15,24,.6*tbFl(8),'255,150,60');batchFall(x+78,y+4,x+90,y+8,.6);SK.parts(3,.4,31,T,(q,a)=>{g.fillStyle=`rgba(110,104,98,${.3*(1-q)*min(1,q*6)})`;SK.circ(g,x-98+q*14,y-74-q*34+(a-.5)*5,3+q*9);g.fill()})}}
{const D0=drawCowpers;drawCowpers=function(){if(FUT()||!rjEra())return D0();tbDryer(rjRun()>0&&!rjClosed())}}
{const E0=SK2.elFurnace;SK2.elFurnace=function(g,x,y,t,o){if(FUT())return E0(g,x,y,t,o);tbTower(g,x,y,t,o||{})}}
{const R0=drawRJ;drawRJ=function(){if(FUT()||rjGone())return R0();if(!rjEra()){if(era()===0)return R0();const o=tbAs0;tbAs0=1;try{return R0()}finally{tbAs0=o}}
 if(!inView(116,1678,560))return;const cl=rjClosed(),run=rjRun();drawOreTrain();drawCoke();drawCowpers();gkTower();gkRjChutes([RJX+40,RJY+tbTW.yb],cl);
 tbTower(g,RJX,RJY,T,{run,tapping:RJ.tapping,closed:cl});
 /* the bucket elevator climbs from the skip to the bins under the roof */
 lkTall(RJY+tbTW.yb+1,null,()=>{const g=ctx,a=[POS.skip.x+36,POS.skip.y-50],b=[RJX-tbTW.w+4,RJY+tbTW.yb-tbTW.h*OK+6],mv=run>0&&S.rj.ore>0&&!cl,dx=b[0]-a[0],dy=b[1]-a[1];
  gkB('elev',a[0],a[1],[24,Math.abs(dy)+24,dx+30,90],q=>{for(const k of[.3,.62]){const x=dx*k,y=dy*k;q.fillStyle=gkH(q,x-3,x+3,lkL(GKC.wood,.3),GKC.wood2);q.fillRect(x-3,y+6,6,30+k*62);lkBox(q,x-6,y+34+k*62,12,7,4,GKC.stone,{r:1})}for(const[c,w,o]of[['#2a1d13',18,1.4],[GKC.wood2,16,0],[GKC.wood,13,-.8],['#1a1512',8,0]])SK.line(q,o*.4,o,dx+o*.4,dy+o,c,w);SK.line(q,-6.4,-2,dx-6.4,dy-2,'rgba(255,226,184,.5)',1);const n=12;for(let i=1;i<n;i++){const x=dx*i/n,y=dy*i/n,l=hyp(dx,dy),nx=-dy/l*7.6,ny=dx/l*7.6;SK.line(q,x-nx,y-ny,x+nx,y+ny,'rgba(40,20,8,.35)',1)}lkBox(q,dx-14,dy-6,28,16,20,GKC.wood,{r:1.5,front:GKC.wood2});gkWood(q,dx-14,dy+10-20*OK,28,20*OK,5,1,GKC.wood);lkBox(q,-15,-2,26,14,10,GKC.wood,{r:1.5,front:GKC.wood2})});
  const n=11,o=mv&&!RM?(T*.55)%1:0,an=Math.atan2(dy,dx);for(let i=0;i<n;i++){const k=(i+o)/n;if(k<.05||k>.93)continue;g.save();g.translate(lerp(a[0],b[0],k),lerp(a[1],b[1],k));g.rotate(an);g.fillStyle='#8f979f';g.fillRect(-4,-4.4,8,8.8);g.fillStyle=mv?(i%3===1?'#f2efe6':'#d8c595'):'#3a3f46';g.fillRect(-2.6,-3.2,5.6,6.4);g.restore()}});
 gkRjSacks(cl);if(cl)gkRjShut();else gkRjScale()}}

/* ===== the lehr in eras 1–2 =====
   The same brick tunnel as in 1885, longer and wider, with six rows of pans. In 1905 parts of it have the roof on and it is fired with gas from the side. */
SK.mould=tbBorrow(SK.mould);
const TBL={x0:-116,x1:132,y0:-62,y1:62,fb:28,rail:[0,1,2,3,4,5].map(r=>-46+r*19),run:88,S:11,hb:36,door:[[-104,13],[-86,13]]};
function tbVault(q,x,w){/* a piece of the vault left on: brick rings seen from above, lit on the back */const y0=TBL.y0-10-40*OK,y1=TBL.y1+9-11*OK;q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+w,y0+8,5,y1-y0+4);q.fillStyle=gkV(q,y0,y1,lkL(GKC.brick,-.2),lkL(GKC.brick,.36),lkL(GKC.brick,.06),lkL(GKC.brick,-.3));lkRR(q,x,y0,w,y1-y0+3,3);q.fill();gkBrick(q,x,y0,w,y1-y0+3,5.4,.9);q.fillStyle='rgba(255,226,196,.45)';q.fillRect(x,y0+3,1.2,y1-y0-4);q.strokeStyle='#3a3e44';q.lineWidth=2.4;q.beginPath();q.moveTo(x+w/2,y0);q.lineTo(x+w/2,y1+2);q.stroke()}
{const P0=drawPit;drawPit=function(){if(!tbOn())return P0();const p=POS.pit;if(!inView(p.x,p.y,230))return;const e2=era()===2,o=tbAs0;tbAs0=1;
 try{gkPitDraw(e2?TBL2:TBL,i=>{const x=-68+(i%4)*30,l=floor(i/4);return[[x,-46+l*38],[x,-27+l*38]]})}finally{tbAs0=o}}}
const TBL2=Object.assign({},TBL,{key:'g',roof(fire){const p=POS.pit;gkB('lehrv',p.x,p.y,[10,112,150,92],q=>{tbVault(q,TBL.x1-56,22);tbVault(q,TBL.x1-24,22)});
 gkB('lehrgas',p.x,p.y,[100,-50,130,96],q=>{lkPipe(q,[[-84,84,6],[86,84,6]],3.4,GKC.brass);for(let i=0;i<4;i++)lkCyl(q,-64+i*40,80,2.6,9,GKC.iron,{})});for(let i=0;i<4;i++)tbGlow(ctx,p.x-64+i*40,p.y+72,11,.6*fire*tbFl(9,i),'255,170,80')}});

/* ===== shadows on the floor of what is drawn here and in 5z_glass.js (see 5o_depth.js) ===== */
const gkDome=(x,y,r,h,d)=>dpProf(x,y,[[0,r],[h,r],[h+d*.6,r*.8],[h+d,r*.3]]),gkHouse=(A,x,y,w,d,h,rh)=>{A(dpBox(x,y,w,d,h));A(dpBox(x,y+d*.3,w,d*.4,h+rh*.6))};
function gkCast(A){const e=era();if(FUT())return;
 /* the mixing room or the batch tower, water tower, soda sheds, washers or the dryer, the weigh beam */
 if(!rjGone()){const tw=rjEra(),n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,c=lv('cowper')?min(4,1+floor(lv('cowper')/5)):0;
  if(tw){gkHouse(A,RJX-tbTW.w,RJY-46,2*tbTW.w,92,150,30);A(dpBar(POS.skip.x+36,POS.skip.y-38,14,RJX-64,RJY+40,140,7));A(dpBox(-2,1302,40,42,34));A(dpBox(38,1312,152,30,30));A(dpMound(206,1337,22,9,18))}
  else{gkHouse(A,RJX-BH.w/2,RJY-BH.d/2,BH.w,BH.d,BH.h,36);if(c)for(let i=0;i<c;i++)A(dpBox(-17+i*70,1328,62,32,22));else A(dpMound(216,1340,30,11,20));A(dpBox(POS.skip.x-30,POS.skip.y-76,58,33,10));A(dpCyl(POS.skip.x+35,POS.skip.y-69,3,70))}
  A(dpCyl(334,1532,24,126));A(dpBox(310,1464,48,40,24));if(n)for(let i=0;i<n;i++)gkHouse(A,-230+i*52,1300,48,42,50,20);else A(dpMound(-128,1308,40,14,18));
  A(dpBar(287,1716,10,370,1776,10,6));A(dpBar(334,1748,10,444,1748,10,5));if(tw){A(dpBar(-56,1336,30,-56,1748,30,6));A(dpBar(-56,1748,30,-16,1772,30,6))}}
 for(const s of SRC){if(!s.yard||!s.open())continue;const q=gkYQ(s),k=q/16;if(q>1)A(dpMound(s.x,s.y+26+(1-k)*10,28+58*k,20+42*k,18+52*k))}
 if(e<3){const x=F.x,y=F.y;
  if(e===0){const r=convR()*1.28;A(gkDome(x,y+gkPF,r,gkPWH,gkPDH));A(dpCyl(x,y+gkPF,r*.24,142))}
  else if(e===1){A(dpBox(x-104,y-62,148,120,52));A(dpBox(x-92,y-176,126,56,62));A(dpBox(x-92,y+120,126,56,52));A(gkDome(x+TB1.wx,y+TB1.wy,TB1.wr,TB1.wh,16));A(dpProf(x+88,y-128,[[0,20],[206,12]]));A(dpBox(x-124,y-24,22,54,18))}
  else{A(dpBox(x-66,y-98,84,156,54));A(dpBox(x-72,y-158,96,50,86));A(dpProf(x+62,y-116,[[0,19],[216,11]]));A(dpCyl(x+TB2.pot[0],y+TB2.pot[1],30,TB2.pz));A(dpBox(x-90,y-24,23,46,18))}
  if(e>0){gkHouse(A,690,78,88,52,56,22);A(dpCyl(768,88,7,112));for(let i=0,n=lv('kalk')?min(3,1+floor(lv('kalk')/6)):0;i<n;i++)A(dpBox(932+i*36,90,32,32,44));for(let i=0,n=lv('o2')?min(3,1+floor(lv('o2')/4)):0;i<n;i++)A(dpCyl(812+i*46,122,17,72))}
  if(B_('lf')){const c=POS.lf;A(gkDome(c.x,c.y-56,40,52,26));A(dpCyl(c.x,c.y-72,10,118));A(dpBox(c.x+48,c.y-66,36,18,30))}
  const p=POS.pit,G=e?TBL:LH,X=p.x+G.x0,W=G.x1-G.x0;A(dpBox(X,p.y+G.y0-15,W,11,40));A(dpBox(X-8,p.y+G.y0-10,G.fb+12,G.y1-G.y0+18,44));A(dpCyl(X+8,p.y+G.y0-8,9,112));A(dpBox(X+G.fb,p.y+G.y1,W-G.fb,9,11));A(dpBox(POS.koklag.x-61,POS.koklag.y-30,122,64,9))}
 for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const q=mbGeo(u),M=MBU[u];if(!q||M.kind==='eaf')continue;if(M.kind==='sm')A(dpBox(q.cx-84,q.cy-68,168,136,46));else if(M.ld){A(dpBox(q.cx-84,q.cy-72,84,156,54));A(dpBox(q.cx-90,q.cy-132,96,50,86));A(dpProf(q.cx+44,q.cy-90,[[0,19],[216,11]]));A(dpCyl(q.cx+76,q.cy+40,30,40))}else A(gkDome(q.cx,q.cy+gkPF,M.R*1.28,gkPWH,gkPDH))}}
DPG.push(gkCast);

/* ===== smoke in the early eras: from the chimneys, thin black coal smoke – no rust-coloured fume ===== */
{const P0=plume;plume=function(x,y,col,amt,h,n,life,wind){if(FUT()||era()>4)return P0(x,y,col,amt,h,n,life,wind);const e=era();
 if(e<3&&x===RJX&&y===RJY-250)return;/* the mixing room makes no smoke */
 if(e<3&&x===-156&&y===1228)return;if(e<3&&x===POS.pit.x&&y===POS.pit.y-30)return P0(x-112,y-70,SMK.grey,amt*.35,160,n,life,wind);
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
 '{0} er revet · +{1} t skrap til skrapplassen':'{0} taken down · +{1} t of cullet to the cullet yard','+{0} t skrap':'+{0} t cullet','Mens ovnen smelter/blåser, trenger den mer enn anlegget klarer, så den går saktere. Snittet er lavere fordi ovnen også lader og tapper. Oppgrader anlegget til minst {0} t/min.':'While the furnace melts it needs more than this can deliver, so it melts slower. The average is lower because the furnace is also filled and emptied. Upgrade to at least {0} t/min.','Anlegget holder følge med ovnen. Snittet er lavere enn kapasiteten fordi ovnen også lader og tapper.':'This keeps up with the furnace. The average is lower than the capacity because the furnace is also filled and emptied.','{0} masseljern solgt · +{1}':'{0} sacks of washed sand sold · +{1}','{0} masseljern ligger igjen for salg.':'{0} sacks of washed sand are left for sale.',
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
