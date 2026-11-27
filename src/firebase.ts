import {initializeApp} from 'firebase/app';
import {getDatabase,ref,runTransaction,get,onValue,onDisconnect,set,remove} from 'firebase/database';
import {act,Action,State,Seat,SETUP_MS} from './gameLogic';
const e=import.meta.env;
// ===== PASTE YOUR FIREBASE VALUES BETWEEN THE QUOTES BELOW (keep the quotes) =====
const MY_CONFIG={
  apiKey:'AIzaSyBNeCGMWkDVN37QeY8JeutNxChXtiRBYdc',
  authDomain:'ballancegame.firebaseapp.com',
  databaseURL:'https://ballancegame-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId:'ballancegame',
  appId:'1:85572393692:web:aa5c75ae4fc9ab1e8cb219',
};
// ================================================================================
export const db=getDatabase(initializeApp({apiKey:e.VITE_FIREBASE_API_KEY||MY_CONFIG.apiKey,authDomain:e.VITE_FIREBASE_AUTH_DOMAIN||MY_CONFIG.authDomain,databaseURL:e.VITE_FIREBASE_DATABASE_URL||MY_CONFIG.databaseURL,projectId:e.VITE_FIREBASE_PROJECT_ID||MY_CONFIG.projectId,appId:e.VITE_FIREBASE_APP_ID||MY_CONFIG.appId}));
export const uid=(()=>{let u=localStorage.getItem('bg_uid');if(!u){u=crypto.randomUUID();localStorage.setItem('bg_uid',u);}return u;})();
const clean=(x:any)=>JSON.parse(JSON.stringify(x)); // Firebase rejects undefined
export const norm=(r:any):State=>({...r,players:r.players||{},secrets:r.secrets||{},log:r.log||[],sd:r.sd||null,winner:r.winner||null,avatars:{p1:0,p2:1,...(r.avatars||{})},score:{p1:0,p2:0,...(r.score||{})},rematch:r.rematch||{}});
export const roomRef=(c:string)=>ref(db,'rooms/'+c);
export const send=(code:string,a:Action)=>runTransaction(roomRef(code),cur=>{if(!cur)return cur;const n=act(norm(cur),a,Date.now());return n.gone?null:clean(n);}); // both left = room deleted

const CH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export async function createRoom(name:string,aid:boolean,avatar=0){
  for(let i=0;i<8;i++){
    const code=Array.from({length:4},()=>CH[Math.floor(Math.random()*CH.length)]).join('');
    const init:State={phase:'WAITING',players:{p1:uid},names:{p1:name||'Player 1',p2:'Player 2'},aid,secrets:{},lives:{p1:2,p2:2},turn:'p1',endsAt:0,log:[],sd:null,winner:null,avatars:{p1:avatar,p2:1},score:{p1:0,p2:0},rematch:{}};
    const r=await runTransaction(roomRef(code),cur=>cur===null?clean(init):undefined);
    if(r.committed)return code;
  } throw new Error('Could not create a room. Try again.');
}
export async function joinRoom(code:string,name:string,avatar=1){
  if(!(await get(roomRef(code))).exists())throw new Error('Room not found. Check the code.');
  let err='';
  await runTransaction(roomRef(code),cur=>{
    if(!cur)return cur; const s=norm(cur);
    if(s.players.p1===uid||s.players.p2===uid)return cur;
    if(s.players.p2||s.phase!=='WAITING'){err='This room is already full.';return;}
    return clean({...s,players:{...s.players,p2:uid},names:{...s.names,p2:name||'Player 2'},avatars:{...s.avatars,p2:avatar},phase:'SETUP',endsAt:Date.now()+SETUP_MS});
  });
  if(err)throw new Error(err);
}
export async function setAid(code:string,aid:boolean){await runTransaction(roomRef(code),cur=>cur&&cur.phase==='WAITING'?{...cur,aid}:cur);}

/** Marks this player online; Firebase removes the mark automatically if the phone disconnects. */
export function trackPresence(code:string,seat:Seat){
  const me=ref(db,`rooms/${code}/online/${seat}`);
  const off=onValue(ref(db,'.info/connected'),snap=>{if(snap.val()===true){onDisconnect(me).remove();set(me,true);}});
  return()=>{off();remove(me);};
}
