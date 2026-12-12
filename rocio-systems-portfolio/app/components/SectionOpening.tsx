"use client";

import { TypedText } from "./PortfolioWelcome";
import { usePortfolioExperience } from "./PortfolioExperience";

const text = {
  communication: {
    es: { heading: ["Siempre pensé en", "cómo llegar."], lead: "En una conversación, en un informe para la dirección, en un escenario o detrás de una cámara. Hoy pongo esa pregunta en el centro de mi trabajo: diseñar cómo llega un mensaje a quien tiene que recibirlo." },
    en: { heading: ["I’ve always thought about", "how to reach people."], lead: "In a conversation, in a report for leadership, on stage or behind a camera. Today that question is at the heart of my work: how to get a message to the people who need to hear it." },
  },
  training: {
    es: { heading: ["Diseño experiencias para que las personas", "comprendan, practiquen y sostengan", "el cambio."], lead: "Trabajo en la intersección entre transformación organizacional, aprendizaje y tecnología. Convierto conocimiento complejo en recorridos claros, conversaciones productivas y capacidades que quedan instaladas." },
    en: { heading: ["I design experiences so people can", "understand, practice and sustain", "change."], lead: "I work at the intersection of organizational transformation, learning and technology. I turn complex knowledge into clear learning paths, productive conversations and skills that last." },
  },
};

export function SectionOpening({ section }: { section: keyof typeof text }) {
  const {lang} = usePortfolioExperience();
  const {heading, lead} = text[section][lang];
  const start = 210, step = 35;
  const accentStart = start + (heading[0].length+1)*step;
  const tailStart = accentStart + (heading[1].length+1)*step;
  const leadStart = tailStart + (heading[2]?.length ?? 0)*step + 420;
  return <>
    <h1 key={lang}><TypedText text={heading[0]} start={start} step={step}/>{" "}<em><TypedText text={heading[1]} start={accentStart} step={step}/></em>{heading[2] && <>{" "}<TypedText text={heading[2]} start={tailStart} step={step}/></>}</h1>
    <p className="training-dek" key={lang+"-lead"}><TypedText text={lead} start={leadStart} step={23}/></p>
  </>;
}

export function CreativeOpening(){
  const {lang} = usePortfolioExperience();
  const first = lang === "es" ? "Un mundo" : "A world";
  const second = lang === "es" ? "dentro de" : "inside";
  const accent = lang === "es" ? "una idea." : "an idea.";
  const secondStart = 200 + first.length*54 + 210;
  return <span key={lang}><TypedText text={first} start={200} step={54}/><br/><TypedText text={second} start={secondStart} step={52}/>{" "}<em><TypedText text={accent} start={secondStart+(second.length+1)*52} step={52}/></em></span>;
}

export function TrainingPhotosLabel(){
  const {lang} = usePortfolioExperience();
  return lang==="es" ? "Ver fotos de capacitación" : "See training photos";
}
