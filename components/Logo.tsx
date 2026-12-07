import Image from "next/image";
import Link from "next/link";
import { publicAsset } from "@/lib/site-config";

export function Isotipo({ className = "", decorative = false }: { className?: string; decorative?: boolean }) {
  return <Image className={className} src={publicAsset("/sinara-isotipo.svg")} alt={decorative ? "" : "Isotipo de SINARA"} width={512} height={512} />;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link className={`brand ${className}`} href="/" aria-label="SINARA, inicio">
      <Isotipo className="brand-isotipo" decorative />
      <span className="brand-type">
        <span className="brand-word">SINARA</span>
        <span className="brand-caption">Centro de Rehabilitación Neuro-Motriz</span>
      </span>
    </Link>
  );
}
