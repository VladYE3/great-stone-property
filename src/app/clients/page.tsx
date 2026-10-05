/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { LocalizedText } from "@/shared/i18n";
import { PageHero } from "@/shared/ui";

export const metadata: Metadata = { title: "Наши клиенты" };

const logoFiles = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "18.png", "17.jpg", "19.jpg"];
export default function ClientsPage() { return <main className="legacy-home clients-page"><SiteHeader /><PageHero title={<LocalizedText id="clientsTitle" />} description={<LocalizedText id="clientsLead" />} /><section className="section"><div className="container"><div className="clients-grid">{logoFiles.map((file) => <div className="client-logo" key={file}><img src={`/img/client-logos/${file}`} alt="Логотип клиента" loading="lazy" /></div>)}</div><p className="lead clients-note">От небольших стартапов до транснациональных корпораций — мы обеспечиваем каждому клиенту сервис, на который можно положиться. Благодарственные письма и отзывы наших партнёров представлены на главной странице.</p></div></section><section className="section home-cta-section"><div className="container"><div className="cta-band"><div><h2>Хотите стать нашим клиентом?</h2><p>Расскажите о вашей задаче — предложим формат обслуживания под ваш объект.</p></div><Link className="button button-blue" href="/contacts">Обсудить сотрудничество <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></div></div></section><SiteFooter /></main>; }
