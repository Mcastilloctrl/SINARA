import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { publicAsset, siteUrl } from "@/lib/site-config";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SINARA | Centro de Rehabilitación Neuro-Motriz",
    template: "%s | SINARA",
  },
  description: "Un centro especializado en rehabilitación neuro-motriz que acompaña procesos de recuperación, autonomía y bienestar con atención integral y humana.",
  applicationName: "SINARA",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_DO",
    url: siteUrl,
    siteName: "SINARA",
    title: "SINARA | Centro de Rehabilitación Neuro-Motriz",
    description: "Cada conexión abre una posibilidad.",
    images: ["/og-sinara.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SINARA | Centro de Rehabilitación Neuro-Motriz",
    description: "Cada conexión abre una posibilidad.",
    images: ["/og-sinara.svg"],
  },
  icons: { icon: publicAsset("/favicon.svg"), shortcut: publicAsset("/favicon.svg") },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4ebdd",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SINARA",
    description: "Centro de Rehabilitación Neuro-Motriz",
    url: siteUrl,
  };

  return <html lang="es">
    <body>
      <LanguageProvider>
        <div className="site-frame">
          <Header />
          <main id="contenido" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
      </LanguageProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
  </html>;
}
