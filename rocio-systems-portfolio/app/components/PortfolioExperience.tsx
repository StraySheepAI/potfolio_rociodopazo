"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import usePortfolioAudio from "./usePortfolioAudio";
import {pageTitle, type Lang} from "./portfolio-seo";

type Experience = { lang: Lang; setLang: (lang: Lang) => void; sound: boolean; waiting: boolean; unavailable: boolean; toggleSound: () => Promise<void>; chime: (index: number) => void };
const ExperienceContext = createContext<Experience | null>(null);
export function usePortfolioExperience() {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("Portfolio experience provider is missing");
  return value;
}
export function JourneySoundControl() {
  const {lang, sound, waiting, unavailable, toggleSound} = usePortfolioExperience();
  const label = unavailable ? (lang === "es" ? "Sonido no disponible" : "Sound unavailable") : waiting ? (lang === "es" ? "Sonido · Auto" : "Sound · Auto") : sound ? (lang === "es" ? "Sonido · Silenciar" : "Sound · Mute") : (lang === "es" ? "Sonido · Activar" : "Sound · Enable");
  return <button data-sound-toggle className="journey-sound-control" onClick={toggleSound} aria-pressed={sound}>{label}</button>;
}
function PortfolioHeader() {
  const {lang, setLang, sound, waiting, unavailable, toggleSound} = usePortfolioExperience();
  const path = usePathname();
  const [hash, setHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if(!window.location.hash)window.requestAnimationFrame(() => window.scrollTo({top:0,behavior:"instant"})); setMenuOpen(false); }, [path]);
  useEffect(() => { const sync = () => { setHash(window.location.hash); setMenuOpen(false); }; sync(); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync); }, [path]);
  useEffect(() => { const escape = (event: KeyboardEvent) => { if(event.key === "Escape" && menuOpen){ setMenuOpen(false); menuButton.current?.focus(); } }; document.addEventListener("keydown", escape); return () => document.removeEventListener("keydown", escape); }, [menuOpen]);
  const items = [["/casos", "Casos y resultados", "Cases & outcomes"], ["/cambio", "Cambio organizacional", "Organizational change"], ["/tecnologia", "Tecnología e IA", "Technology & AI"], ["/comunicacion-capacitacion", "Comunicación y capacitación", "Communication & training"], ["/recorrido", "Recorrido", "Journey"]];
  const translated = true;
  const localizedHref = (href:string) => { if(lang === "es")return href; const [path,hash]=href.split("#",2);return `${path}${path.includes("?")?"&":"?"}lang=en${hash?"#"+hash:""}`; };
  const links = (mobile = false) => items.map(([href, es, en]) => <Link key={href} href={localizedHref(href)} onClick={() => setMenuOpen(false)} aria-current={(href === "/" ? path === "/" : href.includes("#") ? path === "/" && hash === href.slice(1) : path === href) ? "page" : undefined}>{lang === "es" ? es : en}{mobile && <span aria-hidden="true">↗</span>}</Link>);
  const soundLabel = unavailable ? (lang==="es"?"Sonido no disponible":"Sound unavailable") : sound ? (lang==="es"?"Desactivar sonido":"Mute sound") : (lang==="es"?"Activar sonido":"Enable sound");
  return <header className="portfolio-header" data-menu-open={menuOpen}>
    <div className="portfolio-header-top"><Link className="portfolio-identity" href={localizedHref("/")} aria-label={lang==="es"?"Rocío Dopazo · Inicio":"Rocío Dopazo · Home"}><img src="/rd-consulting-symbol.png" alt={lang==="es"?"Símbolo RD":"RD symbol"} width="896" height="592"/><span>Rocío Dopazo<small>PORTFOLIO</small></span></Link>
      <div className="portfolio-utilities"><button data-sound-toggle className="portfolio-sound" onClick={toggleSound} aria-pressed={sound} aria-label={soundLabel}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/>{sound ? <path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14"/> : <path d="m16 9 6 6m0-6-6 6"/>}</svg><span>{waiting ? "AUTO" : sound ? "ON" : "OFF"}</span></button>{translated && <button className="portfolio-language" onClick={() => setLang(lang === "es" ? "en" : "es")} aria-label={lang === "es" ? "Read in English" : "Leer en español"}>{lang === "es" ? "EN" : "ES"}</button>}<Link href={localizedHref("/cv")} aria-current={path === "/cv" ? "page" : undefined}>CV</Link><details className="portfolio-more" ref={more}><summary>{lang === "es" ? "Más" : "More"}</summary><nav aria-label={lang==="es"?"Más información":"More information"} onClick={() => { if(more.current)more.current.open = false; }}><Link href={localizedHref("/proyectos")}>{lang === "es" ? "Proyectos · mapa completo" : "Projects · full map"}</Link><a href={localizedHref("/creativo")}>{lang === "es" ? "Espacio creativo" : "Creative space"} ↗</a><Link href={localizedHref("/#contact")}>{lang === "es" ? "Contacto" : "Contact"}</Link></nav></details><button ref={menuButton} className="portfolio-menu-button" aria-label={lang==="es"?(menuOpen?"Cerrar menú":"Abrir menú"):(menuOpen?"Close menu":"Open menu")} aria-expanded={menuOpen} aria-controls="portfolio-mobile-menu" onClick={() => setMenuOpen(open => !open)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{menuOpen ? <path d="m5 5 14 14M19 5 5 19"/> : <path d="M3 6h18M3 12h18M3 18h18"/>}</svg></button></div>
    </div>
    <nav className="portfolio-primary" aria-label={lang === "es" ? "Navegación principal" : "Main navigation"}>{links()}</nav>
    <div id="portfolio-mobile-menu" className="portfolio-mobile-menu" hidden={!menuOpen}><nav className="portfolio-mobile-primary" aria-label={lang==="es"?"Navegación móvil":"Mobile navigation"}>{links(true)}</nav><nav className="portfolio-mobile-secondary" aria-label={lang==="es"?"Más secciones":"More sections"}><Link href={localizedHref("/proyectos")} onClick={() => setMenuOpen(false)}>{lang === "es" ? "Proyectos · mapa completo" : "Projects · full map"}</Link><a href={localizedHref("/creativo")} onClick={() => setMenuOpen(false)}>{lang === "es" ? "Espacio creativo" : "Creative space"} ↗</a><Link href={localizedHref("/#contact")} onClick={() => setMenuOpen(false)}>{lang === "es" ? "Contacto" : "Contact"}</Link>{translated && <button onClick={() => setLang(lang === "es" ? "en" : "es")}>{lang === "es" ? "Read in English" : "Leer en español"}</button>}</nav></div>
  </header>;
}
export default function PortfolioExperience({children, initialLang}: {children: ReactNode; initialLang: Lang}) {
  const [lang, setLanguage] = useState<Lang>(initialLang);
  const pathname=usePathname();
  const router=useRouter();
  const {audioRef, sound, playingNow, waiting, unavailable, toggleSound, chime} = usePortfolioAudio(pathname);
  useEffect(() => {
    const sync = () => {
      const url=new URL(window.location.href);
      const requested=url.searchParams.get("lang"),saved=window.localStorage.getItem("mpa-lang");
      const next:Lang=requested==="es"||requested==="en"?requested:saved==="en"?"en":"es";
      setLanguage(next);window.localStorage.setItem("mpa-lang",next);
      if(next==="en"&&requested!=="en"){url.searchParams.set("lang","en");router.replace(url.pathname+url.search+url.hash,{scroll:false});}
    };
    sync();window.addEventListener("popstate",sync);
    return ()=>window.removeEventListener("popstate",sync);
  }, [pathname,router]);
  useEffect(() => { document.documentElement.lang = lang;document.title=pageTitle(pathname,lang); }, [lang,pathname]);
  function setLang(next: Lang) { setLanguage(next); window.localStorage.setItem("mpa-lang", next); const url=new URL(window.location.href);if(url.searchParams.get("lang")===next)return;url.searchParams.set("lang",next);router.replace(url.pathname+url.search+url.hash,{scroll:false}); }
  return <ExperienceContext.Provider value={{lang, setLang, sound, waiting, unavailable, toggleSound, chime}}><audio ref={audioRef} id="portfolio-soundtrack" src="/audio/mpa-techno-organo.mp3" loop preload="none" hidden aria-hidden="true" data-state={playingNow ? "playing" : waiting ? "waiting" : "off"}/><PortfolioHeader/>{children}</ExperienceContext.Provider>;
}
