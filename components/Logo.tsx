import Link from "next/link";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 58" fill="none" aria-hidden="true">
      <path d="M8 34C35 7 55 4 82 22c25 16 38 22 57 6 9-8 20-8 32-2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 34c25 15 43 15 67-2 24-16 40-19 63-6 10 6 20 8 33 2" stroke="currentColor" strokeWidth="1.1" opacity=".74" />
      <path d="M21 28c23-8 38-4 58 10 19 13 34 13 53 0 14-10 24-12 39-7" stroke="currentColor" strokeWidth="1" opacity=".52" />
      <circle cx="8" cy="34" r="4.2" fill="var(--olive)" />
      <circle cx="51" cy="12" r="4.1" fill="var(--terracotta)" />
      <circle cx="82" cy="22" r="3.6" fill="var(--olive)" />
      <circle cx="139" cy="28" r="4.3" fill="var(--terracotta)" />
      <circle cx="171" cy="26" r="4.1" fill="var(--terracotta)" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link className={`brand ${className}`} href="/" aria-label="SINARA, inicio">
      <BrandMark className="brand-mark" />
      <span className="brand-word">SINARA</span>
      <span className="brand-caption">Centro de Rehabilitación Neuro-Motriz</span>
    </Link>
  );
}
