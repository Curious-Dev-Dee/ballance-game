import {useEffect,useState} from 'react';import {Heart} from 'lucide-react';
export const useNow=()=>{const [n,s]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>s(Date.now()),250);return()=>clearInterval(i);},[]);return n;};
export const Hearts=({n}:{n:number})=><span className="flex gap-1">{[0,1].map(i=><Heart key={i} size={16} className={i<n?'fill-rose-500 text-rose-500':'text-slate-600'}/>)}</span>;
export const mmss=(ms:number)=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
export const L='ABCD';
