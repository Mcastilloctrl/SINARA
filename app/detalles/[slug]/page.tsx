import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/DetailPage";
import { publishedItems as items } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return items.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((entry) => entry.id === slug);
  if (!item) return { title: "Página no encontrada" };
  return {
    title: item.name.es,
    description: item.description.es,
    alternates: { canonical: `/detalles/${item.id}/` },
    openGraph: { title: `${item.name.es} | SINARA`, description: item.description.es },
  };
}

export default async function DetailRoute({ params }: Props) {
  const { slug } = await params;
  const item = items.find((entry) => entry.id === slug);
  if (!item) notFound();
  return <DetailPage item={item} />;
}
