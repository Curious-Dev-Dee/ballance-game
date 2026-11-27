import {State,Seat,SETUP_MS} from '../gameLogic';import CodeEntry from './CodeEntry';import {mmss} from './ui';
export default function SetupBoard({s,seat,now,lock}:{s:State;seat:Seat;now:number;lock:(c:number[])=>void}){
  const done=!!s.secrets[seat];
  return <div className="h-full flex flex-col justify-center p-6 max-w-sm mx-auto gap-4">
    <div className="text-center"><h2 className="text-xl font-bold">Choose your secret code</h2>
      <p className="text-slate-400 text-sm">Four different digits adding up to 20.</p>
      <p className="text-amber-400 font-bold mt-1">{mmss(s.endsAt-now)}</p>
      <div className="h-1 bg-slate-800 rounded mt-2"><div className="h-1 bg-amber-400 rounded" style={{width:Math.max(0,(s.endsAt-now)/SETUP_MS*100)+'%'}}/></div></div>
    {done?<p className="text-center text-slate-300">Code locked. Waiting for opponent…<br/><span className="text-xs text-slate-500">If time runs out, a random code is assigned.</span></p>
      :<CodeEntry label="Lock in code" random onSubmit={lock}/>}
  </div>;
}
