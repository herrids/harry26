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

const local = (filename: string, alt: string) => ({ src: `/images/${filename}`, alt });

export const slides: Slide[] = [
  {
    id: "opening",
    eyebrow: "Familienchronik",
    title: "Ein Jahr,\ndas bleibt.",
    subtitle: "2026",
    copy: "Zwölf Monate voller kleiner Geschichten, großer Momente und all der Dinge, die dazwischen passiert sind.",
    image: "/images/start-01.jpeg",
    imageAlt: "Entspannter Moment in der Hängematte",
    images: [local("start-01.jpeg", "Entspannter Moment in der Hängematte")],
    year: "2026",
    layout: "opening",
    tag: "Heiligabend · 2026",
    accent: "#d8ae6f",
  },
  {
    id: "birthday",
    eyebrow: "Mai 2026",
    title: "Große Geburtstagsparty",
    subtitle: "120 gemeinsame Jahre.",
    image: "/images/party-01.jpeg",
    imageAlt: "Große Geburtstagsparty",
    images: [
      local("party-01.jpeg", "Große Geburtstagsparty"),
      local("party-02.jpeg", "Gemeinsamer Moment bei der Geburtstagsparty"),
      local("party-03.jpeg", "Familienmoment bei der Geburtstagsparty"),
      local("party-04.jpeg", "Gemeinsame Feier"),
    ],
    layout: "feature",
    tag: "Kapitel 01",
    accent: "#e4ad67",
  },
  {
    id: "aria",
    eyebrow: "Juni 2026",
    title: "Geburt\nvon Aria",
    subtitle: "Der wohl wichtigste Moment des Jahres.",
    image: "/images/aria-01.jpeg",
    imageAlt: "Aria als Baby",
    images: [
      local("aria-01.jpeg", "Aria als Baby"),
      local("aria-02.jpeg", "Aria mit ihrem Großvater"),
      local("aria-03.jpeg", "Aria mit ihrer Familie"),
      local("aria-04.jpeg", "Familienmoment mit Aria"),
      local("aria-05.jpeg", "Aria als Baby"),
      local("aria-06.jpeg", "Aria mit ihrem Großvater"),
    ],
    layout: "feature",
    tag: "Kapitel 02",
    accent: "#d6a5a9",
  },
  {
    id: "atlantic",
    eyebrow: "Juli 2026",
    title: "Urlaub an der\nAtlantikküste",
    subtitle: "Meer, Weite — und Waldbrände.",
    copy: "Urlaub an der Atlantikküste, während die Waldbrände leider ebenfalls Teil der Reise waren.",
    image: "/images/vacation-01.jpeg",
    imageAlt: "Urlaub an der Atlantikküste",
    images: [
      local("vacation-01.jpeg", "Urlaub am Campingplatz"),
      local("vacation-02.jpeg", "Unterwegs an der Atlantikküste"),
      local("vacation-03.jpeg", "Camping an der Atlantikküste"),
      local("vacation-04.jpeg", "Waldbrand an der Atlantikküste"),
      local("vacation-05.jpeg", "Liv am Strand"),
      local("vacation-06.jpeg", "Schmetterling im Urlaub"),
      local("vacation-07.jpeg", "Urlaub mit Liv"),
      local("vacation-08.jpeg", "Strandmoment mit Liv"),
    ],
    layout: "gallery",
    tag: "Kapitel 03",
    accent: "#e38d61",
  },
  {
    id: "shoulder",
    eyebrow: "August 2026",
    title: "OP an der\nSchulter",
    subtitle: "Eine geplante Schulter-OP.",
    image: "/images/shoulder-01.jpeg",
    imageAlt: "Schulter nach der Operation",
    images: [
      local("shoulder-01.jpeg", "Schulter nach der Operation"),
      local("shoulder-02.jpeg", "Röntgenbild der Schulterprothese"),
    ],
    layout: "feature",
    tag: "Kapitel 04",
    accent: "#9ba9b5",
  },
  {
    id: "wedding",
    eyebrow: "September 2026",
    title: "Hochzeit\nvon Paul & Eri",
    subtitle: "Ein Fest für zwei Menschen, die zusammengehören.",
    image: "/images/wedding-01.jpeg",
    imageAlt: "Paul und Eri bei ihrer Hochzeit",
    images: [
      local("wedding-01.jpeg", "Paul und Eri bei ihrer Hochzeit"),
      local("wedding-02.jpeg", "Hochzeitsgesellschaft"),
      local("wedding-03.jpeg", "Hochzeitsgesellschaft vor dem Gebäude"),
      local("wedding-04.jpeg", "Familienmoment bei der Hochzeit"),
      local("wedding-05.jpeg", "Tanz bei der Hochzeitsfeier"),
    ],
    layout: "feature",
    tag: "Kapitel 05",
    accent: "#d4a9a0",
  },
  {
    id: "practice-comeback",
    eyebrow: "November 2026",
    title: "Comeback\nin der Praxis",
    subtitle: "Zurück im Alltag — und wieder mittendrin.",
    image: "/images/practice-comeback-01.jpeg",
    imageAlt: "Zurück in der Praxis",
    images: [
      local("practice-comeback-01.jpeg", "Zurück in der Praxis"),
      local("practice-comeback-02.jpeg", "Comeback in der Praxis"),
    ],
    layout: "feature",
    tag: "Kapitel 06",
    accent: "#b59b78",
  },
  {
    id: "closing",
    eyebrow: "Closing Slide",
    title: "Der Fuhrpark\nwartet.",
    subtitle: "Und das nächste Kapitel kann beginnen.",
    image: "/images/fleet-01.jpeg",
    imageAlt: "Klassischer Porsche im Fuhrpark",
    images: [
      local("fleet-01.jpeg", "Klassischer Porsche im Fuhrpark"),
      local("fleet-02.jpeg", "Klassischer BMW im Fuhrpark"),
      local("fleet-03.jpeg", "Motorrad im Fuhrpark"),
    ],
    year: "2026",
    layout: "closing",
    tag: "Bis nächstes Jahr",
    accent: "#d8ae6f",
  },
];
