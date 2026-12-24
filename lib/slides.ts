export type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  copy?: string;
  image: string;
  imageAlt: string;
  images?: { src: string; alt: string }[];
  year?: string;
  layout: "opening" | "feature" | "gallery" | "closing";
  accent?: string;
  tag?: string;
};

// Diese Datei ist der einzige Ort, den du für neue Inhalte zwingend anfassen musst.
// Später können die Demo-Bilder einfach durch /images/...-Pfade ersetzt werden.
export const slides: Slide[] = [
  {
    id: "opening",
    eyebrow: "Familienchronik",
    title: "Ein Jahr,\ndas bleibt.",
    subtitle: "2026",
    copy: "Zwölf Monate voller kleiner Geschichten, großer Momente und all der Dinge, die dazwischen passiert sind.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Sonnenaufgang über einer Landschaft",
    year: "2026",
    layout: "opening",
    tag: "Heiligabend · 2026",
    accent: "#d8ae6f",
  },
  {
    id: "birthday",
    eyebrow: "Mai 2026",
    title: "Geburtstagsparty",
    subtitle: "Ein Abend mit den richtigen Menschen.",
    copy: "",
    image: "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Festlich beleuchtete Geburtstagsparty",
    layout: "feature",
    tag: "Kapitel 01",
    accent: "#e4ad67",
  },
  {
    id: "aria",
    eyebrow: "Juni 2026",
    title: "Geburt\nvon Aria",
    subtitle: "Der wohl wichtigste Moment des Jahres.",
    copy: "",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Helle, sanfte Blumen als Platzhalter",
    layout: "feature",
    tag: "Kapitel 02",
    accent: "#d6a5a9",
  },
  {
    id: "atlantic",
    eyebrow: "Juli 2026",
    title: "Urlaub an der\nAtlantikküste",
    subtitle: "Meer, Weite und ein paar Tage raus.",
    copy: "",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Türkisblaues Meer und Strand",
    layout: "gallery",
    tag: "Kapitel 03",
    accent: "#e38d61",
    images: [
      { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85", alt: "Türkisblaues Meer und Strand" },
      { src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85", alt: "Landschaft im warmen Abendlicht" },
      { src: "https://images.unsplash.com/photo-1476673160081-cf065607f449?auto=format&fit=crop&w=1200&q=85", alt: "Ruhige Bucht am Meer" },
    ],
  },
  {
    id: "shoulder",
    eyebrow: "August 2026",
    title: "OP an der\nSchulter",
    subtitle: "Nicht geplant, aber Teil der Geschichte.",
    copy: "",
    image: "https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Ruhige Berglandschaft als Platzhalter",
    layout: "feature",
    tag: "Kapitel 04",
    accent: "#9ba9b5",
  },
  {
    id: "wedding",
    eyebrow: "September 2026",
    title: "Hochzeit\nvon Paul & Eri",
    subtitle: "Ein Fest für zwei Menschen, die zusammengehören.",
    copy: "",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Hochzeitsdekoration als Platzhalter",
    layout: "feature",
    tag: "Kapitel 05",
    accent: "#d4a9a0",
  },
  {
    id: "practice-comeback",
    eyebrow: "November 2026",
    title: "Comeback\nin der Praxis",
    subtitle: "Zurück im Alltag — und wieder mittendrin.",
    copy: "",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Moderner Arbeitsplatz als Platzhalter",
    layout: "feature",
    tag: "Kapitel 06",
    accent: "#b59b78",
  },
  {
    id: "closing",
    eyebrow: "Closing Slide",
    title: "Der Fuhrpark\nwartet.",
    subtitle: "Und das nächste Kapitel kann beginnen.",
    copy: "",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Lichter einer Stadt bei Nacht",
    year: "2026",
    layout: "closing",
    tag: "Bis nächstes Jahr",
    accent: "#d8ae6f",
  },
];
