import {useState} from 'react';import {Code} from '../gameLogic';import CodeEntry from './CodeEntry';import {L,Sheet,btnPrimary} from './ui';
export default function ActionSheet({kind,onClose,onCmp,onGuess}:{kind:'1'|'2'|'guess';onClose:()=>void;onCmp:(m:number[],t:number[])=>void;onGuess:(c:Code)=>void}){
  const n=kind==='1'?1:2;const [m,setM]=useState<number[]>([]);const [t,setT]=useState<number[]>([]);
  const tog=(a:number[],set:(x:number[])=>void,i:number)=>set(a.includes(i)?a.filter(x=>x!==i):a.length<n?[...a,i].sort():a);
  const row=(title:string,a:number[],set:(x:number[])=>void)=><div><p className="text-sm font-semibold mb-2">{title}</p>
    <div className="grid grid-cols-4 gap-2">{[0,1,2,3].map(i=><button key={i} onClick={()=>tog(a,set,i)} className={`h-16 rounded-2xl text-xl font-extrabold border-2 active:scale-95 transition ${a.includes(i)?'bg-emerald-500 text-slate-950 border-emerald-400':'bg-slate-900 border-slate-700'}`}>{L[i]}</button>)}</div></div>;
  const cards=(a:number[])=>a.map(i=>L[i]).join('+');const ready=m.length===n&&t.length===n;
  return <Sheet onClose={onClose}>
    {kind==='guess'?<><h3 className="text-lg font-bold">Guess their code</h3>
      <p className="text-sm text-slate-400 mt-1 mb-5">Your guess stays secret until your opponent responds. A wrong guess costs a life.</p><CodeEntry label="Lock in guess" onSubmit={onGuess}/></>
    :<div className="space-y-5"><div><h3 className="text-lg font-bold">Compare {n} vs {n}</h3><p className="text-sm text-slate-400 mt-1">Pick {n} of your cards and {n} of theirs. You'll both see which side is bigger.</p></div>
      {row('Your cards',m,setM)}{row('Their cards',t,setT)}
      <button disabled={!ready} onClick={()=>onCmp(m,t)} className={btnPrimary}>{ready?`Compare ${cards(m)} with ${cards(t)}`:`Pick ${n} from each side`}</button></div>}
  </Sheet>;
}
