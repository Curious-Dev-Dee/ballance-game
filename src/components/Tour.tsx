import {useState} from 'react';import {btnPrimary} from './ui';
const STEPS=[['Pick a secret code','Choose 4 different digits that add up to 20. They sit on cards A, B, C and D.'],
['Ask questions','Compare the total of 1 or 2 of your cards with theirs. You both see which side is bigger.'],
['Guess to win','Crack their code to win. Two wrong guesses and you lose. Guesses are revealed at the same time.']];
export default function Tour({onDone}:{onDone:()=>void}){
  const [i,setI]=useState(0);const [h,b]=STEPS[i];
  return <div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-6 fade"><div className="w-full max-w-sm text-center space-y-5">
    <div className="flex justify-center gap-1.5">{STEPS.map((_,k)=><span key={k} className={`h-1.5 rounded-full transition-all ${k===i?'w-6 bg-emerald-400':'w-1.5 bg-slate-700'}`}/>)}</div>
    <h2 className="text-2xl font-bold">{h}</h2><p className="text-slate-400">{b}</p>
    <button onClick={()=>i<2?setI(i+1):onDone()} className={btnPrimary}>{i<2?'Next':'Start playing'}</button>
    <button onClick={onDone} className="text-slate-500 text-sm py-2">Skip</button></div></div>;
}
