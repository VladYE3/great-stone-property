import type { Metadata } from "next";
import { getPriceGroups } from "@/entities/price";
import { PriceList } from "@/widgets/price-list";
import { SiteFooter, PageHero, CurrencyText } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { LocalizedText } from "@/shared/i18n";

export const metadata: Metadata = { title: "Прейскурант" };

export default async function PricePage() {
	const groups = await getPriceGroups();
	return <main className="legacy-home price-page">
		<SiteHeader />
		<PageHero title={<LocalizedText id="pricePageTitle" />} description={<LocalizedText id="priceLead" />} />
		<section className="section price-list">
			<div className="container">
				<p className="price-note">Цены указаны в белорусских рублях (<CurrencyText text="Br" />). Итоговая стоимость зависит от объёма и условий выполнения работ.</p>
				<PriceList groups={groups} />
				<p className="price-foot">* Цена может быть изменена по согласованию с заказчиком. Актуальные расценки уточняйте у администратора парка.</p>
			</div>
		</section>
		<section className="section home-cta-section"><div className="container"><div className="cta-band"><div><h2>Нужен точный расчёт стоимости?</h2><p>Оставьте заявку — подготовим индивидуальное коммерческое предложение под ваш объект.</p></div><a className="button button-blue" href="https://help.greatproperty.by/"><LocalizedText id="request" /> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div></div></section>
		<SiteFooter />
	</main>;
}
