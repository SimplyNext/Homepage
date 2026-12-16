"use client";

/* Bewegte Figuren anhalten und wieder starten (nur sichtbar, wenn sie sich bewegen können). */
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { toggleFigureMotion, useFigureMotion } from "@/hooks/useFigureMotion";

export default function FigureToggle({ className = "" }: { className?: string }) {
  const motion = useFigureMotion();
  const t = useTranslations("szene");
  if (motion === "aus") return null;
  const paused = motion === "angehalten";
  const label = t(paused ? "playFigures" : "pauseFigures");
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      onClick={toggleFigureMotion}
      aria-label={label}
      title={label}
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#14161C] text-[#ffffff] ring-1 ring-[#ffffff40] ${className}`}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}
