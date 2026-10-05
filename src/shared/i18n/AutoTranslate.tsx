"use client";

import { useEffect, type ReactNode } from "react";
import { locales, type Locale } from "@/shared/i18n/messages";
import reviewedTranslations from "./legacy-text.json";

type TranslationTask = {
  key: string;
  source: string;
  locale: Locale;
  writers: Array<(translation: string) => void>;
};

const cacheKey = "gp-translations-v4";
const additionalReviewedTranslations: Record<
  string,
  Partial<Record<Locale, string>>
> = {
  "Аттестат соответствия": {
    be: "Атэстат адпаведнасці",
    en: "Certificate of conformity",
    zh: "符合性证书",
  },
  "Документы, подтверждающие право и компетенции в сфере эксплуатации объектов.":
    {
      be: "Дакументы, якія пацвярджаюць права і кампетэнцыі ў сферы эксплуатацыі аб'ектаў.",
      en: "Documents confirming qualifications and authorization in facility operations.",
      zh: "证明具备设施运营资质与专业能力的文件。",
    },
  "Мы особенно признательны клиентам за обратную связь о нашей работе — это мотив развиваться дальше.":
    {
      be: "Мы асабліва ўдзячныя кліентам за водгукі пра нашу працу — яны натхняюць нас развівацца далей.",
      en: "We value our clients' feedback on our work; it motivates us to keep improving.",
      zh: "我们非常感谢客户对我们工作的反馈，这激励我们不断进步。",
    },
};
const reviewedTranslationEntries = [
  ...Object.entries(reviewedTranslations),
  ...Object.entries(additionalReviewedTranslations),
];
const reviewedTranslationMap = new Map(
  reviewedTranslationEntries.map(([source, translations]) => [
    source.replace(/\s+/g, " ").trim(),
    translations,
  ]),
);
const reviewedTranslationMapByCase = new Map(
  reviewedTranslationEntries.map(([source, translations]) => [
    source.replace(/\s+/g, " ").trim().toLocaleLowerCase("ru-RU"),
    translations,
  ]),
);

