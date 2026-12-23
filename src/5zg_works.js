/* ---------- Molten Glass: signs, the way of the glass, dirt, brooms, desks, freight, light and words of the works by era ----------
   Loaded after 5z_glass.js. The ground, halls and surroundings are in 5p_floor.js, people in 5p_people.js, vehicles and hoists in 5p_move.js. */
/* name plates: a white enamel sign with a bar in the hall's colour (the plate is the only box drawn as h 20, r 10, no edge) */
{const BX0=SK.box;SK.box=function(g,x,y,w,h,fill,edge,r){if(!(h===20&&r===10&&edge===null))return BX0(g,x,y,w,h,fill,edge,r);
 g.fillStyle='rgba(0,0,0,.28)';SK.rr(g,x+1,y+2,w,h,4);g.fill();g.fillStyle='#f7f3e6';SK.rr(g,x,y,w,h,4);g.fill();g.fillStyle=mix(fill,'#2a5a54',.35);SK.rr(g,x+2,y+3,3.4,h-6,1.5);g.fill();g.strokeStyle='rgba(47,74,70,.55)';g.lineWidth=1;SK.rr(g,x+.5,y+.5,w-1,h-1,4);g.stroke()}}
/* the closed batch yard is only faded, not blackened */
{const RJ0=drawRJ;drawRJ=function(){RJ0();const t=wgTier();if(t<2||!rjClosed()||rjGone()||FUT()||!inView(-368,570,560))return;const a=ZN.rjsup,b=ZN.rj;g.fillStyle='rgba(206,216,210,.34)';g.fillRect(a.x0,a.y0,a.x1-a.x0,b.y1-a.y0)}}
/* no safety striping anywhere: a painted trim strip instead */
SK.hazardBar=function(g,x,y,w,h){const t=wgTier();g.fillStyle=t===0?'#2c2f35':t===1?'#3f5752':t===2?'#5d8f86':'#a8cfc8';SK.rr(g,x,y,w,h,1.5);g.fill();g.fillStyle='rgba(255,255,255,.22)';if(w>h)g.fillRect(x+1,y+.4,w-2,h*.3);else g.fillRect(x+.4,y+1,w*.3,h-2)};
hazPat=function(){const t=wgTier();return t===0?'#6a5a44':WGC[t].kerb};
CK.haz=function(q,x,y,w,h){q.fillStyle='#3f5752';q.fillRect(x,y,w,h)};
{const CR0=SK.car;SK.car=function(g,x,y,w,h){if(!wgTier())return CR0(g,x,y,w,h);SK.shadow(g,x+3,y+4,w*.55,h*.55,.25);SK.box(g,x-w/2,y-h/2,w,h,'#5d7570','#2c3b38',3);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-w/2+2,y-h/2+2,w-4,3)}}
/* the way of the glass through the works: 0–2 a trodden path (engine hook in 5h), 3–4 glass pavement lights set in the floor,
   5–8 a painted walkway with small arrows, 9+ a strip of clear glass in the white floor */
{const FS0=flowStroke;flowStroke=function(q,clip){const t=wgTier();if(!t)return FS0(q,clip);const K=WGC[t];q.save();if(clip){q.beginPath();q.rect(clip[0],clip[1],clip[2]-clip[0],clip[3]-clip[1]);q.clip()}q.lineCap='butt';q.lineJoin='round';
 const pth=p=>{q.beginPath();p.p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]))};
 for(const p of FLOW.paths){const w=p.m?1:.72;
  if(t===1){pth(p);q.strokeStyle='rgba(225,212,185,.13)';q.lineWidth=26*w;q.stroke();for(let d=16;d<p.L-8;d+=22){const a=flowAt(p,d);if(!a)continue;q.save();q.translate(a.x,a.y);q.rotate(a.a);q.fillStyle='#3a3f3b';SK.rr(q,-5.5*w,-7*w,11*w,14*w,1.5);q.fill();for(const o of[-3.4,3.4]){q.fillStyle='rgba(150,214,196,.75)';SK.circ(q,0,o*w,2.5*w);q.fill();q.fillStyle='rgba(240,255,250,.7)';SK.circ(q,-.8,o*w-.8,.8);q.fill()}q.restore()}
   q.beginPath();flowChev(q,p,132,5);q.strokeStyle='rgba(240,228,200,.6)';q.lineWidth=2;q.stroke()}
  else{pth(p);q.strokeStyle=t===2?'rgba(47,147,132,.55)':'rgba(79,179,164,.35)';q.lineWidth=27*w;q.stroke();pth(p);q.strokeStyle=t===2?K.path:'#e2f3f0';q.lineWidth=23.5*w;q.stroke();
   q.beginPath();flowChev(q,p,p.m?96:120,t===2?6:5);q.strokeStyle=t===2?'rgba(47,147,132,.7)':'rgba(79,179,164,.6)';q.lineWidth=2.2;q.stroke()}}
 q.restore()}}
