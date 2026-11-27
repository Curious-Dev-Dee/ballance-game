import {useState} from 'react';import {State,Seat,opp,SD_MS} from '../gameLogic';import CodeEntry from './CodeEntry';import {mmss} from './ui';
export default function ShowdownModal({s,me,now,counter}:{s:State;me:Seat;now:number;counter:(g?:number[])=>void}){
  const [entering,setE]=useState(false);const guesser=s.sd!.by===me;
  return <div className="fixed inset-0 z-40 bg-slate-950/90 flex items-center justify-center p-5">
    <div className="w-full max-w-sm bg-slate-800 rounded-2xl p-5 space-y-4 border border-amber-400/40">
      <div className="h-1.5 bg-slate-700 rounded"><div className="h-1.5 bg-amber-400 rounded" style={{width:Math.max(0,(s.endsAt-now)/SD_MS*100)+'%'}}/></div>
      <p className="text-amber-400 font-bold text-center">Showdown · {mmss(s.endsAt-now)}</p>
      {guesser?<p className="text-center text-slate-200">Your guess is locked in. Waiting for {s.names[opp(me)]} to counter-guess or pass…</p>
      :entering?<CodeEntry label="Lock in counter-guess" onSubmit={g=>counter(g)}/>
      :<><p className="text-center font-semibold">{s.names[s.sd!.by]} is guessing your code! Do you want to guess theirs at the same time?</p>
        <p className="text-center text-xs text-slate-400">A wrong counter-guess costs you a life ({s.lives[me]} left).</p>
        <button onClick={()=>setE(true)} className="w-full h-12 rounded-xl bg-rose-500 font-bold">Counter-Guess Now</button>
        <button onClick={()=>counter()} className="w-full h-11 rounded-xl bg-slate-700 font-semibold">Pass (Save Lives)</button></>}
    </div></div>;
}
