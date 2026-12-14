// Quelle: EatSafely/docs/legal/*.md, für die Homepage angepasst (nur Android; ohne die nicht
// aktive 24-Monate-Löschung und Notiz-Verschlüsselung; Bilddienste laut Code, 10.12.2026).
import type { LegalSection } from "../legal";

export const eatsafetyDatenschutz: LegalSection[] = [
  {
    "heading": "WICHTIGER HINWEIS",
    "paragraphs": [
      "EatSafety ist kein Medizinprodukt und dient nicht der Diagnose, Behandlung, Heilung oder Vorbeugung von Krankheiten. Die App unterstützt dich dabei, Zutaten zu erkennen, die du selbst als unverträglich hinterlegt hast — sie ersetzt keine ärztliche oder allergologische Beratung. Wende dich bei gesundheitlichen Fragen, insbesondere bei Verdacht auf eine Nahrungsmittelallergie oder im Notfall, immer an eine Ärztin, einen Arzt oder den Notruf."
    ]
  },
  {
    "heading": "1. VERANTWORTLICHER",
    "list": [
      "SimplyNext",
      "Nuri Toker",
      "Mechenseerstr. 12",
      "88316 Isny im Allgäu",
      "Deutschland"
    ]
  },
  {
    "list": [
      "Telefon: 0174 3389049",
      "E-Mail: info@simplynext.de",
      "Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE463824630"
    ]
  },
  {
    "heading": "2. WELCHE DATEN WIR VERARBEITEN"
  },
  {
    "heading": "2.1 Gesundheitsdaten (Art. 9 DSGVO)",
    "level": 3,
    "paragraphs": [
      "EatSafety verarbeitet Angaben zu deinen Lebensmittelallergien und -unverträglichkeiten (z. B. Gluten, Fructose, Laktose, Histamin, Sorbit sowie von dir individuell hinzugefügte Zutaten, jeweils mit einer von dir gewählten Gefahrenstufe und optionalen Notizen). Diese Angaben gelten nach der Rechtsprechung des EuGH und den Leitlinien des Europäischen Datenschutzausschusses als Gesundheitsdaten, da sie Rückschlüsse auf deinen körperlichen Zustand zulassen.",
      "Zweck: Warnung vor gesundheitsschädlichen Lebensmitteln beim Scannen von Produkten, Erstellung personalisierter, sicherer Rezept- und Wochenpläne.",
      "Rechtsgrundlage: deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO). Diese Einwilligung ist freiwillig und von der Nutzung der übrigen App-Funktionen getrennt — du kannst die App auch ohne Angabe von Allergien nutzen, dann entfällt aber die automatische Sicherheitsprüfung."
    ]
  },
  {
    "heading": "2.2 Konto- und Anmeldedaten",
    "level": 3,
    "list": [
      "Bei Registrierung mit E-Mail: deine E-Mail-Adresse und dein Passwort. Das Passwort wird ausschließlich als kryptografischer Hash gespeichert; im Klartext ist es uns zu keinem Zeitpunkt bekannt.",
      "Bei Anmeldung mit Google: siehe Abschnitt 3.",
      "Optional ein selbst gewählter Anzeigename."
    ],
    "afterList": [
      "Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)."
    ]
  },
  {
    "heading": "2.3 Nutzungs- und Profildaten",
    "level": 3,
    "list": [
      "Einkaufsliste, Rezept-Verlauf, Favoriten, Wochenpläne und Reste-Einträge",
      "Voreinstellungen: Sprache, maximale Zubereitungszeit, Kalorien-Obergrenze, Präferenzen für saisonale/regionale Zutaten",
      "Ein frei ausfüllbares Textfeld „Standort\" in deinem Profil"
    ],
    "afterList": [
      "Wichtig: Dieses Feld ist reine Texteingabe (z. B. „Berlin\"). Die App fragt KEINE GPS- oder Netzwerk-Standortdaten ab, fordert keine Standortberechtigung an und enthält keine entsprechende Programmbibliothek. Ob und was du dort einträgst, entscheidest allein du.",
      "Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)."
    ]
  },
  {
    "heading": "2.4 Abonnement- und Zahlungsdaten",
    "level": 3,
    "paragraphs": [
      "Für die Premium-Funktionen nutzen wir den Abo-Verwaltungsdienst RevenueCat in Verbindung mit der Zahlungsabwicklung über Google Play (Google Play Billing).",
      "Wir selbst erhalten, sehen und speichern KEINE Zahlungsdaten — keine Kreditkartennummern, keine Bankverbindungen, keine Rechnungsadressen. Diese Daten verarbeitet ausschließlich der Store-Betreiber in eigener Verantwortung. An uns bzw. RevenueCat übermittelt werden nur eine pseudonyme Nutzerkennung (deine EatSafety-Konto-ID), der Kauf-/Abo-Status und technische Kaufbelege (Transaktions-Token) zur Freischaltung der Funktionen.",
      "Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)."
    ]
  },
  {
    "heading": "2.5 Gerätezugriffe und Berechtigungen",
    "level": 3,
    "paragraphs": [
      "Die App fordert nur Berechtigungen an, die für eine konkrete Funktion nötig sind, und immer erst in dem Moment, in dem du die Funktion nutzt. Du kannst jede Berechtigung jederzeit in den Systemeinstellungen deines Geräts widerrufen; die jeweilige Funktion steht dann nicht mehr zur Verfügung, die App bleibt im Übrigen nutzbar."
    ],
    "list": [
      "Kamera: für den Barcode-/QR-Code-Scanner sowie zum Fotografieren von Zutatenlisten auf Verpackungen.",
      "Fotoauswahl: um alternativ ein vorhandenes Foto einer Zutatenliste auszuwählen. Das läuft über die Fotoauswahl des Betriebssystems; eine Berechtigung für deine Fotos wird nicht angefordert, die App erhält nur das von dir ausgewählte Bild.",
      "Mikrofon: für die Spracheingabe von Zutaten (Resteverwertung)."
    ],
    "afterList": [
      "Zur Verarbeitung dieser Inhalte siehe Abschnitt 4."
    ]
  },
  {
    "list": [
      "Push-Benachrichtigungen: Die App versendet derzeit keine Push-Nachrichten und registriert kein Push-Token. Sollte sich das ändern, wird diese Erklärung vorher angepasst und deine Einwilligung eingeholt."
    ]
  },
  {
    "heading": "2.6 Meldungen von Rezepten",
    "level": 3,
    "paragraphs": [
      "Wenn du ein KI-generiertes Rezept über die Melden-Funktion beanstandest, speichern wir das gemeldete Rezept, den gewählten Meldegrund, deinen optionalen Freitext-Kommentar, deine Nutzerkennung und den Zeitpunkt. Zweck ist die Prüfung und Sperrung fehlerhafter oder gefährlicher Inhalte. Bitte gib in dem Kommentarfeld keine Gesundheits- oder sonstigen personenbezogenen Daten an, die für die Meldung nicht erforderlich sind.",
      "Rechtsgrundlage: berechtigtes Interesse an der Sicherheit und Qualität der Inhalte (Art. 6 Abs. 1 lit. f DSGVO) sowie Erfüllung der Plattformauflagen für KI-generierte Inhalte."
    ]
  },
  {
    "heading": "2.7 Server-Protokolle",
    "level": 3,
    "paragraphs": [
      "Beim Zugriff auf unsere Server fallen technische Protokolldaten an (IP-Adresse, Zeitpunkt, aufgerufene Funktion, Statuscode). Sie dienen dem Betrieb, der Fehlersuche und der Abwehr von Missbrauch und werden nach kurzer Zeit automatisch gelöscht.",
      "Rechtsgrundlage: berechtigtes Interesse an einem sicheren, störungsfreien Betrieb (Art. 6 Abs. 1 lit. f DSGVO)."
    ]
  },
  {
    "heading": "2.8 Was wir NICHT tun",
    "level": 3,
    "list": [
      "Kein Tracking, keine Profilbildung zu Werbezwecken",
      "Keine Werbung und keine Werbe-SDKs in der App",
      "Keine Analyse-, Statistik- oder Crash-Reporting-Dienste von Drittanbietern (kein Firebase, kein Google Analytics, kein Sentry/Crashlytics, kein Facebook-SDK)",
      "Kein Verkauf und keine Weitergabe deiner Daten an Dritte zu deren eigenen Zwecken",
      "Kein Zugriff auf Kontakte, Kalender, SMS oder deinen Gerätestandort"
    ]
  },
  {
    "heading": "3. ANMELDUNG MIT GOOGLE (SOCIAL LOGIN)",
    "paragraphs": [
      "Du kannst dich alternativ zur E-Mail-Registrierung mit deinem Google-Konto anmelden. Google stellt dir nach erfolgreicher Anmeldung ein signiertes Identitätstoken aus, das die App an unseren Authentifizierungs-Dienstleister Supabase weitergibt. Dein Google-Passwort erfährt die App zu keinem Zeitpunkt.",
      "Übermittelt werden dabei ausschließlich:"
    ],
    "list": [
      "eine eindeutige Nutzerkennung von Google,",
      "deine E-Mail-Adresse,",
      "sofern mitgeliefert: dein Name."
    ],
    "afterList": [
      "Wir fordern bewusst keine weiteren Berechtigungen an — kein Zugriff auf Kontakte, Kalender, Dateien, Fotos oder sonstige Dienste deines Google-Kontos.",
      "Bitte beachte: Mit der Anmeldung erfährt Google, dass du EatSafety nutzt. Da EatSafety eine App für Ernährungsunverträglichkeiten ist, kann daraus ein Rückschluss auf ein Gesundheitsinteresse gezogen werden. Welche Daten Google in eigener Verantwortung darüber hinaus verarbeitet, richtet sich nach der Datenschutzerklärung von Google. Wenn du das vermeiden möchtest, nutze die Registrierung per E-Mail-Adresse — sie ist gleichwertig und ohne Nachteile möglich.",
      "Rechtsgrundlage: Vertragserfüllung bzw. vorvertragliche Maßnahmen auf deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO)."
    ]
  },
  {
    "heading": "4. EINSATZ VON KÜNSTLICHER INTELLIGENZ",
    "paragraphs": [
      "EatSafety nutzt für mehrere Kernfunktionen KI-Dienste. Diese Verarbeitung findet nicht auf deinem Gerät, sondern auf Servern der jeweiligen Anbieter statt."
    ]
  },
  {
    "heading": "4.1 Google Gemini (Textverarbeitung)",
    "level": 3,
    "paragraphs": [
      "Verwendet für: Erstellung und Anpassung von Rezepten und Wochenplänen, Klassifikation von Zutaten nach Allergenen, Vorschläge für Zutatenersatz, Übersetzungen sowie die Texterkennung auf fotografierten Zutatenlisten.",
      "Übermittelt werden dabei: Zutaten- und Rezepttexte, deine ausgewählten Allergen- Ausschlusskategorien (z. B. „glutenfrei\") sowie — bei der Foto-Funktion — das von dir aufgenommene oder ausgewählte Bild.",
      "Wichtig: Deine Allergen-Ausschlüsse sind Gesundheitsdaten. Sie werden ohne deinen Namen und ohne deine E-Mail-Adresse übermittelt, sind für den Anbieter also nicht unmittelbar einer Person zuzuordnen. Eine vollständige Anonymisierung ist damit jedoch nicht gewährleistet. Rechtsgrundlage ist deine Einwilligung nach Art. 9 Abs. 2 lit. a DSGVO, die du im Onboarding erteilst."
    ]
  },
  {
    "heading": "4.2 Bildgenerierung für Rezeptfotos",
    "level": 3,
    "paragraphs": [
      "Zur Illustration von Rezepten erzeugen wir Bilder über KI-Dienste (Pollinations, ersatzweise Cloudflare Workers AI). Der Aufruf erfolgt von unserem Server aus. Übermittelt wird ausschließlich eine allgemeine englischsprachige Bildbeschreibung des Gerichts (z. B. „close-up dish photo of tomato soup\"). Es werden dabei KEINE personenbezogenen Daten, keine IP-Adresse deines Geräts, keine Nutzerkennung und keine Allergie-Angaben übertragen. Die Bilder sind KI-generiert und können vom echten Gericht abweichen."
    ]
  },
  {
    "heading": "4.3 Spracherkennung",
    "level": 3,
    "paragraphs": [
      "Die Umwandlung deiner Spracheingabe in Text übernimmt die Spracherkennung deines Betriebssystems (bei Android in der Regel ein Google-Dienst). Je nach Geräteeinstellung erfolgt das auf dem Gerät oder auf den Servern von Google — darauf haben wir keinen Einfluss. Die Audiodaten gelangen zu keinem Zeitpunkt auf unsere eigenen Server; wir erhalten nur den fertigen Text."
    ]
  },
  {
    "heading": "4.4 Keine automatisierte Entscheidung im Sinne von Art. 22 DSGVO",
    "level": 3,
    "paragraphs": [
      "Die KI-gestützte Bewertung von Rezepten und Produkten erzeugt Empfehlungen und Warnhinweise. Sie hat keine rechtliche Wirkung und beeinträchtigt dich nicht in ähnlicher Weise erheblich; die Entscheidung, ein Lebensmittel zu verzehren, triffst allein du. Die App ist bewusst nach dem Prinzip „im Zweifel warnen\" ausgelegt: Kann ein Rezept oder Produkt nicht sicher als unbedenklich eingestuft werden, wird es als unsicher gekennzeichnet. Verlasse dich dennoch nie allein auf die App — prüfe im Zweifelsfall immer die Verpackungsangaben des Herstellers."
    ]
  },
  {
    "heading": "5. WER DIE DATEN ERHÄLT",
    "table": {
      "head": [
        "Empfänger",
        "Zweck",
        "Sitz / Ort",
        "Daten"
      ],
      "rows": [
        [
          "Supabase Inc.",
          "Datenbank, Anmeldung, Server-Funktionen, Speicher für Rezeptbilder, E-Mails zum Konto (Auftragsverarbeiter)",
          "Datenbank in Irland (EU, eu-west-1)",
          "alle Konto-, Gesundheits- und Nutzungsdaten"
        ],
        [
          "Google Ireland Ltd. / Google LLC",
          "Gemini-KI-API",
          "USA",
          "Zutaten- und Rezepttexte, Allergen-Ausschlusskategorien, Fotos von Zutatenlisten, Spracheingaben als Text"
        ],
        [
          "Google LLC",
          "Google Play Billing, Bewertungsdialog von Google Play und, sofern genutzt, „Mit Google anmelden“",
          "USA",
          "Kaufabwicklung in eigener Verantwortung von Google; bei Google-Anmeldung: Kennung, E-Mail, Name. Aus dem Bewertungsdialog erhalten wir keine Daten."
        ],
        [
          "RevenueCat Inc.",
          "Verwaltung von Abonnements",
          "USA",
          "pseudonyme Nutzerkennung, Abo-Status, Kaufbelege, keine Gesundheitsdaten"
        ],
        [
          "Myceli.AI OÜ (Pollinations.AI)",
          "KI-Bildgenerierung für Rezeptfotos (vorrangig genutzt)",
          "Estland (EU), Tornimäe tn 5, 10145 Tallinn",
          "ausschließlich Text-Bildbeschreibungen, keine personenbezogenen Daten"
        ],
        [
          "Cloudflare Inc.",
          "ersatzweise KI-Bildgenerierung",
          "USA",
          "ausschließlich Text-Bildbeschreibungen, keine personenbezogenen Daten"
        ],
        [
          "Plus Five Five, Inc. (Resend)",
          "Versand der Konto-E-Mails (Bestätigung der E-Mail-Adresse, Passwort zurücksetzen)",
          "USA (San Francisco)",
          "deine E-Mail-Adresse und der Inhalt der E-Mail (Bestätigungs-Link), keine Gesundheitsdaten"
        ],
        [
          "Open Food Facts",
          "offene Produktdatenbank für den Barcode-Scanner, Abruf direkt von deinem Gerät",
          "Frankreich (EU)",
          "gescannte Barcode-Nummer und technisch bedingt die IP-Adresse deines Geräts; keine Nutzerkennung, keine Allergie-Angaben"
        ]
      ]
    },
    "afterList": [
      "Dienstleister, die personenbezogene Daten in unserem Auftrag verarbeiten, tun dies im Rahmen einer Auftragsverarbeitung nach Art. 28 DSGVO. Soweit Anbieter eigenverantwortlich handeln (Google bei Zahlungsabwicklung und Anmeldung, Open Food Facts beim Produktabruf), gelten deren eigene Datenschutzbestimmungen.",
      "Bei Übermittlungen in die USA stützen wir uns auf die EU-Standardvertragsklauseln (SCC) und, soweit der jeweilige Anbieter dort zertifiziert ist, auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework.",
      "Eine Weitergabe an sonstige Dritte findet nicht statt, außer wir sind gesetzlich dazu verpflichtet."
    ]
  },
  {
    "heading": "6. SPEICHERUNG AUF DEINEM GERÄT",
    "paragraphs": [
      "Neben der Speicherung auf unseren Servern legt die App nur wenige Daten lokal auf deinem Gerät ab: deine Anmelde-Sitzung (damit du nicht bei jedem Start neu einloggen musst) sowie Merker dafür, ob du die Einführung gesehen hast und ob nach einer Bewertung gefragt wurde. Die Sprache übernimmt die App von deinem Gerät. Wenn du deine Daten exportierst, liegt die Datei kurzzeitig im Zwischenspeicher der App. Mit der Deinstallation werden die lokalen Daten entfernt.",
      "Die automatische Android-Datensicherung ist für EatSafety bewusst deaktiviert (\"allowBackup: false\"), damit deine Gesundheitsdaten nicht ungefragt in eine Cloud- Sicherung gelangen."
    ]
  },
  {
    "heading": "7. WIE LANGE WIR DEINE DATEN SPEICHERN",
    "list": [
      "Konto- und Gesundheitsdaten: solange dein Konto besteht. Du kannst dein Konto jederzeit in den Einstellungen unwiderruflich löschen — dabei werden alle personenbezogenen Daten einschließlich der Gesundheitsdaten gelöscht.",
      "Server-Protokolle: kurzfristige automatische Löschung durch unseren Hosting-Anbieter.",
      "Meldungen von Rezepten: bis zum Abschluss der Prüfung, längstens jedoch so lange, wie es zur Nachvollziehbarkeit der Inhaltsmoderation erforderlich ist.",
      "Anonymisierte Rezeptdaten ohne Personenbezug (Rezepttexte, Zutatenlisten, generierte Bilder) können über die Löschung deines Kontos hinaus im Rezept-Pool verbleiben; sie lassen keinen Rückschluss auf dich zu."
    ]
  },
  {
    "heading": "8. DEINE RECHTE",
    "paragraphs": [
      "Du hast jederzeit das Recht auf:"
    ],
    "list": [
      "Auskunft über die zu dir gespeicherten Daten (Art. 15 DSGVO)",
      "Berichtigung unrichtiger Daten (Art. 16 DSGVO) — direkt in der App unter „Blacklist\" und „Einstellungen\" möglich",
      "Löschung deiner Daten (Art. 17 DSGVO) — über „Einstellungen → Konto löschen\"",
      "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
      "Datenübertragbarkeit (Art. 20 DSGVO) — über „Einstellungen → Meine Daten exportieren\" als maschinenlesbare JSON-Datei",
      "Widerspruch gegen Verarbeitungen, die wir auf ein berechtigtes Interesse stützen (Art. 21 DSGVO)",
      "Widerruf deiner Einwilligung zur Verarbeitung von Gesundheitsdaten mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO). Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt. Da die Allergie-Erkennung die Kernfunktion der App ist, führt ein Widerruf zur Löschung deines Kontos; du wirst dabei durch den Lösch-Dialog geführt."
    ]
  },
  {
    "heading": "9. BESCHWERDERECHT",
    "paragraphs": [
      "Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren — bei der Behörde deines gewöhnlichen Aufenthaltsorts oder bei der für uns zuständigen Behörde:"
    ],
    "list": [
      "Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg",
      "Lautenschlagerstraße 20, 70173 Stuttgart",
      "https://www.baden-wuerttemberg.datenschutz.de"
    ]
  },
  {
    "heading": "10. DATENSICHERHEIT",
    "list": [
      "Alle Übertragungen erfolgen ausschließlich verschlüsselt (TLS).",
      "Die Daten werden auf Servern in der EU verschlüsselt gespeichert (AES-256 durch die Infrastruktur unseres Hosting-Anbieters).",
      "Der Zugriff ist auf Datenbankebene durch Row-Level-Security technisch so beschränkt, dass jedes Konto ausschließlich die eigenen Daten lesen und schreiben kann.",
      "Passwörter werden nur als kryptografischer Hash gespeichert.",
      "Serverseitige Funktionen mit erweiterten Rechten sind gegen Aufrufe von außen gesperrt."
    ]
  },
  {
    "heading": "11. MINDERJÄHRIGE",
    "paragraphs": [
      "Die App richtet sich nicht an Kinder unter 16 Jahren. Nutzen Minderjährige die App, ist für die Verarbeitung von Gesundheitsdaten die Einwilligung der Sorgeberechtigten erforderlich."
    ]
  },
  {
    "heading": "12. ÄNDERUNGEN DIESER ERKLÄRUNG",
    "paragraphs": [
      "Wir passen diese Erklärung an, wenn sich die Verarbeitung ändert. Die jeweils gültige Fassung ist in der App unter „Einstellungen → Datenschutzerklärung\" abrufbar. Bei wesentlichen Änderungen an der Verarbeitung von Gesundheitsdaten holen wir deine Einwilligung erneut ein."
    ]
  },
  {
    "heading": "13. KONTAKT",
    "paragraphs": [
      "Bei Fragen zum Datenschutz und zur Ausübung deiner Rechte erreichst du uns unter: info@simplynext.de · 0174 3389049"
    ]
  }
];

