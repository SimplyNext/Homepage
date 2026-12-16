"use client";

/* Ob die Figuren als Video laufen dürfen; sonst bleibt das Standbild. */
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
type Format = "webp" | "webm" | null;
let format: Format | undefined;

function getFormat(): Format {
  if (format === undefined) {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const apple = nav.vendor.startsWith("Apple") || /iPhone|iPad|iPod/.test(nav.userAgent);
    if (nav.connection?.saveData) format = null;
    else if (apple) format = "webp";
    else format = document.createElement("video").canPlayType('video/webm; codecs="vp9"') ? "webm" : null;
  }
  return format;
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const snapshot = () => window.matchMedia(QUERY).matches ? null : getFormat();

export function useFigureVideo() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
