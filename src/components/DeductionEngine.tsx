import {useState} from 'react';import {Code,State,Seat,remaining} from '../gameLogic';
export default function DeductionEngine({s,me}:{s:State;me:Seat}){
  const [open,setOpen]=useState(false);const list:Code[]=remaining(s.log,me,s.secrets[me]!);
  return <>
    <button onClick={()=>setOpen(true)} className="mx-auto my-2 px-3 py-1 rounded-full bg-slate-800 text-xs font-semibold text-amber-400">{list.length} possibilities left</button>
    {open&&<div className="fixed inset-0 z-30 bg-black/60 flex items-end" onClick={()=>setOpen(false)}>
      <div className="w-full bg-slate-800 rounded-t-2xl p-5 max-h-[70dvh] overflow-auto" onClick={e=>e.stopPropagation()}>
        <h3 className="font-bold mb-1">Opponent's code: {list.length} possible</h3>
        {list.length<=24?<div className="grid grid-cols-3 gap-2 mt-3">{list.map((c,i)=><div key={i} className="bg-slate-900 rounded-lg py-2 text-center font-mono tracking-widest">{c.join('')}</div>)}</div>
          :<p className="text-slate-400 text-sm">The full list appears once 24 or fewer remain.</p>}
        <button onClick={()=>setOpen(false)} className="mt-4 w-full h-11 rounded-xl bg-slate-700 font-semibold">Close</button></div></div>}
  </>;
}
