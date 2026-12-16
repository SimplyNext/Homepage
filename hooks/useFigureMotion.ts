"use client";

/* Ob die Figuren sich bewegen dürfen: "aus" (Standbild), "laeuft" oder "angehalten". */
import { useSyncExternalStore } from "react";

export type FigureMotion = "aus" | "laeuft" | "angehalten";

const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
// Gilt bis zum Neuladen der Seite, es wird nichts gespeichert.
let paused = false;
let alpha: boolean | undefined;

function canPlayAlpha() {
  if (alpha === undefined) {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    alpha =
      // Safari und alle iOS-Browser spielen VP9 ab, aber ohne Transparenz (schwarze Fläche).
      !nav.vendor.startsWith("Apple") &&
      !nav.connection?.saveData &&
      document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== "";
  }
  return alpha;
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  listeners.add(onChange);
  return () => {
    media.removeEventListener("change", onChange);
    listeners.delete(onChange);
  };
}

function snapshot(): FigureMotion {
  if (!canPlayAlpha() || window.matchMedia(QUERY).matches) return "aus";
  return paused ? "angehalten" : "laeuft";
}

export function toggleFigureMotion() {
  paused = !paused;
  listeners.forEach((l) => l());
}

export function useFigureMotion(): FigureMotion {
  return useSyncExternalStore(subscribe, snapshot, () => "aus");
}
