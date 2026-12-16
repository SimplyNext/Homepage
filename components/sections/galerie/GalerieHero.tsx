"use client";

/* Start: Überschrift, darunter alle Figuren auf ihrer App-Farbe. */
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { registerGSAP, gsap } from "@/lib/gsap";
import TransitionLink from "@/components/ui/TransitionLink";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { getApp } from "@/lib/apps";
import { scenes } from "@/lib/app-scenes";
import { AppName } from "@/components/sections/app/AppHero";
import Cast from "@/components/sections/app/Cast";
import FigureToggle from "@/components/ui/FigureToggle";

// Reihenfolge wie im Gruppenfoto: Coco sitzt vorne in der Mitte.
const CAST = ["eatsafety", "wefixit", "werkflow", "furly", "shrinkit", "fabula", "nook"];

export default function GalerieHero() {
  const root = useRef<HTMLElement>(null);
  const t = useTranslations("galerie");
  const tScene = useTranslations("szene");
  const { scrollTo } = useSmoothScroll();

  useIsomorphicLayoutEffect(() => {
    registerGSAP();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".cast-rise", { yPercent: 12, duration: 1, ease: "power3.out", stagger: { each: 0.08, from: "center" } });
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      const mid = (CAST.length - 1) / 2;
      gsap.utils.toArray<HTMLElement>(".cast-spread").forEach((el, i) => {
        // Wie der Geräte-Fächer der Live-Startseite: auseinander, nach oben, geneigt.
        if (window.innerWidth >= 768)
          gsap.to(el, { xPercent: (i - mid) * 9, yPercent: -Math.abs(i - mid) * 2.2, rotation: (i - mid) * 2.6, ease: "none", scrollTrigger: st });
      });
      gsap.to(".start-head", { autoAlpha: 0.1, ease: "none", scrollTrigger: st });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[max(100svh,720px)] flex-col overflow-hidden bg-base-800 text-ink">
      <div className="start-head mx-auto flex w-full max-w-shell flex-col items-center px-gutter pt-[clamp(7rem,13vh,10rem)] text-center">
        <h1 className="font-display text-[clamp(2.8rem,6.4vw,8rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          <span className="block">{t("heroLine1")}</span>
          <span className="block">{t("heroLine2")}</span>
        </h1>
        <p className="mt-5 max-w-[34em] text-[clamp(1.05rem,1.3vw,1.5rem)] leading-relaxed text-ink-muted">{t("heroLead")}</p>
        <div className="mt-6 flex items-center gap-3">
          <a
            href="#apps"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#apps");
            }}
            className="inline-flex min-h-[52px] items-center rounded-full bg-ink px-7 font-semibold text-base-900"
          >
            {t("heroCta")}
          </a>
          <FigureToggle />
        </div>
      </div>

      <ul className="relative z-10 mt-4 flex flex-1 snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-gutter pb-2 md:justify-center md:gap-[0.9vw] md:overflow-visible md:px-4">
        {CAST.map((slug) => {
          const app = getApp(slug)!;
          const scene = scenes[slug];
          return (
            <li key={slug} className="cast-spread w-[42vw] shrink-0 origin-bottom snap-center md:w-[min(11.8vw,200px)]">
              <div className="cast-rise h-full">
                <TransitionLink
                  href={`/apps/${slug}`}
                  className="group relative flex h-full min-h-[min(46svh,440px)] flex-col items-center justify-end pb-3"
                  data-cursor
                >
                  {/* Farbe läuft nach oben ins Weiß aus, bis kurz unter den Knopf. */}
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-b-[28px]"
                    style={{ background: `linear-gradient(to top, ${scene.panel} 0%, ${scene.panel} 28%, ${scene.panel}99 50%, ${scene.panel}40 74%, transparent 97%)` }}
                  />
                  <span className="relative flex h-[min(40svh,380px)] w-full items-end justify-center">
                    <Cast
                      scene={scene}
                      height="100%"
                      className="drop-shadow-[0_14px_18px_rgba(20,22,28,.25)] transition-transform duration-300 ease-premium group-hover:-translate-y-2"
                    />
                  </span>
                  <span className="relative mt-2 flex min-h-[44px] items-center gap-2 rounded-full bg-[#14161C] py-1.5 pl-2 pr-3">
                    <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[28%] bg-[#ffffff]">
                      <Image src={app.hero} alt="" fill sizes="28px" className="object-contain" />
                    </span>
                    <span
                      className="text-[14px] font-bold md:sr-only lg:not-sr-only"
                      style={scene.font ? { fontFamily: scene.font, fontWeight: scene.weight, fontSize: scene.weight === 400 ? 18 : undefined } : undefined}
                    >
                      <AppName name={app.name} colors={scene.name} split={scene.split} />
                    </span>
                  </span>
                </TransitionLink>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="pb-5 pt-1 text-center text-[13px] font-semibold text-ink-muted md:hidden" aria-hidden>
        {tScene("swipeMore")}
      </p>
      <p className="absolute bottom-1 right-2 z-20 rounded-full bg-[#ffffffcc] px-2 text-[10px] text-[#4a4d55]">{tScene("figuresAi")}</p>
    </section>
  );
}
