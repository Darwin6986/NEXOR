import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Desarrollo Web | NEXOR TECHNOLOGY",
  description:
    "Sitios web profesionales, e-commerce, landing pages y PWAs. Diseño responsivo, SEO optimizado y alto rendimiento.",
};

const features = [
  { title: "Diseño responsivo", desc: "Tu sitio se ve perfecto en móvil, tablet y desktop, adaptado a todos los tamaños." },
  { title: "SEO optimizado", desc: "Estructura técnica, velocidad y metadatos correctos para posicionarte en Google." },
  { title: "Alto rendimiento", desc: "Core Web Vitals optimizados, carga ultrarrápida y puntuaciones Lighthouse perfectas." },
  { title: "Panel de administración", desc: "CMS personalizado o integración con Sanity, Strapi o WordPress según tu preferencia." },
  { title: "Integración de pagos", desc: "Mercado Pago, Stripe, PayPal y más plataformas de cobro en línea." },
  { title: "PWA", desc: "Aplicaciones web progresivas que funcionan offline y se instalan como apps nativas." },
];

const types = [
  { title: "Sitio corporativo", desc: "Presencia profesional con páginas de servicios, equipo, blog y contacto." },
  { title: "E-commerce", desc: "Tienda en línea completa con catálogo, carrito, pagos y gestión de pedidos." },
  { title: "Landing page", desc: "Páginas de conversión optimizadas para campañas publicitarias y captación de leads." },
  { title: "Portal web", desc: "Plataformas con login, perfiles, dashboards y funcionalidades avanzadas." },
];

export default function DesarrolloWebPage() {
  return (
    <>
      <section className="pt-36 pb-20 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Link href="/servicios" className="text-slate-500 hover:text-slate-300 text-sm font-body transition-colors">Servicios</Link>
            <span className="text-slate-700">/</span>
            <span className="text-cyan-400 text-sm font-body">Desarrollo web</span>
          </div>
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Desarrollo web
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
            Sitios web que{" "}
            <span className="gradient-text">convierten</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-3xl leading-relaxed mb-6">
            Diseñamos y desarrollamos presencias web profesionales: desde sitios corporativos hasta e-commerce complejos
            y aplicaciones web progresivas. Cada proyecto está optimizado para rendimiento, SEO y conversión.
          </p>
          <p className="text-slate-400 font-body font-300 max-w-3xl leading-relaxed mb-10">
            Utilizamos las tecnologías más modernas del mercado (Next.js, React, Tailwind) para garantizar
            velocidad de carga superior y experiencias de usuario excepcionales. Tu sitio estará listo para
            competir en buscadores desde el primer día con estructura semántica correcta, metadatos optimizados
            y Core Web Vitals en verde. Incluimos panel de administración de contenidos para que puedas actualizar
            tu web de forma autónoma sin depender de un desarrollador.
          </p>
          <Link href="/contacto" className="btn-primary text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Quiero mi sitio web
          </Link>
        </div>
      </section>

      {/* Types */}
      <section className="py-16 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">Tipos de proyectos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {types.map((t) => (
              <div key={t.title} className="card-glass p-6 hover:border-cyan-400/20 transition-all duration-200 text-center">
                <h3 className="font-display font-600 text-white mb-3">{t.title}</h3>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">Qué incluye</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card-glass p-6 hover:border-cyan-400/20 transition-all duration-200 group">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-600 text-white">{f.title}</h3>
                </div>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed pl-8">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Necesitas un sitio web profesional?"
        subtitle="Te ayudamos a construir tu presencia digital desde cero o a renovar la que ya tienes."
        primaryLabel="Quiero mi sitio web"
        secondaryLabel="Ver todos los servicios"
        secondaryHref="/servicios"
      />
    </>
  );
}
