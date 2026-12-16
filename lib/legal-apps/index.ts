import type { LegalSection } from "../legal";
import { eatsafetyAgb, eatsafetyDatenschutz } from "./eatsafety";
import { eatsafetyAgbEn, eatsafetyDatenschutzEn } from "./eatsafety.en";
import { fabulaAgb, fabulaDatenschutz } from "./fabula";
import { fabulaAgbEn, fabulaDatenschutzEn } from "./fabula.en";
import { furlyAgb, furlyDatenschutz } from "./furly";
import { furlyAgbEn, furlyDatenschutzEn } from "./furly.en";
import { nookAgb, nookDatenschutz } from "./nook";
import { nookAgbEn, nookDatenschutzEn } from "./nook.en";
import { shrinkitAgb, shrinkitDatenschutz } from "./shrinkit";
import { shrinkitAgbEn, shrinkitDatenschutzEn } from "./shrinkit.en";
import { wefixitAgb, wefixitDatenschutz } from "./wefixit";
import { wefixitAgbEn, wefixitDatenschutzEn } from "./wefixit.en";
import { werkflowAgb, werkflowDatenschutz } from "./werkflow";
import { werkflowAgbEn, werkflowDatenschutzEn } from "./werkflow.en";

/**
 * Registry für app-eigene Rechtstexte, je Sprache.
 *
 * Fehlt ein Eintrag, greifen die generischen Vorlagen aus lib/legal.ts
 * (datenschutzSections / agbSections). Die enthalten noch Platzhalter – jede
 * App sollte hier eine eigene, vollständige Fassung bekommen.
 *
 * Die englischen Fassungen (*.en.ts) sind Übersetzungen zur Information;
 * rechtlich verbindlich bleibt die deutsche. Ändert sich eine deutsche
 * Fassung, muss die englische nachgezogen werden.
 */
type LegalDocs = { datenschutz: LegalSection[]; agb: LegalSection[] };
// updated: „Stand“ je Dokument; ohne Eintrag zeigt die Seite das Startjahr
// der App (app.since). Datenschutz und AGB können auseinanderlaufen.
type Updated = Partial<Record<keyof LegalDocs, { de: string; en: string }>>;
type AppLegal = { de: LegalDocs; en: LegalDocs; updated?: Updated };

const appLegal: Record<string, AppLegal> = {
  eatsafety: {
    de: { datenschutz: eatsafetyDatenschutz, agb: eatsafetyAgb },
    en: { datenschutz: eatsafetyDatenschutzEn, agb: eatsafetyAgbEn },
    updated: {
      datenschutz: { de: "14.12.2026", en: "14 December 2026" },
      agb: { de: "10.12.2026", en: "10 December 2026" },
    },
  },
  nook: {
    de: { datenschutz: nookDatenschutz, agb: nookAgb },
    en: { datenschutz: nookDatenschutzEn, agb: nookAgbEn },
  },
  werkflow: {
    de: { datenschutz: werkflowDatenschutz, agb: werkflowAgb },
    en: { datenschutz: werkflowDatenschutzEn, agb: werkflowAgbEn },
    updated: {
      datenschutz: { de: "Dezember 2026", en: "December 2026" },
      agb: { de: "Dezember 2026", en: "December 2026" },
    },
  },
  fabula: {
    de: { datenschutz: fabulaDatenschutz, agb: fabulaAgb },
    en: { datenschutz: fabulaDatenschutzEn, agb: fabulaAgbEn },
    updated: {
      datenschutz: { de: "15.09.2026", en: "15 September 2026" },
      agb: { de: "15.09.2026", en: "15 September 2026" },
    },
  },
  wefixit: {
    de: { datenschutz: wefixitDatenschutz, agb: wefixitAgb },
    en: { datenschutz: wefixitDatenschutzEn, agb: wefixitAgbEn },
    updated: {
      datenschutz: { de: "September 2026", en: "September 2026" },
      agb: { de: "Juli 2026", en: "July 2026" },
    },
  },
  shrinkit: {
    de: { datenschutz: shrinkitDatenschutz, agb: shrinkitAgb },
    en: { datenschutz: shrinkitDatenschutzEn, agb: shrinkitAgbEn },
    updated: {
      agb: { de: "15.09.2026", en: "15 September 2026" },
    },
  },
  furly: {
    de: { datenschutz: furlyDatenschutz, agb: furlyAgb },
    en: { datenschutz: furlyDatenschutzEn, agb: furlyAgbEn },
    updated: {
      datenschutz: { de: "Oktober 2026", en: "October 2026" },
      agb: { de: "Oktober 2026", en: "October 2026" },
    },
  },
};

export function appLegalSections(slug: string, doc: keyof LegalDocs, locale: string): LegalSection[] | undefined {
  const entry = appLegal[slug];
  if (!entry) return undefined;
  return (locale === "en" ? entry.en : entry.de)[doc];
}

export function appLegalUpdated(slug: string, doc: keyof LegalDocs, locale: string): string | undefined {
  const updated = appLegal[slug]?.updated?.[doc];
  if (!updated) return undefined;
  return locale === "en" ? updated.en : updated.de;
}
