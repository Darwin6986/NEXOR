import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | NEXOR TECHNOLOGY",
  description: "Artículos, guías y recursos sobre tecnología, desarrollo de software, IA y transformación digital.",
};

export default function BlogPage() {
  return (
    <section className="pt-36 pb-24 bg-navy-950 relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="section-tag">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
          Blog
        </span>
        <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
          Próximamente
        </h1>
        <p className="text-slate-400 text-xl font-body font-300 max-w-xl mx-auto mb-10">
          Estamos preparando artículos y guías sobre tecnología, automatización e inteligencia artificial para empresas.
        </p>
        <Link href="/" className="btn-secondary">
          ← Volver al inicio
        </Link>
      </div>
    </section>
  );
}
