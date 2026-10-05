import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/shared/config";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer-main">
      <div className="footer-intro">
        <Link className="footer-brand" href="/" aria-label={siteConfig.name}>
          <Image src="/img/all-images/Great%20Stone%20Photo/logo-footer.png" alt="" width={54} height={54} />
          <span><strong>{siteConfig.name}</strong><small>{siteConfig.description}</small></span>
        </Link>
        <p>Специализированная эксплуатирующая организация по обслуживанию всей инфраструктуры и иных объектов Китайско-Белорусского индустриального парка «Великий камень».</p>
        <div className="footer-address"><strong>Адрес</strong><p>222210, Беларусь, Минская область,<br />Смолевичский р-н, Китайско-Белорусский<br />индустриальный парк «Великий камень»,<br />пр-т Пекинский, 18</p><Link className="footer-map-link" href="/contacts#map-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>Показать на карте</Link></div>
      </div>
      <nav className="footer-column" aria-label="Разделы сайта">
        <h2>Разделы</h2>
        <Link href="/">Главная</Link>
        <Link href="/services">Услуги</Link>
        <Link href="/price">Прейскурант</Link>
        <Link href="/conference">Конференц-зал</Link>
        <Link href="/clients">Наши клиенты</Link>
        <Link href="/support">Техподдержка</Link>
        <Link href="/contacts">Контакты</Link>
      </nav>
      <div className="footer-column">
        <h2>Контакты</h2>
        <a className="footer-phone" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
        <a className="footer-phone" href="tel:+375445818789">+375 44 581-87-89</a>
        <a className="footer-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <Link className="footer-requisites-link" href="/contacts#requisites">Все реквизиты →</Link>
      </div>
      <div className="footer-column">
        <h2>Мы в соцсетях</h2>
        <a className="social-btn" href="https://instagram.com/greatproperty_industrialpark" target="_blank" rel="noreferrer">
          <Image src="/img/all-images/Great%20Stone%20Photo/instagram.png" alt="" width={32} height={32} />
          <span><strong>Instagram</strong><small>@greatproperty_industrialpark</small></span>
        </a>
        <a className="footer-parent-link" href="https://industrialpark.by/" target="_blank" rel="noopener noreferrer">
          <Image src="/img/all-images/Great%20Stone%20Photo/parent-logo.png" alt="Логотип индустриального парка «Великий камень»" width={58} height={88} />
          <span className="footer-parent-copy"><strong>Головная компания</strong><small>Китайско-Белорусский индустриальный парк «Великий камень»</small><small>industrialpark.by</small></span>
        </a>
      </div>
    </div>
    <div className="footer-bottom"><span>© 2026 Унитарное предприятие «Компания по управлению недвижимостью индустриального парка». Все права защищены.</span><span>УНП 691700375</span></div>
  </footer>;
}
