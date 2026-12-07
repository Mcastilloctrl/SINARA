import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { Locale, SiteItem } from "@/types";

export function ItemCard({ item, locale, actionLabel, variant = "default" }: { item: SiteItem; locale: Locale; actionLabel: string; variant?: "default" | "compact" }) {
  if (item.category === "specialty") {
    return <article className="item-card item-card-static" aria-labelledby={`specialty-${item.id}`}>
      <span className="item-card-icon"><Icon name={item.icon} size={26} /></span>
      <span className="item-card-content"><strong id={`specialty-${item.id}`}>{item.name[locale]}</strong><span>{item.description[locale]}</span></span>
    </article>;
  }

  return <Link className={`item-card ${variant === "compact" ? "item-card-compact" : ""}`} href={`/detalles/${item.id}/`}>
    <span className="item-card-icon"><Icon name={item.icon} size={26} /></span>
    <span className="item-card-content"><strong>{item.name[locale]}</strong><span>{item.description[locale]}</span></span>
    <span className="item-card-action" aria-hidden="true"><Icon name="arrow" size={19} /></span>
    <span className="visually-hidden">{actionLabel}</span>
  </Link>;
}
