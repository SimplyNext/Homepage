"use client";

/* Ob die Figuren als Video laufen dürfen; sonst bleibt das Standbild. */
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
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
  return () => media.removeEventListener("change", onChange);
}

const snapshot = () => canPlayAlpha() && !window.matchMedia(QUERY).matches;

export function useFigureVideo() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
