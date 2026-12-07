export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const contactPhone = { display: "809-123-4567", href: "tel:+18091234567" };

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://sinara-centro-rehabilitacion.macastilloff.chatgpt.site"
).replace(/\/$/, "");

export function publicAsset(path: string) {
  return `${basePath}${path}`;
}