/* keeps the once-a-second check of the route, without the light pulses */
flowPulse=function(){FLOW.chk-=1/60;if(FLOW.chk<=0){FLOW.chk=1;if(flowKey()!==FLOW.key){FLOW.key='';bakeFloor()}}};

/* ======================= dirt: sand, ash and broken glass ======================= */
for(const k in DF_PLATE)DF_PLATE[k]=0;
/* (called by the floor job, 5q, when the new floor's mask is ready)
   the colours the dust is painted with: a little darker than the floor it lies on */
function dfTone(){const t=wgTier(),D=t===0?[[120,108,86],[44,38,32],[150,130,94],[104,86,62]]:t===1?[[150,140,120],[74,68,60],[176,158,122],[128,112,92]]:[[168,164,148],[128,130,124],[190,180,152],[156,148,130]];for(let i=0;i<4;i++)for(let j=0;j<3;j++)DFC[i][j]=D[i][j];DF.atl=null}
/* no oil, no rust: both stamps are left empty */
{const DA0=dfAtlas;dfAtlas=function(){const A=DA0();for(const L of[A.oil,A.rust])for(const c of L)c.width=c.width;return A}}
/* how strongly the floor dirt shows (hook in 5j): cleaner by the era, and softer on a light floor */
function wgDirtA(){return[1,.95,.85,.7,.6,.42,.36,.32,.28,.2,.16,.14,.12,.1,.1][era()]}
{const G5=['#7fcfb4','#a9d6c4','#c9a35a','#d8efe8','#6fb0d8'],SANDC=['#d8c595','#e4ddca','#c9b383','#b8a478'];
 const set=(k,o)=>Object.assign(DBR[k],o),glass={cf:.45,sp:1.35,L:[['shard',7,1,3.4],['shard',1,3.4,6],['gsand',2.4,4,10]],S:[['sandy',3,7,17]],n:40,m:3},sand={L:[['grain',4,.6,1.6],['gsand',3,4,11],['powder',1.6,5,12]],S:[['sandy',3,8,18]],n:44,m:3,pal:'ore'};
 for(const k of['scrap','pellet'])set(k,glass);set('ore',sand);set('coal',{L:[['gsand',3,4,9]],S:[['sandy',1,4,8]],n:8,m:1,pal:'ore'});set('lime',Object.assign({},sand,{pal:'lime'}));
 set('spatter',{ps:.4,L:[['gdrop',6,.7,2],['shard',3,1,2.8],['thread',2,5,12],['gsand',1,4,8]],S:[['sandy',2,6,14]],n:40,m:2,cf:.25,sp:1.5});set('slag',Object.assign({},glass,{L:[['shard',6,1.2,4.4],['gdrop',2,1,2.4],['gsand',2,5,10]]}));
 set('scale',{cf:.4,sp:1.3,L:[['shard',5,.8,2.4],['thread',1,4,9],['gsand',2,4,9]],S:[['sandy',2,5,13]],n:26,m:2});set('torch',{cf:.35,sp:1.2,L:[['shard',6,.8,2.4],['gsand',2,4,8]],S:[['sandy',2,5,12]],n:28,m:2});set('water',{ps:1.1,cf:.2,sp:1.2,L:[['gsand',1,4,8]],S:[['wring',4,8,20],['wet',2,8,18]],n:6,m:4});
 const DB0=dbDraw;dbDraw=function(q,d){const R=dxRng(d.v),x=d.x,y=d.y,s=d.s,a=d.a;
  switch(d.t){case'shard':{const c=G5[d.v%5],n=3+(d.v>>3)%2;q.fillStyle='rgba(20,30,26,.28)';dbPoly(q,x+.6,y+.8,s,a,dxRng(d.v),n,.45);q.fill();q.fillStyle=rgba(c,.78);dbPoly(q,x,y,s,a,dxRng(d.v),n,.45);q.fill();q.strokeStyle='rgba(245,255,250,.75)';q.lineWidth=.4;q.stroke();return}
  case'gdrop':q.fillStyle='rgba(20,30,26,.3)';SK.circ(q,x+.5,y+.7,s);q.fill();q.fillStyle=rgba(G5[d.v%5],.85);SK.circ(q,x,y,s);q.fill();q.fillStyle='rgba(255,255,255,.8)';SK.circ(q,x-s*.35,y-s*.35,s*.3);q.fill();return;
  case'thread':q.strokeStyle='rgba(225,245,238,.6)';q.lineWidth=.45;q.beginPath();q.moveTo(x-Math.cos(a)*s/2,y-Math.sin(a)*s/2);q.quadraticCurveTo(x+(R()-.5)*s*.6,y+(R()-.5)*s*.6,x+Math.cos(a)*s/2,y+Math.sin(a)*s/2);q.stroke();return;
  case'gsand':for(let k=0;k<12;k++){const u=R()*TAU,r=s*Math.sqrt(R());q.fillStyle=SANDC[floor(R()*3.99)];const w=.4+R()*.6;q.fillRect(x+Math.cos(u)*r,y+Math.sin(u)*r*.8,w,w)}return;
  case'sandy':q.fillStyle=`rgba(205,186,140,${.09+R()*.07})`;for(let k=0;k<3;k++){dbBlob(q,x+(R()-.5)*s*.6,y+(R()-.5)*s*.4,s*(.5+R()*.5),s*(.3+R()*.3),a+R(),R,8,.35);q.fill()}return}
  return DB0(q,d)}}
