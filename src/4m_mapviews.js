/* ---------- THE WORKS PLAN: several ways to look at the same flow.
   The view is chosen at the top and remembered (S.mapView). Every view reads the same numbers (mUtil, mStat, edgeV).
   - layout, line, width: the site plan in ink and watercolour (4n_plan.js): the works, output or money, bottlenecks
   - load:   how much of its capacity each station uses, fullest first
   - tiles:  one card per station in flow order
   - simple: one card that says what slows the works down and what to buy, then the stations as a plain list
   The first time a view is opened, one line explains how to read it. ---------- */
const MVIEWS=['layout','line','width','load','tiles','simple'];
const MVHINT={layout:'Your works, seen from above. The amber road is the way of the glass. Tap a hall to walk there.',
 line:'The wider the stroke, the more goes that way. Tap a hall for its figures.',
 width:'The paint on each roof rises with the load. The red pencil rings what holds the works back.',
 load:'A full bar: the station works as hard as it can. Nearly empty: it stands and waits for something before it.',
 tiles:'One card per station, in the order the glass goes.',
 simple:'Green runs well, amber waits for something, red holds up the whole works. The card at the top says what to do.'};
let MV=null;const mvView=()=>MV||(MV=MVIEWS.indexOf(S.mapView)>=0?S.mapView:'layout');
/* the stations that show on the map now, in the order the steel goes */
function mvNodes(){p5MapPos();const nb=nextBuild(),out=[];
 for(const id in MN){if(mHidden(id))continue;const o=MN[id];if(o.sup&&!(lv(id)>0))continue;const built=mBuilt(id),closed=mClosed(id);
  const isNext=!built&&nb&&(nb.z===id||(nb.id==='vv'&&(id==='gjv'||id==='vv')));if(!built&&!isNext&&!closed)continue;
  let u=null,st=null,outR=0;if(built&&!closed&&id!=='salg'){const v=mUtil(id);u=typeof v==='number'?v:null;st=mStat(id);for(const e of MEDG)if(e[0]===id)outR+=edgeV(e)}
  out.push({id,o,built,closed,next:!built&&!closed,u,st,bad:!!(st&&st.lv===2),amb:!!(st&&st.lv===1),outR,name:mvName(id)})}
 return out.sort((a,b)=>(a.o.sale?1e4:a.o.x)-(b.o.sale?1e4:b.o.x)||a.o.y-b.o.y)}
function mvName(id){return id==='rj'||id==='ovn'?plName(ZN[id]):t_(MN[id].n)}
/* the cheapest upgrade that helps a station that holds the works back */
function mvFix(id){const zid=MZ[id]||id;let ids=[];try{ids=urgentIds(zid)||[]}catch(e){}
 const us=UP.filter(u=>ids.indexOf(u.id)>=0&&upOpen(u)&&lv(u.id)<u.max).sort((a,b)=>upCost(a)-upCost(b));return us[0]||null}
/* the melting plant decides how much steel the works makes: how much of it is used is the works' one number */
function mvMain(){const e=era();return e===8?'moe':e===9?'pls':'ovn'}
const mvCol=n=>n.closed||n.next?'#7d8a86':n.bad?'#b8402c':n.amb?'#a8730f':'#22804f';
const mvPct=u=>u==null?'—':Math.round(u*100)+' %';
function mvHead(ns){const m=ns.find(n=>n.id===mvMain()),bad=ns.filter(n=>n.bad);if(!bad.length)bad.push(...mvBadZ());const pc=m&&m.u!=null?Math.round(m.u*100):null;
 let h=pc==null?'':t_('Verket går på <b>{0} %</b> av det ovnen klarer',pc);
 if(bad.length)h+=(h?' · ':'')+t_('Bremses av <b class="bad">{0}</b>',bad.map(n=>n.name).join(', '));else if(pc!=null)h+=' · '+t_('ingen flaskehals');
 $('mapHead').innerHTML=h}
