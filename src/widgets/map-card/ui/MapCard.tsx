"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const mapUrl = "https://yandex.ru/map-widget/v1/?ll=27.9767718%2C53.9029048&z=16&l=map&pt=27.9767718%2C53.9029048%2Cpm2blm";

export function MapCard() {
  return <section className="map-card-react" id="map-card">
    <div className="map-card-head">
      <strong>Как нас найти</strong>
      <button className="button button-ghost button-sm" type="button" onClick={() => window.dispatchEvent(new Event("gp-map-open"))}>Открыть на весь экран</button>
    </div>
    <iframe title="Карта расположения парка Великий камень" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  </section>;
}

export function MapDialogHost() {
  const [expanded, setExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const open = () => setExpanded(true);
    window.addEventListener("gp-map-open", open);
    return () => window.removeEventListener("gp-map-open", open);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setExpanded(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [expanded]);

  return expanded && typeof document !== "undefined" ? createPortal(<div className="map-modal" role="presentation" onClick={() => setExpanded(false)}>
    <section className="map-modal-panel" role="dialog" aria-modal="true" aria-label="Карта расположения индустриального парка" onClick={(event) => event.stopPropagation()}>
      <div className="map-card-head"><strong>Китайско-Белорусский индустриальный парк «Великий камень»</strong><button ref={closeButtonRef} type="button" aria-label="Закрыть карту" onClick={() => setExpanded(false)}>×</button></div>
      <iframe title="Карта расположения индустриального парка Великий камень" src={mapUrl} referrerPolicy="no-referrer-when-downgrade" />
    </section>
  </div>, document.body) : null;
}

export function MapOpenButton({ className = "map-cta", icon = "arrow" }: { className?: string; icon?: "arrow" | "pin" }) {
  return <button className={className} type="button" onClick={() => window.dispatchEvent(new Event("gp-map-open"))}>{icon === "pin" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>}Показать на карте{icon === "arrow" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>}</button>;
}
