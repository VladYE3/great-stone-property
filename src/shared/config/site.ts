export const siteConfig = {
  name: "GREAT STONE PROPERTY",
  description: "Управление недвижимостью",
  phone: "+375 29 380-98-20",
  phoneHref: "tel:+375293809820",
  email: "remcompany@greatproperty.by",
  newsUrl: "https://industrialpark.by/novosti/",
  address: "222210, Беларусь, Минская область, Смолевичский р-н, Китайско-Белорусский индустриальный парк «Великий камень», пр-т Пекинский, 18",
} as const;

export const navigation = [
  { href: "/#home", label: "Главная" },
  { href: "/#services", label: "Услуги" },
  { href: "/#price", label: "Прейскурант" },
  { href: "/#conference", label: "Конференц-зал" },
  { href: "/#clients", label: "Наши клиенты" },
  { href: "/#support", label: "Техподдержка" },
  { href: "/#contacts", label: "Контакты" },
] as const;
