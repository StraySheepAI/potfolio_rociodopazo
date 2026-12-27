"use client";

import { useEffect, useRef, useState } from "react";

const preferenceKey = "rd-portfolio-sound";
const exploredKey = "rd-portfolio-explored";
const routes = new Set(["/casos","/cambio","/tecnologia","/comunicacion-capacitacion","/recorrido","/proyectos","/comunicacion","/capacitacion"]);
function stored(storage: "localStorage" | "sessionStorage", key: string, value?: string) {
  try {
    if (value === undefined) return window[storage].getItem(key);
    window[storage].setItem(key, value);
  } catch { /* the embedded preview may restrict storage */ }
  return null;
}
const chime = (_index: number) => {};

export default function usePortfolioAudio(pathname: string) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const explored = useRef(false);
  const suspended = useRef(false);
  const mounted = useRef(false);
  const [sound, setSound] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const ctx = useRef<AudioContext|null>(null);
  const bus = useRef<GainNode|null>(null);
  const samples = useRef<AudioBuffer[]>([]);
  const loading = useRef<Promise<void>|null>(null);
  const lastKey = useRef(0);
  const tap = useRef(0);

  // Apple MacBook Pro 2018 key recordings by khenshom, Freesound 565645 (CC0).
  async function arm() {
    if(!wanted.current)return false;
    const Audio=window.AudioContext||(window as Window & {webkitAudioContext?:typeof AudioContext}).webkitAudioContext;
    if(!Audio)return false;
    try{
      const c=ctx.current??(ctx.current=new Audio());
      const resumed=c.state==="running"?Promise.resolve():c.resume();
      if(!loading.current&&!samples.current.length){
        loading.current=Promise.all(["/audio/rd-mac-key-a.mp3","/audio/rd-mac-key-b.mp3"].map(async (source)=>{
          const r=await fetch(source);if(!r.ok)throw Error("typing sample unavailable");
          return c.decodeAudioData(await r.arrayBuffer());
        })).then(value=>{samples.current=value}).finally(()=>{loading.current=null});
      }
      await Promise.all([resumed,loading.current]);
      return c.state==="running"&&samples.current.length>0;
    }catch{return false}
  }

  function type(){
    if(!wanted.current||suspended.current||ctx.current?.state!=="running"||!samples.current.length)return;
    const now=performance.now();
    if(now-lastKey.current<95)return;
    lastKey.current=now;
    const c=ctx.current;
    const source=c.createBufferSource(),gain=c.createGain();
    source.buffer=samples.current[(tap.current++%5===3)?1:0];
    // Keep typing present but deliberately quieter than the narration.
    gain.gain.value=(tap.current%5===4)?.65:.74;
    source.connect(gain).connect(c.destination);
    source.onended=()=>{source.disconnect();gain.disconnect()};source.start();
  }

  async function start(){
    const audio=audioRef.current;
    if(!audio||!wanted.current||!explored.current||suspended.current)return;
    try{
      const c=ctx.current;
      if(c&&!bus.current){
        try{
          const level=c.createGain();
          level.gain.value=.085;
          c.createMediaElementSource(audio).connect(level).connect(c.destination);
          bus.current=level;
        }catch{}
      }
      audio.volume=bus.current?1:.085;
      await audio.play();
      if(!wanted.current||!mounted.current||suspended.current)audio.pause();
      else{setSound(true);setEnabled(true);setWaiting(false)}
    }catch(error){
      if(!mounted.current||!wanted.current)return;
      if(error instanceof DOMException&&error.name==="NotAllowedError")setWaiting(true);
      else if(!(error instanceof DOMException&&error.name==="AbortError"))setUnavailable(true);
    }
  }

  useEffect(()=>{
    mounted.current=true;
    const preference=stored("localStorage",preferenceKey);
    wanted.current=preference!=="off";
    setEnabled(preference==="on");
    explored.current=stored("sessionStorage",exploredKey)==="yes";
    const unlock=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      const a=event.target instanceof Element?event.target.closest("a[href]"):null;
      if(!a)return;
      const to=new URL((a as HTMLAnchorElement).href,location.href);
      if(to.origin!==location.origin||!routes.has(to.pathname))return;
      explored.current=true;stored("sessionStorage",exploredKey,"yes");
      if(wanted.current){
        void arm();
        if(audioRef.current?.paused)void start();
      }
    };
    const audio=audioRef.current;
    const playing=()=>{if(wanted.current&&explored.current&&!suspended.current){setSound(true);setEnabled(true);setWaiting(false)}else audio?.pause()};
    const paused=()=>setSound(false);
    const failed=()=>{setUnavailable(true);setSound(false);setWaiting(false)};
    const creativeAudio=(event:Event)=>{suspended.current=Boolean((event as CustomEvent<{playing:boolean}>).detail?.playing);if(suspended.current)audio?.pause();else if(location.pathname!=="/")void start()};
    document.addEventListener("click",unlock,true);
    window.addEventListener("rd-welcome-key",type);
    window.addEventListener("rd-creative-audio",creativeAudio);
    audio?.addEventListener("playing",playing);audio?.addEventListener("pause",paused);audio?.addEventListener("error",failed);
    return ()=>{
      mounted.current=false;
      document.removeEventListener("click",unlock,true);
      window.removeEventListener("rd-welcome-key",type);window.removeEventListener("rd-creative-audio",creativeAudio);
      audio?.removeEventListener("playing",playing);audio?.removeEventListener("pause",paused);audio?.removeEventListener("error",failed);audio?.pause();
    };
  // The global layout keeps this same audio element across chapter navigation.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  useEffect(()=>{
    if(pathname==="/"){audioRef.current?.pause();setWaiting(false)}
    else if(explored.current&&wanted.current&&audioRef.current?.paused)void start();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[pathname]);

  async function toggleSound(){
    if(enabled){
      wanted.current=false;stored("localStorage",preferenceKey,"off");audioRef.current?.pause();setEnabled(false);setSound(false);setWaiting(false);setUnavailable(false);
      return;
    }
    wanted.current=true;stored("localStorage",preferenceKey,"on");setEnabled(true);setWaiting(false);setUnavailable(false);
    const ready=arm();
    if(pathname!=="/"){
      explored.current=true;stored("sessionStorage",exploredKey,"yes");void start();
    }
    if(await ready){
      if(mounted.current&&wanted.current){lastKey.current=-Infinity;type()}
    }else if(mounted.current&&wanted.current&&pathname==="/"){
      setEnabled(false);setUnavailable(true);
    }
  }
  return {audioRef,sound:enabled,playingNow:sound,waiting,unavailable,toggleSound,chime};
}