/* no glowing bits thrown on the floor */
dbHot=function(){};
/* sweeping: by hand with wide brooms in eras 0–4 (slower), a small ride-on sweeper later */
{const NS0=nextSweep;nextSweep=function(){NS0();if(SWEEP.on&&era()<=4)SWEEP.v=max(120,SWEEP.v*.5)}}
/* dry brooms leave no damp floor and no brush rings */
CLEANCB.push((x,y,R)=>{if(era()>4)return;for(let yy=y-R;yy<=y+R;yy+=GC)for(let xx=x-R;xx<=x+R;xx+=GC){const c=gcell(xx,yy);if(c>=0)DF.damp[c]=-1e6}});
/* the desks of eras 3–8: a sheet-metal desk with round gauges and levers, later a pale one with screens */
{const DK0=desk;desk=function(x,y,lab,on,arm,n){const e=era();if(e<=2||e>8)return DK0(x,y,lab,on,arm,n);if(!inView(x,y,80))return;const q=ctx,ns=max(1,n||1),hw=max(20,(ns*SEAT+14)/2),old=e<=4,c=old?['#4d6a61','#6b8b80','#3a5048']:['#c9d3d0','#eef3f0','#9fb0ac'];
 shadow(x+2,y+9,hw+3,6,.3);q.fillStyle=c[2];rr(x-hw,y-2,2*hw,13,2);q.fill();q.fillStyle=c[0];rr(x-hw,y-11,2*hw,12,2);q.fill();q.fillStyle=c[1];q.fillRect(x-hw+1,y-11,2*hw-2,1.8);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;if(old){for(const[o,k]of[[-5.4,0],[5.4,1]]){q.fillStyle='#2a3a35';circ(sx+o,y-4.6,4.2);q.fill();q.fillStyle='#f4efdc';circ(sx+o,y-4.6,3.3);q.fill();const a=-2.3+(on?1.6+.35*(RM?0:Math.sin(T*1.7+i*2+k)):.2)*1.1;q.strokeStyle='#a8352c';q.lineWidth=.9;q.beginPath();q.moveTo(sx+o,y-4.2);q.lineTo(sx+o+Math.cos(a)*2.9,y-4.4+Math.sin(a)*2.9);q.stroke()}q.fillStyle='#d8b064';q.fillRect(sx-4,y+4,8,2.4)}
  else{q.fillStyle='#2b3f47';rr(sx-8,y-9,16,8.6,1.4);q.fill();q.fillStyle=on?(e<=6?'#8fd0a8':'#a9e0ea'):'#6f8288';q.fillRect(sx-6.8,y-7.9,13.6,6.4);q.fillStyle='rgba(20,50,50,.5)';q.fillRect(sx-5.6,y-6.6,6,1);q.fillRect(sx-5.6,y-4.4,9,1);q.fillStyle='#7f918e';q.fillRect(sx-6,y+2,12,2.6)}}
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-4;q.strokeStyle='#d8dedc';q.lineWidth=2.2;q.beginPath();q.moveTo(ax,y-3);q.lineTo(ax+Math.cos(a)*11,y-3+Math.sin(a)*11);q.stroke();q.fillStyle='#b8402c';circ(ax+Math.cos(a)*11,y-3+Math.sin(a)*11,2.4);q.fill()}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34})}}
/* no flashing lamps on the hoists */
beacon=function(){};

