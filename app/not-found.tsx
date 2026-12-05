import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><p className="eyebrow">SINARA · 404</p><h1>Este camino aún no existe.</h1><p>La página que buscas no está disponible.</p><Link className="button button-olive" href="/">Volver al inicio</Link></section>;
}
