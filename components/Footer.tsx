"use client";

import Link from "next/link";
import { navigation } from "@/lib/content";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale, t } = useLanguage();
  return <footer className="site-footer">
    <div className="footer-network" aria-hidden="true">
      <svg viewBox="0 0 1440 190" preserveAspectRatio="none">
        <path d="M0 126C208 40 352 56 526 112s318 49 476-11S1295 15 1440 70" />
        <path d="M0 148c233-88 371-40 537 10s298 31 446-21 303-73 457-24" />
        <circle cx="224" cy="67" r="7" /><circle cx="1000" cy="100" r="6" /><circle cx="1264" cy="36" r="8" />
      </svg>
    </div>
    <div className="footer-main">
      <div className="footer-brand-block">
        <Logo />
        <p className="footer-tagline">— {t.tagline} —</p>
        <p className="footer-note">{t.footerNote}</p>
      </div>
      <div className="footer-column">
        <h2>{t.footerLinks}</h2>
        <nav aria-label={t.footerLinks}>{navigation[locale].map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
      </div>
      <div className="footer-column footer-social">
        <h2>{t.follow}</h2>
        <p>{t.socialPending}</p>
        <div className="social-placeholder" aria-label={t.socialPending}>
          <span><Icon name="instagram" size={19} /></span>
          <span><Icon name="facebook" size={18} /></span>
          <span><Icon name="youtube" size={18} /></span>
        </div>
        <span className="footer-social-caption">{locale === "es" ? "Perfiles de ejemplo · no son enlaces oficiales" : "Example profiles · not official links"}</span>
      </div>
    </div>
    <div className="footer-bottom">
      <p>{t.copyright}</p>
      <p className="footer-bottom-mark">S · {locale === "es" ? "Movimiento con sentido" : "Movement with meaning"}</p>
    </div>
  </footer>;
}
