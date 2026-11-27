import {useState} from 'react';import {Delete,Shuffle} from 'lucide-react';import {Code,randomCode} from '../gameLogic';import {L,btnPrimary} from './ui';
export default function CodeEntry({label,onSubmit,random}:{label:string;onSubmit:(c:Code)=>void;random?:boolean}){
  const [d,setD]=useState<(number|null)[]>([null,null,null,null]);
  const full=d.every(x=>x!==null),total=d.reduce((a,b)=>a+(b??0),0),ok=full&&total===20,next=d.indexOf(null);
  const put=(n:number)=>{if(next<0)return;const x=[...d];x[next]=n;setD(x);};
  const clr=(i:number)=>{const x=[...d];x[i]=null;setD(x);};
  const back=()=>{const i=d.map(v=>v!==null).lastIndexOf(true);if(i>=0)clr(i);};
  const tone=total===20?'text-emerald-400 bg-emerald-500/10':total>20?'text-rose-400 bg-rose-500/10':'text-amber-400 bg-amber-500/10';
  const hint=full&&!ok?`Adds up to ${total}. Change a digit to reach 20.`:total>20?`${total-20} over. Tap a card to change it.`:total===0?'Pick 4 different digits that add up to 20.':ok?'Looks good.':`${20-total} more to reach 20.`;
  const key='h-14 rounded-2xl bg-slate-700/80 text-xl font-semibold active:scale-95 transition disabled:opacity-20';
  return <div className="space-y-4">
    <div className="grid grid-cols-4 gap-2">{d.map((v,i)=><button key={i} onClick={()=>clr(i)} aria-label={`Card ${L[i]}`} className={`h-[72px] rounded-2xl bg-slate-900 border-2 flex flex-col items-center justify-center ${i===next?'border-emerald-400':v===null?'border-slate-700':'border-slate-600'}`}>
      <span className="text-[10px] font-medium text-slate-500">{L[i]}</span><span className="text-3xl font-extrabold leading-none">{v??''}</span></button>)}</div>
    <div className="flex items-center gap-3"><span className={`px-3 py-1 rounded-full text-sm font-bold ${tone}`}>{total} / 20</span><span className="text-sm text-slate-400">{hint}</span></div>
    <div className="grid grid-cols-3 gap-2">
      {[1,2,3,4,5,6,7,8,9].map(n=><button key={n} disabled={d.includes(n)} onClick={()=>put(n)} className={key}>{n}</button>)}
      {random?<button onClick={()=>setD(randomCode())} aria-label="Random code" className={key+' grid place-items-center text-slate-300'}><Shuffle size={20}/></button>:<span/>}
      <button disabled={d.includes(0)} onClick={()=>put(0)} className={key}>0</button>
      <button onClick={back} aria-label="Delete" className={key+' grid place-items-center text-slate-300'}><Delete size={20}/></button></div>
    <button disabled={!ok} onClick={()=>onSubmit(d as Code)} className={btnPrimary}>{ok?label:'Pick 4 digits that total 20'}</button>
  </div>;
}
