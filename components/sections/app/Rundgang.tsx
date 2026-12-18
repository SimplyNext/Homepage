"use client";

/* „Einblicke“: ein Fächer aus Handys wie auf der Startseite, immer ein Bildschirm
   vorn, mit Erklärung darunter. */
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneFrame, PhoneScreenContent } from "@/components/ui/PhoneFrame";
import { coverShot, type AppData } from "@/lib/apps";
import { useAppContent } from "@/lib/useAppContent";
import { scenes } from "@/lib/app-scenes";
import { gallery } from "@/lib/app-gallery";

// Lage je Abstand zur Mitte: seitlicher Versatz (in Gerätebreiten), Größe,
// Neigung in Grad, Absenkung in %.
const X = [0, 1.0, 1.84];
const SIZE = [1, 0.84, 0.72];
const TILT = [0, 6, 12];
const DROP = [0, 1, 4];

export default function Rundgang({ app }: { app: AppData }) {
  const locale = useLocale() === "en" ? "en" : "de";
  const t = useTranslations("appShowcase");
  const tScene = useTranslations("szene");
  const content = useAppContent(app.slug);
  const stops = gallery[app.slug] ?? [];
  const n = stops.length;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const downX = useRef<number | null>(null);
  const swiped = useRef(false);

  // Fächer öffnet sich einmal, wenn die Bühne ins Bild kommt.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Aktiven Knopf in der Leiste sichtbar halten, ohne die Seite zu verschieben.
  useEffect(() => {
    const bar = chips.current;
    const chip = bar?.children[index] as HTMLElement | undefined;
    if (bar && chip) bar.scrollTo({ left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  if (!n) return null;

  const go = (i: number) => setIndex((i + n) % n);
  const color = scenes[app.slug].panel;
  const [title, text] = stops[index][locale];
  const prevLabel = tScene("prevScreen");
  const nextLabel = tScene("nextScreen");
  const arrow =
    "absolute top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-ink text-base-900 shadow-lg transition-transform duration-200 hover:scale-105 motion-reduce:transition-none md:grid";

  return (
    <section
      aria-roledescription={tScene("carousel")}
      aria-label={t("insightsHeading")}
      className="overflow-hidden pb-section"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      <h2 className="px-gutter text-center font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
        {t("insightsHeading")}
      </h2>

      <div
        ref={stage}
        className="relative mx-auto mt-4 max-w-shell touch-pan-y select-none [--h:min(56svh,460px)] md:[--h:min(62svh,580px)]"
        style={{ height: "calc(var(--h) + 5.5rem)", ["--w" as string]: app.slug === "furly" ? "calc(var(--h) * 0.46)" : "calc(var(--h) * 0.425)" }}
        onPointerDown={(e) => {
          downX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const dx = downX.current === null ? 0 : e.clientX - downX.current;
          downX.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            go(index + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {/* Farbe der App, läuft nach oben ins Weiß aus – wie die Karten auf der Startseite. */}
        <div
          aria-hidden
          className="absolute inset-x-[clamp(0.75rem,2vw,2rem)] inset-y-0 rounded-b-[clamp(28px,4vw,56px)]"
          style={{ background: `linear-gradient(to top, ${color} 0%, ${color}b3 30%, ${color}40 65%, transparent 96%)` }}
        />

        {stops.map((s, i) => {
          let off = (i - index + n) % n;
          if (off > n / 2) off -= n;
          const a = Math.min(Math.abs(off), 2);
          const side = Math.sign(off);
          const hidden = Math.abs(off) > 2;
          const spread = open ? 1 : 0;
          return (
            <div
              key={s.shot}
              aria-hidden={off !== 0}
              onClick={() => !swiped.current && go(i)}
              className={`absolute bottom-10 left-1/2 origin-bottom transition-[transform,opacity,filter] duration-700 ease-premium motion-reduce:transition-none ${a === 2 ? "max-md:!opacity-0" : ""} ${off ? "cursor-pointer" : ""}`}
              style={{
                width: "var(--w)",
                height: "var(--h)",
                zIndex: 10 - Math.abs(off),
                opacity: hidden ? 0 : 1,
                pointerEvents: hidden ? "none" : undefined,
                filter: a ? `brightness(${a === 1 ? 0.9 : 0.78})` : "none",
                transform: `translateX(calc(-50% + var(--w) * ${side * X[a] * spread})) translateY(${DROP[a] * spread}%) rotate(${side * TILT[a] * spread}deg) scale(${SIZE[a]})`,
              }}
            >
              <PhoneFrame className="h-full w-full" island={!!app.syntheticChrome}>
                <PhoneScreenContent
                  src={s.shot === 0 ? coverShot(app, locale) : app.shots[s.shot].src}
                  chrome={!!app.syntheticChrome}
                  alt={off === 0 ? `${app.name}: ${s[locale][0]}` : content.shotAlts[s.shot] ?? ""}
                  sizes="300px"
                />
              </PhoneFrame>
            </div>
          );
        })}

        <button type="button" aria-label={prevLabel} onClick={() => go(index - 1)} onPointerDown={(e) => e.stopPropagation()} className={`${arrow} left-[max(1.5rem,calc(50%-var(--w)*2.9))]`}>
          <ChevronLeft size={24} aria-hidden />
        </button>
        <button type="button" aria-label={nextLabel} onClick={() => go(index + 1)} onPointerDown={(e) => e.stopPropagation()} className={`${arrow} right-[max(1.5rem,calc(50%-var(--w)*2.9))]`}>
          <ChevronRight size={24} aria-hidden />
        </button>
      </div>

      <p aria-live="polite" className="mx-auto mt-5 min-h-[3.5rem] max-w-xl px-gutter text-center text-lg leading-snug text-ink-muted">
        <span className="sr-only">{title}: </span>
        {text}
      </p>

      <div ref={chips} className="relative mx-auto mt-4 flex max-w-shell gap-2 overflow-x-auto px-gutter pb-1 lg:flex-wrap lg:justify-center">
        {stops.map((s, i) => (
          <button
            key={s.shot}
            type="button"
            aria-current={i === index}
            onClick={() => go(i)}
            className={`min-h-[44px] shrink-0 rounded-full px-5 text-[15px] font-semibold transition-colors ${i === index ? "bg-ink text-base-900" : "bg-base-800 text-ink hover:bg-base-700"}`}
          >
            {s[locale][0]}
          </button>
        ))}
      </div>
    </section>
  );
}
