"use client";
import { useEffect, useRef } from "react";

/*
 * Trayectoria que se enciende: en «Seis hitos», a medida que se baja, un hilo
 * dorado recorre la lista de capítulos y cada hito se ilumina cuando el hilo
 * llega. No cambia qué capítulo está elegido. Con "reducir movimiento" todo
 * se muestra encendido y quieto. Estilos en app/efectos.css.
 */
export default function JourneyLight(){
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const section=ref.current?.closest("section");
    const list=section?.querySelector<HTMLElement>(".system-map-choices");
    if(!list)return;
    const items=Array.from(list.querySelectorAll<HTMLElement>(":scope > button"));
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.dataset.journey="on";
    let raf=0;
    const update=()=>{
      raf=0;
      const box=list.getBoundingClientRect();
      // El hilo llega hasta un poco por debajo de la mitad de la pantalla.
      const tip=window.innerHeight*.68;
      const fill=reduce?1:Math.max(0,Math.min(1,(tip-box.top)/Math.max(1,box.height)));
      list.style.setProperty("--journey-fill",fill.toFixed(4));
      items.forEach(item=>{const r=item.getBoundingClientRect();const lit=reduce||r.top+r.height*.5<tip;if(lit)item.dataset.lit="1";else delete item.dataset.lit;});
    };
    const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update)};
    update();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll);
    return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);cancelAnimationFrame(raf);delete list.dataset.journey;};
  },[]);
  return <span ref={ref} hidden/>;
}
