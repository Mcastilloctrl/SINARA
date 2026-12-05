import type { IconName, Locale, LocalizedText } from "@/types";

/** Bilingual content shape for a future API/CMS connection. */
export interface CMSContentRecord {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  content: LocalizedText;
  image?: string;
  icon?: IconName;
  active: boolean;
  order: number;
}

export interface CMSFAQRecord {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  category: string;
  active: boolean;
  order: number;
}

export interface CMSContentSource {
  getCollection<T>(collection: string, locale: Locale): Promise<T[]>;
  getById<T>(collection: string, id: string, locale: Locale): Promise<T | null>;
}
