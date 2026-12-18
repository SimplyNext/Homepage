"use client";

/* Ebenen-Hero jeder App-Seite: Szene, Figur, Name; das Handy rutscht beim Scrollen herein. */
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { registerGSAP, gsap } from "@/lib/gsap";
import { PhoneScreenContent } from "@/components/ui/PhoneFrame";
import { useAppContent } from "@/lib/useAppContent";
import { shotSrc, getApp } from "@/lib/apps";
import { scenes } from "@/lib/app-scenes";
import { gallery } from "@/lib/app-gallery";
import Cast from "./Cast";

export const DISPLAY_FONT = { fontFamily: "'Bricolage Grotesque Variable', sans-serif" };

export function AppName({ name, colors, split }: { name: string; colors: string[]; split?: number }) {
  if (colors.length === 1) return <span style={{ color: colors[0] }}>{name}</span>;
  return (
    <span>
      {Array.from(name).map((c, i) => (
        <span key={i} style={{ color: split ? colors[i < split ? 0 : 1] : colors[i % colors.length] }}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function AppHero({ slug }: { slug: string }) {
  const app = getApp(slug)!;
  const scene = scenes[slug];
  const content = useAppContent(slug);
  const locale = useLocale();
  const t = useTranslations("szene");
  const root = useRef<HTMLDivElement>(null);

  const highlights = slug === "wefixit" ? [0, 6, 10] : slug === "furly" ? [0, 1, 7] : null;
  const indices = highlights ?? [0, 1, 2];
  const shots = indices.map(i => shotSrc(app, locale, i)).filter(Boolean) as string[];
  const steps = highlights ? highlights.map(i => {
    const [title, text] = gallery[slug].find(stop => stop.shot === i)![locale === "en" ? "en" : "de"];
    return { title, text };
  }) : content.features.slice(0, shots.length);

  useIsomorphicLayoutEffect(() => {
    registerGSAP();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = () => window.innerWidth >= 768;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(".l-bg", { scale: 1.18, yPercent: -3 }, { scale: 1, yPercent: 3, duration: 10 }, 0)
        .to(".l-title", { yPercent: 90, opacity: 0, duration: 2.6 }, 0)
        // Desktop: Figur bleibt zwischen Text (links) und Handy (rechts). Mobil: rückt nach links.
        .to(".l-figure", { x: () => (desktop() ? window.innerWidth * 0.02 : -window.innerWidth * (scene.companion ? 0.2 : 0.27)), scale: () => (desktop() ? 0.94 : 0.72), duration: 2.8 }, 0.3)
        .to(".l-figure", { x: () => (desktop() ? -window.innerWidth * 0.015 : -window.innerWidth * (scene.companion ? 0.22 : 0.3)), duration: 6.8 }, 3.2)
        .fromTo(".l-ground", { yPercent: 18, scale: 1 }, { yPercent: 0, scale: 1.12, duration: 4 }, 0)
        .fromTo(".l-phone", { y: () => window.innerHeight, rotate: 6 }, { y: 0, rotate: 0, duration: 2.6, ease: "power2.out" }, 0.6)
        .to(".l-shade", { opacity: 0.55, duration: 3 }, 1.4);

      steps.forEach((_, i) => {
        const at = 3 + i * 2.35;
        tl.fromTo(`.l-text-${i}`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, at);
        if (i > 0) tl.fromTo(`.l-shot-${i}`, { opacity: 0 }, { opacity: 1, duration: 0.5 }, at);
        if (i < steps.length - 1) tl.to(`.l-text-${i}`, { opacity: 0, y: -40, duration: 0.5 }, at + 1.8);
      });
    }, root);
    return () => ctx.revert();
  }, [steps.length, scene.companion]);

  const len = app.name.length;

  return (
    <div ref={root} className="relative h-[450vh] motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: scene.tint }}>
        <div className="l-bg absolute inset-0 will-change-transform">
          <Image src={scene.bg} alt="" fill priority unoptimized sizes="100vw" className="object-cover" />
        </div>

        <div
          className="absolute inset-x-0 top-0 h-[66vh]"
          style={{ background: `linear-gradient(to bottom, ${scene.tint}e6, ${scene.tint}8c 55%, transparent)` }}
        />
        <div className="l-title absolute inset-x-0 top-[13vh] flex flex-col items-center gap-3 md:flex-row md:items-center md:justify-center md:gap-[2vw]">
          <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[24%] bg-[#ffffff] shadow-2xl ring-4 ring-[#ffffffcc] md:h-[9vw] md:w-[9vw]">
            <Image src={app.hero} alt="" fill priority sizes="180px" className="object-contain" />
          </span>
          <h1
            className="whitespace-nowrap font-extrabold leading-none tracking-tight [font-size:var(--m)] md:[font-size:var(--d)]"
            style={
              {
                ...DISPLAY_FONT,
                ...(scene.font && { fontFamily: scene.font, fontWeight: scene.weight }),
                "--m": `min(27vw, ${155 / len}vw)`,
                "--d": `min(16vw, ${120 / len}vw)`,
                textShadow: "0 6px 40px rgba(0,0,0,.55)",
              } as React.CSSProperties
            }
          >
            <AppName name={app.name} colors={scene.name} split={scene.split} />
          </h1>
        </div>

        <div className="l-shade pointer-events-none absolute inset-0 opacity-0" style={{ background: scene.tint }} />

        <div className={`pointer-events-none absolute inset-x-0 z-10 flex justify-center ${scene.companion ? "bottom-[8vh]" : "bottom-[3vh]"}`}>
          <div className="l-figure origin-bottom will-change-transform">
            <Cast scene={scene} height={`${scene.tall}svh`} large className="drop-shadow-[0_24px_30px_rgba(0,0,0,.35)]" />
          </div>
        </div>

        <div className="l-phone absolute bottom-[6vh] right-[4vw] z-20 will-change-transform md:right-[11vw]">
          <div
            className="relative h-[52vh] overflow-hidden rounded-[2.2rem] border-[7px] border-[#16130e] bg-[#16130e] shadow-2xl md:h-[76vh]"
            style={{ aspectRatio: slug === "furly" ? "0.46" : "1080 / 2640" }}
          >
            {shots.map((src, i) => (
              <div key={src} className={`l-shot-${i} absolute inset-0`} style={{ opacity: i === 0 ? 1 : 0 }}>
                <PhoneScreenContent src={src} chrome={!!app.syntheticChrome} alt={content.shotAlts[indices[i]] ?? app.name} sizes="300px" priority />
              </div>
            ))}
          </div>
        </div>

        {slug === "furly" && (
          <div className="l-ground pointer-events-none absolute inset-x-[-4%] bottom-[-3vh] z-30 h-[22vh]">
            <Image src="/images/szenen/grass.webp" alt="" fill sizes="110vw" className="object-cover object-top" />
          </div>
        )}

        <div className="absolute left-5 top-[11vh] z-40 w-[calc(100vw-2.5rem)] md:left-[5vw] md:top-[24vh] md:w-[30vw]">
          {steps.map((s, i) => (
            <div key={s.title} className={`l-text-${i} absolute left-0 top-0 w-full text-white opacity-0`} style={{ textShadow: "0 2px 18px rgba(0,0,0,.6)" }}>
              <h2 className="text-3xl font-bold md:text-5xl" style={{ ...DISPLAY_FONT, color: scene.name[i % scene.name.length] }}>
                {s.title}
              </h2>
              <p className="mt-3 text-base md:text-xl">{s.text}</p>
            </div>
          ))}
        </div>

        <span className="absolute bottom-2 right-3 z-40 rounded-full bg-[#000000a6] px-2 py-0.5 text-[10px] text-[#ffffff]">
          {t("imageAi")}
        </span>
      </div>
    </div>
  );
}
