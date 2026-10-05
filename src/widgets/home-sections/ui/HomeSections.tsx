/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { services } from "@/entities/service";
import { NewsFeed, type NewsItem } from "@/entities/news";
import { LightboxGallery } from "@/features/lightbox";
import { LocalizedText } from "@/shared/i18n";
import { SiteIcon, type SiteIconName } from "@/shared/ui";

const principles = [
  ["Индивидуальный подход", "Ориентация на высокий уровень оптимизации процессов логистики услуг. Комплексный подход позволяет клиенту сосредоточиться на развитии бизнеса.", "principle-2.jpg"],
  ["Качество", "Услуги высокого качества за счёт постоянного самосовершенствования и нацеленности на результат. Благодарные клиенты — высшая оценка нашей работы.", "quality.jpg"],
  ["Надёжность", "Огромный опыт специалистов позволяет решать задачи любой сложности. Высокий профессионализм завоёвывает доверие клиентов.", "principle-3.jpg"],
  ["Профессионализм", "Квалификация и опыт специалистов позволяют оперативно и своевременно решать любые поставленные задачи.", "principle-4.jpg"],
];

const documents = [
  ["cert_62010.jpg", "Сертификат работ и услуг собственного производства"],
  ["cert_62020.jpg", "Сертификат работ и услуг собственного производства"],
  ["lic01_1.jpg", "Аттестат соответствия"],
  ["lic02_1.jpg", "Свидетельство о технической компетентности"],
  ["lic02_2.jpg", "Свидетельство о технической компетентности"],
  ["lic03.jpg", "Сертификат работ и услуг собственного производства"],
  ["lic04.jpg", "Сертификат работ и услуг собственного производства"],
  ["lic05.jpg", "Сертификат работ и услуг собственного производства"],
  ["lic06.jpg", "Сертификат работ и услуг собственного производства"],
  ["lic07_1.jpg", "Сертификат соответствия"],
  ["lic08_1.jpg", "Специальное разрешение / Лицензия"],
  ["lic09.jpg", "Специальное разрешение / Лицензия"],
].map(([image, title]) => ({ src: `/img/certificates-permits/${image}`, title, hint: "Открыть в полном размере" }));
const reviews = [
  ["qwert1.jpg", "РЦОП по велосипедному и ледовым видам спорта"],
  ["qwert2.jpg", "Белорусская федерация велосипедного спорта"],
  ["otzivi.jpg", "ГУ Администрация Китайско-Белорусского индустриального парка «Великий камень»"],
  ["otzivi2_1.jpg", "China Merchants-Xingcheng International Exhibition Center, LLC"],
  ["otzivi2_2.jpg", "China Merchants-Xingcheng International Exhibition Center, LLC"],
  ["otzivi3.jpg", "ГУ Администрация Китайско-Белорусского индустриального парка «Великий камень»"],
  ["otzivi4.jpg", "ГУ Администрация Китайско-Белорусского индустриального парка «Великий камень»"],
  ["otzivi5.jpg", "ГУ Администрация Китайско-Белорусского индустриального парка «Великий камень»"],
  ["otzivi6.jpg", "Смолевичский районный совет депутатов"],
  ["otzivi7.jpg", "ГУ Администрация Китайско-Белорусского индустриального парка «Великий камень»"],
  ["belarusbank.jpg", "ОАО «АСБ Беларусбанк»"],
  ["duisburger.jpg", "Duisburger Hafen"],
].map(([image, title]) => ({ src: `/img/client-reviews/${image}`, title }));
const clientLogos = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "18.png", "17.jpg", "19.jpg"];
const trustItems: [SiteIconName, string, string][] = [
  ["building", "Современная инфраструктура", "Единый сервисный контур для всех объектов парка"],
  ["shield-check", "Надёжное обслуживание", "Эксплуатация и аварийные бригады 24/7"],
  ["users", "Опытная команда", "Профессиональная экспертиза инженерных служб"],
  ["target", "Индивидуальный подход", "Решения с учётом особенностей каждого объекта"],
];
export function HomeSections({ news }: { news: NewsItem[] }) {
  return <>
    <section className="section trust-section scroll-reveal"><div className="container"><div className="trust">{trustItems.map(([icon, title, text]) => <article className="trust-item" key={title}><span className="trust-ico"><SiteIcon name={icon} size={28} /></span><span className="trust-copy"><strong>{title}</strong><span>{text}</span></span></article>)}</div></div></section>
    <section className="section alt scroll-reveal" id="services"><div className="container"><div className="section-head"><div><p className="kicker">НАШИ УСЛУГИ</p><h2><LocalizedText id="servicesTitle" /></h2><p className="lead">Чтобы заказать конкретную услугу, позвоните нам или оставьте заявку на сайте.</p></div><Link className="button button-ghost" href="/services">Все услуги <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></div><div className="svc-grid">{services.map((service) => <article className="svc-card" key={service.id}><span className="svc-ico"><img src={`/img/service-icons/${service.icon}`} alt="" loading="lazy" /></span><h3><LocalizedText id={service.id} /></h3><p>{service.short}</p><Link href={`/services#service-${service.id}`} scroll={false} className="svc-link">Подробнее <span aria-hidden="true">→</span></Link></article>)}</div></div></section>
    <section className="section about-section scroll-reveal">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img className="main-img" src="/img/all-images/Great%20Stone%20Photo/principle-1.jpg" alt="Инженер GREAT STONE PROPERTY за работой" loading="lazy" />
            <div className="about-badge"><strong className="num">24/7</strong><span className="lbl">диспетчерская и аварийные бригады</span></div>
          </div>
          <div>
            <p className="kicker">О КОМПАНИИ</p>
            <h2><LocalizedText id="companyTitle" /></h2>
            <p className="lead about-lead">Унитарное предприятие «Компания по управлению недвижимостью индустриального парка» — специализированная эксплуатирующая организация, обслуживающая инфраструктуру и объекты Китайско-Белорусского индустриального парка «Великий камень».</p>
            <ul className="about-list">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg><span>Единая служба эксплуатации инженерных сетей: электро- и теплоснабжение, вентиляция, сантехника</span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg><span>Клининг и содержание территорий собственной службой с специализированной техникой</span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg><span>Прозрачный прейскурант и индивидуальные условия для резидентов парка</span></li>
            </ul>
            <Link className="button button-dark" href="/contacts">Связаться с нами <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
          </div>
        </div>
      </div>
    </section>
    <section className="news-section scroll-reveal">
      <div className="section-head">
        <div><p className="kicker">НОВОСТИ КОМПАНИИ</p><h2>Важное для клиентов и партнёров</h2><p className="lead">Актуальные новости индустриального парка «Великий камень» — обновляются автоматически.</p></div>
        <Link className="button button-ghost" href="/news">Все новости <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
      </div>
      <NewsFeed items={news} />
    </section>
    <section className="section alt scroll-reveal"><div className="container"><div className="section-head"><div><p className="kicker">ПРИНЦИПЫ ДЕЯТЕЛЬНОСТИ</p><h2><LocalizedText id="principlesTitle" /></h2><p className="lead">Наша цель — предоставить клиентам лучший сервис. Мы гордимся, что в их успехе есть частица и нашего участия.</p></div></div><div className="principles">{principles.map(([title, text, image]) => <article className="principle" key={title}><img src={`/img/all-images/Great%20Stone%20Photo/${image}`} alt={title} loading="lazy" /><div><strong>{title}</strong><p>{text}</p></div></article>)}</div></div></section>
    <section className="section alt scroll-reveal"><div className="container"><div className="section-head"><div><p className="kicker">ДОКУМЕНТЫ КОМПАНИИ</p><h2>Разрешения и сертификаты</h2><p className="lead">Документы, подтверждающие право и компетенции в сфере эксплуатации объектов.</p></div></div><LightboxGallery items={documents} className="gallery-grid documents-gallery" /></div></section>
    <section className="section scroll-reveal"><div className="container"><div className="section-head"><div><p className="kicker">ОТЗЫВЫ КЛИЕНТОВ</p><h2>Благодарственные письма и отзывы</h2><p className="lead">Мы особенно признательны клиентам за обратную связь о нашей работе — это мотив развиваться дальше.</p></div></div><LightboxGallery items={reviews} className="gallery-grid reviews-gallery" /></div></section>
    <section className="section alt scroll-reveal"><div className="container"><div className="section-head"><div><p className="kicker">НАШИ КЛИЕНТЫ</p><h2>Партнёрство на долгий срок</h2><p className="lead">Среди наших клиентов — десятки компаний-резидентов и арендаторов индустриального парка: от небольших стартапов до транснациональных корпораций.</p></div><Link className="button button-ghost" href="/clients">Весь список <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></div><div className="marquee"><div className="marquee-track">{clientLogos.concat(clientLogos).map((file, index) => <div className="client-logo" key={`${file}-${index}`} aria-hidden={index >= clientLogos.length}><img src={`/img/client-logos/${file}`} alt={index < clientLogos.length ? "Логотип клиента" : ""} loading="lazy" /></div>)}</div></div></div></section>
    <section className="section home-cta-section scroll-reveal"><div className="container"><div className="cta-band"><div><h2>Нужна консультация или расчёт?</h2><p>Оставьте заявку — подготовим индивидуальное предложение и ответим на все вопросы.</p></div><a className="button button-blue" href="https://help.greatproperty.by/">Оставить заявку <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div></div></section>
  </>;
}
