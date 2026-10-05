import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { SiteFooter, PageHero } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { LocalizedText } from "@/shared/i18n";
import { LightboxGallery } from "@/features/lightbox";

export const metadata: Metadata = { title: "Конференц-зал" };

const features = [
	["presentation", "Экран, проектор, звук и микрофоны для выступлений"],
	["interpretation", "Услуги переводчиков и оборудование для многоязычных мероприятий"],
	["catering", "Кофе-брейки и организация питания для участников"],
	["administration", "Помощь в подготовке и сопровождение мероприятия"],
	["parking", "Автостоянка для участников и организаторов"],
	["attendees", "Гибкая расстановка мест под формат встречи"],
];
const featureIcons = [
	<Fragment key="presentation"><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></Fragment>,
	<path key="interpretation" d="M3 11h18M3 11l3-7h12l3 7M5 11v9h14v-9M9 20v-5h6v5" />,
	<path key="catering" d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" />,
	<Fragment key="administration"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Fragment>,
	<Fragment key="parking"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 17V7h4a3 3 0 0 1 0 6H9" /></Fragment>,
	<path key="attendees" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
];
const gallery = [
	{ src: "/img/all-images/Great%20Stone%20Photo/conference-1.jpg", title: "Конференц-зал — общий вид" },
	{ src: "/img/all-images/Great%20Stone%20Photo/conference-2.jpg", title: "Президиум и экран" },
	{ src: "/img/all-images/Great%20Stone%20Photo/conference-3.jpg", title: "Зал для участников" },
];

export default function ConferencePage() {
	return (
		<main className="legacy-home conference-page">
			<SiteHeader />
			<PageHero title={<LocalizedText id="conferenceTitle" />} description={<LocalizedText id="conferenceLead" />} />
			<section className="section conference-gallery-section">
				<div className="container">
					<LightboxGallery items={gallery} className="gallery-grid conference-gallery" variant="photos" />
				</div>
			</section>
			<section className="section alt conference-features-section">
				<div className="container">
					<div className="section-head"><div><p className="kicker">ВОЗМОЖНОСТИ</p><h2>Проведите мероприятие без организационных забот</h2><p className="lead">Бронирование, техническое оснащение и сопровождение — всё в одном окне.</p></div><Link className="button button-blue" href="/contacts">Забронировать зал <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></div>
					<div className="feat-grid">{features.map(([title, text], index) => <article className="feat" key={title}><div className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{featureIcons[index]}</svg></div><div><h3><LocalizedText id={title} /></h3><span>{text}</span></div></article>)}</div>
				</div>
			</section>
			<section className="section home-cta-section">
				<div className="container"><div className="cta-band"><div><h2>Планируете собрание, семинар или презентацию?</h2><p>Оставьте заявку — согласуем дату, время и формат мероприятия.</p></div><a className="button button-blue" href="https://help.greatproperty.by/">Оставить заявку <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div></div>
			</section>
			<SiteFooter />
		</main>
	);
}
