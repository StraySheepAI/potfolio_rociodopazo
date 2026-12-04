"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import s from "./journey.module.css";

const photographs = ["/portfolio-licencias-quilmes.webp", "/portfolio-quilmes-taller.webp", "/portfolio-gcba-sistemas-procesos.webp", "/studio/portfolio-arbusta-equipo.webp", "/studio/dashboard-transformacion-v16.webp", "/studio/portal-experiencias-anonimo-v16.webp"];

export default function JourneyConstellation({ stations, active, traced, lang, onSelect }: {
  stations: { id: string; org: string; verb: { es: string; en: string } }[];
  active: number; traced: string[]; lang: "es" | "en"; onSelect: (index: number) => void;
}) {
  const [angle, setAngle] = useState(0);
  const [moving, setMoving] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const drag = useRef<{ x: number; angle: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  useEffect(() => {
    if (!moving || engaged || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => { if (!document.hidden) setAngle(a => a + .3); }, 80);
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
  return <div className={s.constellationWrap}>
    <div className={s.constellation} onPointerEnter={() => setEngaged(true)} onPointerLeave={() => { setEngaged(false); if (!drag.current?.moved) drag.current = null; }} onFocusCapture={() => setEngaged(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
      <div className={s.cosmicRing} aria-hidden="true"/><div className={s.cosmicRingInner} aria-hidden="true"/>
      <div className={s.cosmicCore}><img src="/rd-consulting-symbol.png" alt="Símbolo auténtico de RD" width="896" height="592"/><p>{lang === "es" ? <>Una trayectoria.<br/><em>Sistemas que quedan.</em></> : <>One journey.<br/><em>Systems that last.</em></>}</p></div>
      {stations.map((station, index) => {
        const theta = index / stations.length * Math.PI * 2 + angle * Math.PI / 180 - Math.PI / 2;
        return <button key={station.id} className={`${s.orbitStation} ${traced.includes(station.id) ? s.orbitTraced : ""}`} aria-pressed={active === index} aria-label={`${lang === "es" ? "Explorar" : "Explore"} ${station.org}: ${station.verb[lang]}`} onClick={() => onSelect(index)} style={{ "--x": Math.cos(theta), "--y": Math.sin(theta), "--tilt": `${Math.cos(theta) * 7}deg`, zIndex: Math.round((Math.sin(theta) + 1) * 5) + 3 } as CSSProperties}>
          <span className={s.orbitPhoto}><>{index===4?<span className={s.deliveryMini}><strong>25+</strong><small>{lang==="es"?"iniciativas":"initiatives"}</small><span>5 {lang==="es"?"proveedores":"vendors"} · 40+ stakeholders</span></span>:<img src={photographs[index]} alt="" loading="lazy" draggable={false}/>}</><i aria-hidden="true">{traced.includes(station.id) ? "✦" : "+"}</i></span><b>{station.verb[lang]}</b><small>{station.org}</small>
        </button>;
      })}
    </div>
    <div className={s.cosmicControls}><p>{lang === "es" ? "Mové el mapa. Abrí una historia." : "Move the map. Open a story."}</p><div><button aria-pressed={moving} onClick={() => setMoving(v => !v)}>{moving ? (lang === "es" ? "Pausar movimiento" : "Pause motion") : (lang === "es" ? "Activar movimiento" : "Start motion")}</button><button onClick={() => setAngle(a => a + 40)}>{lang === "es" ? "Girar mapa" : "Rotate map"}</button></div></div>
  </div>;
}
