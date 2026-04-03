import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Casos de éxito | NEXOR TECHNOLOGY",
  description: "Conoce cómo hemos ayudado a empresas a crecer con tecnología.",
};

export default function CasosDeExitoPage() {
  return (
    <section className="pt-36 pb-24 bg-navy-950 relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="section-tag">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
          Casos de éxito
        </span>
        <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
          Próximamente
        </h1>
        <p className="text-slate-400 text-xl font-body font-300 max-w-xl mx-auto mb-10">
          Pronto compartiremos los resultados concretos que hemos logrado junto a nuestros clientes.
        </p>
        <Link href="/" className="btn-secondary">
          ← Volver al inicio
        </Link>
      </div>
    </section>
  );
}
