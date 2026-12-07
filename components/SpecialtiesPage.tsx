"use client";

import Link from "next/link";
import { publishedItems } from "@/lib/content";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { ItemCard } from "@/components/ItemCard";

const specialties = publishedItems.filter((item) => item.category === "specialty");

export function SpecialtiesPage() {
  const { locale, t } = useLanguage();

  return <section className="section specialties-section specialties-page" aria-labelledby="specialties-title">
    <div className="container">
      <nav className="breadcrumbs" aria-label={locale === "es" ? "Ruta de navegación" : "Breadcrumbs"}>
        <Link href="/">{t.breadcrumbHome}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.specialtiesTitle}</span>
      </nav>
      <div className="section-topline">
        <SectionHeading as="h1" eyebrow={t.specialtiesEyebrow} title={t.specialtiesTitle} description={t.specialtiesDescription} titleId="specialties-title" />
      </div>
      <div className="specialty-grid">
        {specialties.map((item, index) => <div className="specialty-cell" key={item.id} style={{ animationDelay: `${index * 60}ms` }}>
          <ItemCard item={item} locale={locale} actionLabel={t.detailLink} />
        </div>)}
      </div>
    </div>
  </section>;
}
