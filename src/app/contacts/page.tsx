import type { Metadata } from "next";
import { PageHero, SiteFooter } from "@/shared/ui";
import { SiteHeader } from "@/widgets/site-header";
import { MapCard, MapOpenButton } from "@/widgets/map-card";
import { contactPersons } from "@/entities/contact";
import { LocalizedText } from "@/shared/i18n";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  return (
    <main className="legacy-home contacts-page">
      <SiteHeader />
      <PageHero
        title={<LocalizedText id="contactsPageTitle" />}
        description={<LocalizedText id="contactsLead" />}
      />
      <section className="section contacts-section">
        <div className="container">
          <div className="contact-grid">
            <div className="card contact-people-card">
              <h3>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Телефоны и ответственные
              </h3>
              {contactPersons.map((person) => {
                const inlineName = person.position === "Директор";
                return (
                  <article
                    className={`person${person.name ? " has-name" : ""}${inlineName ? " director-inline" : ""}`}
                    key={person.name ?? person.position}
                  >
                    <b className="person-position">
                      {person.position}
                      {person.name && (inlineName ? ` — ${person.name}` : " —")}
                    </b>
                    {person.name && !inlineName && (
                      <b className="person-name">{person.name}</b>
                    )}
                    <div className="chips">
                      {person.topics.map((topic) => (
                        <span key={topic}>{topic}</span>
                      ))}
                    </div>
                    {person.phone && (
                      <a href={`tel:${person.tel}`}>{person.phone}</a>
                    )}
                  </article>
                );
              })}
            </div>
            <div className="contacts-right-column">
              <section className="card contact-info-card">
                <h3>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  Электронная почта
                </h3>
                <p className="contact-email">
                  <a href="mailto:remcompany@greatproperty.by">
                    remcompany@greatproperty.by
                  </a>
                </p>
                <div className="addr">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-5.1-7-11a7 7 0 0 1 14 0c0 5.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <div>
                    <b>Адрес</b>
                    <p>
                      222210, Беларусь, Минская область, Смолевичский р‑н,
                      Китайско‑Белорусский индустриальный парк «Великий камень»,
                      пр‑т Пекинский, 18
                    </p>
                    <MapOpenButton />
                  </div>
                </div>
              </section>
            </div>
          </div>
          <MapCard />
          <section className="card requisites-panel" id="requisites">
            <h3>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
              Реквизиты
            </h3>
            <table className="req-table">
              <tbody>
                <tr>
                  <td>Наименование</td>
                  <td>
                    Унитарное предприятие «Компания по управлению недвижимостью
                    индустриального парка»
                  </td>
                </tr>
                <tr>
                  <td>Руководитель</td>
                  <td>
                    Жоров Валерий Николаевич, действует на основании Устава
                  </td>
                </tr>
                <tr>
                  <td>УНП</td>
                  <td>691700375</td>
                </tr>
                <tr>
                  <td>Р/с</td>
                  <td>BY92AKBB3012 2113 0000 0600 0000</td>
                </tr>
                <tr>
                  <td>Банк</td>
                  <td>
                    Минское областное управление №500 ОАО «АСБ Беларусбанк»
                  </td>
                </tr>
                <tr>
                  <td>БИК</td>
                  <td>AKBBBY2X</td>
                </tr>
                <tr>
                  <td>УНП банка</td>
                  <td>100325912</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
