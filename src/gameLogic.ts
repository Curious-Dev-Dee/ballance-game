// Pure game logic: no React, no Firebase. All moves go through act().
export type Seat='p1'|'p2'; export type Code=number[]; export type Rel='<'|'='|'>';
export const TURN_MS=120000, SETUP_MS=60000, SD_MS=45000;
export const opp=(s:Seat):Seat=>s==='p1'?'p2':'p1';

export const ALL:Code[]=(()=>{const o:Code[]=[];
  for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)for(let d=0;d<10;d++)
    if(new Set([a,b,c,d]).size===4&&a+b+c+d===20)o.push([a,b,c,d]);return o;})(); // 384 codes

export const sum=(c:Code,idx:number[])=>idx.reduce((t,i)=>t+c[i],0);
export const valid=(c:Code)=>Array.isArray(c)&&c.length===4&&c.every(n=>Number.isInteger(n)&&n>=0&&n<=9)&&new Set(c).size===4&&c.reduce((a,b)=>a+b,0)===20;
export const randomCode=():Code=>[...ALL[Math.floor(Math.random()*ALL.length)]];
export const eq=(a:Code,b:Code)=>a.length===b.length&&a.every((n,i)=>n===b[i]);
export const compare=(x:number,y:number):Rel=>x<y?'<':x>y?'>':'=';

export type Entry={t:'cmp';by:Seat;mine:number[];theirs:number[];r:Rel}|{t:'guess';by:Seat;guess:Code};
export interface State{
  phase:'WAITING'|'SETUP'|'PLAY'|'SHOWDOWN'|'OVER';
  players:Partial<Record<Seat,string>>; names:Record<Seat,string>; aid:boolean;
  secrets:Partial<Record<Seat,Code>>; lives:Record<Seat,number>;
  turn:Seat; endsAt:number; log:Entry[];
  sd:{by:Seat;guess:Code;counter?:Code;done:boolean}|null;
  winner:Seat|'draw'|null;
  avatars:Record<Seat,number>; score:Record<Seat,number>; rematch:Partial<Record<Seat,boolean>>; left?:Seat; react?:{by:Seat;e:string;t:number}; online?:Partial<Record<Seat,boolean>>; fm?:Seat; gone?:boolean;
}
export const SERIES_TO=5; // first to 5 wins the series
export const seriesWinner=(s:State):Seat|null=>s.score.p1>=SERIES_TO&&s.score.p1>s.score.p2?'p1':s.score.p2>=SERIES_TO&&s.score.p2>s.score.p1?'p2':null;
export const REACTIONS=['👏','😂','🤯','😎','😬'];
const one=[[0],[1],[2],[3]],two=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
export const QUERIES:{m:number[];t:number[]}[]=[...one.flatMap(m=>one.map(t=>({m,t}))),...two.flatMap(m=>two.map(t=>({m,t})))];
/** true if at least one question can still tell the remaining codes apart */
export const canSplit=(c:Code[],mine:Code)=>QUERIES.some(q=>new Set(c.map(o=>compare(sum(mine,q.m),sum(o,q.t)))).size>1);
export type Action=
 |{type:'lock';seat:Seat;code:Code}|{type:'cmp';seat:Seat;mine:number[];theirs:number[]}
 |{type:'guess';seat:Seat;guess:Code}|{type:'counter';seat:Seat;guess?:Code}|{type:'tick'}|{type:'rematch';seat:Seat}|{type:'leave';seat:Seat}|{type:'react';seat:Seat;e:string}|{type:'forfeit';seat:Seat};

const idxOk=(a:number[])=>a.length>=1&&a.length<=2&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<4);
const begin=(s:State,now:number):State=>{const t:Seat=s.fm?opp(s.fm):Math.random()<0.5?'p1':'p2';return{...s,phase:'PLAY',turn:t,fm:t,endsAt:now+TURN_MS};}; // coin flip first game, then alternate

