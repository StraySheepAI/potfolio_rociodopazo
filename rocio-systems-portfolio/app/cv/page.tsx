"use client";
import Link from "next/link";
import {usePortfolioExperience} from "../components/PortfolioExperience";
import cv from "../components/executive-cv.json";
import PublicCVDownloads from "../components/PublicCVDownloads";
export default function CVPage(){
 const {lang}=usePortfolioExperience();const es=lang==="es";
 return <main className="executive-cases executive-cv"><header className="executive-cases-header"><p className="section-kicker">{es?"TRAYECTORIA · CV EJECUTIVO":"CAREER · EXECUTIVE CV"}</p><h1>Rocío Dopazo</h1><p className="rd-executive-title">{cv.headline[lang]}</p><p>{cv.location[lang]}</p><div className="executive-case-footer" style={{paddingTop:5}}><PublicCVDownloads lang={lang} primary/><Link className="button secondary" href={"/casos?lang="+lang}>{es?"Ver casos y resultados":"See cases and outcomes"}</Link><a href="mailto:rc@rociodopazo.com">{es?"Contacto":"Contact"}</a></div></header>
 <section className="executive-case" style={{paddingTop:26}}><p className="section-kicker">{es?"PERFIL PROFESIONAL":"PROFESSIONAL PROFILE"}</p><p className="rd-executive-value" style={{maxWidth:"none"}}>{cv.summary[lang]}</p>
 <div className="rd-hero-metrics"><div><b>25+</b><span>{es?"iniciativas simultáneas":"concurrent initiatives"}</span></div><div><b>30+</b><span>{es?"profesionales liderados":"professionals led"}</span></div><div><b>−50%</b><span>{es?"pasos en un flujo CRM":"CRM workflow steps"}</span></div><div><b>2</b><span>{es?"cuentas estratégicas · contribución a la recuperación":"strategic accounts · contributed to recovery"}</span></div></div>
 <p>{es?"Diseño de indicadores y sistemas de medición orientados a resultados, desde políticas públicas hasta gestión de delivery, producto y transformación tecnológica.":"Design of indicators and outcome-oriented measurement systems, from public policy through delivery management, product and technology transformation."}</p>
 <details className="executive-measure"><summary>{es?"Competencias clave":"Core competencies"}</summary><p>{cv.skills[lang]}</p></details></section>
 <section className="executive-case rd-reading-light rd-cv-reading"><h2>{es?"Experiencia profesional":"Professional experience"}</h2><p>{es?"Abrí cada experiencia para explorar su alcance. El PDF mantiene el detalle completo, sin exponer un teléfono personal.":"Expand each role to explore its scope. The PDF retains the full detail without publishing a private phone number."}</p>
 {cv.roles.map(role=><details className="executive-cv-role" key={role.org+"-"+role.period.es}><summary><span><b>{role.org}</b><small>{role.title[lang]}</small></span><em>{role.period[lang]}</em></summary><ul>{role.bullets.map(b=><li key={b.es}>{b[lang]}</li>)}</ul></details>)}
 <p style={{marginTop:20}}>{cv.additional[lang]}</p></section>
 <section className="executive-case"><h2>{es?"Formación y herramientas":"Education and tools"}</h2><details className="executive-cv-role"><summary>{es?"Formación académica":"Academic education"}</summary><p>{cv.education[lang]}</p></details><details className="executive-cv-role"><summary>{es?"Formación complementaria":"Additional training"}</summary><p>{cv.training[lang]}</p></details><details className="executive-cv-role"><summary>{es?"Herramientas":"Tools"}</summary><p>{cv.tools[lang]}</p></details><details className="executive-cv-role"><summary>{es?"Idiomas":"Languages"}</summary><p>{cv.languages[lang]}</p></details></section>
 <footer className="executive-case-footer"><PublicCVDownloads lang={lang} primary/><Link href="/#contact">{es?"Contactarme":"Contact me"}</Link></footer></main>
}
