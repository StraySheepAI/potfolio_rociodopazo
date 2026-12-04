"use client";

import { useEffect, useRef, useState } from "react";
import SystemsJourney from "./SystemsJourney";

export default function HomeJourney({ lang }: { lang: "es" | "en" }) {
  const [mode, setMode] = useState<"read" | "explore">("explore");
  const [sound, setSound] = useState(false);
  const [soundUnavailable, setSoundUnavailable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => () => { void audio.current?.close(); }, []);
  async function toggleSound() {
    try {
      if (!audio.current) audio.current = new AudioContext();
      await audio.current.resume();
      setSound(value => !value);
    } catch { setSoundUnavailable(true); setSound(false); }
  }
  function tone(index: number) {
    if (!sound || !audio.current) return;
    const context = audio.current, oscillator = context.createOscillator(), gain = context.createGain();
    oscillator.frequency.value = [523.25, 587.33, 659.25, 783.99, 880][index % 5];
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(.035, context.currentTime + .02);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .6);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + .65);
  }
  function changeMode(next: "read" | "explore") {
    setMode(next);
    window.requestAnimationFrame(() => document.getElementById("journey")?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
  }
  return <div className="home-journey">
    <SystemsJourney deferCaseDetails lang={lang} mode={mode} onModeChange={changeMode} onSound={tone}/>
    <div className="home-journey-tools"><button onClick={toggleSound} aria-pressed={sound} disabled={soundUnavailable}>{soundUnavailable ? (lang === "es" ? "Sonido no disponible" : "Sound unavailable") : sound ? (lang === "es" ? "Desactivar sonido" : "Turn sound off") : (lang === "es" ? "Activar sonido del recorrido" : "Turn journey sound on")}</button></div>
  </div>;
}
