import {useState} from 'react';import {Sparkles} from 'lucide-react';import {Code,State,Seat,remaining} from '../gameLogic';import {Sheet,btnSecondary} from './ui';
export default function DeductionEngine({s,me}:{s:State;me:Seat}){
  const [open,setOpen]=useState(false);const list:Code[]=remaining(s.log,me,s.secrets[me]!);
  return <>
    <button onClick={()=>setOpen(true)} className="mx-auto mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-white/5 text-xs font-semibold text-amber-300"><Sparkles size={13}/>{list.length} possible {list.length===1?'code':'codes'} left</button>
    {open&&<Sheet onClose={()=>setOpen(false)}>
      <h3 className="text-lg font-bold">{list.length} possible {list.length===1?'code':'codes'}</h3>
      <p className="text-sm text-slate-400 mt-1">Based on every comparison and wrong guess so far.</p>
      {list.length<=24?<div className="grid grid-cols-3 gap-2 my-5">{list.map((c,i)=><div key={i} className="bg-slate-900 rounded-xl py-3 text-center font-bold text-lg tracking-[0.2em]">{c.join('')}</div>)}</div>
        :<p className="my-5 rounded-2xl bg-slate-900 p-4 text-sm text-slate-400">The full list appears once 24 or fewer are left.</p>}
      <button onClick={()=>setOpen(false)} className={btnSecondary}>Close</button></Sheet>}
  </>;
}
