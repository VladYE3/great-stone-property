import Link from "next/link";
import { getLatestNews } from "@/entities/news";
import { SiteFooter, RevealOnScroll } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { HomeSections, HeroSlider } from "@/widgets/home-sections";
import { LocalizedText } from "@/shared/i18n";

export default async function Home() {
  const news = await getLatestNews(3);

  return (
    <main className="legacy-home">
      <SiteHeader />
      <section className="hero" id="home">
        <HeroSlider />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge"><i />Китайско-Белорусский индустриальный парк «Великий камень»</div>
            <h1><LocalizedText id="heroTitleBefore" /><span className="accent"><LocalizedText id="heroTitleAccent" /></span><LocalizedText id="heroTitleAfter" /></h1>
            <p>Эксплуатация зданий и инженерных систем, клининг, благоустройство и сервисная поддержка резидентов парка — в едином контуре ответственности.</p>
            <div className="hero-actions">
              <Link className="button button-blue" href="/services">Наши услуги <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
              <a className="button button-light" href="https://help.greatproperty.by/">Оставить заявку</a>
            </div>
          </div>
        </div>
      </section>
      <RevealOnScroll><HomeSections news={news} /></RevealOnScroll>
      <SiteFooter />
    </main>
  );
}
