import {useState} from 'react';import {Sparkles} from 'lucide-react';import {Code,State,Seat,remaining,canSplit} from '../gameLogic';import {Sheet,btnSecondary} from './ui';
export default function DeductionEngine({s,me}:{s:State;me:Seat}){
  const [open,setOpen]=useState(false);const list:Code[]=remaining(s.log,me,s.secrets[me]!);
  const stuck=list.length>1&&!canSplit(list,s.secrets[me]!);
  return <>
    <button onClick={()=>setOpen(true)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-white/5 text-xs font-semibold ${stuck?'text-rose-300':'text-amber-300'}`}><Sparkles size={13}/>{stuck?`${list.length} left: time to guess`:`${list.length} possible ${list.length===1?'code':'codes'} left`}</button>
    {open&&<Sheet onClose={()=>setOpen(false)}>
      <h3 className="text-lg font-bold">{list.length} possible {list.length===1?'code':'codes'}</h3>
      <p className="text-sm text-slate-400 mt-1">Based on every comparison and wrong guess so far.</p>
      {stuck&&<p className="mt-3 rounded-2xl bg-rose-500/10 text-rose-300 text-sm p-3">No question can tell these apart any more. The only way forward is to guess.</p>}
      {list.length<=24?<div className="grid grid-cols-3 gap-2 my-5">{list.map((c,i)=><div key={i} className="bg-slate-900 rounded-xl py-3 text-center font-bold text-lg tracking-[0.2em]">{c.join('')}</div>)}</div>
        :<p className="my-5 rounded-2xl bg-slate-900 p-4 text-sm text-slate-400">The full list appears once 24 or fewer are left.</p>}
      <button onClick={()=>setOpen(false)} className={btnSecondary}>Close</button></Sheet>}
  </>;
}
