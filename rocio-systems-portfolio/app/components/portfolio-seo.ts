import type { Metadata } from "next";
import cv from "./executive-cv.json";

export type Lang = "es" | "en";
type Copy = { es: string; en: string };
export const SITE = "https://portfolio.rociodopazo.com";
const portrait = `${SITE}/rocio-portrait-rd-consulting-v2.jpeg`;
const pages: Record<string, {title: Copy; description: Copy; index: boolean}> = {
  "/": {
    title: {es: cv.headline, en: cv.headline},
    description: {es: "Rocío Dopazo: 19 años de trayectoria, liderazgo de IT Delivery, transformación de negocios, arquitectura de sistemas y automatización con IA aplicada. Casos y resultados.", en: "Rocío Dopazo: 19 years of experience, IT delivery leadership, business transformation, systems architecture and applied AI automation. Cases and outcomes."}, index: true,
  },
  "/casos": {title: {es: "Casos y resultados · Transformación y IT Delivery", en: "Cases & outcomes · Transformation and IT Delivery"}, description: {es: "Casos con resultados verificables: 25+ iniciativas simultáneas, reducción del 50% de pasos en un flujo crítico de CRM y liderazgo de 30+ profesionales.", en: "Cases with verifiable outcomes: 25+ concurrent initiatives, 50% fewer steps in a critical CRM workflow and leadership of 30+ professionals."}, index: true},
  "/cambio": {title: {es: "Cambio organizacional y gobierno del delivery", en: "Organizational change and delivery governance"}, description: {es: "Modelos operativos, reingeniería de procesos, gestión del cambio, adopción y liderazgo de equipos y proveedores.", en: "Operating models, process reengineering, change management, adoption and team and vendor leadership."}, index: true},
  "/tecnologia": {title: {es: "Tecnología e IA · Automatización y arquitectura de sistemas", en: "Technology & AI · Automation and systems architecture"}, description: {es: "Diseño de sistemas, automatización con IA, integraciones, agentes y prototipado de soluciones con evaluación y revisión humana.", en: "Systems design, AI automation, integrations, agents and solution prototyping with evaluation and human review."}, index: true},
  "/comunicacion-capacitacion": {title: {es: "Comunicación y capacitación para la transformación", en: "Communication & training for transformation"}, description: {es: "Estrategia, comunicación y capacitación para comprender, adoptar y sostener cambios organizacionales.", en: "Strategy, communication and training to understand, adopt and sustain organizational change."}, index: true},
  "/recorrido": {title: {es: "Recorrido profesional · Sistemas, delivery y transformación", en: "Professional journey · Systems, delivery and transformation"}, description: {es: "Trayectoria de Rocío Dopazo desde políticas públicas y reingeniería de procesos hasta arquitectura, delivery tecnológico, liderazgo e IA aplicada.", en: "Rocío Dopazo’s career from public policy and process redesign to systems architecture, IT delivery, leadership and applied AI."}, index: true},
  "/proyectos": {title: {es: "Proyectos · Arquitectura, tecnología, personas y comunicación", en: "Projects · Architecture, technology, people and communication"}, description: {es: "Mapa de proyectos de Rocío Dopazo: sistemas, automatización, IA, procesos, aprendizaje y comunicación. Casos y prototipos diferenciados.", en: "Rocío Dopazo’s project map: systems, automation, AI, processes, learning and communication. Distinct cases and prototypes."}, index: true},
  "/cv": {title: {es: "CV ejecutivo · Head of Technology & IT Delivery", en: "Executive CV · Head of Technology & IT Delivery"}, description: {es: "Trayectoria ejecutiva, formación, capacidades y resultados de Rocío Dopazo. CV profesional público en español e inglés.", en: "Rocío Dopazo’s executive career, education, capabilities and outcomes. Public professional CV in Spanish and English."}, index: true},
  "/capacitacion": {title: {es: "Capacitación en IA y aprendizaje aplicado", en: "AI training and applied learning"}, description: {es: "Capacitación en IA, facilitación y comunicación estratégica para convertir conocimiento en capacidades aplicables.", en: "AI training, facilitation and strategic communication to turn knowledge into practical capabilities."}, index: true},
  "/comunicacion": {title: {es: "Estrategia y comunicación · Dirección creativa", en: "Strategy and communication · Creative direction"}, description: {es: "Estrategia, dirección creativa y contenidos para que cada mensaje llegue a quien tiene que llegar.", en: "Communication strategy, creative direction and content so each message reaches the right audience."}, index: true},
  "/creativo": {title: {es: "Espacio creativo", en: "Creative space"}, description: {es: "Experiencias, narrativa, voz y expresión de Rocío Dopazo · Vision Builder.", en: "Experiences, storytelling, voice and expression by Rocío Dopazo · Vision Builder."}, index: false},
};
export const indexablePaths = Object.keys(pages).filter(path=>pages[path].index);
const pathKey = (path: string)=>path === "/" ? "/" : path.replace(/\/$/, "");
export const knownPath = (path: string)=>Object.hasOwn(pages,pathKey(path));
export function pageUrl(path: string, lang: Lang): string {
  const normalized=pathKey(path);
  return SITE + normalized + (lang === "en" ? "?lang=en" : "");
}
export const alternateUrls = (path:string)=>({es:pageUrl(path,"es"),en:pageUrl(path,"en"),"x-default":pageUrl(path,"es")});
export function pageTitle(path: string,lang: Lang):string {
  const entry=pages[pathKey(path)];
  return entry ? `Rocío Dopazo · ${entry.title[lang]}` : "Rocío Dopazo";
}
export function pageDescription(path:string,lang:Lang):string {
  return pages[pathKey(path)]?.description[lang] ?? pages["/"].description[lang];
}
export const isPreview = ()=>process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
export function portfolioMetadata(path: string, lang: Lang): Metadata {
  const normalized=pathKey(path), entry=pages[normalized];
  const index=Boolean(entry?.index) && !isPreview();
  const title=pageTitle(normalized,lang),description=pageDescription(normalized,lang),url=entry?pageUrl(normalized,lang):undefined;
  return {
    metadataBase: new URL(SITE), title, description,
    robots:{index,follow: Boolean(entry?.index) && !isPreview()},
    ...(entry?.index?{alternates:{canonical:url,languages:alternateUrls(normalized)}}:{}),
    openGraph:{type:normalized==="/"?"profile":"website", title,description,url, siteName:"Rocío Dopazo · Portfolio",locale:lang==="es"?"es_AR":"en_US",alternateLocale:lang==="es"?["en_US"]:["es_AR"],images:[{url:portrait,width:1045,height:1505,alt:lang==="es"?"Retrato profesional de Rocío Dopazo":"Professional portrait of Rocío Dopazo"}]},
    twitter:{card:"summary",title,description,images:[portrait]},
  };
}
export function profileData(lang: Lang) {
  return {"@context":"https://schema.org","@type":"ProfilePage","@id":pageUrl("/",lang)+"#profile-page",url:pageUrl("/",lang),inLanguage:lang,mainEntity:{"@type":"Person","@id":SITE+"/#rocio-dopazo",name:"Rocío Dopazo",url:SITE+"/",image:portrait,description:pageDescription("/",lang),jobTitle:cv.headline,sameAs:["https://www.linkedin.com/in/rociodopazo","https://www.rociodopazo.com/"],worksFor:{"@type":"Organization",name:"Rocío Dopazo Consulting",url:"https://consulting.rociodopazo.com/"},knowsAbout:["IT Delivery","Business Transformation","Systems Architecture","Change Management","Product Leadership","Process Improvement","AI Automation"]}};
}
