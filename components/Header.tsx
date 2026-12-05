"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/types";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { SearchDialog } from "@/components/SearchDialog";
import { useLanguage } from "@/components/LanguageProvider";

function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  return <div className="language-switcher" role="group" aria-label={t.language}>
    {(["es", "en"] as Locale[]).map((option, index) => <span className="language-option" key={option}>
      {index > 0 && <span className="language-divider" aria-hidden="true">|</span>}
      <button type="button" onClick={() => setLocale(option)} aria-pressed={locale === option}>{option.toUpperCase()}</button>
    </span>)}
  </div>;
}

export function Header() {
  const { t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return <>
    <a href="#contenido" className="skip-link">{t.skip}</a>
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <div className="header-actions">
          <button className="header-search" type="button" onClick={() => setSearchOpen(true)} aria-label={t.search}><Icon name="search" size={19} /></button>
          <LanguageSwitcher />
          <Link className="header-contact" href="/#contacto">{t.headerContact}<Icon name="arrow" size={15} /></Link>
        </div>
      </div>
    </header>
    <SearchDialog open={searchOpen} onClose={closeSearch} />
  </>;
}