/* ======================= light =======================
   Dark halls lit by the fire, daylight from small roof windows and a few oil lamps (0–2), electric lamps (3–4), bright from 1962 on (a
   breath of shade in the hall until the works is glazed over). Drawn in screen space after the world and before the glow pass, so glows
   and labels lie on top; every ring keeps its own light. It works with the light pass on the floor (5o: panes and cast shadows): the
   panes shine through the holes made here. The little picture is only painted again when the camera, the player or the fire has moved. */
var darkPass;
{let HS=null,DC=null,KEY='';const holeSpr=()=>{if(HS)return HS;HS=document.createElement('canvas');HS.width=HS.height=128;const q=HS.getContext('2d');if(q){const gr=q.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,128,128)}return HS};
 const KD=[.6,.52,.44,.3,.17];
 darkPass=function(){if(FUT()||END.on)return;const e=era(),k=KD[e];if(!k)return;const W=cssW,H=cssH,R=e<=2?.5:.34;if(!DC)DC=document.createElement('canvas');const pw=Math.ceil(W*R),ph=Math.ceil(H*R);if(DC.width!==pw||DC.height!==ph){DC.width=pw;DC.height=ph;KEY=''}
  const sx=x=>((x-cam.x)*zoom+W/2)*R,sy=y=>((y-cam.y)*zoom+H/2)*R,sr=r=>r*zoom*R,on=!F.stop,fl=RM||!on?1:Math.round((.92+.08*Math.sin(T*7.3)*Math.sin(T*3.1))*50)/50;
  const key=[e,cam.x*4|0,cam.y*4|0,zoom*1e4|0,fl,on,P.x*.5|0,P.y*.5|0,S.ph,slagOn(),FLJ.n].join();
  if(key!==KEY){KEY=key;const q=DC.getContext('2d'),hs=holeSpr();q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,pw,ph);
   q.fillStyle=`rgba(18,14,8,${(k*.2).toFixed(3)})`;q.fillRect(0,0,pw,ph);const lamps=[];
   /* halls are darker than the yard */
   q.fillStyle=`rgba(14,9,6,${(k*.78).toFixed(3)})`;for(const z of ZONES){if(z.ne||!wgIsHall(z))continue;const X=sx(z.x0),Y=sy(z.y0),w=sr(z.x1-z.x0),h=sr(z.y1-z.y0);if(X>pw||Y>ph||X+w<0||Y+h<0)continue;q.fillRect(X,Y,w,h);for(const l of wgLamps(z))lamps.push(l)}
   q.globalCompositeOperation='destination-out';const hole=(x,y,r,a)=>{const X=sx(x),Y=sy(y),r1=sr(r);if(!(a>0)||X<-r1||Y<-r1||X>pw+r1||Y>ph+r1)return;q.globalAlpha=min(1,a);q.drawImage(hs,X-r1,Y-r1,2*r1,2*r1)};
   if(on){hole(F.x,F.y,e<=2?330:300,.95*fl);hole(F.x+150,F.y-20,150,.7*fl)}
   if(e<=2){hole(F.x-232,F.y,150,.55);hole(F.x+232,F.y+40,130,.5)}
   if(B_('lf'))hole(POS.lf.x,POS.lf.y,140,.6*fl);
   if(e>=3){/* the glass runs in open channels to the machine and the sheet line: a chain of glow */for(let x=930;x<=1262;x+=110)hole(x,600,80,.55*fl);for(const y of[480,360,250,720,820])hole(1262,y,70,.45*fl);hole(1480,244,110,.6*fl)}
   hole(POS.pit.x+LH.x0+20,POS.pit.y,170,.75*fl);hole(POS.pit.x,POS.pit.y,220,.35);
   /* the panes of daylight on the floor (0–2), the pendant lamps (3–4), and the lamps on their posts */
   for(const[x,y]of lamps)e<=2?hole(x,y,105,.42+.1*e):hole(x,y,175,.85);for(const[x,y]of lfLampPts())hole(x+2,y-24,e<=2?95+e*12:120,.8);
   const ring=[POS.tapPad,POS.plate,POS.drop,POS.bil1];if(!rjClosed())ring.push(POS.skip);if(TGm.rjsale.open())ring.push(POS.rjsale);if(slagOn())ring.push(POS.slagp);for(const r of ring)if(r)hole(r.x,r.y,92,1);
   hole(P.x,P.y,e<=2?85:110,.7);q.globalAlpha=1}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=true;ctx.drawImage(DC,0,0,pw,ph,0,0,W*dpr,H*dpr);
  if(e<=2&&on){const X=sx(F.x)/R*dpr,Y=sy(F.y)/R*dpr,r=330*zoom*dpr;if(X>-r&&Y>-r&&X<W*dpr+r&&Y<H*dpr+r){ctx.globalCompositeOperation='soft-light';const gr=ctx.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(255,150,60,.32)');gr.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gr;ctx.fillRect(X-r,Y-r,r*2,r*2)}}
  ctx.restore()}}

