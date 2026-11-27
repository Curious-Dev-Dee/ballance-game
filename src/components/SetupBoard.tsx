import {Check} from 'lucide-react';import {State,Seat,SETUP_MS} from '../gameLogic';import CodeEntry from './CodeEntry';import {mmss,CodeTiles} from './ui';
export default function SetupBoard({s,seat,now,lock}:{s:State;seat:Seat;now:number;lock:(c:number[])=>void}){
  const mine=s.secrets[seat];
  return <div className="h-full flex flex-col max-w-sm mx-auto px-6 pt-10 pb-6 gap-5 overflow-auto">
    <div className="flex items-start justify-between gap-4">
      <div><h2 className="text-2xl font-bold">{mine?'Code locked':'Set your secret code'}</h2>
        <p className="text-slate-400 text-sm mt-1">{mine?`Waiting for ${s.names[seat==='p1'?'p2':'p1']} to lock in.`:'Your opponent will try to guess it.'}</p></div>
      <div className="text-right shrink-0"><p className="text-xl font-bold text-amber-400">{mmss(s.endsAt-now)}</p><p className="text-[11px] text-slate-500">time left</p></div></div>
    <div className="h-1 bg-slate-800 rounded-full"><div className="h-1 bg-amber-400 rounded-full" style={{width:Math.max(0,(s.endsAt-now)/SETUP_MS*100)+'%'}}/></div>
    {mine?<div className="flex-1 flex flex-col items-center justify-center gap-6"><div className="w-12 h-12 rounded-full bg-emerald-500/15 grid place-items-center"><Check className="text-emerald-400"/></div>
        <CodeTiles code={mine} size="lg"/><p className="text-xs text-slate-500 text-center">If time runs out, a random code is assigned for anyone who hasn't locked in.</p></div>
    :<CodeEntry label="Lock in code" random onSubmit={lock}/>}
  </div>;
}
