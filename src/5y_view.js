/* ---------- THE SLANTED VIEW, last part (loaded after every drawing file) ----------
   The world transform (vTf in 4_game.js) lays the ground on the slant. Machines and walls slant with it, their vertical edges stay
   vertical. What must be read or stands on two legs is drawn upright here, round its own spot: people, carts, pads, plates, gauges.
   upA(x,y) … upB(): from here the origin is (x,y), upright. up(x,fn) (4_game.js): world coordinates, upright round the column x. */
function upA(x,y){ctx.save();ctx.translate(x,y);if(VSH)ctx.transform(1,-VSL,0,1,0,0);UPS.push(VSH);VSH=0}
const UPS=[];function upB(){VSH=UPS.pop();ctx.restore()}
{const xy=f=>function(x,y,...r){return VSH?up(x,()=>f(x,y,...r)):f(x,y,...r)},ob=f=>function(a,...r){return VSH?up(a.x,()=>f(a,...r)):f(a,...r)};
 drawWorker=ob(drawWorker);drawSeated=ob(drawSeated);drawAGV=ob(drawAGV);padRing=xy(padRing);oaPanel=oaPanel;
 const dg=drawGauge;drawGauge=function(){return VSH?up(GAUGE.x,dg):dg()};
 const di=drawItem;drawItem=function(it,x,y,...r){return VSH&&!it.flat?up(x,()=>di(it,x,y,...r)):di(it,x,y,...r)}}
