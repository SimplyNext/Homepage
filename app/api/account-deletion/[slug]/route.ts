import { accountDeletion } from "@/lib/account-deletion";
import { hasAccountDeletion } from "@/lib/account-deletion-apps";

/**
 * Leitet die Kontolöschung an die Edge-Function `delete-account` der App
 * weiter.
 *
 * Warum nicht direkt aus dem Browser: Die Edge-Function sendet keine
 * CORS-Header, der Browser würde den Aufruf von simplynext.de blockieren.
 * Server-zu-Server gibt es kein CORS – so bleibt die Funktion unverändert.
 *
 * Die Route hält keine Geheimnisse und prüft nichts selbst: Sie reicht nur das
 * Zugriffstoken des angemeldeten Nutzers durch. Ohne gültiges Token lehnt die
 * Edge-Function ab. Die Anmeldung läuft im Browser direkt gegen Supabase.
 *
 * Ausnahme `sendPassword` (WerkFlow): Die Lösch-Funktion verlangt das Passwort
 * zur Bestätigung. Es wird dann nur durchgereicht, nie gespeichert oder
 * protokolliert. Ohne Passwort (`{}`) prüft die Funktion selbst, ob das Token
 * aus einer frischen Google-Anmeldung stammt (höchstens 10 Minuten alt) und
 * antwortet sonst mit 403.
 */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!hasAccountDeletion(slug)) return Response.json({ ok: false }, { status: 404 });
  const config = accountDeletion[slug];

  const auth = req.headers.get("authorization") ?? "";
  if (!/^Bearer\s+\S+$/.test(auth)) return Response.json({ ok: false }, { status: 401 });

  let body = config.deleteBody ?? "{}";
  if (config.sendPassword) {
    const { password } = await req.json().catch(() => ({}));
    body = typeof password === "string" && password ? JSON.stringify({ password }) : "{}";
  }

  try {
    const res = await fetch(`${config.supabaseUrl}/functions/v1/${config.deleteFunction ?? "delete-account"}`, {
      method: "POST",
      headers: { Authorization: auth, apikey: config.anonKey, "Content-Type": "application/json" },
      body,
      cache: "no-store",
    });
    // Details der Funktion bewusst nicht durchreichen – der Browser braucht
    // nur „geklappt“, „nicht angemeldet / nicht bestätigt“ oder „fehlgeschlagen“.
    if (res.ok) return Response.json({ ok: true });
    // 403 = Passwort falsch oder keine frische Google-Anmeldung (REAUTH_*).
    return Response.json({ ok: false }, { status: res.status === 401 || res.status === 403 ? res.status : 502 });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
}
