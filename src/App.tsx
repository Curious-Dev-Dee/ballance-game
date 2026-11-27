import {useEffect,useState} from 'react';import {onValue} from 'firebase/database';
import {Action,Seat,State,SETUP_MS,act,randomCode} from './gameLogic';import {norm,roomRef,send,uid,trackPresence} from './firebase';import {botMove,botCounter} from './bot';
import Lobby from './components/Lobby';import SetupBoard from './components/SetupBoard';import GameBoard from './components/GameBoard';import {useNow} from './components/ui';
export default function App(){
  const [code,setCode]=useState(localStorage.getItem('bg_room')||'');const [rs,setRs]=useState<State|null>(null);
  const [lvl,setLvl]=useState<number|null>(null);const [ls,setLs]=useState<State|null>(null);const now=useNow();
  const solo=lvl!==null;const s=solo?ls:rs;   // solo = practice vs Computer, runs only on this phone
  const leave=()=>{localStorage.removeItem('bg_room');setCode('');setRs(null);setLvl(null);setLs(null);};
  const enter=(c:string)=>{localStorage.setItem('bg_room',c);setCode(c);};
  const seat:Seat|null=solo?'p1':!s?null:s.players.p1===uid?'p1':s.players.p2===uid?'p2':null;
  useEffect(()=>{if(!code||solo)return;return onValue(roomRef(code),x=>x.exists()?setRs(norm(x.val())):leave());},[code,solo]);
  useEffect(()=>{if(code&&seat&&!solo)return trackPresence(code,seat);},[code,seat,solo]);
  useEffect(()=>{if(!s||!['SETUP','PLAY','SHOWDOWN'].includes(s.phase)||now<=s.endsAt+400)return;
    if(solo)setLs(c=>c?act(c,{type:'tick'},Date.now()):c);else send(code,{type:'tick'});},[now]);
  useEffect(()=>{ // the Computer's moves
    if(lvl===null||!ls)return;const bot:Seat='p2';let a:Action|null=null;
    if(ls.phase==='SETUP'&&!ls.secrets.p2)a={type:'lock',seat:bot,code:randomCode()};
    else if(ls.phase==='PLAY'&&ls.turn===bot)a=botMove(ls,bot,lvl);
    else if(ls.phase==='SHOWDOWN'&&ls.sd&&!ls.sd.done&&ls.sd.by==='p1')a={type:'counter',seat:bot,guess:botCounter(ls,bot,lvl)};
    else if(ls.phase==='OVER'&&!ls.rematch.p2&&!ls.left)a={type:'rematch',seat:bot};
    if(!a)return;const id=setTimeout(()=>setLs(c=>c?act(c,a!,Date.now()):c),a.type==='cmp'||a.type==='guess'?1200:700);return()=>clearTimeout(id);},[ls,lvl]);
  const startSolo=(l:number)=>{const av=Number(localStorage.getItem('bg_avatar')||0);setLvl(l);
    setLs({phase:'SETUP',players:{p1:'me',p2:'bot'},names:{p1:localStorage.getItem('bg_name')||'You',p2:'Computer'},aid:true,secrets:{},lives:{p1:2,p2:2},turn:'p1',endsAt:Date.now()+SETUP_MS,log:[],sd:null,winner:null,avatars:{p1:av,p2:8},score:{p1:0,p2:0},rematch:{}});};
  const go=(a:Action)=>solo?setLs(c=>c?act(c,a,Date.now()):c):send(code,a);
  if(!s||!seat||s.phase==='WAITING')return <Lobby s={s&&seat?s:null} code={code} onEnter={enter} onLeave={leave} onSolo={startSolo}/>;
  if(s.phase==='SETUP')return <SetupBoard s={s} seat={seat} now={now} lock={c=>go({type:'lock',seat,code:c})}/>;
  return <GameBoard s={s} me={seat} now={now} send={go} onLeave={leave} solo={solo}/>;
}
