import type { NewsItem } from "../model/types";
import { siteConfig } from "@/shared/config";
import { NewsImage } from "./NewsImage";

export function NewsFeed({ items }: { items: NewsItem[] }) {
  if (!items.length) return <p className="empty-state">Новости пока недоступны.</p>;
  const fallbackImages = [
    "/img/all-images/Great%20Stone%20Photo/n1.jpg",
    "/img/all-images/Great%20Stone%20Photo/n21.jpg",
    "/img/all-images/Great%20Stone%20Photo/n31.jpg",
  ];

  return <div className="news-grid">
    {items.map((item, index) => <article className="news-card" key={item.link}>
      <a className="thumb" href={item.link || siteConfig.newsUrl} target="_blank" rel="noopener noreferrer" aria-label={item.title}>
        <NewsImage key={item.img || fallbackImages[index % fallbackImages.length]} src={item.img} fallbackSrc={fallbackImages[index % fallbackImages.length]} alt={item.title} />
      </a>
      <div className="news-body">
        <p className="news-date">{item.date}</p>
        <h3>{item.title}</h3>
        <a className="text-link" href={item.link || siteConfig.newsUrl} target="_blank" rel="noopener noreferrer">Читать на сайте парка →</a>
      </div>
    </article>)}
  </div>;
}