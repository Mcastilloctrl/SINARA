"use client";

import Link from "next/link";
import { publishedItems } from "@/lib/content";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";

const technology = publishedItems.filter((item) => item.category === "technology");

export function TechnologyPage() {
  const { locale, t } = useLanguage();

  return <section className="section technology-section technology-page" aria-labelledby="technology-title">
      <div className="technology-network" aria-hidden="true"><svg viewBox="0 0 500 420"><path d="M16 337c96-134 144-220 246-229 72-6 124 41 219-66M28 401c136-74 167-164 235-184 75-22 118 38 213-10" /><circle cx="262" cy="108" r="8"/><circle cx="247" cy="217" r="6"/><circle cx="481" cy="42" r="7"/></svg></div>
      <div className="container technology-page-breadcrumbs">
        <nav className="breadcrumbs" aria-label={locale === "es" ? "Ruta de navegación" : "Breadcrumbs"}>
          <Link href="/">{t.breadcrumbHome}</Link><span aria-hidden="true">/</span><span aria-current="page">{locale === "es" ? "Tecnología" : "Technology"}</span>
        </nav>
      </div>
      <div className="container technology-layout">
        <div className="technology-copy"><SectionHeading as="h1" eyebrow={t.technologyEyebrow} title={t.technologyTitle} description={t.technologyDescription} titleId="technology-title" /><p className="technology-note"><Icon name="spark" size={20} />{t.pending}</p></div>
        <div className="technology-list">
          {technology.map((item, index) => <Link href={`/detalles/${item.id}/`} className="technology-card" key={item.id}>
            <span className="technology-number">0{index + 1}</span><span className="technology-icon"><Icon name={item.icon} size={27} /></span>
            <span className="technology-card-copy"><strong>{item.name[locale]}</strong><small>{item.description[locale]}</small><em>{t.pending}</em></span>
            <Icon name="arrow" size={18} />
          </Link>)}
        </div>
      </div>
    </section>;
}
