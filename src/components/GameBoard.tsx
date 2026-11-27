import {useEffect,useRef,useState} from 'react';import {Eye,EyeOff,HelpCircle,X,MessageSquareDashed} from 'lucide-react';
import {State,Seat,Action,opp,SERIES_TO,seriesWinner} from '../gameLogic';import {Hearts,mmss,L,Sheet,CodeTiles,Avatar,btnPrimary,btnSecondary} from './ui';
import ActionSheet from './ActionSheet';import ShowdownModal from './ShowdownModal';import DeductionEngine from './DeductionEngine';
export default function GameBoard({s,me,now,send,onLeave}:{s:State;me:Seat;now:number;send:(a:Action)=>void;onLeave:()=>void}){
  const o=opp(me),mine=s.secrets[me]!;const [hide,setHide]=useState(false),[sheet,setSheet]=useState<null|'1'|'2'|'guess'>(null),[help,setHelp]=useState(false);
  const myTurn=s.phase==='PLAY'&&s.turn===me;const box=useRef<HTMLDivElement>(null);
  useEffect(()=>{box.current?.scrollTo({top:1e6});},[s.log.length]);
  const who=(x:Seat)=>x===me?'You':s.names[x];const cards=(a:number[])=>a.map(i=>L[i]).join(' + ');const over=s.phase==='OVER';const sw=seriesWinner(s);const home=()=>{send({type:'leave',seat:me});onLeave();};
  const res=s.winner==='draw'?'Draw':s.winner===me?'You win':'You lose';
  const chip=s.phase==='SHOWDOWN'?['Showdown','bg-amber-400/15 text-amber-300']:myTurn?['Your turn','bg-emerald-500/15 text-emerald-300']:['Their turn','bg-slate-700 text-slate-300'];
  const dock='flex-1 h-16 rounded-2xl font-bold flex flex-col items-center justify-center active:scale-[.97] transition';
  return <div className="h-[100dvh] flex flex-col max-w-md mx-auto">
    <div className="h-16 px-4 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 w-24"><Avatar i={s.avatars[o]}/><div className="min-w-0"><p className="text-xs text-slate-400 truncate">{s.names[o]}</p><Hearts n={s.lives[o]}/></div></div>
      <div className="text-center"><div className={`px-2.5 py-1 rounded-full text-xs font-bold ${chip[1]}`}>{chip[0]} · {mmss(s.endsAt-now)}</div><p className="text-[11px] text-slate-500 mt-1">{s.score[o]} – {s.score[me]} · first to {SERIES_TO}</p></div>
      <div className="flex items-center justify-end gap-2 w-24"><div><p className="text-xs text-slate-400 flex items-center justify-end gap-1">You<button onClick={()=>setHelp(true)} aria-label="Rules" className="text-slate-500"><HelpCircle size={13}/></button></p><div className="flex justify-end"><Hearts n={s.lives[me]}/></div></div><Avatar i={s.avatars[me]}/></div></div>
    <div className="px-4"><div className="flex items-center gap-2 rounded-2xl bg-slate-800/70 border border-white/5 p-2">
      <span className="text-xs text-slate-400 pl-2 w-12 leading-tight">Your code</span>
      {mine.map((n,i)=><div key={i} className="flex-1 h-12 rounded-xl bg-slate-900 flex items-center justify-center gap-1.5"><span className="text-[10px] text-slate-500">{L[i]}</span><span className={`font-extrabold text-xl transition ${hide?'blur-md':''}`}>{n}</span></div>)}
      <button onClick={()=>setHide(!hide)} aria-label={hide?'Show my code':'Hide my code'} className="p-2 text-slate-400">{hide?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></div>
    {s.aid&&<DeductionEngine s={s} me={me}/>}
    <div ref={box} className="flex-1 overflow-auto px-4 py-4 space-y-2.5">
      {s.log.length===0&&<div className="mt-10 text-center text-slate-500"><MessageSquareDashed className="mx-auto mb-2" size={28}/><p className="text-sm">No questions yet.<br/>Compare cards to learn about their code.</p></div>}
      {s.log.map((e,i)=>e.t==='cmp'
        ?<div key={i} className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl px-4 py-3 border ${e.by===me?'bg-emerald-500/[.07] border-emerald-500/20':'bg-slate-800/60 border-white/5'}`}>
          <div><p className="text-xs text-slate-400">{who(e.by)}</p><p className="font-bold">{cards(e.mine)}</p></div>
          <div className="w-9 h-9 rounded-full bg-slate-900 grid place-items-center text-lg font-extrabold">{e.r}</div>
          <div className="text-right"><p className="text-xs text-slate-400">{who(opp(e.by))}</p><p className="font-bold">{cards(e.theirs)}</p></div></div>
        :<div key={i} className="mx-auto w-fit flex items-center gap-2 rounded-full bg-rose-500/10 text-rose-300 px-3 py-1.5 text-xs font-semibold"><X size={13}/><span className="line-through font-bold tracking-widest">{e.guess.join('')}</span>{who(e.by)} guessed wrong</div>)}
    </div>
    <div className="p-4 pb-6 border-t border-white/5 bg-slate-900/60">
      {myTurn?<div className="flex gap-2">
        <button onClick={()=>setSheet('1')} className={dock+' bg-slate-700'}>1 vs 1<span className="text-[11px] font-medium text-slate-400">one card each</span></button>
        <button onClick={()=>setSheet('2')} className={dock+' bg-slate-700'}>2 vs 2<span className="text-[11px] font-medium text-slate-400">two cards each</span></button>
        <button onClick={()=>setSheet('guess')} className={dock+' bg-rose-500'}>Guess<span className="text-[11px] font-medium text-rose-100">{s.lives[me]} {s.lives[me]===1?'life':'lives'} left</span></button></div>
      :<p className="h-16 flex items-center justify-center gap-2 rounded-2xl bg-slate-800/60 text-slate-300 text-sm"><span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"/>Waiting for {s.names[o]}…</p>}</div>
    {sheet&&myTurn&&<ActionSheet kind={sheet} onClose={()=>setSheet(null)} onCmp={(m,t)=>{send({type:'cmp',seat:me,mine:m,theirs:t});setSheet(null);}} onGuess={g=>{send({type:'guess',seat:me,guess:g});setSheet(null);}}/>}
    {s.phase==='SHOWDOWN'&&s.sd&&<ShowdownModal s={s} me={me} now={now} counter={g=>send({type:'counter',seat:me,guess:g})}/>}
    {help&&<Sheet onClose={()=>setHelp(false)}><h3 className="text-lg font-bold mb-3">How it works</h3>
      <div className="space-y-3 text-sm text-slate-300 mb-6"><p>Each code is 4 different digits that add up to 20, on cards A to D.</p><p>On your turn, compare the total of 1 or 2 of your cards with theirs, or guess their code.</p>
        <p>A guess is secret. Your opponent can guess back at the same time or pass. If both are right, it's a draw. Two wrong guesses and you lose.</p><p>Turns last 2 minutes. Showdown replies last 45 seconds.</p></div>
      <button onClick={()=>setHelp(false)} className={btnSecondary}>Got it</button></Sheet>}
    {over&&<div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-6 fade overflow-auto"><div className="text-center space-y-6 w-full max-w-sm">
      {sw?<><div className="flex justify-center gap-8">{([sw,opp(sw)] as Seat[]).map(k=><div key={k}><Avatar i={s.avatars[k]} size="lg"/><p className={`mt-2 text-lg font-extrabold ${k===sw?'text-emerald-400':'text-rose-400'}`}>{k===sw?'Genius':'Donkey'}</p><p className="text-xs text-slate-500">{k===me?'You':s.names[k]}</p></div>)}</div>
        <h2 className="text-2xl font-extrabold">{sw===me?'You won the series':'You lost the series'}</h2></>
      :<h2 className={`text-4xl font-extrabold ${s.winner==='draw'?'text-amber-400':s.winner===me?'text-emerald-400':'text-rose-400'}`}>{res}</h2>}
      <p className="text-slate-300 font-semibold">You {s.score[me]} – {s.score[o]} {s.names[o]}</p>
      {(['p1','p2'] as Seat[]).map(k=><div key={k} className="space-y-2"><p className="text-sm text-slate-400">{k===me?'Your code':`${s.names[k]}'s code`}</p><CodeTiles code={s.secrets[k]}/></div>)}
      {s.left?<div className="space-y-3"><p className="text-sm text-amber-300">{s.names[o]} left the room.</p><button onClick={home} className={btnPrimary}>Go home</button></div>
      :<div className="space-y-2">{s.rematch?.[o]&&!s.rematch?.[me]&&<p className="text-sm text-emerald-300">{s.names[o]} wants to play again.</p>}
        <button disabled={!!s.rematch?.[me]} onClick={()=>send({type:'rematch',seat:me})} className={btnPrimary}>{s.rematch?.[me]?`Waiting for ${s.names[o]}…`:'Play again'}</button>
        <button onClick={home} className={btnSecondary}>Go home</button>
        {sw&&<p className="text-xs text-slate-500 pt-1">Play again starts a new series at 0 – 0.</p>}</div>}
    </div></div>}
  </div>;
}
