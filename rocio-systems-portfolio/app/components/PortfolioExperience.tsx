"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Lang = "es" | "en";
type Experience = { lang: Lang; setLang: (lang: Lang) => void; sound: boolean; unavailable: boolean; toggleSound: () => Promise<void>; chime: (index: number) => void };
const ExperienceContext = createContext<Experience | null>(null);
export function usePortfolioExperience() {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("Portfolio experience provider is missing");
  return value;
}
export function JourneySoundControl() {
  const {lang, sound, unavailable, toggleSound} = usePortfolioExperience();
  return <button className="journey-sound-control" onClick={toggleSound} aria-pressed={sound} disabled={unavailable}>{unavailable ? (lang === "es" ? "Sonido no disponible" : "Sound unavailable") : sound ? (lang === "es" ? "♫ Sonido activado · Desactivar" : "♫ Sound on · Turn off") : (lang === "es" ? "♫ Escuchar el recorrido" : "♫ Listen to the journey")}</button>;
}
function PortfolioHeader() {
  const {lang, setLang, sound, unavailable, toggleSound} = usePortfolioExperience();
  const path = usePathname();
  const [hash, setHash] = useState("");
  const more = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if(!window.location.hash)window.requestAnimationFrame(() => window.scrollTo({top:0,behavior:"instant"})); }, [path]);
  useEffect(() => { const sync = () => setHash(window.location.hash); sync(); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync); }, [path]);
  const items = [["/", "Inicio", "Home"], ["/#proyectos", "Proyectos", "Projects"], ["/#journey", "Mi recorrido", "My journey"], ["/creativo", "Espacio creativo", "Creative space"]];
  const translated = !["/capacitacion", "/comunicacion"].includes(path);
  return <header className="portfolio-header">
    <div className="portfolio-header-top"><Link className="portfolio-identity" href="/" aria-label="Rocío Dopazo · Inicio"><img src="/rd-consulting-symbol.png" alt="Símbolo RD" width="896" height="592"/><span>Rocío Dopazo<small>PORTFOLIO</small></span></Link>
      <div className="portfolio-utilities"><button onClick={toggleSound} aria-pressed={sound} disabled={unavailable} aria-label={sound ? "Desactivar sonido" : "Activar sonido"}>{sound ? "♫ ON" : "♫ OFF"}</button>{translated && <button onClick={() => setLang(lang === "es" ? "en" : "es")} aria-label={lang === "es" ? "Read in English" : "Leer en español"}>{lang === "es" ? "EN" : "ES"}</button>}<Link href="/cv" aria-current={path === "/cv" ? "page" : undefined}>CV</Link><details ref={more}><summary>{lang === "es" ? "Más" : "More"}</summary><nav aria-label="Más información" onClick={() => { if(more.current)more.current.open = false; }}><Link href="/portfolio">{lang === "es" ? "Casos y formación" : "Cases & education"}</Link><Link href="/recorrido#project-gallery">{lang === "es" ? "Archivo de proyectos" : "Project archive"}</Link><Link href="/capacitacion">Capacitación</Link><Link href="/comunicacion">Comunicación</Link><Link href="/#contact">{lang === "es" ? "Contacto" : "Contact"}</Link></nav></details></div>
    </div>
    <nav className="portfolio-primary" aria-label={lang === "es" ? "Navegación principal" : "Main navigation"}>{items.map(([href, es, en]) => <Link key={href} href={href} aria-current={(href === "/" ? path === "/" && !hash : href.includes("#") ? path === "/" && hash === href.slice(1) : path === href) ? "page" : undefined}>{lang === "es" || !translated ? es : en}</Link>)}</nav>
  </header>;
}
export default function PortfolioExperience({children}: {children: ReactNode}) {
  const [lang, setLanguage] = useState<Lang>("es");
  const [sound, setSound] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audio = useRef<{context: AudioContext; master: GainNode} | null>(null);
  useEffect(() => { const requested = new URLSearchParams(window.location.search).get("lang"), saved = window.localStorage.getItem("mpa-lang"); const initial = requested || saved; if(initial === "es" || initial === "en")setLanguage(initial); return () => { void audio.current?.context.close(); }; }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  function setLang(next: Lang) { setLanguage(next); window.localStorage.setItem("mpa-lang", next); }
  async function toggleSound() {
    try {
      if(!audio.current) {
        const context = new AudioContext(), master = context.createGain(); master.gain.value = 0; master.connect(context.destination);
        [130.81, 196, 261.63].forEach((frequency, index) => { const oscillator = context.createOscillator(), gain = context.createGain(); oscillator.frequency.value = frequency; oscillator.detune.value = index === 1 ? -5 : 3; gain.gain.value = .16; oscillator.connect(gain); gain.connect(master); oscillator.start(); });
        audio.current = {context, master};
      }
      const {context, master} = audio.current;
      await context.resume(); master.gain.cancelScheduledValues(context.currentTime); master.gain.setTargetAtTime(sound ? 0 : .09, context.currentTime, .2); setSound(!sound);
    } catch { setUnavailable(true); setSound(false); }
  }
  function chime(index: number) {
    if(!sound || !audio.current)return;
    const {context, master} = audio.current, oscillator = context.createOscillator(), gain = context.createGain();
    oscillator.frequency.value = [523.25, 587.33, 659.25, 783.99, 880][index % 5];
    gain.gain.setValueAtTime(0, context.currentTime); gain.gain.linearRampToValueAtTime(.3, context.currentTime + .015); gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .6);
    oscillator.connect(gain); gain.connect(master); oscillator.start(); oscillator.stop(context.currentTime + .65);
  }
  return <ExperienceContext.Provider value={{lang, setLang, sound, unavailable, toggleSound, chime}}><PortfolioHeader/>{children}</ExperienceContext.Provider>;
}
