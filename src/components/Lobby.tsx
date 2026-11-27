import {useState} from 'react';import {Copy,Check} from 'lucide-react';
import {State} from '../gameLogic';import {createRoom,joinRoom,setAid} from '../firebase';
export default function Lobby({s,code,onEnter,onLeave}:{s:State|null;code:string;onEnter:(c:string)=>void;onLeave:()=>void}){
  const [name,setName]=useState(localStorage.getItem('bg_name')||'');
  const [join,setJoin]=useState((new URLSearchParams(location.search).get('r')||'').toUpperCase());
  const [aid,setA]=useState(true);const [err,setErr]=useState('');const [copied,setCopied]=useState(false);const [busy,setBusy]=useState(false);
  const run=async(f:()=>Promise<string>)=>{setErr('');setBusy(true);localStorage.setItem('bg_name',name);try{onEnter(await f());}catch(e:any){setErr(e.message);}setBusy(false);};
  if(s){ // waiting room
    const link=location.origin+'?r='+code;
    return <div className="h-full flex flex-col items-center justify-center gap-5 p-6 text-center">
      <p className="text-slate-400">Share this code with your opponent</p>
      <div className="text-6xl font-extrabold tracking-[0.2em]">{code}</div>
      <button onClick={()=>{navigator.clipboard?.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),1500);}} className="h-12 px-5 rounded-xl bg-slate-700 font-semibold flex items-center gap-2">{copied?<Check size={18}/>:<Copy size={18}/>}Copy invite link</button>
      <label className="flex items-center gap-3 text-slate-300"><input type="checkbox" checked={s.aid} onChange={e=>setAid(code,e.target.checked)} className="w-5 h-5 accent-emerald-500"/>Deduction Aid</label>
      <p className="text-amber-400 text-sm">Waiting for opponent to join…</p>
      <button onClick={onLeave} className="text-slate-500 text-sm">Cancel</button></div>;
  }
  return <div className="h-full flex flex-col justify-center gap-4 p-6 max-w-sm mx-auto">
    <h1 className="text-3xl font-extrabold">Balance Game: Showdown</h1>
    <p className="text-slate-400 text-sm -mt-2">Crack a 4-digit code that sums to 20. Two guesses. One winner.</p>
    <input value={name} onChange={e=>setName(e.target.value.slice(0,12))} placeholder="Display name (optional)" className="h-12 px-4 rounded-xl bg-slate-800 outline-none"/>
    <label className="flex items-center gap-3 text-slate-300 text-sm"><input type="checkbox" checked={aid} onChange={e=>setA(e.target.checked)} className="w-5 h-5 accent-emerald-500"/>Deduction Aid on for new rooms</label>
    <button disabled={busy} onClick={()=>run(()=>createRoom(name,aid))} className="h-12 rounded-xl bg-emerald-500 text-slate-900 font-bold">Create room</button>
    <div className="flex gap-2"><input value={join} onChange={e=>setJoin(e.target.value.toUpperCase().slice(0,4))} placeholder="Code" className="flex-1 h-12 px-4 rounded-xl bg-slate-800 outline-none tracking-widest text-center font-bold"/>
      <button disabled={busy||join.length<4} onClick={()=>run(async()=>{await joinRoom(join,name);return join;})} className="px-6 h-12 rounded-xl bg-slate-700 font-semibold disabled:opacity-40">Join room</button></div>
    {err&&<p className="text-rose-400 text-sm">{err}</p>}
  </div>;
}
