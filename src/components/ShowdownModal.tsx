import {useState} from 'react';import {Lock,Swords} from 'lucide-react';import {State,Seat,opp,SD_MS} from '../gameLogic';import CodeEntry from './CodeEntry';import {mmss,btnSecondary} from './ui';
export default function ShowdownModal({s,me,now,counter}:{s:State;me:Seat;now:number;counter:(g?:number[])=>void}){
  const [entering,setE]=useState(false);const guesser=s.sd!.by===me;const name=s.names[s.sd!.by];
  return <div className="fixed inset-0 z-40 bg-slate-950/95 flex items-center justify-center p-5 fade overflow-auto">
    <div className="w-full max-w-sm space-y-5">
      <div><div className="flex justify-between text-sm mb-2"><span className="font-semibold text-amber-300">Showdown</span><span className="font-bold text-amber-300">{mmss(s.endsAt-now)}</span></div>
        <div className="h-1.5 bg-slate-800 rounded-full"><div className="h-1.5 bg-amber-400 rounded-full" style={{width:Math.max(0,(s.endsAt-now)/SD_MS*100)+'%'}}/></div></div>
      {guesser?<div className="text-center space-y-3 py-6"><div className="w-14 h-14 mx-auto rounded-full bg-amber-400/15 grid place-items-center"><Lock className="text-amber-300"/></div>
        <h2 className="text-xl font-bold">Your guess is locked in</h2><p className="text-slate-400 text-sm">Waiting for {s.names[opp(me)]} to guess back or pass. Both guesses are revealed together.</p></div>
      :entering?<><div><h2 className="text-xl font-bold">Your counter-guess</h2><p className="text-slate-400 text-sm mt-1">Guess {name}'s code. It's revealed at the same time as theirs.</p></div>
        <CodeEntry label="Lock in counter-guess" onSubmit={g=>counter(g)}/><button onClick={()=>setE(false)} className="w-full text-slate-500 text-sm py-2">Back</button></>
      :<><div className="text-center space-y-3"><div className="w-14 h-14 mx-auto rounded-full bg-rose-500/15 grid place-items-center"><Swords className="text-rose-400"/></div>
          <h2 className="text-xl font-bold">{name} is guessing your code</h2>
          <p className="text-slate-400 text-sm">Guess theirs at the same time, or pass to keep your lives. A wrong guess costs 1 of your {s.lives[me]} {s.lives[me]===1?'life':'lives'}.</p></div>
        <button onClick={()=>setE(true)} className="h-14 w-full rounded-2xl bg-rose-500 font-bold active:scale-[.97] transition">Guess their code too</button>
        <button onClick={()=>counter()} className={btnSecondary}>Pass and keep my lives</button></>}
    </div></div>;
}
