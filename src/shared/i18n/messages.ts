export type Locale = "ru" | "be" | "en" | "zh";

export const locales: { code: Locale; label: string }[] = [
  { code: "ru", label: "Русский" },
  { code: "be", label: "Беларуская" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
];

export const messages: Record<Locale, Record<string, string>> = {
  ru: { home: "Главная", services: "Услуги", price: "Прейскурант", conference: "Конференц-зал", news: "Новости", clients: "Наши клиенты", support: "Техподдержка", contacts: "Контакты", request: "Оставить заявку" },
  be: { home: "Галоўная", services: "Паслугі", price: "Прэйскурант", conference: "Канферэнц-зала", news: "Навіны", clients: "Нашы кліенты", support: "Тэхпадтрымка", contacts: "Кантакты", request: "Пакінуць заяўку" },
  en: { home: "Home", services: "Services", price: "Price list", conference: "Conference hall", news: "News", clients: "Our clients", support: "Support", contacts: "Contacts", request: "Submit a request" },
  zh: { home: "首页", services: "服务", price: "价目表", conference: "会议厅", news: "新闻", clients: "我们的客户", support: "技术支持", contacts: "联系方式", request: "提交申请" },
};
