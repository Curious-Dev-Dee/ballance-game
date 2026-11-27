import {useState} from 'react';import {Copy,Check} from 'lucide-react';
import {State} from '../gameLogic';import {createRoom,joinRoom,setAid} from '../firebase';import {LEVELS,LEVEL_HINT} from '../bot';
import {Switch,CodeTiles,btnPrimary,btnSecondary,AVATARS,Avatar} from './ui';import Tour from './Tour';
type Tab='create'|'join'|'solo';
export default function Lobby({s,code,onEnter,onLeave,onSolo}:{s:State|null;code:string;onEnter:(c:string)=>void;onLeave:()=>void;onSolo:(lvl:number)=>void}){
  const pre=(new URLSearchParams(location.search).get('r')||'').toUpperCase();
  const [name,setName]=useState(localStorage.getItem('bg_name')||'');const [tab,setTab]=useState<Tab>(pre?'join':'create');
  const [avatar,setAvatar]=useState(Number(localStorage.getItem('bg_avatar')||0));const [lvl,setLvl]=useState(1);
  const [join,setJoin]=useState(pre);const [aid,setA]=useState(true);const [err,setErr]=useState('');const [copied,setCopied]=useState(false);const [busy,setBusy]=useState(false);
  const [tour,setTour]=useState(!localStorage.getItem('bg_tour'));
  const save=()=>{localStorage.setItem('bg_name',name);localStorage.setItem('bg_avatar',String(avatar));};
  const run=async(f:()=>Promise<string>)=>{setErr('');setBusy(true);save();try{onEnter(await f());}catch(e:any){setErr(e.message);}setBusy(false);};
  if(s){
    const link=location.origin+'?r='+code;
    return <div className="h-full flex flex-col max-w-sm mx-auto px-6 pt-16 pb-8">
      <div className="flex-1 flex flex-col items-center text-center gap-6">
        <div><h1 className="text-2xl font-bold">Room ready</h1><p className="text-slate-400 text-sm mt-1">Send this code to your opponent.</p></div>
        <CodeTiles code={code.split('') as any} size="lg"/>
        <div className="w-full space-y-2">
          <a href={'https://wa.me/?text='+encodeURIComponent('Join my Balance Game room: '+link)} target="_blank" rel="noreferrer" className={btnPrimary+' flex items-center justify-center'}>Send on WhatsApp</a>
          <button onClick={()=>{navigator.clipboard?.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),1800);}} className={btnSecondary+' flex items-center justify-center gap-2'}>{copied?<><Check size={18} className="text-emerald-400"/>Link copied</>:<><Copy size={18}/>Copy invite link</>}</button></div>
        <Switch on={s.aid} set={v=>setAid(code,v)} label="Deduction Aid" hint="Shows how many codes are still possible."/></div>
      <p className="flex items-center justify-center gap-2 text-sm text-slate-300"><span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"/>Waiting for your opponent to join</p>
      <button onClick={onLeave} className="mt-4 text-slate-500 text-sm py-2">Cancel room</button></div>;
  }
  const seg=(t:Tab,txt:string)=><button onClick={()=>{setTab(t);setErr('');}} className={`flex-1 h-11 rounded-xl text-sm font-semibold transition ${tab===t?'bg-slate-600 text-white':'text-slate-400'}`}>{txt}</button>;
  return <div className="h-full flex flex-col max-w-sm mx-auto px-6 pt-12 pb-8 gap-5 overflow-auto">
    {tour&&<Tour onDone={()=>{localStorage.setItem('bg_tour','1');setTour(false);}}/>}
    <div><h1 className="text-3xl font-extrabold tracking-tight">Balance Game</h1><p className="text-slate-400 mt-1">Crack your opponent's code before they crack yours.</p></div>
    <label className="block"><span className="text-sm text-slate-400">Your name</span>
      <input value={name} onChange={e=>setName(e.target.value.slice(0,12))} placeholder="Optional" className="mt-1.5 w-full h-12 px-4 rounded-2xl bg-slate-800 border border-white/5 outline-none focus:border-emerald-400"/></label>
    <div><span className="text-sm text-slate-400">Choose your avatar</span><div className="mt-2 flex justify-between">{AVATARS.slice(0,8).map((_,i)=><button key={i} onClick={()=>setAvatar(i)} aria-label={`Avatar ${i+1}`} className={`rounded-full p-0.5 transition ${avatar===i?'ring-2 ring-emerald-400 scale-110':'opacity-50'}`}><Avatar i={i}/></button>)}</div></div>
    <div className="flex p-1 rounded-2xl bg-slate-800">{seg('create','Create')}{seg('join','Join')}{seg('solo','vs Computer')}</div>
    {tab==='create'&&<div className="space-y-4">
        <Switch on={aid} set={setA} label="Deduction Aid" hint="Shows how many codes are still possible."/>
        <button disabled={busy} onClick={()=>run(()=>createRoom(name,aid,avatar))} className={btnPrimary}>{busy?'Creating…':'Create room'}</button></div>}
    {tab==='join'&&<div className="space-y-4">
        <label className="block"><span className="text-sm text-slate-400">Room code from your friend</span>
          <input value={join} onChange={e=>setJoin(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4))} placeholder="K7M2" autoCapitalize="characters" className="mt-1.5 w-full h-16 rounded-2xl bg-slate-800 border border-white/5 outline-none focus:border-emerald-400 text-center text-3xl font-extrabold tracking-[0.4em] placeholder:text-slate-600 placeholder:font-bold"/></label>
        <button disabled={busy||join.length<4} onClick={()=>run(async()=>{await joinRoom(join,name,avatar);return join;})} className={btnPrimary}>{busy?'Joining…':join.length<4?'Enter the 4-character code':'Join room'}</button></div>}
    {tab==='solo'&&<div className="space-y-4">
        <div className="flex gap-2">{LEVELS.map((n,i)=><button key={n} onClick={()=>setLvl(i)} className={`flex-1 h-11 rounded-xl text-sm font-semibold border-2 transition ${lvl===i?'border-emerald-400 bg-emerald-500/10':'border-slate-700 text-slate-400'}`}>{n}</button>)}</div>
        <p className="text-sm text-slate-400 -mt-1">{LEVEL_HINT[lvl]}</p>
        <button onClick={()=>{save();onSolo(lvl);}} className={btnPrimary}>Start practice</button></div>}
    {err&&<p className="rounded-2xl bg-rose-500/10 text-rose-300 text-sm p-3">{err}</p>}
  </div>;
}
