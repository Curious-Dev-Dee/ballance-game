import {L,Sheet,btnSecondary} from './ui';
export default function Notes({marks,toggle,clear,onClose}:{marks:boolean[][];toggle:(c:number,d:number)=>void;clear:()=>void;onClose:()=>void}){
  return <Sheet onClose={onClose}><h3 className="text-lg font-bold">Notes</h3>
    <p className="text-sm text-slate-400 mt-1 mb-4">Tap a digit to cross it out for that opponent card. Only you can see this.</p>
    <div className="space-y-4">{[0,1,2,3].map(c=><div key={c}><p className="text-sm font-semibold mb-1.5">Their card {L[c]}</p>
      <div className="grid grid-cols-5 gap-1.5">{[0,1,2,3,4,5,6,7,8,9].map(d=><button key={d} onClick={()=>toggle(c,d)} className={`h-10 rounded-xl font-bold transition ${marks[c][d]?'bg-slate-900 text-slate-600 line-through':'bg-slate-700'}`}>{d}</button>)}</div></div>)}</div>
    <div className="flex gap-2 mt-6"><button onClick={clear} className={btnSecondary}>Clear all</button><button onClick={onClose} className={btnSecondary}>Done</button></div></Sheet>;
}
