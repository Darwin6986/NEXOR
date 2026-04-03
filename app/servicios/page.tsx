import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Servicios | NEXOR TECHNOLOGY",
  description:
    "Desarrollo de software a medida, desarrollo web, agentes de inteligencia artificial y soporte TI para empresas.",
};

const services = [
  {
    href: "/servicios/software-a-medida",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tag: "01",
    title: "Software a medida",
    description:
      "Desarrollamos sistemas ERP, CRM y plataformas empresariales completamente adaptadas a tus procesos. Arquitectura escalable, despliegue en la nube e integraciones API.",
    features: ["ERP y CRM", "Plataformas SaaS", "APIs y microservicios", "Cloud deployment"],
    cta: "Solicitar cotización",
  },
  {
    href: "/servicios/desarrollo-web",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    tag: "02",
    title: "Desarrollo web",
    description:
      "Sitios corporativos, e-commerce, landing pages y aplicaciones web progresivas con diseño responsivo, SEO optimizado y alto rendimiento.",
    features: ["E-commerce", "Landing pages", "PWAs", "SEO técnico"],
    cta: "Quiero mi sitio web",
  },
  {
    href: "/servicios/agentes-ia",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    tag: "03",
    title: "Agentes de IA",
    description:
      "Automatizamos procesos de ventas y atención con agentes inteligentes integrados en WhatsApp, Instagram y otras plataformas. Respuestas 24/7 sin intervención humana.",
    features: ["WhatsApp & Instagram", "Calificación de leads", "Reservas automáticas", "Integración CRM"],
    cta: "Automatizar mi negocio",
  },
  {
    href: "/servicios/soporte-ti",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    tag: "04",
    title: "Soporte y mantenimiento TI",
    description:
      "Mantenimiento preventivo, actualizaciones de seguridad, configuración de redes e infraestructura y soporte técnico continuo para mantener tu operación sin interrupciones.",
    features: ["Mantenimiento preventivo", "Seguridad", "Monitoreo 24/7", "Soporte técnico"],
    cta: "Solicitar soporte",
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Servicios
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Soluciones tecnológicas{" "}
            <span className="gradient-text">completas</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-2xl mx-auto">
            Cubrimos todo el ciclo tecnológico de tu empresa: desde el desarrollo hasta el soporte continuo.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((service, i) => (
            <div
              key={service.href}
              className={`card-glass p-8 md:p-12 hover:border-cyan-400/15 transition-all duration-300 group ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Icon + tag */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-cyan-400/8 border border-cyan-400/15 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/15 transition-colors">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-cyan-400/60 tracking-widest">{service.tag}</span>
                    <span className="w-8 h-px bg-cyan-400/20" />
                  </div>
                  <h2 className="font-display font-700 text-3xl text-white mb-4">{service.title}</h2>
                  <p className="text-slate-400 font-body font-300 text-lg leading-relaxed mb-6 max-w-2xl">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.features.map((f) => (
                      <span key={f} className="px-3 py-1.5 bg-white/5 border border-white/8 rounded-lg text-slate-300 text-sm font-body font-500">
                        {f}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={service.href}
                    className="btn-primary inline-flex"
                  >
                    {service.cta}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
