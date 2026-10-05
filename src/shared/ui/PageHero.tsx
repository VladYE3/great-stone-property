import type { ReactNode } from "react";
import Link from "next/link";
import { LocalizedText } from "@/shared/i18n";

export function PageHero({ title, description }: { title: ReactNode; description: ReactNode }) {
  return <section className="page-hero">
    <div className="container">
      <p className="crumb"><Link href="/"><LocalizedText id="home" /></Link><span aria-hidden="true"> / </span><span aria-current="page">{title}</span></p>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
    </div>
  </section>;
}