"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/shared/config";
import { LanguageSwitcher } from "@/features/language-switcher";
import { messages, type Locale } from "@/shared/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("ru");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onStorage = () => setLocale((window.localStorage.getItem("gp-locale") as Locale) || "ru");
    onStorage();
    window.addEventListener("storage", onStorage);
    window.addEventListener("gp-locale-change", onStorage);
    return () => { window.removeEventListener("storage", onStorage); window.removeEventListener("gp-locale-change", onStorage); };
  }, []);
  const text = messages[locale];
  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <Link className="brand" href="/#home" aria-label={siteConfig.name}>
        <Image className="brand-logo" src="/img/all-images/Great%20Stone%20Photo/logo.png" alt={siteConfig.name} width={42} height={42} />
        <span><strong>{siteConfig.name}</strong><small>{siteConfig.description}</small></span>
      </Link>
      <nav className={`nav-links${menuOpen ? " is-open" : ""}`} aria-label="Основная навигация">
        <Link href="/" className={pathname === "/" ? "active" : undefined} aria-current={pathname === "/" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.home}</Link>
        <Link href="/services" className={pathname === "/services" ? "active" : undefined} aria-current={pathname === "/services" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.services}</Link>
        <Link href="/price" className={pathname === "/price" ? "active" : undefined} aria-current={pathname === "/price" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.price}</Link>
        <Link href="/conference" className={pathname === "/conference" ? "active" : undefined} aria-current={pathname === "/conference" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.conference}</Link>
        <Link href="/clients" className={pathname === "/clients" ? "active" : undefined} aria-current={pathname === "/clients" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.clients}</Link>
        <Link href="/support" className={pathname === "/support" ? "active" : undefined} aria-current={pathname === "/support" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.support}</Link>
        <Link href="/contacts" className={pathname === "/contacts" ? "active" : undefined} aria-current={pathname === "/contacts" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{text.contacts}</Link>
      </nav>
      <div className="site-header-controls">
        <LanguageSwitcher />
        <div className="header-phones">
          <a className="header-phone" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
          <a className="header-phone" href="tel:+375445818789">+375 44 581-87-89</a>
        </div>
        <a className="button button-blue" href="https://help.greatproperty.by/">{text.request}</a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
