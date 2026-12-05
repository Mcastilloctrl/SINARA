"use client";

import Link from "next/link";
import Image from "next/image";
import { publicAsset } from "@/lib/site-config";
import { navigation } from "@/lib/content";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { Artwork } from "@/components/Artwork";

export function HomePage() {
  const { locale, t } = useLanguage();

  return <>
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="eyebrow-node" />{t.heroEyebrow}</p>
          <div className="hero-brand"><Image src={publicAsset("/sinara-logo.png")} alt="SINARA" width={1905} height={825} preload /></div>
          <p className="hero-brand-caption">{t.brandDescriptor}</p>
          <h1 id="hero-title">{t.heroTitle}</h1>
          <p className="hero-description">{t.heroDescription}</p>
          <div className="hero-actions">
            <a className="button button-olive" href="#nosotros">{t.heroPrimary}<Icon name="arrow" size={17} /></a>
            <Link className="button button-outline" href="/especialidades/">{t.heroSecondary}</Link>
          </div>
        </div>
        <nav className="hero-navigation" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
          <ol>
            {navigation[locale].map((link, index) => <li key={link.href}>
              <Link href={link.href}>
                <span className="hero-navigation-index" aria-hidden="true">0{index + 1}</span>
                <span>{link.label}</span>
                <Icon name="arrow" size={22} />
              </Link>
            </li>)}
          </ol>
        </nav>
        <div className="hero-bottom-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none"><path d="M0 94c159-63 241-45 377-12 143 35 268 37 418-22 189-75 337-45 645 15v65H0Z" fill="currentColor" /><path d="M0 94c159-63 241-45 377-12 143 35 268 37 418-22 189-75 337-45 645 15" fill="none" stroke="#c66f47" strokeWidth="2" /></svg>
        </div>
      </div>
    </section>

    <section className="promise-strip" aria-label={t.promiseKicker}>
      <div className="container promise-inner">
        <div className="promise-mark"><Icon name="heart" size={24} /></div>
        <div><p className="eyebrow">{t.promiseKicker}</p><h2>{t.promiseTitle}</h2></div>
        <p className="promise-description">{t.promiseDescription}</p>
      </div>
    </section>

    <section className="section about-section" id="nosotros" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-copy">
          <SectionHeading eyebrow={t.storyLabel} title={t.aboutTitle} titleId="about-title" />
          <p className="about-lead">{t.aboutDescription}</p>
          <a className="text-link" href="#filosofia">{locale === "es" ? "Nuestra forma de acompañar" : "Our approach to care"}<Icon name="arrow" size={17} /></a>
          <div className="about-values" id="filosofia">
            <article><span className="value-number">01</span><h3>{t.missionTitle}</h3><p>{t.missionText}</p></article>
            <article><span className="value-number">02</span><h3>{t.visionTitle}</h3><p>{t.visionText}</p></article>
          </div>
        </div>
        <div className="about-visual">
          <div className="about-letter" aria-hidden="true">S</div>
          <div className="about-art"><Artwork scene="hall" /></div>
          <svg className="about-orbit" viewBox="0 0 320 320" fill="none" aria-hidden="true"><circle cx="160" cy="160" r="142" /><path d="M35 89c75-87 116-63 168-2 30 35 53 45 95 28" /><circle cx="37" cy="88" r="7" /><circle cx="203" cy="87" r="8" /><circle cx="297" cy="115" r="7" /></svg>
          <span className="art-caption">{t.conceptLabel}</span>
        </div>
      </div>
    </section>

    <section className="contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="contact-curve" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 75c156-60 250-54 406-7s286 34 432-21 345-69 602-1v74H0Z"/><path d="M0 75c156-60 250-54 406-7s286 34 432-21 345-69 602-1"/></svg></div>
      <div className="container contact-layout">
        <div className="contact-copy"><SectionHeading eyebrow={t.contactEyebrow} title={t.contactTitle} description={t.contactDescription} titleId="contact-title" tone="light" />
          <p className="contact-note"><span />{t.contactNote}</p>
        </div>
        <div className="contact-details">
          <div className="contact-detail"><span><Icon name="pin" size={21} /></span><div><small>{t.address}</small><p>{t.locationPending}</p></div></div>
          <div className="contact-detail"><span><Icon name="phone" size={21} /></span><div><small>{t.phone}</small><p>{t.phonePending}</p></div></div>
          <div className="contact-detail"><span><Icon name="mail" size={21} /></span><div><small>{t.email}</small><p>{t.emailPending}</p></div></div>
          <div className="contact-detail"><span><Icon name="heart" size={21} /></span><div><small>{t.social}</small><p>{t.socialPending}</p></div></div>
        </div>
      </div>
    </section>
  </>;
}
