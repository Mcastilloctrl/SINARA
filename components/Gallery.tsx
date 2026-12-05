"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gallery } from "@/lib/content";
import { Artwork } from "@/components/Artwork";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

export function Gallery() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const categories = useMemo(() => [...new Map(gallery.map((item) => [item.category[locale], item.category[locale]])).values()], [locale]);
  const visibleItems = filter === "all" ? gallery : gallery.filter((item) => item.category[locale] === filter);
  const activeIndex = gallery.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? gallery[activeIndex] : null;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const isOpen = Boolean(active);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.classList.add("dialog-open");
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowRight") setActiveId(gallery[(activeIndexRef.current + 1) % gallery.length].id);
      if (event.key === "ArrowLeft") setActiveId(gallery[(activeIndexRef.current - 1 + gallery.length) % gallery.length].id);
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])");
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
  }, [isOpen]);

  function showNext(direction: -1 | 1) {
    const nextIndex = (activeIndex + direction + gallery.length) % gallery.length;
    setActiveId(gallery[nextIndex].id);
  }

  return <>
    <section className="section gallery-section" id="galeria" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} description={t.galleryDescription} titleId="gallery-title" centered />
        <div className="gallery-filters" role="group" aria-label={locale === "es" ? "Filtrar galería" : "Filter gallery"}>
          <button className={filter === "all" ? "is-active" : ""} onClick={() => setFilter("all")} type="button">{t.all}</button>
          {categories.map((category) => <button className={filter === category ? "is-active" : ""} onClick={() => setFilter(category)} type="button" key={category}>{category}</button>)}
        </div>
        <div className="gallery-grid">
          {visibleItems.map((item) => <button className={`gallery-card gallery-${item.shape}`} type="button" onClick={() => setActiveId(item.id)} key={item.id} aria-label={`${item.caption[locale]}. ${t.galleryPlaceholder}`}>
            <span className={`gallery-art art-${item.scene}`}><Artwork scene={item.scene} /></span>
            <span className="gallery-card-overlay"><span className="gallery-caption">{item.caption[locale]}</span><span className="gallery-plus" aria-hidden="true">+</span></span>
            <span className="gallery-concept-tag">{t.galleryPlaceholder}</span>
          </button>)}
        </div>
        <p className="gallery-note"><span className="gallery-note-line" />{t.spacesNote}</p>
      </div>
    </section>

    {active && <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setActiveId(null)}>
      <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`${active.caption[locale]} · ${t.galleryPlaceholder}`} aria-roledescription="slide" tabIndex={-1}>
        <button ref={closeRef} type="button" className="icon-button lightbox-close" aria-label={t.galleryClose} onClick={() => setActiveId(null)}><Icon name="close" size={22} /></button>
        <button type="button" className="lightbox-arrow lightbox-prev" onClick={() => showNext(-1)} aria-label={t.galleryPrevious}><Icon name="arrow" size={22} /></button>
        <div className="lightbox-image"><Artwork scene={active.scene} /></div>
        <button type="button" className="lightbox-arrow lightbox-next" onClick={() => showNext(1)} aria-label={t.galleryNext}><Icon name="arrow" size={22} /></button>
        <div className="lightbox-caption"><span>{active.category[locale]}</span><h2>{active.caption[locale]}</h2><p>{t.galleryPlaceholder}</p></div>
        <p className="lightbox-count">{String(activeIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</p>
      </div>
    </div>}
  </>;
}
