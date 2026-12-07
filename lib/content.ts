export * from "@/data/site-content";

import { publishedItems } from "@/data/site-content";

export const detailItems = publishedItems.filter((item) => item.category === "technology");
