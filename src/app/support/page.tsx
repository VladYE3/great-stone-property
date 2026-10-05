import type { Metadata } from "next";
import { SiteFooter, PageHero } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { LocalizedText } from "@/shared/i18n";

export const metadata: Metadata = { title: "Техподдержка" };

const steps = [["1", "Оставьте заявку", "Опишите проблему в портале техподдержки"], ["2", "Мы обрабатываем", "Диспетчер направляет специалистов на объект"], ["3", "Выполняем работы", "Контроль качества и закрытие заявки"]];
const benefits = [
	["Оперативность", "Приём аварийных обращений круглосуточно"],
	["Прозрачность", "Статус каждой заявки виден в личном кабинете"],
	["Ответственность", "Гарантия на выполненные работы"],
];

export default function SupportPage() {
	return <main className="legacy-home support-page">
		<SiteHeader />
		<PageHero title={<LocalizedText id="supportTitle" />} description={<LocalizedText id="supportLead" />} />
		<section className="section">
			<div className="container">
				<div className="support-card">
					<div><div className="kicker">СЛУЖБА ПОДДЕРЖКИ</div><h2>Портал техподдержки GREAT STONE PROPERTY</h2><p>Подайте заявку на работы, отслеживайте статус обращений и получайте консультации инженеров через единый портал.</p><a className="button button-blue" href="https://help.greatproperty.by/" target="_blank" rel="noopener noreferrer">Перейти в портал <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
					<div className="steps">{steps.map(([number, , text], index) => <article className="step" key={number}><i>{number}</i><div><b><LocalizedText id={["stepRequest", "stepProcess", "stepWork"][index]} /></b><span>{text}</span></div></article>)}</div>
				</div>
				<div className="trust support-trust">{benefits.map(([title, text], index) => <article className="trust-item" key={title}><div className="trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{index === 0 ? <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" /> : index === 1 ? <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></> : <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}</svg></div><div className="trust-copy"><strong>{title}</strong><span>{text}</span></div></article>)}</div>
			</div>
		</section>
		<SiteFooter />
	</main>;
}
