import {useEffect,useState} from 'react';import {onValue} from 'firebase/database';
import {Action,Seat,State} from './gameLogic';import {norm,roomRef,send,uid} from './firebase';
import Lobby from './components/Lobby';import SetupBoard from './components/SetupBoard';import GameBoard from './components/GameBoard';import {useNow} from './components/ui';
export default function App(){
  const [code,setCode]=useState(localStorage.getItem('bg_room')||'');const [s,setS]=useState<State|null>(null);const now=useNow();
  const leave=()=>{localStorage.removeItem('bg_room');setCode('');setS(null);};
  const enter=(c:string)=>{localStorage.setItem('bg_room',c);setCode(c);};
  useEffect(()=>{if(!code)return;return onValue(roomRef(code),x=>x.exists()?setS(norm(x.val())):leave());},[code]);
  useEffect(()=>{if(s&&['SETUP','PLAY','SHOWDOWN'].includes(s.phase)&&now>s.endsAt+400)send(code,{type:'tick'});},[now]);
  const seat:Seat|null=!s?null:s.players.p1===uid?'p1':s.players.p2===uid?'p2':null;
  const go=(a:Action)=>send(code,a);
  if(!s||!seat||s.phase==='WAITING')return <Lobby s={s&&seat?s:null} code={code} onEnter={enter} onLeave={leave}/>;
  if(s.phase==='SETUP')return <SetupBoard s={s} seat={seat} now={now} lock={c=>go({type:'lock',seat,code:c})}/>;
  return <GameBoard s={s} me={seat} now={now} send={go} onLeave={leave}/>;
}
