"use client";
import LocalizedContent from "./LocalizedContent";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import s from "./journey.module.css";

export const photographs:Record<string,string>={ai:"/archive/ai-fluency-rocio-dopazo-2026.png",licences:"/portfolio-licencias-quilmes.webp",academic:"/portfolio-congreso-2014.webp",continuous:"/archive/rocio-design-thinking-2019.jpg",quilmes:"/portfolio-quilmes-taller.webp",support:"/portfolio-gcba-sistemas-procesos.webp",people:"/studio/portfolio-arbusta-equipo.webp",delivery:"/archive/equipo-omint-2021.jpg",architecture:"/archive/rd-consulting-web-2026.png"};

// Uniform distance around a tall ellipse keeps adjacent stations apart on phones.
const mobileArc = (()=>{const points=[{theta:0,length:0}];let length=0;for(let i=1;i<=720;i++){const theta=i/720*Math.PI*2,previous=(i-1)/720*Math.PI*2;length+=Math.hypot(.28*(Math.cos(theta)-Math.cos(previous)),Math.sin(theta)-Math.sin(previous));points.push({theta,length});}return points.map(point=>({...point,length:point.length/length}));})();
function mobileTheta(progress:number){const fraction=((progress%1)+1)%1;const index=mobileArc.findIndex(point=>point.length>=fraction);if(index<=0)return 0;const a=mobileArc[index-1],b=mobileArc[index];return a.theta+(b.theta-a.theta)*(fraction-a.length)/(b.length-a.length);}

export default function JourneyConstellation({ stations, active, traced, lang, onSelect }: {
  stations: { id: string; org: string; verb: { es: string; en: string }; proof?: {es:string;en:string} }[];
  active: number; traced: string[]; lang: "es" | "en"; onSelect: (index: number) => void;
}) {
  const [angle, setAngle] = useState(0);
  const [mobile,setMobile]=useState(false);
  useEffect(()=>{const query=window.matchMedia("(max-width:700px)");const sync=()=>setMobile(query.matches);sync();query.addEventListener("change",sync);return()=>query.removeEventListener("change",sync);},[]);
  const [moving, setMoving] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const [preview,setPreview]=useState<number|null>(null);
  const focus=preview??active, current=stations[focus];
  const points=stations.map((station,index)=>{const theta=mobile?mobileTheta(index/stations.length+angle/360-.25):index/stations.length*Math.PI*2+angle*Math.PI/180-Math.PI/2;return {station,index,x:Math.cos(theta),y:Math.sin(theta)};});
  const drag = useRef<{ x: number; angle: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  useEffect(() => {
    if (!moving || engaged || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => { if (!document.hidden) setAngle(a => a + .2); }, 80);
    return () => window.clearInterval(timer);
  }, [moving, engaged]);
  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    drag.current = { x: event.clientX, angle, moved: false };
    suppressClick.current = false;
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const distance = event.clientX - drag.current.x;
    if (Math.abs(distance) > 5) {
      drag.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setAngle(drag.current.angle + distance * .35);
    }
  }
  function end() { suppressClick.current = Boolean(drag.current?.moved); drag.current = null; }
  return <LocalizedContent><div className={s.constellationWrap}>
    <div className={s.constellation} data-station-count={stations.length} onPointerEnter={() => setEngaged(true)} onPointerLeave={() => { setEngaged(false); if (!drag.current?.moved) drag.current = null; }} onFocusCapture={() => setEngaged(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
      <div className={s.orbitAtmosphere} aria-hidden="true"/><div className={s.cosmicRing} aria-hidden="true"/><div className={s.cosmicRingInner} aria-hidden="true"/>
      <svg className={s.orbitNetwork} viewBox="-1 -1 2 2" preserveAspectRatio="none" aria-hidden="true">{points.map(({station,index,x,y})=><g key={station.id}><path className={index===focus?s.orbitConnectionActive:traced.includes(station.id)?s.orbitConnectionTraced:s.orbitConnection} d={`M 0 0 Q ${-y*.16} ${x*.16} ${x} ${y}`}/><circle cx={x} cy={y} r={index===focus?.018:.008} className={index===focus?s.orbitSignalActive:s.orbitSignal}/></g>)}</svg>
      <div className={s.cosmicCore}><div className={s.corePlinth} aria-hidden="true"/><img src="/rd-consulting-symbol.png" alt="Símbolo auténtico de RD" width="896" height="592"/><p>{lang === "es" ? <>Una trayectoria.<br/><em>Sistemas que quedan.</em></> : <>One journey.<br/><em>Systems that last.</em></>}</p><div className={s.coreEvidence}><span>{current.org}</span><strong>{current.proof?.[lang]??current.verb[lang]}</strong><button onClick={()=>onSelect(focus)}>{lang==="es"?"Abrir historia":"Open story"}</button></div></div>
      {points.map(({station,index,x,y}) => {
        return <button key={station.id} className={`${s.orbitStation} ${traced.includes(station.id) ? s.orbitTraced : ""}`} data-focused={index===focus} aria-pressed={active === index} aria-label={`${lang === "es" ? "Explorar" : "Explore"} ${station.org}: ${station.verb[lang]}`} onPointerEnter={()=>setPreview(index)} onPointerLeave={()=>setPreview(null)} onFocus={()=>setPreview(index)} onBlur={()=>setPreview(null)} onClick={() => onSelect(index)} style={{ "--x": x, "--y": y, "--tilt": `${x * 4}deg`, "--depth": mobile?1:.93+(y+1)*.065, zIndex: index===focus?18:Math.round((y+1)*5)+3 } as CSSProperties}>
          <span className={s.orbitPhoto}><img src={photographs[station.id]} alt={station.id==="ai"?"AI Fluency · Rocío Dopazo · Claude Academy":""} loading="lazy" draggable={false}/><i aria-hidden="true">{traced.includes(station.id) ? "⚑" : "+"}</i></span><b>{station.verb[lang]}</b><small>{station.org}</small><span className={s.stationFoot} aria-hidden="true"/>
        </button>;
      })}
    </div>
    <div className={s.cosmicControls}><p>{lang === "es" ? "Mové el mapa. Abrí una historia." : "Move the map. Open a story."}</p><div><button aria-pressed={moving} onClick={() => setMoving(v => !v)}>{moving ? (lang === "es" ? "Pausar movimiento" : "Pause motion") : (lang === "es" ? "Activar movimiento" : "Start motion")}</button><button onClick={() => setAngle(a => a + 40)}>{lang === "es" ? "Girar mapa" : "Rotate map"}</button></div></div>
  </div></LocalizedContent>;
}
