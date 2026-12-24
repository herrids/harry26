"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "@/lib/slides";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

export default function Home() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const photos = current.images ?? [{ src: current.image, alt: current.imageAlt }];

  const goTo = useCallback((index: number) => {
    setActive(Math.min(Math.max(index, 0), slides.length - 1));
  }, []);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const previous = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown"].includes(event.key)) {
        event.preventDefault();
        next();
      }
      if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        previous();
      }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(slides.length - 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, next, previous]);

  useEffect(() => {
    if (isPaused || active === slides.length - 1) return;
    const timer = window.setTimeout(next, 12000);
    return () => window.clearTimeout(timer);
  }, [active, isPaused, next]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStart.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 50) (distance < 0 ? next : previous)();
    touchStart.current = null;
  };

  return (
    <main
      className={`presentation presentation--${current.layout}`}
      style={{ "--accent": current.accent ?? "#d8ae6f" } as React.CSSProperties}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="ambient-image" key={`ambient-${current.id}`} style={{ backgroundImage: `url(${current.image})` }} />
      <div className="grain" />
      <div className="vignette" />

      <header className="topbar">
        <button className="brand" onClick={() => goTo(0)} aria-label="Zur ersten Folie">
          <span className="brand-mark">FH</span>
          <span>Jahresrückblick</span>
        </button>
        <div className="topbar-meta">
          <span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button className="pause-button" onClick={() => setIsPaused((paused) => !paused)} aria-label={isPaused ? "Automatische Wiedergabe starten" : "Automatische Wiedergabe pausieren"}>
            {isPaused ? "▶" : "Ⅱ"}
          </button>
        </div>
      </header>

      <section className="slide-stage" aria-live="polite">
        <div className="slide-copy" key={`copy-${current.id}`}>
          <p className="eyebrow"><span className="eyebrow-line" />{current.eyebrow}</p>
          <h1>{current.title.split("\n").map((line, index) => <span key={line}>{line}{index < current.title.split("\n").length - 1 && <br />}</span>)}</h1>
          {current.subtitle && <p className="subtitle">{current.subtitle}</p>}
          {current.copy && <p className="body-copy">{current.copy}</p>}
          {current.tag && <div className="slide-tag">{current.tag}</div>}
        </div>

        {current.layout === "gallery" ? (
          <div className="photo-grid" key={`photo-${current.id}`}>
            {photos.map((photo, index) => <div className={`gallery-photo gallery-photo--${index + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} /></div>)}
            <div className="photo-caption"><span>Momente, die bleiben</span><span>{current.year ?? `0${active + 1}`}</span></div>
          </div>
        ) : (
          <div className="photo-frame" key={`photo-${current.id}`}>
            <img src={current.image} alt={current.imageAlt} />
            <div className="photo-caption"><span>Momente, die bleiben</span><span>{current.year ?? `0${active + 1}`}</span></div>
          </div>
        )}
      </section>

      <footer className="controls">
        <button className="arrow-button" onClick={previous} disabled={active === 0} aria-label="Vorherige Folie"><Arrow direction="left" /></button>
        <div className="progress" aria-label="Foliennavigation">
          {slides.map((slide, index) => <button key={slide.id} className={`progress-dot ${index === active ? "is-active" : ""}`} onClick={() => goTo(index)} aria-label={`Folie ${index + 1}: ${slide.eyebrow}`} />)}
        </div>
        <button className="arrow-button" onClick={next} disabled={active === slides.length - 1} aria-label="Nächste Folie"><Arrow direction="right" /></button>
        <span className="hint">Mit Pfeiltasten navigieren</span>
      </footer>
    </main>
  );
}
