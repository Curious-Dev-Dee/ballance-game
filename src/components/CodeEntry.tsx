import {useState} from 'react';import {Code,randomCode} from '../gameLogic';import {L} from './ui';
export default function CodeEntry({label,onSubmit,random}:{label:string;onSubmit:(c:Code)=>void;random?:boolean}){
  const [d,setD]=useState<(number|null)[]>([null,null,null,null]);
  const full=d.every(x=>x!==null), total=d.reduce((a,b)=>a+(b??0),0), ok=full&&total===20;
  const put=(n:number)=>{const i=d.indexOf(null);if(i<0)return;const x=[...d];x[i]=n;setD(x);};
  const clr=(i:number)=>{const x=[...d];x[i]=null;setD(x);};
  return <div className="space-y-3">
    <div className="grid grid-cols-4 gap-2">{d.map((v,i)=><button key={i} onClick={()=>clr(i)} className={`h-16 rounded-xl bg-slate-800 border ${v===null?'border-slate-600 border-dashed':'border-slate-500'} text-2xl font-bold`}>
      <span className="block text-[10px] font-medium text-slate-400 -mb-1">{L[i]}</span>{v??'·'}</button>)}</div>
    <p className={`text-sm text-center h-5 ${full&&!ok?'text-rose-400':'text-slate-400'}`}>{full&&!ok?`Sum is ${total}. It must be 20.`:`Sum ${total} / 20 · digits must differ`}</p>
    <div className="grid grid-cols-5 gap-2">{[0,1,2,3,4,5,6,7,8,9].map(n=><button key={n} disabled={d.includes(n)} onClick={()=>put(n)} className="h-12 rounded-lg bg-slate-700 font-semibold disabled:opacity-25 active:bg-slate-600">{n}</button>)}</div>
    <div className="flex gap-2">
      {random&&<button onClick={()=>setD(randomCode())} className="flex-1 h-12 rounded-xl bg-slate-700 font-semibold">Randomize</button>}
      <button disabled={!ok} onClick={()=>onSubmit(d as Code)} className="flex-[2] h-12 rounded-xl bg-emerald-500 text-slate-900 font-bold disabled:opacity-30">{label}</button></div>
  </div>;
}
