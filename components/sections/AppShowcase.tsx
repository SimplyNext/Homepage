"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Play, Globe } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import TransitionLink from "@/components/ui/TransitionLink";
import { useApp } from "@/components/providers/AppsProvider";
import { type AppData } from "@/lib/apps";
import { hasAccountDeletion } from "@/lib/account-deletion-apps";
import { useAppContent } from "@/lib/useAppContent";
import { stageColor } from "@/lib/galerie";
import { withReferrer } from "@/lib/campaign";
import AppHero from "@/components/sections/app/AppHero";
import Rundgang from "@/components/sections/app/Rundgang";
import { scenes } from "@/lib/app-scenes";

const linkMeta = {
  playstore: { icon: Play, label: "Google Play" },
  web: { icon: Globe, label: "Web-App" },
} as const;

/**
 * Store-Knopf. Der Play-Link bekommt im Browser die gemerkte Herkunft des
 * Besuchers (utm_* → referrer) angehängt; serverseitig bleibt er unverändert.
 */
function StoreLink({ url, className, children }: { url: string; className: string; children: React.ReactNode }) {
  const [href, setHref] = useState(url);
  useEffect(() => {
    setHref(withReferrer(url));
  }, [url]);
  return (
    <a href={href} className={className} data-cursor>
      {children}
    </a>
  );
}

const DISPLAY = "font-display font-extrabold tracking-[-0.045em]";

export default function AppShowcase({ app: staticApp }: { app: AppData }) {
  // Status und Store-Link kommen abgeglichen aus AppControl (AppsProvider).
  const app = useApp(staticApp.slug) ?? staticApp;
  const color = stageColor(app);
  const content = useAppContent(app.slug);
  const t = useTranslations("appShowcase");
  const tStatus = useTranslations("status");
  const tLegal = useTranslations("legal");
  const tDeletion = useTranslations("accountDeletion");

  const legalLinks = [
    { href: `/apps/${app.slug}/datenschutz`, label: tLegal("datenschutz.title") },
    { href: `/apps/${app.slug}/agb`, label: tLegal("agb.title") },
    { href: `/apps/${app.slug}/impressum`, label: tLegal("impressum.title") },
    // Google Play verlangt für Apps mit Nutzerkonto einen Löschweg ohne App.
    ...(hasAccountDeletion(app.slug)
      ? [{ href: `/apps/${app.slug}/konto-loeschen`, label: tDeletion("linkLabel") }]
      : []),
  ];
  const chip = "rounded-full border border-paperInk/30 px-3.5 py-1.5";

  return (
    <div>
      {scenes[app.slug] && (
        <>
          {/* Wortmarke oben links auf dem dunklen Bild hell. */}
          <style>{"header > a { color: #fff !important; }"}</style>
          <AppHero slug={app.slug} />
        </>
      )}

      {/* BESCHREIBUNG */}
      <section className="py-section">
        <div className="mx-auto max-w-4xl px-gutter">
          <Reveal variant="up">
            <div className="space-y-7">
              {content.description.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink"
                      : "max-w-3xl text-xl leading-relaxed text-ink-muted"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {app.links.map((l) => {
              const m = linkMeta[l.type];
              return app.status === "live" && l.url !== "#" ? (
                <StoreLink
                  key={l.type}
                  url={l.url}
                  className="inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-ink px-7 font-semibold text-base-900"
                >
                  <m.icon size={18} aria-hidden /> {m.label}
                </StoreLink>
              ) : (
                <span key={l.type} className="inline-flex min-h-[56px] items-center gap-2.5 rounded-full border-2 border-ink px-7 font-semibold text-ink">
                  <m.icon size={18} aria-hidden /> {t("storeSoon", { store: m.label })}
                </span>
              );
            })}
            <span className="rounded-full bg-base-800 px-4 py-2 text-sm font-semibold text-ink">{tStatus(app.status)}</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pb-section">
        <div className="mx-auto max-w-shell px-gutter">
          <Reveal as="h2" className={`${DISPLAY} text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]`}>
            {t("featuresHeading")}
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((f, i) => (
              <Reveal key={f.title} variant="up" delay={(i % 3) * 0.06} className="h-full">
                <div className="h-full rounded-[30px] bg-base-800 p-8">
                  <span className="block h-3 w-10 rounded-full" style={{ background: color }} aria-hidden />
                  <h3 className="mt-6 font-display text-2xl font-extrabold tracking-[-0.03em]">{f.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PREISE */}
      <section className="pb-section">
        <div className="mx-auto max-w-shell px-gutter">
          <Reveal as="h2" className={`${DISPLAY} text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]`}>
            {t("pricingHeading")}
          </Reveal>
          {content.pricing.note && (
            <Reveal variant="up">
              <p className="mt-5 max-w-3xl text-xl text-ink-muted">{content.pricing.note}</p>
            </Reveal>
          )}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <Reveal variant="up" className="h-full">
              <div className="h-full rounded-[30px] bg-base-800 p-8">
                <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em]">{t("free")}</h3>
                <ul className="mt-6 space-y-3">
                  {content.pricing.free.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-relaxed text-ink-muted">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-ink" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal variant="up" delay={0.06} className="h-full">
              <div className="h-full rounded-[30px] p-8 text-paperInk" style={{ background: color }}>
                <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em]">{t("premium")}</h3>
                <ul className="mt-6 space-y-3">
                  {content.pricing.premium.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-relaxed">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-paperInk" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Rundgang app={app} />

      {/* RECHTLICHES */}
      <section className="py-16">
        <div className="mx-auto flex max-w-shell flex-col items-start justify-between gap-5 px-gutter lg:flex-row lg:items-center">
          <p className="text-[1rem] text-ink-muted">{t("legalIntro", { name: app.name })}</p>
          <nav className="flex flex-wrap gap-2.5">
            {legalLinks.map((l) => (
              <TransitionLink
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] items-center rounded-full bg-base-800 px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-base-900"
                data-cursor
              >
                {l.label}
              </TransitionLink>
            ))}
          </nav>
        </div>
      </section>
    </div>
  );
}
