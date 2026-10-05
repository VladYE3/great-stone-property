"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, FormEvent, useEffect, useRef, useState } from "react";

const answers = [
  { keys: ["цен", "стоим", "прейскурант", "сколько", "тариф"], text: "Актуальный прейскурант размещён в одноимённом разделе: сантехника, электромонтаж, электроизмерения, клининг, уборка территорий, вентиляция и хозработы. Для точного расчёта оставьте заявку.", href: "/price" },
  { keys: ["услуг", "обслуж", "эксплуат"], text: "Основные направления: электро- и теплоснабжение, клининг, уборка территорий, конференц-зал, благоустройство, ремонт и комплексное обслуживание объектов. Полный список — в разделе «Услуги».", href: "/services" },
  { keys: ["конференц", "зал", "мероприят", "бронир", "семинар"], text: "Конференц-зал в административном комплексе парка: презентационное оборудование, синхронный перевод, кейтеринг, автостоянка. Заявку на бронирование можно оставить в разделе «Контакты».", href: "/conference" },
  { keys: ["контакт", "телефон", "email", "почт", "связ", "адрес", "реквизит"], text: "Телефоны: +375 29 380-98-20 и +375 44 581-87-89. E-mail: remcompany@greatproperty.by. Адрес: пр-т Пекинский, 18, индустриальный парк «Великий камень». Все реквизиты — на странице «Контакты».", href: "/contacts" },
  { keys: ["техподдерж", "портал", "поддержк", "заявк на работ", "не работает", "авари"], text: "Для обращений по эксплуатации используйте портал техподдержки help.greatproperty.by — заявка, статус и контроль исполнения в одном окне.", href: "/support" },
  { keys: ["заявк", "задач", "рассчит", "обращен", "предложен"], text: "Перевожу вас на страницу «Контакты» — там есть форма заявки и телефоны ответственных специалистов.", href: "/contacts" },
  { keys: ["клиент", "партнёр", "партнер", "логотип"], text: "Среди наших клиентов — China Telecom, Huawei, ZTE, SGS, Беларусбанк, Франсабанк, Duisburger Hafen и другие резиденты парка. Полный список — в разделе «Наши клиенты».", href: "/clients" },
  { keys: ["документ", "сертификат", "лиценз", "разрешен"], text: "Сертификаты и разрешительные документы компании опубликованы на главной странице в разделе «Разрешения и сертификаты»." },
  { keys: ["отзыв", "благодар"], text: "Благодарственные письма и отзывы клиентов — на главной странице в одноимённом разделе." },
];
const quickQuestions = [
  ["Услуги", "Какие услуги вы оказываете?"],
  ["Прейскурант", "Какие цены на услуги?"],
  ["Конференц-зал", "Расскажите про конференц-зал"],
  ["Контакты", "Как с вами связаться?"],
  ["Техподдержка", "Мне нужна техподдержка"],
];

type ChatMessage = { role: "user" | "assistant"; text: string; href?: string };

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function ask(value: string) {
    const text = value.trim();
    if (!text) return;
    const answer = answers.find((item) => item.keys.some((key) => text.toLowerCase().includes(key)));
    setOpen(true);
    setMessages((current) => [...current, { role: "user", text }]);
    setInput("");
    window.setTimeout(() => {
      setMessages((current) => [...current, answer
        ? { role: "assistant", text: answer.text, href: answer.href }
        : { role: "assistant", text: "Я пока работаю в демонстрационном режиме. Попробуйте спросить об услугах, ценах, конференц-зале, клиентах, документах, контактах или техподдержке." }]);
    }, 260);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(input);
  }

  return (
    <>
      {open && <aside className="ai-panel open" aria-label="AI-помощник" aria-hidden="false">
        <div className="ai-head">
          <div className="ai-ava">AI</div>
          <div><strong>AI-помощник GREAT STONE PROPERTY</strong><span>Консультант по услугам и сайту</span></div>
          <div className="ai-status"><i />онлайн</div>
          <button className="ai-close" type="button" onClick={() => setOpen(false)} aria-label="Закрыть">×</button>
        </div>
        <div className="ai-body" ref={bodyRef} role="log" aria-live="polite">
          <div className="ai-msg bot">Здравствуйте! Я виртуальный помощник GREAT STONE PROPERTY. Подскажу по услугам, прейскуранту, конференц-залу, контактам и техподдержке.</div>
          <div className="ai-quick">
            {quickQuestions.map(([label, question]) => <button type="button" key={label} onClick={() => ask(question)}>{label}</button>)}
          </div>
          {messages.map((message, index) => <Fragment key={`${message.role}-${index}`}>
            <div className={`ai-msg ${message.role === "assistant" ? "bot" : "user"}`}>{message.text}</div>
            {message.href && <Link className="ai-act" href={message.href} onClick={() => setOpen(false)}>Перейти в раздел →</Link>}
          </Fragment>)}
        </div>
        <form className="ai-foot" onSubmit={submit}>
          <input className="ai-input" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Введите вопрос…" aria-label="Вопрос" autoComplete="off" />
          <button className="ai-send" type="submit" aria-label="Отправить"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg></button>
        </form>
      </aside>}
      <button className="ai-fab" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? "Закрыть AI-помощника" : "Открыть AI-помощника"} aria-expanded={open}>
        <Image src="/img/all-images/Great%20Stone%20Photo/logo.png" alt="" width={48} height={48} />
        <span className="ai-tip">AI-помощник</span>
      </button>
    </>
  );
}