/* halls that hold the works back although none of their stations is on the list (a supply that is not bought yet) */
function mvBadZ(){return bottlenecks().slice(0,2).map(([id,t])=>({id:MVZ[id]||id,z:id,name:plName(ZN[id]),bad:true,st:{lv:2,t}}))}
function mvSelect(id){MSEL=id;PL.z=(ZN[MZ[id]||id]||{}).id||null;G.mvPick=1;renderMap()}
/* --- 1 simple --- */
function mvSimple(ns){let bad=ns.filter(n=>n.bad);if(!bad.length)bad=mvBadZ();const amb=ns.filter(n=>n.amb),nb=nextBuild();let h='';
 if(bad.length){const n=bad[0],f=mvFix(n.id);h+='<div class="mvcard bad"><div class="mvk">'+t_('{0} bremser verket',n.name)+'</div><div class="mvt">'+(n.st&&n.st.t||'')+'</div>'
   +(f?'<div class="mvt">'+t_('Kjøp <b>{0}</b> ({1}) – det løser flaskehalsen her.',upName(f),kr(upCost(f)))+'</div>':'')+'<button class="mbtn mvgo" type="button" data-go="'+n.id+'">'+t_('Gå dit')+'</button></div>'}
 else if(amb.length){const n=amb[0];h+='<div class="mvcard amb"><div class="mvk">'+t_('Alt går, men {0} venter',n.name)+'</div><div class="mvt">'+(n.st&&n.st.t||'')+'</div></div>'}
 else h+='<div class="mvcard ok"><div class="mvk">'+t_('Alt flyter')+'</div><div class="mvt">'+(nb?t_('Spar til neste bygg: <b>{0}</b> ({1}).',t_(nb.n),kr(nb.cost)):t_('Oppgrader ovnen for å lage mer stål.'))+'</div></div>';
 h+='<ul class="mvlist">'+ns.map(n=>'<li><button type="button" class="mvrow'+(MSEL===n.id?' sel':'')+'" data-id="'+n.id+'"><i style="background:'+mvCol(n)+'"></i><span class="mvn">'+n.name+'</span><span class="mvs">'
  +(n.closed?t_('nedlagt'):n.next?t_('neste bygg'):n.o.sale?kr(rate('v:salg'),'/min'):n.bad?t_('bremser'):n.amb?t_('venter'):t_('går fint'))+'</span></button></li>').join('')+'</ul>';
 return h}
/* --- 2 tiles in flow order --- */
function mvTile(n){const c=mvCol(n),cls='mvtile'+(n.bad?' bad':n.amb?' amb':'')+(n.next||n.closed?' off':'')+(MSEL===n.id?' sel':'');
 let b='<div class="mvn">'+n.name+'</div>';
 if(n.next)b+='<div class="mvs">'+t_('neste · {0}',kr(nextBuild().cost))+'</div>';else if(n.closed)b+='<div class="mvs">'+t_('nedlagt')+'</div>';
 else if(n.o.sale)b+='<div class="mvs" style="color:var(--coin)">'+kr(rate('v:salg'),'/min')+'</div>';
 else{b+='<div class="mvbar"><i style="width:'+Math.round((n.u==null?0:n.u)*100)+'%;background:'+c+'"></i></div><div class="mvs">'+t_('{0} t/min',tf(n.outR))+' · '+mvPct(n.u)+'</div>';
  if(n.bad||n.amb)b+='<div class="mvflag" style="background:'+c+'">'+t_(n.bad?'FLASKEHALS':'VENTER')+'</div>';
  if(n.bad){const f=mvFix(n.id);if(f)b+='<div class="mvs">'+t_('Kjøp {0}',upName(f))+' · '+kr(upCost(f))+'</div>'}}
 return'<button type="button" class="'+cls+'" data-id="'+n.id+'">'+b+'</button>'}
const mvTiles=ns=>'<div class="mvgrid">'+ns.map(mvTile).join('')+'</div>';
const MVZ={};for(const id in MN){const z=MZ[id]||id;if(ZN[z]&&!MVZ[z])MVZ[z]=id}MVZ.salg2='salg';MVZ.utlast='salg';
/* --- 6 load, fullest first --- */
function mvLoad(ns){const l=ns.filter(n=>n.u!=null).sort((a,b)=>(b.bad-a.bad)||(b.u-a.u));
 return'<ul class="mvlist">'+l.map(n=>{const c=mvCol(n);return'<li><button type="button" class="mvrow'+(MSEL===n.id?' sel':'')+'" data-id="'+n.id+'"><span class="mvn">'+n.name+'</span><span class="mvs" style="color:'+c+'">'+mvPct(n.u)+'</span><span class="mvbar"><i style="width:'+Math.round(n.u*100)+'%;background:'+c+'"></i></span>'
  +(n.bad||n.amb?'<span class="mvt">'+(n.st&&n.st.t||'')+'</span>':'')+'</button></li>'}).join('')+'</ul>'}
