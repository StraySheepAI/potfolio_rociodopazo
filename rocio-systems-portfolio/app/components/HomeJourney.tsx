"use client";

import { useState } from "react";
import SystemsJourney from "./SystemsJourney";
import { usePortfolioExperience } from "./PortfolioExperience";

export default function HomeJourney({ lang }: { lang: "es" | "en" }) {
  const [mode, setMode] = useState<"read" | "explore">("explore");
  const {chime: tone} = usePortfolioExperience();
  function changeMode(next: "read" | "explore") {
    setMode(next);
    window.requestAnimationFrame(() => document.getElementById("journey")?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
  }
  return <div className="home-journey">
    <SystemsJourney deferCaseDetails lang={lang} mode={mode} onModeChange={changeMode} onSound={tone}/>

  </div>;
}
