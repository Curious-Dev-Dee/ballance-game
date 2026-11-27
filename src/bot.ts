import {State,Seat,Action,Code,remaining,QUERIES,compare,sum,canSplit} from './gameLogic';
export const LEVELS=['Easy','Medium','Hard'];
export const LEVEL_HINT=['Random questions. Good for learning.','Smart questions, careful guesses.','Smart questions, bold guesses.'];
const pick=<T,>(a:T[])=>a[Math.floor(Math.random()*a.length)];
function best(c:Code[],mine:Code){let b=QUERIES[0],bs=1e9;for(const q of QUERIES){const n=[0,0,0];for(const o of c)n[['<','=','>'].indexOf(compare(sum(mine,q.m),sum(o,q.t)))]++;const sc=(n[0]**2+n[1]**2+n[2]**2)/c.length;if(sc<bs){bs=sc;b=q;}}return b;}
export function botMove(s:State,me:Seat,lvl:number):Action{
  const mine=s.secrets[me]!,c=remaining(s.log,me,mine);
  const at=s.lives[me]<2?1:lvl===0?3:lvl===1?1:2;
  if(c.length<=at||!canSplit(c,mine))return{type:'guess',seat:me,guess:pick(c)};
  const q=lvl===0?pick(QUERIES):best(c,mine);return{type:'cmp',seat:me,mine:q.m,theirs:q.t};
}
export function botCounter(s:State,me:Seat,lvl:number):Code|undefined{
  const c=remaining(s.log,me,s.secrets[me]!),at=lvl===0?0:lvl===1?1:2;
  return s.lives[me]>0&&c.length<=at?pick(c):undefined;
}
