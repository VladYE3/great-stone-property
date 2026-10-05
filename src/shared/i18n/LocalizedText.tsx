"use client";

import { useEffect, useState } from "react";
import { messages, type Locale } from "@/shared/i18n/messages";

const content: Record<string, Partial<Record<Locale, string>>> = {
  park: { ru: "КИТАЙСКО-БЕЛОРУССКИЙ ИНДУСТРИАЛЬНЫЙ ПАРК", be: "КІТАЙСКА-БЕЛАРУСКІ ІНДУСТРЫЯЛЬНЫ ПАРК", en: "CHINA-BELARUS INDUSTRIAL PARK", zh: "中白工业园" },
  heroTitle: { ru: "Комплексное обслуживание недвижимости индустриального парка", be: "Комплекснае абслугоўванне нерухомасці індустрыяльнага парка", en: "Comprehensive property and facility services for the industrial park", zh: "为工业园区提供综合物业与设施运维服务" },
  heroTitleBefore: { ru: "Комплексное обслуживание ", be: "Комплекснае абслугоўванне ", en: "Comprehensive property and facility ", zh: "工业园区" },
  heroTitleAccent: { ru: "недвижимости", be: "нерухомасці", en: "management", zh: "综合物业与设施运维" },
  heroTitleAfter: { ru: " индустриального парка", be: " індустрыяльнага парка", en: " services for the industrial park", zh: "服务" },
  heroText: { ru: "Эксплуатация зданий и инженерных систем, клининг, благоустройство и сервисная поддержка резидентов в едином контуре ответственности.", be: "Эксплуатацыя будынкаў і інжынерных сістэм, клінінг, добраўпарадкаванне і сервісная падтрымка рэзідэнтаў у адзіным контуры адказнасці.", en: "Operation of buildings and engineering systems, cleaning, landscaping and service support for residents under one responsibility umbrella.", zh: "为园区入驻企业提供建筑与工程系统运维、保洁、绿化及综合服务支持。" },
  servicesTitle: { ru: "Полный цикл эксплуатации и сервисного обслуживания", be: "Поўны цыкл эксплуатацыі і сэрвіснага абслугоўвання", en: "End-to-end operations and facility services", zh: "全周期设施运维与服务" },
  companyTitle: { ru: "Профессиональное управление объектами недвижимости", be: "Прафесійнае кіраванне аб'ектамі нерухомасці", en: "Professional property management", zh: "专业物业管理" },
  principlesTitle: { ru: "Сервис, на который можно рассчитывать", be: "Сэрвіс, на які можна разлічваць", en: "Service you can rely on", zh: "值得信赖的服务" },
  servicesPageTitle: { ru: "Услуги", be: "Паслугі", en: "Services", zh: "服务" },
  pricePageTitle: { ru: "Прейскурант", be: "Прэйскурант", en: "Price list", zh: "价目表" },
  contactsPageTitle: { ru: "Контакты", be: "Кантакты", en: "Contacts", zh: "联系方式" },
  contactsLead: { ru: "Свяжитесь с нами — мы подскажем, к кому обратиться, и поможем решить ваш вопрос.", be: "Звяжыцеся з намі — мы падкажам, да каго звярнуцца, і дапаможам вырашыць ваша пытанне.", en: "Contact us and we will direct you to the right person and help resolve your question.", zh: "欢迎联系我们，我们将为您联系相关负责人并协助解决问题。" },
  priceLead: { ru: "На выполнение работ и оказание услуг. Стоимость услуг, не указанных в прейскуранте, устанавливается по согласованию с заказчиком.", be: "На выкананне работ і аказанне паслуг. Кошт паслуг, не пазначаных у прэйскуранце, вызначаецца па ўзгадненні з заказчыкам.", en: "For works and services. Prices for services not listed in the price list are agreed with the customer.", zh: "适用于工程及服务。价目表中未列明的服务价格由双方协商确定。" },
  power: { ru: "Электроснабжение", be: "Электразабеспячэнне", en: "Power supply", zh: "电力供应" },
  heating: { ru: "Теплоснабжение", be: "Цеплазабеспячэнне", en: "Heating", zh: "供热" },
  cleaning: { ru: "Клининг", be: "Клінінг", en: "Cleaning", zh: "清洁服务" },
  grounds: { ru: "Уборка территории", be: "Уборка тэрыторыі", en: "Grounds maintenance", zh: "园区清洁" },
  landscaping: { ru: "Благоустройство", be: "Добраўпарадкаванне", en: "Landscaping", zh: "园林绿化" },
  conference: { ru: "Конференц-зал", be: "Канферэнц-зала", en: "Conference hall", zh: "会议厅" },
  repairs: { ru: "Ремонт и хозяйственные работы", be: "Рамонт і гаспадарчыя работы", en: "Repairs and facility services", zh: "维修与后勤服务" },
  facilities: { ru: "Комплексное обслуживание объектов", be: "Комплекснае абслугоўванне аб'ектаў", en: "Integrated facility management", zh: "综合设施管理" },
  workDescription: { ru: "Наименование работ", be: "Назва работ", en: "Work description", zh: "工作项目" },
  exclVat: { ru: "Без НДС", be: "Без ПДВ", en: "Excl. VAT", zh: "未含增值税" },
  vat: { ru: "НДС 20%", be: "ПДВ 20%", en: "VAT 20%", zh: "增值税 20%" },
  inclVat: { ru: "С НДС", be: "З ПДВ", en: "Incl. VAT", zh: "含增值税" },
  general: { ru: "Общие положения", be: "Агульныя палажэнні", en: "General provisions", zh: "一般规定" },
  plumbing: { ru: "Сантехнические работы и услуги", be: "Сантэхнічныя работы і паслугі", en: "Plumbing works and services", zh: "管道工程与服务" },
  furniture: { ru: "Ремонт и регулировка мебели и фурнитуры", be: "Рамонт і рэгуляванне мэблі і фурнітуры", en: "Furniture and fittings repair", zh: "家具及配件维修" },
  electrical: { ru: "Электромонтажные работы", be: "Электрамантажныя работы", en: "Electrical installation", zh: "电气安装工程" },
  cleaningPrice: { ru: "Клининговые услуги и уборка территории", be: "Клінінг і ўборка тэрыторыі", en: "Cleaning and grounds maintenance", zh: "清洁与场地维护" },
  loading: { ru: "Погрузочно-разгрузочные работы", be: "Пагрузачна-разгрузачныя работы", en: "Loading and unloading", zh: "装卸作业" },
  ascue: { ru: "Автоматизированные системы контроля учёта электроэнергии (АСКУЭ)", be: "Аўтаматызаваныя сістэмы кантролю ўліку электраэнергіі (АСКУЭ)", en: "Automated electricity metering systems", zh: "自动电力计量系统" },
  conditioning: { ru: "Обслуживание систем кондиционирования", be: "Абслугоўванне сістэм кандыцыянавання", en: "Air conditioning maintenance", zh: "空调系统维护" },
  ventilation: { ru: "Монтаж систем вентиляции", be: "Мантаж сістэм вентыляцыі", en: "Ventilation system installation", zh: "通风系统安装" },
  measurements: { ru: "Электрофизические измерения и испытания", be: "Электрафізічныя вымярэнні і выпрабаванні", en: "Electrical measurements and testing", zh: "电气测量与测试" },
  conferenceTitle: { ru: "Конференц-зал", be: "Канферэнц-зала", en: "Conference hall", zh: "会议厅" },
  conferenceLead: { ru: "Современная площадка в административном комплексе парка для встреч, семинаров и деловых мероприятий.", be: "Сучасная пляцоўка ў адміністрацыйным комплексе парка для сустрэч, семінараў і дзелавых мерапрыемстваў.", en: "A modern venue in the park's administrative complex for meetings, seminars and business events.", zh: "位于园区行政综合楼内的现代场地，适合举办会议、研讨会及商务活动。" },
  clientsTitle: { ru: "Наши клиенты", be: "Нашы кліенты", en: "Our clients", zh: "我们的客户" },
  clientsLead: { ru: "Среди наших клиентов — десятки компаний-резидентов и арендаторов индустриального парка. Наше кредо — обслуживание самого высокого уровня для каждого.", be: "Сярод нашых кліентаў — дзясяткі кампаній-рэзідэнтаў і арандатараў індустрыяльнага парка. Наша крэда — абслугоўванне найвышэйшага ўзроўню для кожнага.", en: "Our clients include dozens of industrial park residents and tenants. Our commitment is the highest level of service for every client.", zh: "我们的客户包括数十家园区入驻企业与租户。我们的信念是为每位客户提供最高水平的服务。" },
  supportTitle: { ru: "Портал техподдержки", be: "Партал тэхпадтрымкі", en: "Support portal", zh: "技术支持平台" },
  supportLead: { ru: "Единая точка для обращений по эксплуатации и техническим вопросам.", be: "Адзіны пункт для зваротаў па пытаннях эксплуатацыі і тэхнічнага абслугоўвання.", en: "One place for facility operations and technical support requests.", zh: "统一受理设施运维及技术问题。" },
  stepRequest: { ru: "Оставьте заявку", be: "Пакіньце заяўку", en: "Submit a request", zh: "提交申请" },
  stepProcess: { ru: "Мы обрабатываем", be: "Мы апрацоўваем", en: "We review your request", zh: "我们正在处理" },
  stepWork: { ru: "Выполняем работы", be: "Выконваем работы", en: "We carry out the work", zh: "我们开始作业" },
  presentation: { ru: "Презентационное оборудование", be: "Прэзентацыйнае абсталяванне", en: "Presentation equipment", zh: "演示设备" },
  interpretation: { ru: "Синхронный перевод", be: "Сінхронны пераклад", en: "Simultaneous interpretation", zh: "同声传译" },
  catering: { ru: "Кейтеринг", be: "Кейтэрынг", en: "Catering", zh: "餐饮服务" },
  administration: { ru: "Администрирование", be: "Адміністраванне", en: "Event administration", zh: "活动管理" },
  parking: { ru: "Парковка", be: "Паркоўка", en: "Parking", zh: "停车场" },
  attendees: { ru: "До 100+ участников", be: "Да 100+ удзельнікаў", en: "100+ attendees", zh: "100+ 位参会者" },
};

export function LocalizedText({ id }: { id: string }) {
  const [locale, setLocale] = useState<Locale>("ru");
  useEffect(() => {
    const update = () => setLocale((window.localStorage.getItem("gp-locale") as Locale) || "ru");
    update(); window.addEventListener("gp-locale-change", update); return () => window.removeEventListener("gp-locale-change", update);
  }, []);
  return <span data-i18n={id}>{content[id]?.[locale] || content[id]?.ru || messages[locale][id] || id}</span>;
}
