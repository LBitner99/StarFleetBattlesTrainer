/* [S2.27, S2.274] Stalemate. If, over ten consecutive turns, no ship has taken internal damage or crew casualties (and no manned shuttle was destroyed), a stalemate exists: the scenario is over and neither player loses.
   Internal damage is tracked as a new low in each ship's undamaged boxes plus crew units and boarding parties; repairs do not count as progress. Mine damage counts, terrain does not (terrain damage is mostly shield and hull in this game).
   Case 2 (S2.272, v223): one ship moved toward the other and the other moved away (or was cloaked) for the ten turns: the runner is deemed to have disengaged and the other side scores 25% (S2.21). Judged from where the enemy stands in each ship's arcs at the end of each turn (enemy ahead of the pursuer, behind the runner, at least 8 of the 10 turns); a ship cloaked at 9 of the 10 turn ends counts too. Only for one ship a side.
   Case 3 (S2.273, v223): a base (a fixed target) on one side and no internal damage in ten turns: the attack force must retreat, so it is scored as having disengaged. */
let stalSm=[];
let stalT=0;
const stalMeasure=s=>Object.values(s.sys||{}).reduce((a,v)=>a+(typeof v==='number'?v:0),0)+(s.gc||0)+(s.bp||0);
const stalFwd=(a,b)=>{const r=rel(a,b);return r===null||r<=90||r>=270}; // [S2.272] the other ship is in the forward half of this ship's view
function stalCase(){const mob=x=>!x.neu&&!x.out&&!(x.d&&x.d.base),A=sh.filter(x=>x.tm===0&&!x.neu&&!x.out),B=sh.filter(x=>x.tm===1&&!x.neu&&!x.out);
 const bsA=A.some(x=>x.d&&x.d.base),bsB=B.some(x=>x.d&&x.d.base);
 if(bsA!==bsB&&A.length&&B.length){const att=(bsA?B:A).filter(mob);if(att.length&&att.length===(bsA?B:A).length)return{c:3,run:att}} // [S2.273]
 if(A.length===1&&B.length===1&&mob(A[0])&&mob(B[0])&&stalSm.length>=10){const w=stalSm.slice(-10);
  for(const [x,y,kx] of [[A[0],B[0],'a'],[B[0],A[0],'b']]){const ky=kx==='a'?'b':'a';
   if(w.filter(z=>z[kx+'Back']&&z[ky+'Fwd']).length>=8||w.filter(z=>z[kx+'Ck']).length>=9)return{c:2,run:[x]}}}
 return null}
function stalEnd(){if(over||scr())return;{const A=sh.filter(x=>x.tm===0&&!x.neu&&!x.out&&!(x.d&&x.d.base)),B=sh.filter(x=>x.tm===1&&!x.neu&&!x.out&&!(x.d&&x.d.base));if(A.length===1&&B.length===1){const a=A[0],b=B[0];stalSm.push({aBack:!stalFwd(a,b),bBack:!stalFwd(b,a),aFwd:stalFwd(a,b),bFwd:stalFwd(b,a),aCk:ckOn(a),bCk:ckOn(b)});if(stalSm.length>40)stalSm.shift()}}let ev=false;sh.forEach(s=>{if(s.neu||(s.d&&s.d.base&&!s.tm))return;const m=stalMeasure(s)+(s.out?-1:0);if(s.stalLow===undefined||m<s.stalLow){if(s.stalLow!==undefined)ev=true;s.stalLow=m}});
 if(turn<=1||ev||sh.some(s=>s.tm===0&&s.out&&!s.neu)){stalT=turn;if(ev||turn<=1)stalSm=[];return}
 if(turn-stalT>=10){const cs=stalCase();if(cs){cs.run.forEach(x=>{x.fled=turn;x.out=true});const rn=cs.run.map(x=>x.tag).join(' and '),h=cs.run.some(x=>x.tm===0);over={win:!h,text:cs.c===3?`Ten turns passed with no internal damage against a fixed target: the attack force (${rn}) must retreat and is scored as having disengaged.`:`Ten turns passed with no internal damage while one ship closed and the other ran or stayed cloaked: ${rn} is deemed to have disengaged.`};L(over.text+RL(cs.c===3?'S2.273':'S2.272'));return}over={win:false,text:`Stalemate: no internal damage or crew casualties in ten consecutive turns. The scenario is over and neither player loses.`};L(over.text+RL('S2.27, S2.274'))}}
