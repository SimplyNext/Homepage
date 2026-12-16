/* Figur, Szene und Schriftfarbe je App (Startseite, Bühne, App-Seite). */
/** Bildbeschreibung je Sprache. */
type Alt = { de: string; en: string };

export type Scene = {
  figure: string;
  size: [number, number];
  /** Höhe der Figur im Hero (Anteil der Fensterhöhe, Desktop) */
  tall: number;
  alt: Alt;
  /** Zweite, kleinere Figur neben der ersten (Höhe als Anteil der ersten) */
  companion?: { figure: string; size: [number, number]; alt: Alt; scale: number };
  bg: string;
  /** Bewegte Fassung in public/videos/figuren; box = Lage relativ zum Standbild [x, y, Breite, Höhe] */
  motion?: { file: string; box: [number, number, number, number] };
  /** Eigene Schrift der App für den Namen (nur eine Stärke) */
  font?: string;
  /** Stärke dieser Schrift */
  weight?: number;
  /** Farbe des Schriftzugs; mehrere Werte = je Buchstabe (wie im Logo) */
  name: string[];
  /** Zweifarbig: ab diesem Buchstaben gilt die zweite Farbe */
  split?: number;
  /** Abdunklung hinter dem Schriftzug und beim Scrollen */
  tint: string;
  /** Farbfläche hinter der Figur (Start und Bühne) */
  panel: string;
};

const f = (n: string) => `/images/szenen/${n}.webp`;

export const scenes: Record<string, Scene> = {
  eatsafety: { figure: f("eatsafety2"), size: [417, 1111], tall: 64, alt: { de: "Frau mit Küchenschürze und Gemüsekorb", en: "Woman in a kitchen apron with a basket of vegetables" }, bg: f("bg_eatsafety"), name: ["#9DBFA4"], tint: "#122016", motion: { file: "eatsafety", box: [-0.0877, -0.0049, 1.1632, 1.0085] }, panel: "#9DBFA4" },
  wefixit: { figure: f("wefixit"), size: [427, 1213], tall: 66, alt: { de: "Mechaniker mit Schraubenschlüssel", en: "Mechanic with a wrench" }, bg: f("bg_wefixit"), name: ["#FFA722"], tint: "#1c1206", motion: { file: "wefixit", box: [-0.0392, -0.0049, 1.0566, 1.0085] }, panel: "#FFC05C" },
  nook: { font: "'App Quicksand', sans-serif", weight: 700, figure: f("nook"), size: [404, 1134], tall: 64, alt: { de: "Reisende mit Stadtplan", en: "Traveller with a city map" }, bg: f("bg_nook"), name: ["#A6D0B6", "#96D0F4", "#F4CB72", "#EFA07C"], tint: "#22140c", motion: { file: "nook", box: [-0.0171, -0.0061, 1.0338, 1.0098] }, panel: "#9CC4EA" },
  "cocos-world": { figure: f("cocos-world"), size: [369, 511], tall: 50, alt: { de: "CoCo, die Figur der App", en: "CoCo, the character of the app" }, bg: f("bg_cocos"), name: ["#FF9CC8"], tint: "#10240f", panel: "#A5D38F" },
  werkflow: { font: "'App Archivo', sans-serif", weight: 800, figure: f("jonas-d"), size: [460, 1230], tall: 66, alt: { de: "Jonas, Maler, mit Pinsel und Farbeimer", en: "Jonas, a painter, with brush and paint bucket" }, bg: f("bg_werkflow"), name: ["#8FB0FF", "#F4912F"], split: 4, tint: "#0b1b3a", motion: { file: "werkflow", box: [-0.0989, -0.0085, 1.1185, 1.0122] }, panel: "#A9B8FF" },
  shrinkit: { font: "'App Inter', sans-serif", weight: 800, figure: f("tim"), size: [414, 1225], tall: 66, alt: { de: "Tim mit Smartphone", en: "Tim with a smartphone" }, bg: f("bg_shrinkit"), name: ["#45E6DA"], tint: "#06262a", motion: { file: "shrinkit", box: [-0.0108, -0.0037, 1.0573, 1.0073] }, panel: "#8FD0D6" },
  fabula: { figure: f("fabula"), size: [439, 1235], tall: 66, alt: { de: "Vater mit leuchtendem Geschichtenbuch", en: "Father with a glowing storybook" }, bg: f("bg_fabula_kind"), name: ["#ACD28F"], font: "'App PatrickHand', cursive", weight: 400, tint: "#140c22", motion: { file: "fabula", box: [-0.0377, -0.0037, 1.0429, 1.0073] }, panel: "#86B55F" },
  furly: { font: "'App Sora', sans-serif", weight: 800, figure: f("lena"), size: [392, 1257], tall: 64, alt: { de: "Lena mit Smartphone", en: "Lena with a smartphone" }, companion: { figure: f("coco"), size: [564, 985], alt: { de: "Coco", en: "Coco, a miniature pinscher" }, scale: 0.34 }, bg: f("bg_furly"), name: ["#E3B23C"], tint: "#2a1a06", motion: { file: "furly", box: [-0.0209, -0.0037, 1.6854, 1.0085] }, panel: "#E3B23C" },
};
