import type { Metadata } from "next";
import { SpecialtiesPage } from "@/components/SpecialtiesPage";

export const metadata: Metadata = {
  title: "Especialidades",
  description: "Conoce las especialidades de SINARA y su enfoque de atención integral.",
  alternates: { canonical: "/especialidades/" },
  openGraph: {
    title: "Especialidades | SINARA",
    description: "Conoce las especialidades de SINARA y su enfoque de atención integral.",
    url: "/especialidades/",
  },
};

export default function Page() {
  return <SpecialtiesPage />;
}
