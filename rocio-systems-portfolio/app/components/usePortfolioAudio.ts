"use client";

import { useEffect, useRef, useState } from "react";

const preferenceKey = "rd-portfolio-sound";
// The continuous soundtrack replaces the previous electronic interaction tones.
const chime = (_index: number) => {};

export default function usePortfolioAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const mounted = useRef(false);
  const [sound, setSound] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  async function start() {
    const audio = audioRef.current;
    if (!audio || !wanted.current) return;
    try {
      audio.volume = .34;
      await audio.play();
      if (!wanted.current || !mounted.current) audio.pause();
      else { setSound(true); setWaiting(false); }
    } catch (error) {
      if (!mounted.current || !wanted.current) return;
      if (error instanceof DOMException && error.name === "NotAllowedError") setWaiting(true);
      else if (!(error instanceof DOMException && error.name === "AbortError")) setUnavailable(true);
    }
  }

  useEffect(() => {
    mounted.current = true;
    wanted.current = window.localStorage.getItem(preferenceKey) !== "off";
    if (wanted.current) void start();
    const unlock = (event: Event) => {
      // A press on the sound control must not also trigger automatic playback.
      if (event.target instanceof Element && event.target.closest("[data-sound-toggle]")) return;
      if (wanted.current && audioRef.current?.paused) void start();
    };
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("keydown", unlock);
    const audio = audioRef.current;
    const playing = () => { if(wanted.current){ setSound(true); setWaiting(false); } else audio?.pause(); };
    const paused = () => setSound(false);
    const failed = () => { setUnavailable(true); setSound(false); setWaiting(false); };
    audio?.addEventListener("playing", playing);
    audio?.addEventListener("pause", paused);
    audio?.addEventListener("error", failed);
    return () => {
      mounted.current = false;
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      audio?.removeEventListener("playing", playing);
      audio?.removeEventListener("pause", paused);
      audio?.removeEventListener("error", failed);
      audio?.pause();
    };
  }, []);

  async function toggleSound() {
    if (sound || waiting) {
      wanted.current = false;
      window.localStorage.setItem(preferenceKey, "off");
      audioRef.current?.pause();
      setSound(false); setWaiting(false);
    } else {
      wanted.current = true;
      window.localStorage.setItem(preferenceKey, "on");
      await start();
    }
  }

  return { audioRef, sound, waiting, unavailable, toggleSound, chime };
}
