"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

export function FAQ() {
  const { locale, t } = useLanguage();
  const [active, setActive] = useState<number | null>(0);
  const labels = t.faqCategories as Record<string, string>;
  return <section className="section faq-section" id="faq" aria-labelledby="faq-title">
    <div className="container faq-layout">
      <div className="faq-intro">
        <SectionHeading eyebrow={t.faqEyebrow} title={t.faqTitle} description={t.faqDescription} />
        <div className="faq-decoration" aria-hidden="true"><span>S</span><svg viewBox="0 0 220 110"><path d="M5 62c35-51 69-39 100-5s59 42 110 0" /><circle cx="30" cy="39" r="5" /><circle cx="104" cy="57" r="5" /><circle cx="183" cy="78" r="6" /></svg></div>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => <article className={`faq-item ${active === index ? "is-open" : ""}`} key={faq.question.es}>
          <button className="faq-question" type="button" aria-expanded={active === index} aria-controls={`faq-answer-${index}`} onClick={() => setActive(active === index ? null : index)}>
            <span className="faq-question-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="faq-question-copy"><small>{labels[faq.category] ?? t.photoCategory}</small><strong>{faq.question[locale]}</strong></span>
            <span className="faq-toggle" aria-hidden="true"><span /><span /></span>
          </button>
          <div className="faq-answer" id={`faq-answer-${index}`} hidden={active !== index}><p>{faq.answer[locale]}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
