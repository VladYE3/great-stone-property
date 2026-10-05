"use client";

import { useState } from "react";
import type { PriceGroup } from "@/entities/price";
import { LocalizedText } from "@/shared/i18n";
import { CurrencyText } from "@/shared/ui";

const titleIds: Record<string, string> = {
  "Общие положения": "general",
  "Сантехнические работы и услуги": "plumbing",
  "Ремонт и регулировка мебели и фурнитуры": "furniture",
  "Погрузочно-разгрузочные работы": "loading",
  "Электромонтажные работы": "electrical",
  "Автоматизированные системы контроля учёта электроэнергии (АСКУЭ)": "ascue",
  "Обслуживание систем кондиционирования": "conditioning",
  "Монтаж систем вентиляции": "ventilation",
  "Электрофизические измерения и испытания": "measurements",
  "Клининговые услуги и уборка территории": "cleaningPrice",
};

export function PriceList({ groups }: { groups: PriceGroup[] }) {
  const [openGroups, setOpenGroups] = useState(() => new Set([0]));
  if (!groups.length) return <p className="empty-state">Прайс-лист пока недоступен.</p>;

  function setGroupOpen(index: number, open: boolean) {
    setOpenGroups((current) => {
      if (current.has(index) === open) return current;
      const next = new Set(current);
      if (open) next.add(index);
      else next.delete(index);
      return next;
    });
  }

  return <div className="price-groups">{groups.map((group, index) => {
    const open = openGroups.has(index);
    return <details className="price-group-react" key={group.title} open={open} onToggle={(event) => setGroupOpen(index, event.currentTarget.open)}>
      <summary><strong>{titleIds[group.title] ? <LocalizedText id={titleIds[group.title]} /> : group.title}</strong><span className="cnt">{group.rows.length} поз.</span><span className="chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></span></summary>
      {open && <div className="price-table-scroll"><table><thead><tr><th><LocalizedText id="workDescription" /></th>{group.cols.map((column) => <th key={column}>{column.startsWith("Без НДС") ? <><LocalizedText id="exclVat" />{column.includes("Br") && <>, <CurrencyText text="Br" /></>}</> : column.startsWith("С НДС") ? <LocalizedText id="inclVat" /> : column.startsWith("НДС") ? <LocalizedText id="vat" /> : <CurrencyText text={column} />}</th>)}</tr></thead>
      <tbody>{group.rows.map((row, rowIndex) => {
        const mergedPrice = row.length === 4 && row[2] === "" && row[3] === "";
        return <tr className={row.length === 1 ? "price-subrow" : ""} key={`${group.title}-${rowIndex}`}>
          <td colSpan={row.length === 1 ? group.cols.length + 1 : undefined}>{row.length === 1 ? <CurrencyText text={row[0]} /> : row[0]}</td>
          {mergedPrice ? <td className="num" colSpan={3}><CurrencyText text={row[1]} /></td> : row.slice(1).map((value, valueIndex, values) => <td className="num" key={`${rowIndex}-${valueIndex}`}>{valueIndex === values.length - 1 && values.length > 1 ? <strong><CurrencyText text={value} /></strong> : <CurrencyText text={value} />}</td>)}
        </tr>;
      })}</tbody>
      </table></div>}
    </details>;
  })}</div>;
}