/* --- the switch: returns true when this view drew the map (the line view falls through to the original drawing) --- */
function mvRender(){const v=mvView(),ns=mvNodes();mvHead(ns);
 try{for(const b of $('mViews').querySelectorAll('.mbtn')){b.setAttribute('aria-pressed',b.dataset.v===v?'true':'false');b.setAttribute('aria-checked',b.dataset.v===v?'true':'false')}}catch(e){}
 $('mProdSeg').hidden=v!=='line';const hs=S.mapHint||{};$('mapHint').hidden=!!hs[v];if(!hs[v])$('mapHintT').textContent=MVHINT[v];
 const sheet=v==='line'||v==='layout'||v==='width';$('mapScroll').hidden=!sheet;$('mapZoomBar').hidden=!sheet;$('mapAlt').hidden=sheet;
 $('mapSum').innerHTML=v==='line'?plLegend():'';$('mapSum').hidden=v!=='line'||MMODE==='money'||!!G.mvPick;mvPanel();
 if(sheet)plRender(v,ns);else{const alt=$('mapAlt'),y=alt.scrollTop;alt.innerHTML=v==='simple'?mvSimple(ns):v==='tiles'?mvTiles(ns):mvLoad(ns);alt.scrollTop=y}
 return true}
/* the card of the hall that was picked, with the way there */
function mvPanel(){let wide=false;try{wide=window.innerWidth/max(1,window.innerHeight)>=4/3}catch(e){}const mp=$('mapPanel'),show=!!G.mvPick||wide&&mvView()!=='simple'&&mvView()!=='line';$('mapov').classList.toggle('nopanel',!show);mp.hidden=!show;if(!show)return;
 const z=ZN[MZ[MSEL]||MSEL]&&MSEL!=='salg'?ZN[MZ[MSEL]||MSEL]:ZN[PL.z]||null;if(MN[MSEL])renderPanel();else mp.innerHTML=z?'<h3>'+plName(z)+'</h3><p class="pnote">'+ixs(IX.zone[z.id]||['',''])+'</p>':'';
 mp.innerHTML='<div class="mvtop">'+(G.mvPick?'<button class="mbtn mvx" type="button" id="mvX">'+t_('Skjul')+'</button>':'')+(z?'<button class="mbtn mvgo" type="button" data-zgo="'+z.id+'">Walk there</button>':'')+'</div>'+mp.innerHTML}
function mvSet(v){MV=v;S.mapView=v;G.mvFit=1;G.mvPick=0;renderMap();save()}
{const bar=$('mViews');
 bar.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mbtn');if(b)mvSet(b.dataset.v)});
 $('mapHintOk').addEventListener('click',()=>{S.mapHint=S.mapHint||{};S.mapHint[mvView()]=1;$('mapHint').hidden=true;save()});
 $('mapPanel').addEventListener('click',e=>{const q=e.target;if(!q)return;if(q.id==='mvX'){G.mvPick=0;PL.z=null;renderMap()}else if(q.dataset&&q.dataset.zgo)plGo(ZN[q.dataset.zgo])});
 $('mapAlt').addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-go]');if(g){const z=ZN[MZ[g.dataset.go]||g.dataset.go];openMap(false);if(z)mvGoZone(z);return}
  const b=e.target.closest&&e.target.closest('[data-id]');if(b)mvSelect(b.dataset.id)})}
/* walk to a hall: its middle if a path goes there, else the nearest reachable spot along its edges */
function mvGoZone(z){/* the workshop: into its ring (5t); the project yard: 5u */if(z.id==='bench'&&goTo(BNR.x,BNR.y))return true;const cx=(z.x0+z.x1)/2,cy=(z.y0+z.y1)/2,pts=[[cx,cy],[cx,z.y0+40],[cx,z.y1-40],[z.x0+40,cy],[z.x1-40,cy],[z.x0+40,z.y0+40],[z.x1-40,z.y1-40],[z.x0+40,z.y1-40],[z.x1-40,z.y0+40]];
 for(const q of pts)if(goTo(q[0],q[1]))return true;return false}
