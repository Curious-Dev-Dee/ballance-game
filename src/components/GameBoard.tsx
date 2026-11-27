import {useEffect,useRef,useState} from 'react';import {Eye,EyeOff,HelpCircle,X} from 'lucide-react';
import {State,Seat,Action,opp,TURN_MS} from '../gameLogic';import {Hearts,mmss,L} from './ui';
import ActionSheet from './ActionSheet';import ShowdownModal from './ShowdownModal';import DeductionEngine from './DeductionEngine';
export default function GameBoard({s,me,now,send,onLeave}:{s:State;me:Seat;now:number;send:(a:Action)=>void;onLeave:()=>void}){
  const o=opp(me),mine=s.secrets[me]!;const [hide,setHide]=useState(false),[sheet,setSheet]=useState<null|'1'|'2'|'guess'>(null),[help,setHelp]=useState(false);
  const myTurn=s.phase==='PLAY'&&s.turn===me;const box=useRef<HTMLDivElement>(null);
  useEffect(()=>{box.current?.scrollTo({top:1e6});},[s.log.length]);
  const who=(x:Seat)=>x===me?'You':s.names[x];const cards=(a:number[])=>a.map(i=>L[i]).join('+');
  const over=s.phase==='OVER';
  return <div className="h-[100dvh] flex flex-col max-w-md mx-auto">
    <div className="h-14 px-4 flex items-center justify-between bg-slate-800">
      <div><p className="text-xs text-slate-400 truncate max-w-[90px]">{s.names[o]}</p><Hearts n={s.lives[o]}/></div>
      <div className={`font-bold text-lg ${myTurn?'text-amber-400':'text-slate-400'}`}>{mmss(s.endsAt-now)}</div>
      <div className="flex items-center gap-3"><div className="text-right"><p className="text-xs text-slate-400">You</p><Hearts n={s.lives[me]}/></div>
        <button onClick={()=>setHelp(true)} aria-label="Rules"><HelpCircle size={20} className="text-slate-400"/></button></div></div>
    <div className="h-16 px-4 flex items-center gap-2 border-b border-slate-800">
      {mine.map((n,i)=><div key={i} className="flex-1 h-11 rounded-lg bg-slate-800 flex items-center justify-center gap-1"><span className="text-xs text-slate-400">{L[i]}</span><span className={`font-bold text-lg ${hide?'blur-sm':''}`}>{n}</span></div>)}
      <button onClick={()=>setHide(!hide)} aria-label="Hide my cards" className="p-2">{hide?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
    {s.aid&&<DeductionEngine s={s} me={me}/>}
    <div ref={box} className="flex-1 overflow-auto px-4 py-2 space-y-2">
      {s.log.length===0&&<p className="text-center text-slate-500 text-sm mt-8">Ask a question to start narrowing it down.</p>}
      {s.log.map((e,i)=>e.t==='cmp'
        ?<div key={i} className={`rounded-xl px-3 py-2 text-sm font-semibold flex justify-between ${e.by===me?'bg-emerald-500/10 text-emerald-300':'bg-slate-800 text-slate-200'}`}>
          <span>{who(e.by)}: {cards(e.mine)}</span><span className="font-extrabold">{e.r}</span><span>{who(opp(e.by))}: {cards(e.theirs)}</span></div>
        :<div key={i} className="mx-auto w-fit rounded-full bg-rose-500/15 text-rose-400 px-3 py-1 text-xs font-semibold"><span className="line-through font-mono tracking-widest">{e.guess.join('')}</span> · {who(e.by)} guessed wrong</div>)}
    </div>
    <div className="p-4 pb-6 bg-slate-800 rounded-t-2xl">
      {myTurn?<div className="grid grid-cols-3 gap-2">
        <button onClick={()=>setSheet('1')} className="h-14 rounded-xl bg-slate-700 font-bold">1 vs 1</button>
        <button onClick={()=>setSheet('2')} className="h-14 rounded-xl bg-slate-700 font-bold">2 vs 2</button>
        <button onClick={()=>setSheet('guess')} className="h-14 rounded-xl bg-rose-500 font-bold text-sm">Guess ({s.lives[me]} left)</button></div>
      :<p className="h-14 flex items-center justify-center rounded-xl bg-slate-900 text-slate-300">Waiting for {s.names[o]}…</p>}</div>
    {sheet&&myTurn&&<ActionSheet kind={sheet} onClose={()=>setSheet(null)} onCmp={(m,t)=>{send({type:'cmp',seat:me,mine:m,theirs:t});setSheet(null);}} onGuess={g=>{send({type:'guess',seat:me,guess:g});setSheet(null);}}/>}
    {s.phase==='SHOWDOWN'&&s.sd&&<ShowdownModal s={s} me={me} now={now} counter={g=>send({type:'counter',seat:me,guess:g})}/>}
    {help&&<div className="fixed inset-0 z-50 bg-black/70 flex items-center p-5"><div className="bg-slate-800 rounded-2xl p-5 text-sm space-y-2 relative">
      <button className="absolute right-3 top-3" onClick={()=>setHelp(false)}><X size={18}/></button><h3 className="font-bold">Quick rules</h3>
      <p>Each code is 4 different digits summing to 20 on cards A–D.</p><p>On your turn: compare 1 card or 2 cards (sums) against theirs, or guess their code.</p>
      <p>A guess is secret. Your opponent may counter-guess or pass. Both right is a draw. Two wrong guesses lose the match.</p><p>Turns last 2 minutes. Showdown responses last 45 seconds.</p></div></div>}
    {over&&<div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-6"><div className="text-center space-y-3 w-full max-w-sm">
      <h2 className={`text-4xl font-extrabold ${s.winner==='draw'?'text-amber-400':s.winner===me?'text-emerald-400':'text-rose-400'}`}>{s.winner==='draw'?'Draw':s.winner===me?'You win':'You lose'}</h2>
      {(['p1','p2'] as Seat[]).map(k=><p key={k} className="text-slate-300">{who(k)}: <span className="font-mono tracking-widest font-bold">{s.secrets[k]?.join('')}</span></p>)}
      <button onClick={onLeave} className="w-full h-12 rounded-xl bg-emerald-500 text-slate-900 font-bold mt-4">Back to lobby</button></div></div>}
  </div>;
}
