import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Software a medida",
    description:
      "Desarrollamos sistemas ERP, CRM y plataformas personalizadas adaptadas exactamente a los procesos de tu empresa, con arquitectura escalable y despliegue en la nube.",
    href: "/servicios/software-a-medida",
    ctaLabel: "Ver software a medida",
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Desarrollo web",
    description:
      "Sitios web profesionales, e-commerce, landing pages y aplicaciones web progresivas optimizadas para conversión, velocidad y posicionamiento SEO.",
    href: "/servicios/desarrollo-web",
    ctaLabel: "Ver desarrollo web",
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Agentes de IA",
    description:
      "Automatizamos procesos con agentes inteligentes integrados en WhatsApp, Instagram y más. Atención 24/7, calificación de leads y ventas sin intervención humana.",
    href: "/servicios/agentes-ia",
    ctaLabel: "Ver agentes de IA",
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Soporte y mantenimiento TI",
    description:
      "Mantenimiento preventivo, actualizaciones de seguridad, configuración de redes, monitoreo de infraestructura y soporte técnico continuo para tu empresa.",
    href: "/servicios/soporte-ti",
    ctaLabel: "Ver soporte TI",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 relative" id="servicios">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="3" />
            </svg>
            Nuestros servicios
          </span>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-5">
            Todo lo que tu empresa{" "}
            <span className="gradient-text">necesita</span>
          </h2>
          <p className="text-slate-400 text-lg font-body font-300 max-w-2xl mx-auto">
            Desde el desarrollo inicial hasta el soporte continuo, cubrimos todo el ciclo tecnológico de tu negocio.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
