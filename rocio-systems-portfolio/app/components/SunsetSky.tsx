"use client";

// Luz de atardecer en «El hilo de mi trayectoria»: mientras bajás por la
// trayectoria, una luz cálida se mueve detrás como un sol que va cayendo:
// arranca dorada arriba, pasa a rosa y termina en violeta al final.
// Es una capa de fondo, sin clics; el contenido queda igual.
// Con "reducir movimiento" queda una luz quieta.

import { useEffect, useRef } from "react";
import styles from "./sunset-sky.module.css";

export default function SunsetSky() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sky = ref.current;
    const host = sky?.parentElement;
    if (!sky || !host) return;
    host.classList.add(styles.host);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sky.style.setProperty("--sun", "0.35");
      return () => host.classList.remove(styles.host);
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = host.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
      sky.style.setProperty("--sun", p.toFixed(3));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
      else window.removeEventListener("scroll", onScroll);
    });
    io.observe(host);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); host.classList.remove(styles.host); };
  }, []);

  return (
    <div ref={ref} className={styles.sky} aria-hidden="true">
      <span className={styles.sun} />
      <span className={styles.dusk} />
      <span className={styles.horizon} />
    </div>
  );
}
