"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type GalleryItem = { src: string; title: string; hint?: string };

export function LightboxGallery({ items, className = "", variant = "documents" }: { items: GalleryItem[]; className?: string; variant?: "documents" | "photos" }) {
  const [active, setActive] = useState<GalleryItem | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const movingRef = useRef(false);
  const loops = variant === "documents" && items.length > 1;
  const renderedItems = loops ? [...items, ...items, ...items] : items;

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || !loops) return;
    let settleTimer = 0;
    let restoreFrame = 0;
    let previousStep = 0;

    function stepSize() {
      return (gallery!.firstElementChild?.getBoundingClientRect().width || 0)
        + (Number.parseFloat(getComputedStyle(gallery!).columnGap) || 0);
    }

    function reposition(left: number) {
      const snap = gallery!.style.scrollSnapType;
      gallery!.style.scrollSnapType = "none";
      gallery!.scrollTo({ left, behavior: "instant" });
      window.cancelAnimationFrame(restoreFrame);
      restoreFrame = window.requestAnimationFrame(() => { gallery!.style.scrollSnapType = snap; });
    }

    function normalizePosition() {
      const segmentWidth = stepSize() * items.length;
      if (!segmentWidth) return;
      if (gallery!.scrollLeft < segmentWidth - 2) reposition(gallery!.scrollLeft + segmentWidth);
      else if (gallery!.scrollLeft >= segmentWidth * 2 - 2) reposition(gallery!.scrollLeft - segmentWidth);
      movingRef.current = false;
    }

    function onScroll() {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(normalizePosition, 150);
    }

    const observer = new ResizeObserver(() => {
      const step = stepSize();
      if (!step || Math.abs(step - previousStep) < 0.1) return;
      const index = previousStep ? Math.round(gallery.scrollLeft / previousStep) % items.length : 0;
      previousStep = step;
      reposition((items.length + index) * step);
      movingRef.current = false;
    });
    observer.observe(gallery);
    gallery.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      gallery.removeEventListener("scroll", onScroll);
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(restoreFrame);
      movingRef.current = false;
    };
  }, [loops, items.length]);

  useEffect(() => {
    if (!active) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [active]);

  function move(direction: number) {
    const gallery = galleryRef.current;
    if (!gallery || movingRef.current) return;
    const itemWidth = gallery.querySelector<HTMLElement>(":scope > *")?.getBoundingClientRect().width || 230;
    const gap = Number.parseFloat(getComputedStyle(gallery).columnGap) || 0;
    if (gallery.scrollWidth <= gallery.clientWidth) return;
    movingRef.current = loops;
    gallery.scrollBy({ left: direction * (itemWidth + gap), behavior: "smooth" });
  }

  return <>
    <div className="carousel-wrap">
      {variant === "documents" && <div className="car-nav">
        <button className="car-btn" type="button" aria-label="Прокрутить назад" onClick={() => move(-1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg></button>
        <button className="car-btn" type="button" aria-label="Прокрутить вперёд" onClick={() => move(1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>
      </div>}
      <div className={`${className} carousel`} ref={galleryRef}>{renderedItems.map((item, index) => {
        const duplicate = loops && (index < items.length || index >= items.length * 2);
        return <button className="gallery-tile" type="button" key={`${item.src}-${index}`} tabIndex={duplicate ? -1 : undefined} aria-hidden={duplicate ? true : undefined} aria-label={variant === "photos" ? item.title : undefined} onClick={() => setActive(item)}>
          <div className="gallery-image-frame"><Image src={item.src} alt={item.title} fill sizes={variant === "photos" ? "(max-width: 900px) 100vw, 33vw" : "(max-width: 620px) 60vw, 300px"} quality={65} loading="lazy" /></div>
          {variant === "documents" && <><span>{item.title}</span>{item.hint && <small>{item.hint}</small>}</>}
        </button>;
      })}</div>
    </div>
    {active && <div className="lightbox-react" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}><div className="lightbox-react-inner" onClick={(event) => event.stopPropagation()}><button type="button" onClick={() => setActive(null)} aria-label="Закрыть">×</button><img src={active.src} alt={active.title} /><strong>{active.title}</strong></div></div>}
  </>;
}