/** Showdown state machine: resolves the active guess (and optional counter-guess) simultaneously. */
export function resolve(s:State,now:number):State{
  const g=s.sd!, a=g.by, b=opp(a), lives={...s.lives}; let log=[...s.log]; let winner:State['winner']=null;
  const aOk=eq(g.guess,s.secrets[b]!), cg=g.counter, bOk=cg?eq(cg,s.secrets[a]!):false;
  const wrong=(by:Seat,guess:Code)=>{log=[...log,{t:'guess',by,guess}];lives[by]--;};
  if(!cg){ if(aOk)winner=a; else{wrong(a,g.guess); if(lives[a]<=0)winner=b;} }
  else if(aOk&&bOk)winner='draw'; else if(aOk)winner=a; else if(bOk)winner=b;
  else{ wrong(a,g.guess);wrong(b,cg!); const da=lives[a]<=0, db=lives[b]<=0;
    winner=da&&db?'draw':da?b:db?a:null; }
  if(winner){const score={...s.score};if(winner==='draw'){score.p1+=0.5;score.p2+=0.5;}else score[winner]++;return{...s,phase:'OVER',lives,log,winner,score,sd:{...g,done:true}};}
  return{...s,phase:'PLAY',lives,log,sd:null,turn:b,endsAt:now+TURN_MS};
}

export function act(s:State,a:Action,now:number):State{
  switch(a.type){
    case'lock':{ if(s.phase!=='SETUP'||s.secrets[a.seat]||!valid(a.code))return s;
      const n={...s,secrets:{...s.secrets,[a.seat]:a.code}}; return n.secrets.p1&&n.secrets.p2?begin(n,now):n; }
    case'cmp':{ if(s.phase!=='PLAY'||s.turn!==a.seat||!idxOk(a.mine)||!idxOk(a.theirs)||a.mine.length!==a.theirs.length)return s;
      const r=compare(sum(s.secrets[a.seat]!,a.mine),sum(s.secrets[opp(a.seat)]!,a.theirs));
      return{...s,log:[...s.log,{t:'cmp',by:a.seat,mine:a.mine,theirs:a.theirs,r}],turn:opp(a.seat),endsAt:now+TURN_MS}; }
    case'guess':{ if(s.phase!=='PLAY'||s.turn!==a.seat||!valid(a.guess))return s;
      return{...s,phase:'SHOWDOWN',sd:{by:a.seat,guess:a.guess,done:false},endsAt:now+SD_MS}; }
    case'counter':{ const g=s.sd; if(s.phase!=='SHOWDOWN'||!g||g.done||a.seat!==opp(g.by))return s;
      if(a.guess&&(!valid(a.guess)||s.lives[a.seat]<1))return s;
      return resolve({...s,sd:{...g,done:true,...(a.guess?{counter:a.guess}:{})}},now); }
    case'rematch':{ if(s.phase!=='OVER'||s.left)return s; const r={...s.rematch,[a.seat]:true};
      if(r.p1&&r.p2)return{...s,phase:'SETUP',secrets:{},lives:{p1:2,p2:2},log:[],sd:null,winner:null,rematch:{},score:seriesWinner(s)?{p1:0,p2:0}:s.score,endsAt:now+SETUP_MS};
      return{...s,rematch:r}; }
    case'leave':{ if(s.phase!=='OVER')return s; return s.left&&s.left!==a.seat?{...s,left:a.seat,gone:true}:{...s,left:a.seat}; }
    case'react':{ if(!REACTIONS.includes(a.e)||s.phase==='WAITING'||s.phase==='SETUP'||(s.react&&now-s.react.t<800))return s; return{...s,react:{by:a.seat,e:a.e,t:now}}; }
    case'forfeit':{ if((s.phase!=='PLAY'&&s.phase!=='SHOWDOWN')||!s.online?.[a.seat]||s.online?.[opp(a.seat)])return s;
      const score={...s.score};score[a.seat]++;return{...s,phase:'OVER',winner:a.seat,score,sd:s.sd?{...s.sd,done:true}:null}; }
    case'tick':{ if(now<s.endsAt)return s;
      if(s.phase==='SETUP'){const sec={...s.secrets};(['p1','p2'] as Seat[]).forEach(k=>{if(!sec[k])sec[k]=randomCode();});return begin({...s,secrets:sec},now);}
      if(s.phase==='PLAY')return{...s,turn:opp(s.turn),endsAt:now+TURN_MS};
      if(s.phase==='SHOWDOWN'&&s.sd)return resolve({...s,sd:{...s.sd,done:true}},now);
      return s; }
  }
  return s;
}

/** Deduction aid: every opponent code still consistent with the public log (and my own code). */
export function remaining(log:Entry[],me:Seat,mine:Code):Code[]{
  const bad=log.filter(e=>e.t==='guess'&&e.by===me).map(e=>(e as any).guess as Code);
  return ALL.filter(o=>!bad.some(w=>eq(w,o))&&log.every(e=>{
    if(e.t!=='cmp')return true;
    return e.by===me?compare(sum(mine,e.mine),sum(o,e.theirs))===e.r:compare(sum(o,e.mine),sum(mine,e.theirs))===e.r;}));
}
