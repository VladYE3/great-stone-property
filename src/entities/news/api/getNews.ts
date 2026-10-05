import { promises as fs } from "node:fs";
import path from "node:path";
import { load } from "cheerio";
import type { NewsItem, NewsResponse } from "../model/types";

const newsSourceUrl = "https://industrialpark.by/";

export async function getLatestNews(limit = 3): Promise<NewsItem[]> {
  try {
    const response = await fetch(newsSourceUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`News source returned ${response.status}`);

    const $ = load(await response.text());
    const items = $(".promo-news-section .news-card").slice(0, limit).map((_, element) => {
      const card = $(element);
      const anchor = card.find(".news-card-name").first();
      const href = anchor.attr("href");
      const title = (anchor.attr("aria-label") || anchor.text()).replace(/\s+/g, " ").trim();
      if (!href || !title) return null;

      const image = card.find(".news-card-img").attr("data-src") || card.find(".news-card-img").attr("src");
      return {
        title,
        link: new URL(href, newsSourceUrl).href,
        date: card.find(".news-card-date").first().text().trim(),
        ...(image && !image.startsWith("data:") ? { img: new URL(image, newsSourceUrl).href } : {}),
      };
    }).get().filter((item): item is NewsItem => item !== null);

    if (!items.length) throw new Error("News source contains no recognized news cards");
    return items;
  } catch (error) {
    console.warn("[news] Live source unavailable; using the saved snapshot.", error);
  }

  try {
    const file = path.join(process.cwd(), "public", "news.json");
    const raw = await fs.readFile(file, "utf8");
    const data = JSON.parse(raw) as NewsResponse;
    if (!Array.isArray(data.items)) throw new Error("News snapshot contains no items array");
    // The same unavailable source hosts the snapshot's remote images.
    return data.items.slice(0, limit).map((item) => ({ ...item, img: undefined }));
  } catch (error) {
    console.error("[news] Unable to load the saved snapshot.", error);
    return [];
  }
}
