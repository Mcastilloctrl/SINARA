import { Icon } from "@/components/Icon";
import type { Locale, SiteItem } from "@/types";

export function ItemCard({ item, locale }: { item: SiteItem; locale: Locale }) {
  return <article className="item-card item-card-static" aria-labelledby={`item-${item.id}`}>
    <span className="item-card-icon"><Icon name={item.icon} size={26} /></span>
    <span className="item-card-content"><strong id={`item-${item.id}`}>{item.name[locale]}</strong><span>{item.description[locale]}</span></span>
  </article>;
}
