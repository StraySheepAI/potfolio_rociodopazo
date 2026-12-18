"use client";
import Link from "next/link";
import { useState } from "react";
import { usePortfolioExperience } from "./PortfolioExperience";
import { MAP_DATA } from "./project-map-data";
import s from "./project-map.module.css";

import { ChapterHeading, ExploreCases, PortfolioWelcome } from "./PortfolioWelcome";
const welcomes = {
 cambio: {es:"Primero miro cómo se trabaja hoy. Después diseño el cambio para que el equipo pueda sostenerlo en el día a día.",en:"I look at how work happens today, then design a change the team can sustain day to day."},
 tecnologia: {es:"Antes de elegir una herramienta, miro qué trabajo puede ahorrar. Después, lo llevo a un prototipo que se pueda probar.",en:"Before choosing a tool, I look at the work it could save. Then I build a prototype we can actually test."},
 comcap: {es:"Si un cambio no se entiende, es difícil llevarlo a la práctica. Por eso diseño formas de explicarlo, probarlo y aprender en equipo.",en:"If people cannot understand a change, it is hard to put into practice. I design ways for teams to explain it, test it and learn together."},
} as const;
const D: any = MAP_DATA;
type Copy = { es: string; en: string };
const AREAS: Record<string, { kick: Copy; h1: Copy; lead: Copy; chips: Copy[]; ids: string[]; links?: { href: string; label: Copy }[] }> = {
  cambio: {
    kick: { es: "Cambio organizacional", en: "Organizational change" },
    h1: { es: "Diseño cómo trabaja una empresa para que el cambio se sostenga y dé resultados.", en: "I design how a company works so change lasts and delivers results." },
    lead: { es: "Head of IT Delivery y Systems & Change Architect. Gobierno del delivery, transformación operativa, procesos, adopción y liderazgo de equipos y proveedores.", en: "Head of IT Delivery and Systems & Change Architect. Delivery governance, operational transformation, processes, adoption and leadership of teams and vendors." },
    chips: [{ es: "Gobierno del delivery", en: "Delivery governance" }, { es: "Reingeniería de procesos", en: "Process reengineering" }, { es: "Modelos operativos", en: "Operating models" }, { es: "Gestión del cambio y adopción", en: "Change management and adoption" }, { es: "Liderazgo de equipos y proveedores", en: "Team and vendor leadership" }],
    ids: ["omint", "knowing", "onb", "dash"],
  },
  tecnologia: {
    kick: { es: "Tecnología e IA", en: "Technology & AI" },
    h1: { es: "Automatización con IA y prototipado de soluciones.", en: "AI automation and solution prototyping." },
    lead: { es: "Diseño sistemas que automatizan el trabajo repetitivo y prototipo soluciones con IA, siempre con evaluación y revisión humana. La tecnología es un medio, nunca un fin.", en: "I design systems that automate repetitive work and prototype AI solutions, always with evaluation and human review. Technology is a means, never an end." },
    chips: [{ es: "n8n · Make · Zapier", en: "n8n · Make · Zapier" }, { es: "Agentes de IA", en: "AI agents" }, { es: "API de WhatsApp Business", en: "WhatsApp Business API" }, { es: "MCP (Model Context Protocol)", en: "MCP (Model Context Protocol)" }, { es: "RAG con información propia", en: "RAG with your own data" }, { es: "Prototipado con Lovable, Claude y Cursor", en: "Prototyping with Lovable, Claude and Cursor" }, { es: "Evaluación y revisión humana", en: "Evaluation and human review" }, { es: "AI Fluency · Anthropic", en: "AI Fluency · Anthropic" }],
    ids: ["wa", "skill", "atlas", "juegos"],
  },
  comcap: {
    kick: { es: "Comunicación y capacitación", en: "Communication & training" },
    h1: { es: "Hacer comprensible. Hacer participar.", en: "Make it understandable. Make people take part." },
    lead: { es: "Estrategia, comunicación y capacitación atraviesan todo lo que hago: para que un cambio se entienda, se adopte y deje capacidad instalada.", en: "Strategy, communication and training run through everything I do: so change is understood, adopted and leaves lasting capability." },
    chips: [{ es: "Estrategia de lanzamiento", en: "Launch strategy" }, { es: "Comunicación institucional y comercial", en: "Institutional and commercial communication" }, { es: "Diseño de capacitaciones", en: "Training design" }, { es: "Juegos para capacitar", en: "Games for training" }, { es: "Facilitación", en: "Facilitation" }],
    ids: ["ff", "taller", "leo", "juegos"],
    links: [{ href: "/comunicacion", label: { es: "Estrategia y comunicación →", en: "Strategy & communication →" } }, { href: "/capacitacion", label: { es: "Capacitación y formación →", en: "Training and education →" } }, { href: "/capacitacion#fotos-capacitacion", label: { es: "Fotos de capacitación →", en: "Training photos →" } }],
  },
};

