import {useState} from 'react';import {Code} from '../gameLogic';import CodeEntry from './CodeEntry';import {L} from './ui';
export default function ActionSheet({kind,onClose,onCmp,onGuess}:{kind:'1'|'2'|'guess';onClose:()=>void;onCmp:(m:number[],t:number[])=>void;onGuess:(c:Code)=>void}){
  const n=kind==='1'?1:2;const [m,setM]=useState<number[]>([]);const [t,setT]=useState<number[]>([]);
  const tog=(a:number[],set:(x:number[])=>void,i:number)=>set(a.includes(i)?a.filter(x=>x!==i):a.length<n?[...a,i].sort():a);
  const row=(title:string,a:number[],set:(x:number[])=>void)=><div><p className="text-sm text-slate-400 mb-1">{title}</p>
    <div className="grid grid-cols-4 gap-2">{[0,1,2,3].map(i=><button key={i} onClick={()=>tog(a,set,i)} className={`h-14 rounded-xl font-bold text-lg ${a.includes(i)?'bg-emerald-500 text-slate-900':'bg-slate-700'}`}>{L[i]}</button>)}</div></div>;
  return <div className="fixed inset-0 z-30 bg-black/60 flex items-end" onClick={onClose}>
    <div className="w-full bg-slate-800 rounded-t-2xl p-5 pb-8 space-y-4" onClick={e=>e.stopPropagation()}>
      {kind==='guess'?<><h3 className="font-bold">Guess their code</h3><p className="text-xs text-amber-400 -mt-2">Your guess stays secret until your opponent responds.</p><CodeEntry label="Lock in guess" onSubmit={onGuess}/></>
      :<><h3 className="font-bold">Compare {n} vs {n}</h3>{row('Your cards',m,setM)}{row("Their cards",t,setT)}
        <button disabled={m.length!==n||t.length!==n} onClick={()=>onCmp(m,t)} className="w-full h-12 rounded-xl bg-emerald-500 text-slate-900 font-bold disabled:opacity-30">Compare</button></>}
    </div></div>;
}
