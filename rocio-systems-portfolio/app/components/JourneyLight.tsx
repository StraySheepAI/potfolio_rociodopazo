"use client";
import { useEffect, useRef } from "react";

/*
 * Trayectoria que se enciende: en Mi recorrido, «Seis hitos», a medida que se
 * baja un hilo dorado recorre los seis hitos y cada uno se ilumina cuando el
 * hilo llega. No abre ni cierra nada. Con "reducir movimiento" todo
 * se muestra encendido y quieto. Estilos en app/efectos.css.
 */
export default function JourneyLight(){
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const section=ref.current?.closest("section");
    const list=section?.querySelector<HTMLElement>(".journey-milestones");
    if(!list)return;
    const items=Array.from(list.querySelectorAll<HTMLElement>(":scope > section"));
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.dataset.journey="on";
    // Chispa en la punta del hilo.
    const head=document.createElement("span");head.className="journey-head";head.setAttribute("aria-hidden","true");list.appendChild(head);
    let raf=0;
    const update=()=>{
      raf=0;
      const box=list.getBoundingClientRect();
      // El hilo llega hasta un poco por debajo de la mitad de la pantalla.
      const tip=window.innerHeight*.68;
      const fill=reduce?1:Math.max(0,Math.min(1,(tip-box.top)/Math.max(1,box.height)));
      list.style.setProperty("--journey-fill",fill.toFixed(4));
      head.style.opacity=fill>0.005&&fill<0.995?"1":"0";
      items.forEach(item=>{const r=item.getBoundingClientRect();const lit=reduce||r.top+40<tip;if(lit)item.dataset.lit="1";else delete item.dataset.lit;});
    };
    const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update)};
    update();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll);
    return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);cancelAnimationFrame(raf);head.remove();delete list.dataset.journey;};
  },[]);
  return <span ref={ref} hidden/>;
}
