import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Soporte y Mantenimiento TI | NEXOR TECHNOLOGY",
  description:
    "Soporte técnico integral: mantenimiento preventivo, seguridad, redes, infraestructura y monitoreo continuo para empresas.",
};

const features = [
  { title: "Mantenimiento preventivo", desc: "Revisiones periódicas de hardware y software para prevenir fallas antes de que ocurran." },
  { title: "Actualizaciones de seguridad", desc: "Parches, actualizaciones y hardening de sistemas para proteger tu información crítica." },
  { title: "Configuración de redes", desc: "Diseño, instalación y optimización de redes LAN/WAN, WiFi empresarial y VPNs." },
  { title: "Monitoreo 24/7", desc: "Supervisión continua de servidores, servicios y aplicaciones con alertas en tiempo real." },
  { title: "Soporte remoto y presencial", desc: "Asistencia técnica inmediata por TeamViewer, Zoom o visita técnica según la urgencia." },
  { title: "Gestión de backups", desc: "Estrategias de respaldo automático y recuperación ante desastres para datos críticos." },
];

const plans = [
  {
    name: "Básico",
    desc: "Para pequeñas empresas con necesidades de soporte esporádico.",
    items: ["Soporte remoto hasta 10h/mes", "Mantenimiento preventivo trimestral", "Actualizaciones de seguridad", "Tiempo de respuesta 24h"],
    highlighted: false,
  },
  {
    name: "Profesional",
    desc: "Para empresas en crecimiento que necesitan soporte confiable.",
    items: ["Soporte remoto hasta 30h/mes", "Mantenimiento preventivo mensual", "Monitoreo de servidores", "Tiempo de respuesta 4h", "Gestión de backups"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    desc: "Para operaciones críticas que no pueden permitirse tiempo de inactividad.",
    items: ["Soporte ilimitado", "Mantenimiento preventivo semanal", "Monitoreo 24/7 + alertas", "Tiempo de respuesta 1h", "Gestor de cuenta dedicado", "Infraestructura cloud incluida"],
    highlighted: false,
  },
];

export default function SoporteTIPage() {
  return (
    <>
      <section className="pt-36 pb-20 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Link href="/servicios" className="text-slate-500 hover:text-slate-300 text-sm font-body transition-colors">Servicios</Link>
            <span className="text-slate-700">/</span>
            <span className="text-cyan-400 text-sm font-body">Soporte TI</span>
          </div>
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Soporte y mantenimiento TI
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
            Tu infraestructura{" "}
            <span className="gradient-text">siempre activa</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-3xl leading-relaxed mb-6">
            Brindamos soporte técnico integral para mantener la tecnología de tu empresa funcionando
            de forma óptima, segura y sin interrupciones inesperadas.
          </p>
          <p className="text-slate-400 font-body font-300 max-w-3xl leading-relaxed mb-10">
            Desde el mantenimiento preventivo de equipos hasta la gestión de infraestructura en la nube,
            nuestro equipo técnico está disponible para resolver cualquier incidencia con rapidez y profesionalismo.
            Trabajamos con planes mensuales que se adaptan al tamaño y necesidades de tu empresa, garantizando
            tiempos de respuesta definidos y gestión proactiva de tu entorno tecnológico. No esperes a que
            algo falle para buscar soporte; con NEXOR TECHNOLOGY lo prevenimos antes de que impacte tu operación.
          </p>
          <Link href="/contacto" className="btn-primary text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Solicitar soporte
          </Link>
        </div>
      </section>

      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">Qué cubrimos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card-glass p-6 hover:border-cyan-400/20 transition-all duration-200">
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

      {/* Plans */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">Planes de soporte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.map((p) => (
              <div key={p.name} className={`card-glass p-8 flex flex-col transition-all duration-200 ${p.highlighted ? "border-cyan-400/25 glow-cyan" : "hover:border-white/12"}`}>
                {p.highlighted && (
                  <div className="mb-4">
                    <span className="bg-cyan-400/20 text-cyan-400 text-xs font-mono px-2.5 py-1 rounded-full border border-cyan-400/20">Recomendado</span>
                  </div>
                )}
                <h3 className="font-display font-700 text-white text-xl mb-2">{p.name}</h3>
                <p className="text-slate-400 text-sm font-body font-300 mb-6">{p.desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm font-body text-slate-300">
                      <svg className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contacto" className={p.highlighted ? "btn-primary justify-center" : "btn-outline justify-center"}>
                  Solicitar plan
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm font-body mt-6">
            Planes personalizados disponibles. <Link href="/contacto" className="text-cyan-400 hover:text-cyan-300 transition-colors">Contáctanos para una cotización →</Link>
          </p>
        </div>
      </section>

      <CTASection
        title="Protege la continuidad de tu negocio"
        subtitle="Soporte técnico profesional que previene problemas antes de que afecten tu operación."
        primaryLabel="Solicitar soporte"
        secondaryLabel="Ver todos los servicios"
        secondaryHref="/servicios"
      />
    </>
  );
}
