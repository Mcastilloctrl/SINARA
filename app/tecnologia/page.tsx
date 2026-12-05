import type { Metadata } from "next";
import { TechnologyPage } from "@/components/TechnologyPage";

export const metadata: Metadata = {
  title: "Tecnología",
  description: "Equipamiento clínico, herramientas terapéuticas y recursos de evaluación de SINARA, con información revisada por el centro.",
  alternates: { canonical: "/tecnologia/" },
  openGraph: {
    title: "Tecnología | SINARA",
    description: "Herramientas al servicio de la atención y la recuperación.",
    url: "/tecnologia/",
  },
};

export default function Page() {
  return <TechnologyPage />;
}
