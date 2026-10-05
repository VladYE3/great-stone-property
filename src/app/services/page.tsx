import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { extendedServices, services } from "@/entities/service";
import { SiteFooter, PageHero } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { LocalizedText } from "@/shared/i18n";
import { ServiceAnchorScroller } from "./ServiceAnchorScroller";

export const metadata: Metadata = { title: "Услуги" };

export default function ServicesPage() {
	return (
		<main className="legacy-home services-page">
			<SiteHeader />
			<ServiceAnchorScroller />
			<PageHero title={<LocalizedText id="servicesPageTitle" />} description="Все направления эксплуатации, ремонта и сервисного обслуживания объектов индустриального парка." />
			<section className="section service-page-section">
				<div className="container svc-lg-grid">
					{services.map((service, index) => <article className="svc-lg" id={`service-${service.id}`} key={service.id}>
						<div className="ph">
							<Image src={service.image} alt={service.title} width={960} height={640} sizes="(max-width: 900px) 100vw, 50vw" loading={index === 0 ? "eager" : "lazy"} />
						</div>
						<div className="body">
							<h3><LocalizedText id={service.id} /></h3>
							<p>{service.description}</p>
						  	  <a className="svc-link" href="https://help.greatproperty.by/">Запросить услугу <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
						</div>
					</article>)}
				</div>
			</section>
			<section className="section alt additional-services-section">
				<div className="container">
					<div className="section-head">
						<div><p className="kicker">ДОПОЛНИТЕЛЬНЫЕ УСЛУГИ</p><h2>Расширенный сервисный перечень</h2><p className="lead">Специализированные работы для резидентов и арендаторов парка.</p></div>
					</div>
					<div className="ext-grid">
						{extendedServices.map(([title, text]) => <article className="ext-item" key={title}>
							<h4>{title}</h4><p>{text}</p>
							<Link className="svc-link" href="/contacts">Уточнить стоимость <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
						</article>)}
					</div>
				</div>
			</section>
			<section className="section home-cta-section">
				<div className="container"><div className="cta-band">
					<div><h2>Не нашли нужную услугу?</h2><p>Свяжитесь с нами — подскажем, к кому обратиться, и подберём решение под вашу задачу.</p></div>
					<Link className="button button-blue" href="/contacts">Задать вопрос <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
				</div></div>
			</section>
			<SiteFooter />
		</main>
	);
}
