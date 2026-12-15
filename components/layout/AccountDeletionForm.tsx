"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/layout/PasswordInput";

type Status = "idle" | "working" | "done" | "error";

/**
 * Selbstlöschung eines App-Kontos ohne die App.
 *
 * Ablauf: 1. Anmeldung im Browser direkt bei Supabase (das Passwort erreicht
 * unsere Website dabei nicht), 2. das Zugriffstoken geht an /api/account-deletion,
 * das die Edge-Function `delete-account` der App aufruft. Nur mit `sendPassword`
 * geht das Passwort zur Bestätigung mit. Token und Passwort
 * leben nur im Speicher dieser Komponente.
 *
 * Mit `googleLogin` gibt es zusätzlich „Mit Google bestätigen“ für Konten ohne
 * Passwort: Weiterleitung zur Google-Anmeldung bei Supabase, Rückkehr auf diese
 * Seite mit dem Zugriffstoken im URL-Fragment (wird sofort entfernt). Die
 * Lösch-Funktion akzeptiert das Token nur, wenn die Google-Anmeldung höchstens
 * 10 Minuten alt ist. Die Pflichtfelder (Checkbox, Wort) folgen nach der Rückkehr.
 */
export default function AccountDeletionForm({
  slug,
  supabaseUrl,
  anonKey,
  sendPassword,
  googleLogin,
  confirmText,
  successText,
}: {
  slug: string;
  supabaseUrl: string;
  anonKey: string;
  /** Die Lösch-Funktion verlangt das Passwort zur Bestätigung (WerkFlow). */
  sendPassword?: boolean;
  /** „Mit Google bestätigen“ anbieten (Konten ohne Passwort). */
  googleLogin?: boolean;
  /** App-eigener Text statt der Standard-Checkbox („Belege gesichert“). */
  confirmText?: string;
  /** App-eigener Text nach der Löschung statt des Abo-Hinweises. */
  successText?: string;
}) {
  const t = useTranslations("accountDeletion.form");
  const word = t("word");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [backedUp, setBackedUp] = useState(false);
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [googleEmail, setGoogleEmail] = useState("");

  // Rückkehr von der Google-Anmeldung: Token steht im Fragment (#access_token=…),
  // Fehler im Fragment oder in der Query. Danach sofort aus der Adresszeile entfernen.
  useEffect(() => {
    if (!googleLogin) return;
    const raw = window.location.hash.replace(/^#/, "") || window.location.search.replace(/^\?/, "");
    if (!raw) return;
    const params = new URLSearchParams(raw);
    const token = params.get("access_token");
    const failed = params.get("error") || params.get("error_description");
    if (!token && !failed) return;
    window.history.replaceState(null, "", window.location.pathname);
    if (token) {
      setGoogleToken(token);
      try {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        if (typeof payload.email === "string") setGoogleEmail(payload.email);
      } catch {
        /* Anzeige der Adresse ist nur Komfort */
      }
    } else {
      setError(t("errorGoogle"));
      setStatus("error");
    }
  }, [googleLogin, t]);

  function startGoogle() {
    const back = `${window.location.origin}${window.location.pathname}`;
    window.location.href = `${supabaseUrl}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}`;
  }

  function cancelGoogle() {
    setGoogleToken(null);
    setGoogleEmail("");
    setStatus("idle");
    setError("");
  }

  const confirmed = backedUp && typed.trim().toUpperCase() === word;
  const ready = confirmed && (googleToken ? true : email.trim() !== "" && password !== "");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ready || status === "working") return;
    setStatus("working");
    setError("");

    try {
      let token = googleToken;
      if (!token) {
        const login = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
          method: "POST",
          headers: { apikey: anonKey, "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        });
        if (!login.ok) {
          const body = await login.json().catch(() => ({}));
          const code = body?.error_code ?? body?.code ?? "";
          setError(
            login.status === 429
              ? t("errorRateLimit")
              : code === "email_not_confirmed"
                ? t("errorNotConfirmed")
                : login.status === 400
                  ? t("errorCredentials")
                  : t("errorGeneric"),
          );
          setStatus("error");
          return;
        }
        token = (await login.json()).access_token as string;
      }

      const del = await fetch(`/api/account-deletion/${slug}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(sendPassword && !googleToken ? { password } : {}),
      });
      if (!del.ok) {
        if (del.status === 403) {
          // Google: Anmeldung älter als 10 Minuten. Passwort: falsch.
          if (googleToken) setGoogleToken(null);
          setError(googleToken ? t("errorReauth") : t("errorCredentials"));
        } else {
          setError(t("errorGeneric"));
        }
        setStatus("error");
        return;
      }

      setPassword("");
      setGoogleToken(null);
      setStatus("done");
    } catch {
      setError(t("errorGeneric"));
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="mt-6 rounded-lg border border-line bg-base-800 px-5 py-4">
        <p className="font-medium">{t("successTitle")}</p>
        <p className="mt-2 leading-relaxed text-ink-muted">{successText ?? t("successText")}</p>
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-lg border border-line bg-base-800 px-3.5 py-2.5 text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-lg border border-line p-5" noValidate>
      {googleToken ? (
        <div className="rounded-lg border border-line bg-base-800 px-3.5 py-3 text-sm leading-relaxed">
          <p>{googleEmail ? t("googleSignedIn", { email: googleEmail }) : t("googleSignedInNoEmail")}</p>
          <button type="button" onClick={cancelGoogle} className="mt-2 text-ink-muted underline underline-offset-4 hover:text-ink">
            {t("googleCancel")}
          </button>
        </div>
      ) : (
        <>
          {googleLogin && (
            <>
              <button
                type="button"
                onClick={startGoogle}
                className="w-full rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
              >
                {t("googleButton")}
              </button>
              <p className="text-center text-sm text-ink-faint">{t("or")}</p>
            </>
          )}
          <label className="block text-sm">
            {t("email")}
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
              required
            />
          </label>
          <label className="block text-sm">
            {t("password")}
            <PasswordInput
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field}
              required
            />
          </label>
        </>
      )}
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          checked={backedUp}
          onChange={(e) => setBackedUp(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-[rgb(var(--color-accent))]"
        />
        {confirmText ?? t("confirmBackup")}
      </label>
      <label className="block text-sm">
        {t("confirmWord", { word })}
        <input
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          className={field}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-line bg-base-800 px-3.5 py-2.5 text-sm leading-relaxed">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!ready || status === "working"}
        className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-base-900 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      >
        {status === "working" ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