export const eatsafetyAgb: LegalSection[] = [
  {
    "heading": "§ 1 Anbieter und Geltungsbereich",
    "paragraphs": [
      "Anbieter der App EatSafety ist:"
    ],
    "list": [
      "SimplyNext",
      "Vollständige Anbieterangaben: siehe Impressum (https://www.simplynext.de/de/apps/eatsafety/impressum)"
    ]
  },
  {
    "list": [
      "Telefon: 0174 3389049",
      "E-Mail: info@simplynext.de",
      "Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE463824630",
      "Berufsbezeichnung: App-Entwickler (verliehen in Deutschland)"
    ],
    "afterList": [
      "(1) Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der mobilen Anwendung „EatSafety\" (Paketname de.simplynext.eatsafety, nachfolgend „App\") in allen Funktionsumfängen — sowohl für die kostenlose Nutzung als auch für kostenpflichtige Abonnements.",
      "(2) Vertragspartner für die Nutzung der App ist der oben genannte Anbieter. Der Vertrag über den Bezug der App selbst kommt mit dem jeweiligen App-Store-Betreiber (Google LLC) zustande; deren Bedingungen gelten insoweit ergänzend und vorrangig für den Bezugs- und Zahlungsvorgang.",
      "(3) Abweichende oder entgegenstehende Bedingungen des Nutzers werden nicht Vertragsbestandteil, es sei denn, der Anbieter stimmt ihrer Geltung ausdrücklich in Textform zu.",
      "(4) Die App richtet sich an Verbraucher im Sinne des § 13 BGB und an Unternehmer im Sinne des § 14 BGB. Wo diese AGB zwischen beiden unterscheiden, ist dies ausdrücklich gekennzeichnet."
    ]
  },
  {
    "heading": "§ 2 Leistungsbeschreibung",
    "paragraphs": [
      "(1) EatSafety unterstützt Nutzer mit Lebensmittelallergien und -unverträglichkeiten dabei, für sie ungeeignete Zutaten zu erkennen und passende Rezepte zu finden. Der Funktionsumfang umfasst insbesondere:"
    ],
    "list": [
      "Hinterlegen persönlicher Unverträglichkeiten und individueller Zutaten („Blacklist\")",
      "Prüfung von Produkten per Barcode-Scan oder Foto der Zutatenliste",
      "KI-gestützte Erstellung und Anpassung von Rezepten und Wochenplänen",
      "Einkaufsliste, Favoriten, Rezepte aus Restbeständen, Rezept-Transformer"
    ],
    "afterList": [
      "(2) Ein Teil der Funktionen steht kostenlos zur Verfügung. Weitere Funktionen sind kostenpflichtigen Abonnements vorbehalten („Premium\"). Welche Funktionen jeweils Premium vorbehalten sind, wird in der App vor Abschluss eines Abonnements angezeigt.",
      "(3) Der Anbieter schuldet die Bereitstellung der App in ihrem jeweils aktuellen Funktionsumfang. Ein Anspruch auf Bereitstellung bestimmter einzelner Funktionen oder auf einen bestimmten Umfang der KI-Ausgaben besteht nicht, soweit § 12 nichts anderes bestimmt."
    ]
  },
  {
    "heading": "§ 3 Wichtiger Hinweis: kein Medizinprodukt",
    "paragraphs": [
      "(1) EatSafety ist kein Medizinprodukt im Sinne der Verordnung (EU) 2017/745 und dient nicht der Diagnose, Behandlung, Heilung, Linderung oder Vorbeugung von Krankheiten.",
      "(2) Die App ersetzt keine ärztliche oder allergologische Beratung. Bei gesundheitlichen Fragen, insbesondere bei Verdacht auf eine Nahrungsmittelallergie, sowie in Notfällen ist stets ärztlicher Rat einzuholen bzw. der Rettungsdienst zu verständigen.",
      "(3) Die Hinweise der App zu Zutaten, Produkten und Rezepten beruhen auf den vom Nutzer selbst hinterlegten Angaben, auf öffentlich zugänglichen Produktdatenbanken und auf automatisierter Auswertung durch KI-Systeme. Sie sind Hilfestellungen, keine verbindlichen Sicherheitszusagen. Der Nutzer bleibt verpflichtet, vor dem Verzehr die Angaben des Herstellers auf der Verpackung selbst zu prüfen.",
      "(4) Die App ist nach dem Grundsatz „im Zweifel warnen\" ausgelegt: Kann ein Rezept oder Produkt nicht sicher als unbedenklich eingestuft werden, wird es als unsicher gekennzeichnet. Auch daraus folgt keine Zusicherung, dass als sicher gekennzeichnete Inhalte im Einzelfall tatsächlich unbedenklich sind."
    ]
  },
  {
    "heading": "§ 4 Registrierung, Nutzerkonto und Mindestalter",
    "paragraphs": [
      "(1) Die Nutzung setzt die Einrichtung eines Nutzerkontos voraus. Die Registrierung ist per E-Mail-Adresse und Passwort oder über „Mit Google anmelden“ möglich. Bei der Anmeldung über Google gelten für die Authentifizierung zusätzlich die Bedingungen von Google.",
      "(2) Der Nutzer ist verpflichtet, bei der Registrierung zutreffende Angaben zu machen und seine Zugangsdaten geheim zu halten. Er hat den Anbieter unverzüglich zu informieren, wenn Anhaltspunkte für eine missbräuchliche Nutzung seines Kontos bestehen.",
      "(3) Die App richtet sich nicht an Kinder unter 16 Jahren. Nutzer unter 18 Jahren dürfen die App nur mit Einwilligung der Sorgeberechtigten nutzen; für die Verarbeitung von Gesundheitsdaten Minderjähriger ist die Einwilligung der Sorgeberechtigten erforderlich.",
      "(4) Je Person ist grundsätzlich ein Nutzerkonto zulässig. Die Weitergabe des Kontos an Dritte ist nicht gestattet."
    ]
  },
  {
    "heading": "§ 5 Abonnements, Testphase und Laufzeit",
    "paragraphs": [
      "(1) Premium-Funktionen werden als Abonnement mit monatlicher oder jährlicher Laufzeit angeboten. Die jeweils gültigen Preise werden vor Abschluss in der App und im App-Store angezeigt. Alle Preise verstehen sich als Endpreise einschließlich der gesetzlichen Umsatzsteuer.",
      "(2) Der Anbieter kann eine kostenlose Testphase von 14 Tagen gewähren. Wird das Abonnement nicht spätestens 24 Stunden vor Ablauf der Testphase über den App-Store gekündigt, geht es automatisch in ein kostenpflichtiges Abonnement über. Ein Anspruch auf eine Testphase besteht nicht; sie kann insbesondere entfallen, wenn der Nutzer bereits zuvor eine Testphase in Anspruch genommen hat.",
      "(3) Das Abonnement verlängert sich automatisch um die jeweils gewählte Laufzeit, sofern es nicht spätestens 24 Stunden vor Ende des laufenden Abrechnungszeitraums gekündigt wird.",
      "(4) Die Kündigung erfolgt ausschließlich über die Abo-Verwaltung des jeweiligen App-Stores (Google Play), nicht über den Anbieter. Die App enthält unter „Einstellungen → Abo verwalten\" einen direkten Link dorthin. Nach einer Kündigung bleiben die Premium-Funktionen bis zum Ende des bereits bezahlten Zeitraums nutzbar.",
      "(5) Eine Erstattung bereits gezahlter Entgelte für laufende Abrechnungszeiträume erfolgt nicht, soweit nicht zwingendes Recht oder die Erstattungsrichtlinien des jeweiligen App-Stores etwas anderes vorsehen."
    ]
  },
  {
    "heading": "§ 6 Zahlungsabwicklung",
    "paragraphs": [
      "(1) Die Zahlungsabwicklung erfolgt ausschließlich über den jeweiligen App-Store (Google Play Billing). Der Anbieter erhält, sieht und speichert keine Zahlungsdaten — insbesondere keine Kreditkartennummern, Bankverbindungen oder Rechnungsadressen.",
      "(2) Zur Verwaltung des Abo-Status setzt der Anbieter den Dienstleister RevenueCat Inc. ein. Übermittelt werden dorthin lediglich eine pseudonyme Nutzerkennung, der Kauf- und Abo-Status sowie technische Kaufbelege. Einzelheiten regelt die Datenschutzerklärung (https://www.simplynext.de/de/apps/eatsafety/datenschutz).",
      "(3) Rechnungen, Zahlungsbelege und Erstattungsanfragen sind an den jeweiligen App-Store-Betreiber zu richten."
    ]
  },
  {
    "heading": "§ 7 Widerrufsrecht für Verbraucher",
    "paragraphs": [
      "Widerrufsbelehrung",
      "Verbraucher haben grundsätzlich das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.",
      "Um das Widerrufsrecht auszuüben, muss der Verbraucher den Anbieter (SimplyNext, Nuri Toker, Mechenseerstr. 12, 88316 Isny im Allgäu, E-Mail: info@simplynext.de, Telefon: 0174 3389049) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über den Entschluss informieren, diesen Vertrag zu widerrufen. Zur Wahrung der Widerrufsfrist reicht es aus, dass die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist abgesendet wird.",
      "Erlöschen des Widerrufsrechts",
      "Bei Verträgen über die Bereitstellung digitaler Inhalte, die nicht auf einem körperlichen Datenträger geliefert werden, erlischt das Widerrufsrecht gemäß § 356 Abs. 5 BGB, wenn der Anbieter mit der Vertragserfüllung begonnen hat, nachdem der Verbraucher"
    ],
    "list": [
      "ausdrücklich zugestimmt hat, dass der Anbieter mit der Vertragserfüllung vor Ablauf der Widerrufsfrist beginnt, und",
      "seine Kenntnis davon bestätigt hat, dass er durch seine Zustimmung mit Beginn der Vertragserfüllung sein Widerrufsrecht verliert."
    ],
    "ordered": true,
    "afterList": [
      "Mit der sofortigen Freischaltung der Premium-Funktionen nach Abschluss des Abonnements gibt der Nutzer diese Zustimmung ab.",
      "Hinweis: Wurde der Kauf über einen App-Store abgewickelt, richten sich Widerruf und Erstattung zusätzlich nach den Bedingungen und Erstattungsrichtlinien des jeweiligen Store-Betreibers. Ein Widerruf ist dort in der Regel unmittelbar möglich."
    ]
  },
  {
    "heading": "§ 8 KI-generierte Inhalte",
    "paragraphs": [
      "(1) Rezepte, Wochenpläne, Zutaten-Klassifikationen, Übersetzungen und Rezeptbilder werden ganz oder teilweise automatisiert durch KI-Systeme erzeugt. KI-Systeme können fehlerhafte, unvollständige oder unpassende Ergebnisse liefern. Rezeptbilder sind KI-generiert und können vom echten Gericht abweichen.",
      "(2) Der Anbieter übernimmt keine Gewähr für die inhaltliche Richtigkeit, Vollständigkeit oder Eignung KI-generierter Inhalte. Insbesondere ersetzt eine KI-gestützte Allergen-Einschätzung nicht die eigene Prüfung der Herstellerangaben (§ 3 Abs. 3).",
      "(3) Nutzer können fehlerhafte oder unangemessene KI-Inhalte über die in der App integrierte Melde-Funktion beanstanden. Gemeldete Rezepte werden unverzüglich automatisch aus dem Rezept-Pool ausgeschlossen und geprüft.",
      "(4) An KI-generierten Inhalten werden dem Nutzer für die Dauer der Vertragsbeziehung einfache, nicht übertragbare Nutzungsrechte zum privaten Gebrauch eingeräumt. Eine gewerbliche Verwertung, Weiterveröffentlichung oder systematische Auswertung (einschließlich automatisierten Auslesens) ist nicht gestattet."
    ]
  },
  {
    "heading": "§ 9 Pflichten des Nutzers",
    "paragraphs": [
      "(1) Der Nutzer verpflichtet sich, die App nicht missbräuchlich zu nutzen. Untersagt sind insbesondere:"
    ],
    "list": [
      "das automatisierte Auslesen, Vervielfältigen oder Weiterverwenden von Inhalten (Scraping, Crawling), soweit nicht ausdrücklich gestattet",
      "Eingriffe in die technische Funktionsweise, Umgehung von Zugangsbeschränkungen oder von Beschränkungen des kostenlosen Funktionsumfangs",
      "die Eingabe rechtswidriger, beleidigender oder rechtsverletzender Inhalte, auch in Freitextfeldern und Melde-Kommentaren",
      "jede Nutzung, die die Verfügbarkeit oder Sicherheit der App für andere Nutzer beeinträchtigt"
    ],
    "afterList": [
      "(2) Der Nutzer ist selbst dafür verantwortlich, seine hinterlegten Unverträglichkeiten vollständig und aktuell zu halten. Unvollständige Angaben führen zu unvollständigen Warnhinweisen.",
      "(3) Bei erheblichen oder wiederholten Verstößen kann der Anbieter den Zugang zeitweise sperren oder das Nutzerkonto nach vorheriger Abmahnung kündigen. Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt."
    ]
  },
  {
    "heading": "§ 10 Gewährleistung und Haftung",
    "paragraphs": [
      "(1) Es gelten die gesetzlichen Gewährleistungsregelungen, für Verbraucher einschließlich der Vorschriften über digitale Produkte (§§ 327 ff. BGB).",
      "(2) Der Anbieter haftet unbeschränkt"
    ],
    "list": [
      "bei Vorsatz und grober Fahrlässigkeit,",
      "bei der Verletzung von Leben, Körper oder Gesundheit,",
      "bei arglistigem Verschweigen eines Mangels sowie im Umfang einer übernommenen Garantie,",
      "nach den Vorschriften des Produkthaftungsgesetzes."
    ],
    "afterList": [
      "(3) Bei der leicht fahrlässigen Verletzung einer wesentlichen Vertragspflicht (Kardinalpflicht) — also einer Pflicht, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung der Nutzer regelmäßig vertrauen darf — ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.",
      "(4) Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.",
      "(5) Die Haftungsbeschränkungen nach Absatz 3 und 4 gelten auch für die persönliche Haftung von Erfüllungs- und Verrichtungsgehilfen des Anbieters.",
      "(6) Der Anbieter schuldet keine ununterbrochene Verfügbarkeit der App. Wartungs- und Störungszeiten sowie Ausfälle von Diensten Dritter (App-Stores, Cloud-Anbieter, KI-Dienste, Produktdatenbanken) begründen keinen Anspruch auf Minderung, soweit sie nicht vom Anbieter zu vertreten sind und einen unerheblichen Zeitraum nicht überschreiten."
    ]
  },
  {
    "heading": "§ 11 Vertragslaufzeit und Kontolöschung",
    "paragraphs": [
      "(1) Der Nutzungsvertrag über das kostenlose Konto wird auf unbestimmte Zeit geschlossen und kann von beiden Seiten jederzeit ohne Einhaltung einer Frist gekündigt werden.",
      "(2) Der Nutzer kann sein Konto jederzeit selbst und ohne Angabe von Gründen über „Einstellungen → Konto löschen\" endgültig löschen. Mit der Löschung werden alle personenbezogenen Daten einschließlich der Gesundheitsdaten entfernt. Ein laufendes Abonnement wird dadurch nicht automatisch beendet — es muss zusätzlich über den App-Store gekündigt werden (§ 5 Abs. 4)."
    ]
  },
  {
    "heading": "§ 12 Änderungen der App und dieser AGB",
    "paragraphs": [
      "(1) Der Anbieter darf die App weiterentwickeln und anpassen, soweit dies zur Aufrechterhaltung der Vertragsmäßigkeit erforderlich ist oder aus einem triftigen Grund erfolgt (§ 327r BGB). Führt eine Änderung zu einer mehr als nur unerheblichen Beeinträchtigung der Zugriffsmöglichkeit oder Nutzbarkeit, wird der Nutzer hierüber angemessen vorab informiert und kann den Vertrag innerhalb von 30 Tagen kostenfrei kündigen.",
      "(2) Änderungen dieser AGB werden dem Nutzer mindestens sechs Wochen vor ihrem Wirksamwerden in Textform mitgeteilt. Widerspricht der Nutzer nicht vor dem vorgeschlagenen Wirksamwerden, gilt die Änderung als angenommen; hierauf wird in der Mitteilung gesondert hingewiesen. Widerspricht der Nutzer, kann jede Seite den Vertrag zum vorgesehenen Änderungszeitpunkt kündigen.",
      "(3) Änderungen, die die Hauptleistungspflichten oder das Verhältnis von Leistung und Gegenleistung betreffen, bedürfen der ausdrücklichen Zustimmung des Nutzers."
    ]
  },
  {
    "heading": "§ 13 Datenschutz",
    "paragraphs": [
      "Die Verarbeitung personenbezogener Daten — insbesondere von Gesundheitsdaten nach Art. 9 DSGVO — ist ausschließlich in der Datenschutzerklärung (https://www.simplynext.de/de/apps/eatsafety/datenschutz) geregelt. Sie ist zusätzlich jederzeit in der App unter „Einstellungen → Datenschutzerklärung\" abrufbar."
    ]
  },
  {
    "heading": "§ 14 Streitbeilegung",
    "paragraphs": [
      "Der Anbieter ist nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle im Sinne des Verbraucherstreitbeilegungsgesetzes (VSBG) teilzunehmen."
    ]
  },
  {
    "heading": "§ 15 Schlussbestimmungen",
    "paragraphs": [
      "(1) Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur insoweit, als dadurch der Schutz nicht entzogen wird, der durch zwingende Bestimmungen des Rechts des Staates gewährt wird, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat.",
      "(2) Ist der Nutzer Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen, ist ausschließlicher Gerichtsstand für alle Streitigkeiten aus diesem Vertragsverhältnis der Sitz des Anbieters.",
      "(3) Sollte eine Bestimmung dieser AGB unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt. Anstelle der unwirksamen Bestimmung gilt die gesetzliche Regelung.",
      "Kontakt: SimplyNext · info@simplynext.de · 0174 3389049"
    ]
  }
];
