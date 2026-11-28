import {useEffect,useRef} from 'react';import {State,Seat} from './gameLogic';
let ctx:AudioContext|null=null;
export const soundOn=()=>localStorage.getItem('bg_mute')!=='1';
export const setSound=(on:boolean)=>localStorage.setItem('bg_mute',on?'0':'1');
export function beep(f=700){if(!soundOn())return;try{ctx=ctx||new(window.AudioContext||(window as any).webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=0.04;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.13);}catch{}}
/** Sound + vibration + tab title when it's your turn or a Showdown needs your answer. */
export function useAlerts(s:State,me:Seat){
  const key=s.phase==='PLAY'&&s.turn===me?'turn':s.phase==='SHOWDOWN'&&s.sd&&s.sd.by!==me?'showdown':'';
  const prev=useRef('');
  useEffect(()=>{if(key&&key!==prev.current){navigator.vibrate?.(key==='showdown'?[150,80,150]:120);beep(key==='showdown'?440:700);}prev.current=key;
    document.title=(key==='turn'?'🟢 Your turn · ':key==='showdown'?'⚠️ Showdown · ':'')+'Genius or Donkey';},[key]);
}