/* ======================= words ======================= */
/* put the base words back first; the first hud() lays the words of the era over them again */
eraTxt=-1;while(eraTxtOld.length){const[o,k,v]=eraTxtOld.pop();o[k]=v}
Object.assign(EN,{'VASK':'SWEEP','Vaskelaget rydder: {0}':'The floor crew is on its way: {0}','Vaskelaget vasker {0} haller':'The floor crew sweeps {0} halls','Vask hvert {0}. min':'Sweeps every {0} min','Verket er rent':'The floors are clean','Renholdsavtale':'Sweep the floor',
 'Kranfører':'Hoist operator','KRANFØRER':'HOIST','KRANPULT':'HOIST DESK','Kran':'Hoist','kran':'hoist','skrapkran':'cullet hoist','chargeringskran':'cullet hoist','magnetkran':'sheet hoist','Magnetkran':'Sheet hoist','Større magnet':'Bigger grab',
 'Flaskehals: chargeringskranen':'Bottleneck: cullet hoist','Skrapkranen henter skrap selv.':'The cullet now goes to the furnace without your help.','Malmkranen henter malm selv.':'The wheelers now fetch the sand by themselves.','Kranen kjører selv igjen':'The hoist runs by itself again','venter på kranen':'waiting for the hoist',
 'Kranen fyller ikke linja raskt nok – kjøp Skrapkran eller Større magnet.':'The hoist cannot keep the belt full. Buy Cullet hoist or Bigger grab.','Chargeringskranen legger skrapet langs hele chargeringsseksjonen – ingen trenger å bære skrap.':'The hoist lays the cullet along the whole belt, so nobody has to carry it.',
 'Toget betaler mer per tonn enn lastebilen.':'The railway pays more per tonne than the truck.','MAGLEV':'FREIGHT','Lastebil':'Truck'});
