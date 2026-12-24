# Ein Jahr in Bildern

Eine elegante, vollflächige Jahrespräsentation für den Familienabend — gebaut mit Next.js und bereit für Vercel.

## Lokal starten

```bash
npm install
npm run dev
```

Danach ist die Präsentation unter [http://localhost:3000](http://localhost:3000) erreichbar.

## Inhalte austauschen

Alle Folien liegen in [`lib/slides.ts`](./lib/slides.ts). Für jede Folie können geändert werden:

- `eyebrow`: Kapitel bzw. Zeitraum
- `title`: große Überschrift; `\n` erzeugt einen Zeilenumbruch
- `subtitle` und `copy`: ergänzender Text
- `image`: URL oder später ein lokaler Pfad wie `/images/januar.jpg`
- `images`: mehrere Bilder für die Collage des Slides; je nach Anzahl wird das Layout automatisch angepasst
- `layout`: `opening`, `feature`, `gallery` oder `closing`
- `accent`: Farbe des Kapitels

Für lokale Fotos einfach einen Ordner `public/images` anlegen und die Bilder mit `/images/dateiname.jpg` referenzieren.

## Navigation

- Pfeiltasten oder `PageUp` / `PageDown`
- Leertaste für die nächste Folie
- Home / End für Anfang und Ende
- Klick auf die Fortschrittsbalken
- Auf Mobilgeräten wischen

Die Präsentation wechselt nicht automatisch. Die Navigation erfolgt bewusst manuell per Pfeiltasten, Buttons oder Swipe.

## Vercel

Repository mit Vercel verbinden und als Framework **Next.js** erkennen lassen. Es sind keine Environment-Variablen erforderlich.
