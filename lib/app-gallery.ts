/* Ausgewählte Bildschirme je App für „Einblicke“. */
export type Stop = {
  /** Index in app.shots (0 = Startbild in der Sprache der Seite) */
  shot: number;
  de: [title: string, text: string];
  en: [title: string, text: string];
};

export const gallery: Record<string, Stop[]> = {
  eatsafety: [
    { shot: 0, de: ["Alles auf einen Blick", "Wochenplan, Scanner und Einkaufsliste starten auf der ersten Seite."], en: ["Everything at a glance", "Meal plan, scanner and shopping list start on the first screen."] },
    { shot: 2, de: ["Lebensmittel-Check", "Barcode scannen und sehen, ob ein ausgeschlossenes Allergen drin ist."], en: ["Food check", "Scan a barcode and see whether an excluded allergen is in it."] },
    { shot: 1, de: ["Deine Blacklist", "Für jedes Allergen legst du fest, wie streng es ausgeschlossen wird."], en: ["Your blacklist", "Set for each allergen how strictly it is excluded."] },
    { shot: 3, de: ["Was habe ich noch da?", "Zutaten eintragen und passende Rezepte bekommen."], en: ["What is left?", "Enter your ingredients and get matching recipes."] },
    { shot: 4, de: ["Rezept-Transformer", "Ein Rezept wird an deine Blacklist angepasst."], en: ["Recipe transformer", "A recipe is adapted to your blacklist."] },
    { shot: 8, de: ["Einkaufsliste", "Die Zutaten zum Abhaken, nach Bereichen sortiert."], en: ["Shopping list", "Ingredients to tick off, sorted by section."] },
  ],
  wefixit: [
    { shot: 0, de: ["Mein Fahrzeug", "Sieh auf einen Blick, wann die nächste Wartung und die HU/AU anstehen."], en: ["My vehicle", "See when your next service and vehicle inspection are due."] },
    { shot: 1, de: ["Zeitplan", "Anstehende Wartungen und Pflegetipps auf einen Blick."], en: ["Timeline", "See upcoming service dates and car care tips."] },
    { shot: 2, de: ["Fehlercodes", "Ausgelesene Fehlercodes mit einer kurzen Erklärung ansehen."], en: ["Fault codes", "Review each fault code with a short explanation."] },
    { shot: 3, de: ["KI-Diagnose", "Einen Fehlercode für die KI-Analyse auswählen."], en: ["AI diagnostics", "Choose a fault code for AI analysis."] },
    { shot: 4, de: ["Live-Daten", "Motorlast und Kühlmitteltemperatur verfolgen. Hier siehst du simulierte Werte."], en: ["Live data", "Track engine load and coolant temperature. This demo shows simulated readings."] },
    { shot: 5, de: ["Chat", "Fragen zu Warnleuchten und Fehlercodes stellen."], en: ["Chat", "Ask about warning lights and fault codes."] },
    { shot: 6, de: ["Wartung", "Ölwechsel, Reifencheck und Hauptuntersuchung nach Fälligkeit sortiert."], en: ["Maintenance", "See oil changes, tyre checks and inspections in order of due date."] },
    { shot: 7, de: ["Erinnerungen", "Die nächste Wartung nach Datum oder Kilometerstand planen."], en: ["Reminders", "Schedule the next service by date or mileage."] },
    { shot: 8, de: ["Kosten", "Sechs Ausgaben für Tanken, Parken, Reifen und Ölwechsel im Verlauf."], en: ["Expenses", "Review six expenses for fuel, parking, tyres and an oil change."] },
    { shot: 9, de: ["Jahresverlauf", "Monatliche Ausgaben im Jahresverlauf vergleichen."], en: ["Trends", "Compare monthly spending across the year."] },
    { shot: 10, de: ["Jahresbilanz", "Gesamtkosten, Monatsdurchschnitt und Ausgaben pro Kategorie vergleichen."], en: ["Annual summary", "Compare total costs, monthly averages and spending by category."] },
  ],
  werkflow: [
    { shot: 0, de: ["Startseite", "Umsatz, offene Beträge und Rechnungen auf einen Blick."], en: ["Home", "Revenue, open amounts and invoices at a glance."] },
    { shot: 2, de: ["Einsprechen statt tippen", "Arbeit beschreiben, die KI erstellt den Kostenvoranschlag."], en: ["Speak instead of type", "Describe the job and the AI drafts the estimate."] },
    { shot: 7, de: ["Prüfen und anpassen", "Mengen und Preise änderst du vor dem Senden."], en: ["Check and adjust", "Change quantities and prices before sending."] },
    { shot: 3, de: ["Fertiges PDF", "Der Kostenvoranschlag mit Hinweis auf § 649 BGB."], en: ["Finished PDF", "The estimate including the note on section 649 BGB."] },
    { shot: 9, de: ["Unterschrift auf dem Handy", "Der Kunde nimmt das Angebot direkt auf dem Bildschirm an."], en: ["Signature on the phone", "The customer accepts the quote right on the screen."] },
    { shot: 11, de: ["Für den Steuerberater", "GoBD-Archiv und DATEV-Export."], en: ["For your tax adviser", "GoBD archive and DATEV export."] },
  ],
  furly: [
    { shot: 0, de: ["Heute","Cocos Spaziergang, Frühstück und nächsten Tierarzttermin im Blick behalten."], en: ["Today","Keep track of Coco’s walk, breakfast and next vet appointment."] },
    { shot: 1, de: ["Meine Tiere","Impfstatus, Gewicht und Erinnerungen für jedes Tier nachsehen."], en: ["My pets","Check vaccination status, weight and reminders for each pet."] },
    { shot: 2, de: ["Orte","Auf der Karte von Hamburg nach Tierärzten und Hundewiesen suchen."], en: ["Places","Find vets and dog parks on the map of Hamburg."] },
    { shot: 3, de: ["Meldungen","Vermisste und gefundene Tiere in der Umgebung anzeigen."], en: ["Alerts","See lost and found pets nearby."] },
    { shot: 4, de: ["Wissen","Training starten, den Giftcheck öffnen oder Furly Chat fragen."], en: ["Learn","Start training, open the toxicity checker or ask Furly Chat."] },
    { shot: 6, de: ["Ratgeber","Artikel zu Ernährung, Pflege und Verhalten entdecken und speichern."], en: ["Guides","Explore and save articles on nutrition, care and behaviour."] },
    { shot: 7, de: ["Rezepte","Rezepte für Hunde oder Katzen filtern und die Zubereitungszeit vergleichen."], en: ["Recipes","Filter recipes by dog or cat and compare preparation times."] },
    { shot: 8, de: ["Eigelb-Häppchen","Die Menge anpassen und Hinweise zur Zubereitung lesen."], en: ["Egg yolk bites","Adjust the number of treats and read the preparation tips."] },
    { shot: 5, de: ["Profil","Sprache, Darstellung und Benachrichtigungen anpassen."], en: ["Profile","Adjust language, appearance and notifications."] },
  ],
  shrinkit: [
    { shot: 0, de: ["Datei auswählen", "Fotos, Videos oder Audio, auch mehrere auf einmal."], en: ["Pick a file", "Photos, videos or audio, several at once."] },
    { shot: 1, de: ["Zielgröße wählen", "Du sagst, wie groß die Datei sein darf."], en: ["Choose a target size", "You decide how large the file may be."] },
    { shot: 4, de: ["Feineinstellungen", "Abtastrate und Kanäle selbst bestimmen."], en: ["Fine tuning", "Set sample rate and channels yourself."] },
    { shot: 5, de: ["Ergebnis", "Du siehst sofort, wie viel kleiner die Datei ist."], en: ["Result", "You see right away how much smaller the file is."] },
    { shot: 6, de: ["Chronologie", "Komprimierte Dateien, nach Art sortiert."], en: ["History", "Compressed files, sorted by type."] },
  ],
  fabula: [
    { shot: 0, de: ["Deine Geschichten", "Alle erstellten Titel an einem Ort."], en: ["Your stories", "Every title you created in one place."] },
    { shot: 1, de: ["Figur anlegen", "Name, Alter und Avatar."], en: ["Create a character", "Name, age and avatar."] },
    { shot: 3, de: ["Zehn Geschichtenwelten", "Abenteuer, Fantasie, Tiergeschichten und mehr."], en: ["Ten story worlds", "Adventure, fantasy, animal stories and more."] },
    { shot: 5, de: ["Hören und mitlesen", "Player mit Kapiteln und Text."], en: ["Listen and read along", "Player with chapters and text."] },
    { shot: 6, de: ["Die passende Stimme", "Vorlesestimmen mit Hörprobe."], en: ["The right voice", "Narration voices with a preview."] },
    { shot: 8, de: ["Eltern-PIN", "Der Erwachsenenbereich ist geschützt."], en: ["Parent PIN", "The area for adults is protected."] },
  ],
  nook: [
    { shot: 0, de: ["Deine Route", "Reisedauer und Interessen wählen, die KI plant."], en: ["Your route", "Pick duration and interests and the AI plans."] },
    { shot: 1, de: ["Besucherampel", "Die Karte zeigt, wo es gerade voll ist."], en: ["Crowd light", "The map shows where it is busy."] },
    { shot: 2, de: ["Audio-Guide", "Geschichten zum Ort, zum Anhören."], en: ["Audio guide", "Stories about the place, to listen to."] },
  ],
  "cocos-world": [
    { shot: 0, de: ["Los geht’s", "Türkisch, Spanisch oder Englisch wählen."], en: ["Let’s go", "Choose Turkish, Spanish or English."] },
    { shot: 1, de: ["Lernwelten", "Eine Weltkarte führt von Ort zu Ort."], en: ["Learning worlds", "A world map leads from place to place."] },
    { shot: 2, de: ["Spielend lernen", "Tiere finden und die Wörter hören."], en: ["Learn by playing", "Find animals and hear the words."] },
  ],
};