if(EN['Skrapkran']!=null)EN['Skrapkran']='Cullet hoist';
{const one=(gr,k,t)=>{const o=IX[gr]&&IX[gr][k];if(o)o[1]=t},two=(gr,k,h,t)=>{const o=IX[gr]&&IX[gr][k];if(o){o[2]=h;o[3]=t}};
 one('up','kran','A light electric hoist with a grab takes cullet from the heap to the furnace by itself. Each level lifts more and runs faster.');
 one('up','magnet','A bigger grab on the cullet hoist: each level lifts more cullet per trip.');
 one('up','magkran','A hoist with rubber suction cups lifts flat glass by its face and moves it to the lehr by itself. No hands touch the glass.');
 one('up','osekran','Faster carriers: the bottles leave the shop sooner and the empty trays come back sooner.');
 one('up','truck','The base price for everything you sell. The railway and the ship pay a little extra on top of it. Every new station also lifts the price.');
 one('up','renh','Sweep the floor: a crew comes by itself and sweeps up broken glass and sand in the dirtiest hall, every 6, then 3, then 1.5 minutes. The dust also settles more slowly.');
 one('up','togp','A better railway contract: the train pays more per tonne. So does the ship, once the port is built.');
 one('up','kaip','A better shipping contract: the ship pays more per tonne. It always pays the most.');
 one('op','skrap','Hoist operators run the cullet hoist from the desk or walk along with the push buttons. Each operator gives it a bigger lift and a little more speed.');
 one('hire','all','When a hoist or a conveyor does the job, they wait at the desk.');
 one('zone','salg1','Despatch: the truck buys everything you bring. Money from your hands is stacked next to it.');
 one('zone','salg2','Despatch 2: a second truck for the goods at the far end of the works.');
 one('zone','utlast','Despatch yard: covered wagons on the rail siding, and the container ship at the port. Both pay more per tonne than the truck.');
 two('ring','bil1','Truck','Buys all your glass at the contract price. Bottles stand in crates and on pallets. Flat glass stands upright on A-shaped frames.');
 two('ring','bil2','Truck 2','Buys all your glass at the contract price.');
 two('ring','tog','Rail siding','Covered wagons keep the glass dry. The railway pays more per tonne than the truck.');
 two('ring','kai','Container port','The container ship pays the best price. The glass is packed in crates inside the containers.');
 two('misc','ctl_skrap','Hoist desk','The operators sit here. The cullet hoist runs by itself.');
 two('misc','ctl_mag','Hoist desk','The sheet hoist is watched from here. It runs by itself.');
 two('misc','pult','Desk','The operators run the station from here. Hoists, conveyors and carts move the glass.');
 two('cs','crane','Cullet hoist','A light hoist with a grab. It takes cullet from the heap and spreads it evenly along the belt, so nobody has to carry it.');
 one('crane','skrap','A light hoist with a grab moves cullet from the heap to the furnace by itself.');
 one('crane','mag','A hoist with suction cups lifts the sheets of glass and lays them down at the lehr.');
 one('crane','malm','Wheelers take sand to the scale by themselves.')}
/* one word per age for the thing that fetches the glass: wagon, lorry, truck (kept when another file already set it) */
{const W0={up:{kran:['Wheelers: men with wooden barrows who take cullet from the heap to the furnace by themselves. Each level is a bigger load and a quicker man.']},crane:{skrap:['Wheelers take cullet from the heap to the furnace by themselves.']},zone:{salg1:['Despatch: the horse wagon buys everything you bring. Money from your hands is stacked next to it.']},
  ring:{bil1:['Horse wagon','Buys all your glass at the contract price. The bottles stand in wooden crates packed with straw.']},hire:{all:['Hands who are not needed wait at the bench.']}},
  L0={ring:{bil1:['Lorry','Buys all your glass at the contract price. Bottles stand in wooden crates. Flat glass stands upright on A-shaped frames.'],bil2:['Lorry 2','Buys all your glass at the contract price.']},zone:{salg2:['Despatch 2: a second lorry for the goods at the far end of the works.'],salg1:['Despatch: the lorry buys everything you bring. Money from your hands is stacked next to it.']}},
  T0={zone:{salg1:['Despatch: the truck buys everything you bring. Money from your hands is stacked next to it.']}},
  put=(n,en,ix)=>{const E=ERATXT[n]||(ERATXT[n]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};for(const k in en)if(E.en[k]==null)E.en[k]=en[k];for(const gr in ix){const o=E.ix[gr]||(E.ix[gr]={});for(const k in ix[gr])if(o[k]==null)o[k]=ix[gr][k]}},
  words=(w,W)=>({'Selg støpeblokkene på <span>lastebilen</span>':'Sell the bottles at the <span>'+w+'</span>','lastebil':w,'lastebilen':'the '+w,'Lastebil':W,'lastebil 2':w+' 2','Leveres nå til {0} · ×{1} lastebilprisen':'Delivering to the {0} now · ×{1} the '+w+' price','Priser per tonn (lastebil)':'Prices per tonne ('+w+')','Pris: lastebil ×{0}':'Price: '+w+' ×{0}','bil · tog':w+' · train','bil · tog · kai':w+' · train · ship','Toget betaler mer per tonn enn lastebilen.':'The railway pays more per tonne than the '+w+'.'});
 const men={'Skrapkran':'Cullet wheelers','skrapkran':'cullet wheelers','Kranfører':'Wheeler','KRANFØRER':'WHEELERS','Skrapkranen henter skrap selv.':'The wheelers now fetch the cullet by themselves.','Kran':'Wheelers','kran':'wheelers','vogner':'barrows'};
 for(let n=0;n<=2;n++)put(n,Object.assign(words('wagon','Wagon'),men),W0);for(let n=3;n<=4;n++)put(n,words('lorry','Lorry'),L0);for(let n=5;n<=13;n++)put(n,words('truck','Truck'),T0)}
