"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { publishedItems as items } from "@/lib/content";
import { Icon } from "@/components/Icon";
import { useLanguage } from "@/components/LanguageProvider";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const normalizedQuery = query.trim().toLocaleLowerCase(locale);

  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    const contentResults = items
      .filter((item) => `${item.name[locale]} ${item.description[locale]} ${item.category === "specialty" ? "" : item.detailIntro[locale]}`.toLocaleLowerCase(locale).includes(normalizedQuery))
      .map((item) => ({ id: item.id, label: item.name[locale], description: item.description[locale], category: item.category, href: item.category === "specialty" ? null : `/detalles/${item.id}/`, icon: item.icon }));
    return contentResults.slice(0, 12);
  }, [locale, normalizedQuery]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.classList.add("dialog-open");
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("dialog-open");
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const categoryNames: Record<string, string> = {
    specialty: locale === "es" ? "Especialidades" : "Specialties",
    technology: locale === "es" ? "Tecnología" : "Technology",
  };
  const groups = [...new Set(results.map((result) => result.category))];

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <div className="search-dialog-heading">
          <div><p className="eyebrow">SINARA · {t.search}</p><h2 id="search-title">{t.searchTitle}</h2></div>
          <button className="icon-button search-close" onClick={onClose} aria-label={t.searchClose}><Icon name="close" size={22} /></button>
        </div>
        <label className="search-input-wrap">
          <Icon name="search" size={22} />
          <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder={t.searchPlaceholder} aria-label={t.searchTitle} />
          {query && <button type="button" className="search-clear" onClick={() => setQuery("")}>{locale === "es" ? "Limpiar" : "Clear"}</button>}
        </label>
        <div className="search-results" aria-live="polite">
          {!normalizedQuery && <p className="search-prompt">{locale === "es" ? "Busca en especialidades y tecnología." : "Search specialties and technology."}</p>}
          {normalizedQuery && results.length === 0 && <p className="search-prompt">{t.searchEmpty}</p>}
          {groups.map((category) => (
            <div className="search-group" key={category}>
              <h3>{categoryNames[category]}</h3>
              {results.filter((result) => result.category === category).map((result) => {
                const content = <>
                  <span className="search-result-icon"><Icon name={result.icon} size={19} /></span>
                  <span className="search-result-copy"><strong>{result.label}</strong><small>{result.description}</small></span>
                </>;
                return result.href
                  ? <Link className="search-result" href={result.href} onClick={onClose} key={result.id}>{content}<Icon name="arrow" size={18} /></Link>
                  : <article className="search-result search-result-static" key={result.id}>{content}</article>;
              })}
            </div>
          ))}
        </div>
        <p className="search-dialog-hint">{t.searchHint}</p>
      </section>
    </div>
  );
}
