import type { Metadata } from "next";
import { getLatestNews, NewsFeed } from "@/entities/news";
import { PageHero, SiteFooter } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";

export const metadata: Metadata = { title: "Актуальные события" };

export default async function NewsPage() { const items = await getLatestNews(3); return <main className="legacy-home news-page"><SiteHeader /><PageHero title="Актуальные события" description="Новости индустриального парка «Великий камень»." /><section className="news-section"><NewsFeed items={items} /></section><SiteFooter /></main>; }