export function AutoTranslate({ children }: { children: ReactNode }) {
  useEffect(() => {
    let currentLocale: Locale = "ru";
    let hasScannedPage = false;
    let flushTimer = 0;
    let flushing = false;
    const textSources = new WeakMap<Text, string>();
    const attributeSources = new WeakMap<Element, Map<string, string>>();
    const translations = new Map<string, string>();
    const tasks = new Map<string, TranslationTask>();

    try {
      const stored = JSON.parse(
        localStorage.getItem(cacheKey) || "{}",
      ) as Record<string, string>;
      Object.entries(stored).forEach(([key, value]) =>
        translations.set(key, value),
      );
    } catch {
      localStorage.removeItem(cacheKey);
    }

    function queueTranslation(
      source: string,
      locale: Locale,
      write: (translation: string) => void,
    ) {
      if (locale === "ru" || !/[А-Яа-яЁё]/.test(source)) return;
      const reviewed =
        reviewedTranslationMap.get(source)?.[locale] ||
        reviewedTranslationMapByCase.get(source.toLocaleLowerCase("ru-RU"))?.[
          locale
        ];
      if (reviewed) {
        write(
          source === source.toUpperCase() ? reviewed.toUpperCase() : reviewed,
        );
        return;
      }
      const key = `${locale}\u0000${source}`;
      const cached = translations.get(key);
      if (cached) {
        write(cached);
        return;
      }
      const task = tasks.get(key) || { key, source, locale, writers: [] };
      task.writers.push(write);
      tasks.set(key, task);
      if (!flushTimer && !flushing)
        flushTimer = window.setTimeout(() => void flushTranslations(), 250);
    }

    async function flushTranslations() {
      flushTimer = 0;
      if (flushing || !tasks.size) return;
      flushing = true;
      const firstTask = tasks.values().next().value as
        | TranslationTask
        | undefined;
      if (!firstTask) {
        flushing = false;
        return;
      }
      const batch = Array.from(tasks.values())
        .filter((task) => task.locale === firstTask.locale)
        .slice(0, 8);
      batch.forEach((task) => tasks.delete(task.key));
      const language = batch[0].locale === "zh" ? "zh-CN" : batch[0].locale;
      const text = batch.map((task) => task.source).join("\n");
      const params = new URLSearchParams({
        client: "dict-chrome-ex",
        sl: "ru",
        tl: language,
        q: text,
      });
      let failed = false;

      try {
        const response = await fetch(
          `https://clients5.google.com/translate_a/t?${params}`,
          { signal: AbortSignal.timeout(12000) },
        );
        if (!response.ok) throw new Error("Translation request failed");
        const data = (await response.json()) as [string, unknown];
        const translated = typeof data[0] === "string" ? data[0] : "";
        const values = translated
          .split("\n")
          .map((value) => value.trim())
          .filter(Boolean);
        if (values.length !== batch.length)
          throw new Error("Unexpected translation response");

        batch.forEach((task, index) => {
          const value = values[index];
          translations.set(task.key, value);
          task.writers.forEach((write) => write(value));
        });
        if (translations.size > 2500) {
          Array.from(translations.keys())
            .slice(0, 500)
            .forEach((key) => translations.delete(key));
        }
        localStorage.setItem(
          cacheKey,
          JSON.stringify(Object.fromEntries(translations)),
        );
      } catch {
        failed = true;
        batch.forEach((task) => tasks.set(task.key, task));
      } finally {
        flushing = false;
        if (tasks.size && currentLocale !== "ru" && !flushTimer) {
          flushTimer = window.setTimeout(
            () => void flushTranslations(),
            failed ? 15000 : 250,
          );
        }
      }
    }

    function translatePage() {
      const savedLocale = localStorage.getItem("gp-locale") as Locale | null;
      const nextLocale =
        savedLocale && locales.some((item) => item.code === savedLocale)
          ? savedLocale
          : "ru";
      if (hasScannedPage && currentLocale === "ru" && nextLocale === "ru")
        return;
      currentLocale = nextLocale;
      document.documentElement.lang =
        currentLocale === "zh" ? "zh-CN" : currentLocale;

      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
      );
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const textNode = node as Text;
        const parent = textNode.parentElement;
        if (
          !parent ||
          parent.closest(
            "script, style, .language-switcher, [data-i18n], [data-no-translate], .chat-message.user, input, textarea, select",
          )
        )
          continue;
        const closedDetails = parent.closest("details:not([open])");
        if (closedDetails && !parent.closest("summary")) continue;
        if (!textSources.has(textNode))
          textSources.set(textNode, textNode.nodeValue || "");
        const original = textSources.get(textNode) || "";
        const rawSource = original.trim();
        if (!rawSource) continue;
        const targetLocale = currentLocale;
        const write = (translation: string) => {
          if (currentLocale === targetLocale && textNode.isConnected) {
            const value = original.replace(rawSource, translation);
            if (textNode.nodeValue !== value) textNode.nodeValue = value;
          }
        };
        if (currentLocale === "ru") {
          if (textNode.nodeValue !== original) textNode.nodeValue = original;
        } else {
          queueTranslation(rawSource.replace(/\s+/g, " "), targetLocale, write);
        }
      }

      const attributes = ["alt", "aria-label", "placeholder", "title"];
      attributes.forEach((attribute) => {
        document.querySelectorAll(`[${attribute}]`).forEach((element) => {
          if (element.closest(".language-switcher, [data-no-translate]"))
            return;
          const closedDetails = element.closest("details:not([open])");
          if (closedDetails && !element.closest("summary")) return;
          let sources = attributeSources.get(element);
          if (!sources) {
            sources = new Map();
            attributeSources.set(element, sources);
          }
          const current = element.getAttribute(attribute) || "";
          if (!sources.has(attribute)) sources.set(attribute, current);
          const original = sources.get(attribute) || "";
          const rawSource = original.trim();
          const targetLocale = currentLocale;
          if (currentLocale === "ru") {
            if (current !== original) element.setAttribute(attribute, original);
          } else if (rawSource) {
            queueTranslation(
              rawSource.replace(/\s+/g, " "),
              targetLocale,
              (translation) => {
                if (currentLocale !== targetLocale || !element.isConnected)
                  return;
                const value = original.replace(rawSource, translation);
                if (element.getAttribute(attribute) !== value)
                  element.setAttribute(attribute, value);
              },
            );
          }
        });
      });
      hasScannedPage = true;
    }

    function onLocaleChange() {
      translatePage();
    }

    const observer = new MutationObserver(() => {
      translatePage();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    window.addEventListener("gp-locale-change", onLocaleChange);
    window.addEventListener("storage", onLocaleChange);
    document.addEventListener("toggle", onLocaleChange, true);
    translatePage();

    return () => {
      observer.disconnect();
      window.removeEventListener("gp-locale-change", onLocaleChange);
      window.removeEventListener("storage", onLocaleChange);
      document.removeEventListener("toggle", onLocaleChange, true);
      window.clearTimeout(flushTimer);
    };
  }, []);

  return <>{children}</>;
}
