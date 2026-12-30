"use client";
import { useEffect, useState } from "react";
import { usePortfolioExperience } from "./PortfolioExperience";
import { MAP_DATA } from "./project-map-data";
import s from "./project-map.module.css";

import { ChapterHeading, PortfolioWelcome, ExploreCases } from "./PortfolioWelcome";

type Lang = "es" | "en";
const D: any = MAP_DATA;
const featuredRoute:Record<string,string>={omint:"governance",knowing:"knowing"};

export default function ProjectMap() {
  const { lang: l } = usePortfolioExperience();
  const lang = (l === "en" ? "en" : "es") as Lang;
  const [cur, setCur] = useState<string>("knowing");
  const [tab, setTab] = useState(0);
  const t = D.T[lang];
  const p = D.P.find((x: any) => x.id === cur);
  const L = lang === "es" ? 1 : 2;
  const cols = p.v.map((k: string) => D.V[k][0]);
  const [retired,setRetired] = useState(false);
  useEffect(()=>{
    const select=()=>{
      const query=new URLSearchParams(window.location.search).get("case");
      const hash=window.location.hash.slice(1);
      const aliases:Record<string,string>={"project-atlas-sistemico-organizacional":"atlas","project-skillpath-flow":"skill"};
      if(query==="onb"||hash==="project-sistema-de-onboarding-operativo"){setRetired(true);}
      const id=query||aliases[hash];
      if(id&&D.P.some((x:any)=>x.id===id)){setCur(id);setTab(0);setRetired(false);}
      else if(hash!=="project-gallery"&&query!=="onb"&&hash!=="project-sistema-de-onboarding-operativo")return;
      setTimeout(()=>{
        const panel=document.getElementById("project-case-panel");
        const details=panel?.closest("details");
        if(details)details.open=true;
        (hash==="project-gallery"?details:panel)?.scrollIntoView({block:"start",behavior:"instant"});
      },180);
    };
    select();window.addEventListener("hashchange",select);window.addEventListener("popstate",select);
    return()=>{window.removeEventListener("hashchange",select);window.removeEventListener("popstate",select)}
  },[]);
  const pick = (id: string) => { setCur(id); setTab(0);setRetired(false);const url=new URL(window.location.href);url.searchParams.set("case",id);url.hash="";window.history.replaceState(null,"",url); };
  const media = cur==="wa"?[`/proyectos/ignis/arquitectura-${lang}.png`]:Array.isArray(p.media) ? p.media : [];
  return (
    <main className={s.wrap}>
      <header><ChapterHeading lang={lang}>
        <p className={s.kick}>{t.kick}</p>
        <h1 className={s.h1}>{lang === "es" ? "Proyectos." : "Projects."}<br /><em>{lang === "es" ? "Una misma forma de mirar." : "One way of seeing."}</em></h1>
        <PortfolioWelcome className={s.lead} lines={lang === "es" ? ["Explorá el mapa por proyecto y su contexto; para los resultados comprobados, seguí el enlace al caso correspondiente.",t.lead] : ["Explore the map by project and context; for verified outcomes, follow the corresponding case link.",t.lead]}/>
      </ChapterHeading></header>
      <ExploreCases label={lang === "es" ? "Explorar proyectos" : "Explore projects"}>
      <div className={s.stage}>
        <div>
          <div className={s.map}>
            <svg className={s.lines} viewBox="0 0 100 92" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pm-e0" gradientUnits="userSpaceOnUse" x1="50" y1="8" x2="10" y2="80"><stop offset="0" stopColor="#967B45" /><stop offset="1" stopColor="#E3A7BC" /></linearGradient>
                <linearGradient id="pm-e1" gradientUnits="userSpaceOnUse" x1="10" y1="80" x2="90" y2="80"><stop offset="0" stopColor="#E3A7BC" /><stop offset="1" stopColor="#B98AE0" /></linearGradient>
                <linearGradient id="pm-e2" gradientUnits="userSpaceOnUse" x1="90" y1="80" x2="50" y2="8"><stop offset="0" stopColor="#B98AE0" /><stop offset="1" stopColor="#967B45" /></linearGradient>
              </defs>
              <path d="M50 8 L10 80" stroke="url(#pm-e0)" strokeWidth=".35" fill="none" />
              <path d="M10 80 L90 80" stroke="url(#pm-e1)" strokeWidth=".35" fill="none" />
              <path d="M90 80 L50 8" stroke="url(#pm-e2)" strokeWidth=".35" fill="none" />
              <g stroke="#ffffff22" strokeWidth=".2" strokeDasharray=".8 1.2" fill="none"><path d="M50 8 L50 56" /><path d="M10 80 L50 56" /><path d="M90 80 L50 56" /></g>
              <circle cx="50" cy="8" r="1.6" fill="#967B45" /><circle cx="10" cy="80" r="1.6" fill="#E3A7BC" /><circle cx="90" cy="80" r="1.6" fill="#B98AE0" />
              <circle className={s.pulse} r=".6"><animateMotion dur="7s" repeatCount="indefinite" path="M50 8 L10 80 L90 80 Z" /></circle>
              <circle className={s.pulse} r=".5"><animateMotion dur="7s" begin="-3.5s" repeatCount="indefinite" path="M50 8 L10 80 L90 80 Z" /></circle>
            </svg>
            <div className={s.vlabel} style={{ left: "50%", top: 0, color: "#c9ae78" }}>{t.vC}</div>
            <div className={s.vlabel} style={{ left: "10%", top: "93%", color: "#E3A7BC" }}>{t.vP}</div>
            <div className={s.vlabel} style={{ left: "90%", top: "93%", color: "#B98AE0" }}>{t.vT}</div>
            {D.P.filter((x: any) => !x.noMap && x.id!=="onb").map((x: any) => (
              <button key={x.id} className={`${s.proj} ${x.center ? s.center : ""}`} aria-pressed={cur === x.id}
                style={{ left: x.x + "%", top: x.y + "%", ["--c" as any]: D.V[x.v[0]][0] }} onClick={() => pick(x.id)}>
                <i className={s.orb}>{!x.center && <svg viewBox="0 0 24 24" fill="none" stroke="#1b0f22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: D.ICON[x.id] }} />}</i>
                <span>{x.label[lang]}</span>
              </button>
            ))}
          </div>
          <p className={s.hint}>{t.hint}</p>
        </div>
        <article id="project-case-panel" className={`${s.panel} rd-reading-panel`} style={{ ["--bar" as any]: `linear-gradient(90deg,${cols.join(",")})` }} aria-live="polite">
          {retired&&<p role="status">{lang==="es"?"Este caso ya no forma parte de la selección. Explorá los demás proyectos.":"This case is no longer featured. Explore the other projects."}</p>}<div key={cur} className={s.fade}>
            <div className={s.tags}>{p.v.map((k: string) => <span key={k} className={s.tag} style={{ color: D.V[k][0] }}>{D.V[k][L]}</span>)}</div>
            <h2>{p.title[lang]}</h2>
            <p className={s.org}>{p.org[lang]}</p>
            {p.tabs && <div className={s.gtabs}>{p.tabs[lang].map((x: string, i: number) => <button key={x} aria-pressed={tab === i} onClick={() => setTab(i)}>{x}</button>)}</div>}
            {media.length > 0 && <div className={s.media}><a href={media[p.tabs ? tab : 0]} target="_blank" rel="noreferrer"><img src={media[p.tabs ? tab : 0]} alt="" style={p.fit || p.tabs ? { objectFit: "contain", maxHeight: "none" } : undefined} /></a></div>}
            {featuredRoute[cur]?<><a className="button primary" href={"/casos?lang="+lang+"#case-"+featuredRoute[cur]}>{lang==="es"?"Ver caso, resultados y evidencia →":"View case, outcomes and evidence →"}</a><details><summary>{lang==="es"?"Contexto del proyecto en el mapa":"Project context in the map"}</summary><div className={s.steps}><p><b>{t.ctx}</b>{p.ctx[lang]}</p><p><b>{t.dec}</b>{p.dec[lang]}</p><p><b>{t.res}</b>{p.res[lang]}</p></div></details></>:<div className={s.steps}><p><b>{t.ctx}</b>{p.ctx[lang]}</p><p><b>{t.dec}</b>{p.dec[lang]}</p><p><b>{t.res}</b>{p.res[lang]}</p></div>}
            {p.status && <div className={s.status}>{p.status[lang]}</div>}{cur==="wa"&&<a className="button secondary" href={"/casos?lang="+lang+"#case-ignis"}>{lang==="es"?"Ver caso relacionado: Ignis →":"See related case: Ignis →"}</a>}
          </div>
        </article>
      </div>
      </ExploreCases>
    </main>
  );
}
