"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { Artwork } from "@/components/Artwork";
import type { SiteItem } from "@/types";

export function DetailPage({ item }: { item: SiteItem }) {
  const { locale, t } = useLanguage();
  const categoryLabel = {
    specialty: locale === "es" ? "Especialidad" : "Specialty",
    treatment: locale === "es" ? "Tratamiento y terapia" : "Treatment and therapy",
    space: locale === "es" ? "Espacio" : "Space",
    technology: locale === "es" ? "Tecnología" : "Technology",
  }[item.category];

  return <article className="detail-page">
    <div className="detail-hero">
      <div className="container detail-hero-inner">
        <nav className="breadcrumbs" aria-label={locale === "es" ? "Ruta de navegación" : "Breadcrumbs"}>
          <Link href="/">{t.breadcrumbHome}</Link><span aria-hidden="true">/</span><span>{categoryLabel}</span>
        </nav>
        <div className="detail-heading-grid">
          <div className="detail-heading-copy">
            <p className="eyebrow"><span className="eyebrow-node" />{categoryLabel}</p>
            <h1>{item.name[locale]}</h1>
            <p>{item.detailIntro[locale]}</p>
            <Link className="button button-olive" href="/#contacto">{t.headerContact}<Icon name="arrow" size={17} /></Link>
          </div>
          <div className="detail-art"><Artwork scene={item.category === "space" ? "studio" : item.category === "technology" ? "sensory" : "therapy"} /><span>{t.conceptLabel}</span></div>
        </div>
      </div>
      <div className="detail-curve" aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0 71c190-54 310-35 455-5 173 36 299 32 463-17 184-55 316-46 522-4v55H0Z"/><path d="M0 71c190-54 310-35 455-5 173 36 299 32 463-17 184-55 316-46 522-4"/></svg></div>
    </div>
    <section className="detail-related"><div className="container detail-related-inner"><span className="eyebrow">SINARA · {t.tagline}</span><Link href={item.category === "specialty" ? "/especialidades/" : "/tecnologia/"} className="text-link">{item.category === "specialty" ? (locale === "es" ? "Volver a especialidades" : "Back to specialties") : (locale === "es" ? "Volver a tecnología" : "Back to technology")}<Icon name="arrow" size={17} /></Link></div></section>
  </article>;
}
