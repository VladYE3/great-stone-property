"use client";

import { useState } from "react";
import { locales, type Locale } from "@/shared/i18n";
import { useEffect, useRef } from "react";

export function LanguageSwitcher() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "ru";
    const saved = window.localStorage.getItem("gp-locale") as Locale | null;
    return saved && locales.some((item) => item.code === saved) ? saved : "ru";
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function changeLocale(next: Locale) {
    setLocale(next);
    setOpen(false);
    window.localStorage.setItem("gp-locale", next);
    window.dispatchEvent(new Event("gp-locale-change"));
  }

  const selected = locales.find((item) => item.code === locale) || locales[0];
  return <div className={`language-switcher${open ? " is-open" : ""}`} ref={rootRef}>
    <button className="language-trigger" type="button" aria-label={`Выбрать язык, выбран ${selected.label}`} aria-haspopup="menu" aria-controls="language-menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      <svg className="language-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.78l.73-1.97h3.58l.74 1.97H16l-3.43-8.67zm-.15 4.6-.24.63h2.51l-1.26-3.35zm-1.1-5.09.1-.19h-3.2V2h-1.5v2.65H.55V6h3.77A11 11 0 0 1 0 10.43c.33.28.81.8 1.05 1.16 1.5-.91 2.85-2.36 3.88-4.02v5.1h1.49V7.52q.6.95 1.33 1.8l.57-1.43a12 12 0 0 1-1.34-1.9h2.09z" /></svg>
      <span className="language-label">{selected.label}</span>
      <span className="language-short" aria-hidden="true">{{ ru: "RU", be: "BE", en: "EN", zh: "中文" }[locale]}</span>
      <svg className="language-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    {open && <div className="language-menu" id="language-menu" role="menu" aria-label="Язык">
      {locales.map((item) => <button className={`language-option${item.code === locale ? " active" : ""}`} key={item.code} type="button" role="menuitemradio" aria-checked={item.code === locale} onClick={() => changeLocale(item.code)}>
        <svg className="language-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
        <span>{item.label}</span>
      </button>)}
    </div>}
  </div>;
}
