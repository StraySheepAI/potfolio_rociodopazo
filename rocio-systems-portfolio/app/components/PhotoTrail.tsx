"use client";

// Rastro de fotos en «Cómo enseño»: al mover el mouse por la sección van
// apareciendo fotos de talleres y capacitaciones siguiendo el recorrido, y se
// desvanecen solas. En el celular, cada toque deja caer un par de fotos.
// Las fotos son copias chicas (unos 90 KB en total) y se cargan recién
// cuando la sección se acerca. Con "reducir movimiento" no aparece.

import { useEffect, useRef } from "react";
import styles from "./photo-trail.module.css";

const PHOTOS = Array.from({ length: 9 }, (_, i) => `/assets/rastro/taller-${String(i + 1).padStart(2, "0")}.webp`);
const GAP = 85;      // distancia en px entre una foto y la siguiente
const LIFE = 1100;   // cuánto dura cada foto en pantalla (ms)

export default function PhotoTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    host.classList.add(styles.host);

    let next = 0, lastX = 0, lastY = 0, started = false;
    const preload = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { PHOTOS.forEach((src) => { const im = new Image(); im.src = src; }); preload.disconnect(); }
    }, { rootMargin: "400px 0px" });
    preload.observe(host);

    const drop = (clientX: number, clientY: number) => {
      const box = host.getBoundingClientRect();
      const img = document.createElement("img");
      img.src = PHOTOS[next % PHOTOS.length];
      img.alt = "";
      img.className = styles.photo;
      img.style.left = `${clientX - box.left}px`;
      img.style.top = `${clientY - box.top}px`;
      img.style.setProperty("--tilt", `${((next * 47) % 14) - 7}deg`);
      next++;
      layer.appendChild(img);
      window.setTimeout(() => img.remove(), LIFE);
      if (layer.childElementCount > 10) layer.firstElementChild?.remove();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!started) { started = true; lastX = e.clientX; lastY = e.clientY; return; }
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < GAP) return;
      lastX = e.clientX; lastY = e.clientY;
      drop(e.clientX, e.clientY);
    };
    const onLeave = () => { started = false; };
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const target = e.target as HTMLElement;
      if (target.closest("a,button")) return;
      drop(e.clientX - 30, e.clientY - 10);
      window.setTimeout(() => drop(e.clientX + 34, e.clientY + 18), 120);
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerup", onTap);
    return () => {
      preload.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerup", onTap);
      host.classList.remove(styles.host);
    };
  }, []);

  return <div ref={ref} className={styles.layer} aria-hidden="true" />;
}
