"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./portfolio-welcome.module.css";

type WelcomeProps = { lines: readonly string[]; start?: number; step?: number; hold?: number; className?: string };
export function TypedText({ text, start=160, step=48 }:{ text:string; start?:number; step?:number }) {
  let cursor=0;
  return <><span className={styles.visuallyHidden}>{text}</span><span aria-hidden="true">{text.split(" ").map((word,i)=>{
    const letters=Array.from(word).map((ch,j)=><span className={styles.char} key={j} onAnimationStart={()=>window.dispatchEvent(new Event("rd-welcome-key"))} style={{"--delay":`${start+(cursor++)*step}ms`} as CSSProperties}>{ch}</span>);
    cursor++;
    return <span className={styles.word} key={i}>{i>0?" ":""}{letters}</span>;
  })}</span></>;
}
export function PortfolioWelcome({lines,start=180,step=30,hold=2300,className}:WelcomeProps){
 const [phase,setPhase]=useState(0);
 const sequence=lines.join("\n");
 const frames=sequence.split("\n");
 const [epoch,setEpoch]=useState(0);
 const [reduced,setReduced]=useState(false);
 const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
 useEffect(()=>{
  const query=window.matchMedia("(prefers-reduced-motion: reduce)");
  setReduced(query.matches);
  const change=(e:MediaQueryListEvent)=>setReduced(e.matches);
  query.addEventListener("change",change);
  return ()=>query.removeEventListener("change",change);
 },[]);
 useEffect(()=>{
  setPhase(0);setEpoch(n=>n+1);
  if(reduced)return;
  let elapsed=start;
  const items=sequence.split("\n");
  items.slice(0,-1).forEach((text,i)=>{
   elapsed+=Array.from(text).length*step+hold;
   timers.current.push(setTimeout(()=>setPhase(i+1),elapsed));
  });
  return ()=>{for(const id of timers.current)clearTimeout(id);timers.current=[]};
 },[sequence,start,step,hold,reduced]);
 return <span className={[className||"",styles.story].join(" ")}>
  <span className={styles.visuallyHidden}>{frames.join(" ")}</span>
  {!reduced?frames.map((text,i)=><span key={i} aria-hidden="true" className={styles.frame} data-active={i===phase}><span className={styles.sizer}>{text}</span>{i===phase&&<span key={epoch} className={styles.frameWords}><TypedText text={text} start={i===0?start:90} step={step}/></span>}</span>)
  :frames.map((text,i)=><span aria-hidden="true" className={styles.still} key={i}>{text}</span>)}
 </span>
}
export function ChapterPortrait({lang}:{lang:"es"|"en"}){
 return <figure className={styles.portrait}><img src="/rocio-portrait-rd-consulting-v2.jpeg" alt={lang==="es"?"Retrato profesional de Rocío Dopazo":"Professional portrait of Rocío Dopazo"}/></figure>
}
export function ChapterHeading({lang,children}:{lang:"es"|"en";children:ReactNode}){
 return <div className={styles.chapterHeading}><div>{children}</div><ChapterPortrait lang={lang}/></div>
}
export function ExploreCases({label,children}:{label:string;children:ReactNode}){
 return <details className={styles.explore}><summary className="button primary">{label}</summary>{children}</details>;
}