export default function AreaPage({ area }: { area: "cambio" | "tecnologia" | "comcap" }) {
  const { lang: l } = usePortfolioExperience();
  const lang = (l === "en" ? "en" : "es") as "es" | "en";
  const A = AREAS[area];
  const projects = A.ids.map((id) => D.P.find((x: any) => x.id === id)).filter(Boolean);
  const [cur, setCur] = useState<string>(A.ids[0]);
  const [tab, setTab] = useState(0);
  const t = D.T[lang];
  const p = projects.find((x: any) => x.id === cur) || projects[0];
  const L = lang === "es" ? 1 : 2;
  const media = Array.isArray(p.media) ? p.media : [];
  return (
    <main className={s.wrap}>
      <header><ChapterHeading lang={lang}>
        <p className={s.kick}>{A.kick[lang]}</p>
        <h1 className={s.h1}><PortfolioWelcome lines={[A.h1[lang],welcomes[area][lang]]}/></h1>
        <p className={s.lead}>{A.lead[lang]}</p>
        <div className={s.chips}>{A.chips.map((c) => <span key={c.es}>{c[lang]}</span>)}</div>
        {A.links && <div className={s.links}>{A.links.map((x) => <Link key={x.href} href={x.href}>{x.label[lang]}</Link>)}</div>}
      </ChapterHeading></header>
      <ExploreCases label={lang === "es" ? "Explorar " + A.kick.es.toLowerCase() : "Explore " + A.kick.en.toLowerCase()}>
      <div className={s.stage}>
        <div className={s.cards}>
          {projects.map((x: any) => (
            <button key={x.id} className={s.card} aria-pressed={cur === x.id} onClick={() => { setCur(x.id); setTab(0); }}>
              <i style={{ background: D.V[x.v[0]][0] }}>{x.center ? "RD" : <svg viewBox="0 0 24 24" fill="none" stroke="#1b0f22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: D.ICON[x.id] }} />}</i>
              <span><b>{x.title[lang]}</b><small>{x.org[lang]}</small></span>
            </button>
          ))}
          <Link className={s.maplink} href="/proyectos">{lang === "es" ? "Ver todos los proyectos en el mapa →" : "See all projects on the map →"}</Link>
        </div>
        <article className={s.panel} style={{ ["--bar" as any]: `linear-gradient(90deg,${p.v.map((k: string) => D.V[k][0]).join(",")})` }} aria-live="polite">
          <div key={p.id} className={s.fade}>
            <div className={s.tags}>{p.v.map((k: string) => <span key={k} className={s.tag} style={{ color: D.V[k][0] }}>{D.V[k][L]}</span>)}</div>
            <h2>{p.title[lang]}</h2>
            <p className={s.org}>{p.org[lang]}</p>
            {p.tabs && <div className={s.gtabs}>{p.tabs[lang].map((x: string, i: number) => <button key={x} aria-pressed={tab === i} onClick={() => setTab(i)}>{x}</button>)}</div>}
            {media.length > 0 && <div className={s.media}><a href={media[p.tabs ? tab : 0]} target="_blank" rel="noreferrer"><img src={media[p.tabs ? tab : 0]} alt="" style={p.fit || p.tabs ? { objectFit: "contain", maxHeight: "none" } : undefined} /></a></div>}
            <div className={s.steps}><p><b>{t.ctx}</b>{p.ctx[lang]}</p><p><b>{t.dec}</b>{p.dec[lang]}</p><p><b>{t.res}</b>{p.res[lang]}</p></div>
            {p.status && <div className={s.status}>{p.status[lang]}</div>}
            {p.link && <a href={p.link} target="_blank" rel="noreferrer" style={{display:"inline-block",marginTop:14,color:"#967B45",fontWeight:700}}>{lang === "es" ? "Abrir el prototipo ↗" : "Open the prototype ↗"}</a>}
          </div>
        </article>
      </div>
      </ExploreCases>
    </main>
  );
}
