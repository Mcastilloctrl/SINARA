export type Locale = "es" | "en";
export type IconName =
  | "arrow"
  | "menu"
  | "close"
  | "search"
  | "pin"
  | "phone"
  | "mail"
  | "instagram"
  | "facebook"
  | "youtube"
  | "movement"
  | "hands"
  | "speech"
  | "brain"
  | "sun"
  | "person"
  | "leaf"
  | "gym"
  | "group"
  | "door"
  | "spark"
  | "check"
  | "heart";

export type LocalizedText = Record<Locale, string>;

export interface SiteItem {
  id: string;
  icon: IconName;
  name: LocalizedText;
  description: LocalizedText;
  category: "specialty" | "treatment" | "space" | "technology";
  detailIntro: LocalizedText;
  isPlaceholder?: boolean;
}

export interface GalleryItem {
  id: string;
  scene: "studio" | "therapy" | "garden" | "sensory" | "hall" | "movement";
  category: LocalizedText;
  caption: LocalizedText;
  shape: "wide" | "portrait" | "square";
}
