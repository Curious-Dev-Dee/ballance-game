import {ReactNode,useEffect,useState} from 'react';import {Heart} from 'lucide-react';
export const useNow=()=>{const [n,s]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>s(Date.now()),250);return()=>clearInterval(i);},[]);return n;};
export const Hearts=({n}:{n:number})=><span className="flex gap-1">{[0,1].map(i=><Heart key={i} size={15} className={i<n?'fill-rose-500 text-rose-500':'text-slate-700'}/>)}</span>;
export const mmss=(ms:number)=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
export const L='ABCD';
export const btnPrimary='h-14 w-full rounded-2xl bg-emerald-500 text-slate-950 font-bold active:scale-[.97] transition disabled:bg-slate-700/70 disabled:text-slate-500 disabled:active:scale-100';
export const btnSecondary='h-14 w-full rounded-2xl bg-slate-700 text-white font-semibold active:scale-[.97] transition';
export const CodeTiles=({code,size='md'}:{code?:number[];size?:'md'|'lg'})=><div className="flex gap-2 justify-center">{(code||[]).map((n,i)=><div key={i} className={`${size==='lg'?'w-14 h-[72px] text-3xl':'w-12 h-14 text-2xl'} rounded-2xl bg-slate-800 border border-white/10 flex flex-col items-center justify-center font-extrabold leading-none`}><span className="text-[10px] font-medium text-slate-500 mb-1">{L[i]}</span>{n}</div>)}</div>;
export const Switch=({on,set,label,hint}:{on:boolean;set:(v:boolean)=>void;label:string;hint:string})=>
  <button role="switch" aria-checked={on} onClick={()=>set(!on)} className="flex items-center gap-4 w-full text-left rounded-2xl bg-slate-800/70 border border-white/5 p-4 active:scale-[.99] transition">
    <span className="flex-1"><span className="block font-semibold text-sm">{label}</span><span className="block text-xs text-slate-400 mt-0.5">{hint}</span></span>
    <span className={`w-11 h-6 rounded-full p-0.5 transition-colors ${on?'bg-emerald-500':'bg-slate-600'}`}><span className={`block w-5 h-5 rounded-full bg-white transition-transform ${on?'translate-x-5':''}`}/></span></button>;
export const Sheet=({onClose,children}:{onClose:()=>void;children:ReactNode})=>
  <div className="fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm flex items-end justify-center fade" onClick={onClose}>
    <div className="w-full max-w-md max-h-[92dvh] overflow-auto bg-slate-800 rounded-t-3xl p-5 pb-8 slide border-t border-white/10" onClick={e=>e.stopPropagation()}>
      <div className="w-10 h-1 rounded-full bg-slate-600 mx-auto mb-5"/>{children}</div></div>;
export const AVATARS=['🦊','🐼','🦁','🐯','🐸','🦉','🐙','🐲','🤖'];
export const Avatar=({i,size='md'}:{i:number;size?:'md'|'lg'|'hd'})=><span className={`${size==='lg'?'w-20 h-20 text-4xl':size==='hd'?'w-11 h-11 text-2xl':'w-8 h-8 text-lg'} shrink-0 rounded-full bg-slate-700 border border-white/10 grid place-items-center leading-none`}>{AVATARS[i]??'🙂'}</span>;
export const fmt=(n:number)=>n%1?n.toFixed(1):String(n);
