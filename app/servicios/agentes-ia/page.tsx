import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Agentes de Inteligencia Artificial | NEXOR TECHNOLOGY",
  description:
    "Automatización inteligente con agentes de IA para WhatsApp, Instagram y más. Atención 24/7, calificación de leads y ventas automáticas.",
};

const features = [
  { title: "Respuestas 24/7", desc: "Tu agente atiende clientes en cualquier momento, incluso fuera de horario laboral, sin demoras." },
  { title: "Calificación de leads", desc: "El agente filtra y clasifica prospectos automáticamente, enviando solo los más valiosos a tu equipo." },
  { title: "Automatización de ventas", desc: "Flujos de ventas automatizados que guían al cliente desde el primer contacto hasta el cierre." },
  { title: "Reservas y agendamiento", desc: "Integración con Google Calendar o tu sistema para que los clientes agenden directamente." },
  { title: "Integración de APIs", desc: "Conectamos el agente con tu CRM, ERP o cualquier sistema existente para acceso a datos en tiempo real." },
  { title: "Multi-plataforma", desc: "Un mismo agente inteligente funcionando en WhatsApp, Instagram, Messenger y tu web simultáneamente." },
];

const useCases = [
  { title: "E-commerce", desc: "Responde consultas de productos, estado de pedidos y gestiona devoluciones automáticamente." },
  { title: "Salud y bienestar", desc: "Agenda citas médicas, envía recordatorios y gestiona consultas frecuentes de pacientes." },
  { title: "Inmobiliarias", desc: "Califica interesados, agenda visitas y envía información de propiedades de forma automática." },
  { title: "Educación", desc: "Información de cursos, inscripciones, pagos y soporte a estudiantes sin fricción." },
  { title: "Restaurantes", desc: "Reservas, menú del día, pedidos y promociones gestionadas por IA." },
  { title: "Servicios profesionales", desc: "Consultas iniciales, cotizaciones automáticas y agendamiento de asesorías." },
];

export default function AgentesIAPage() {
  return (
    <>
      <section className="pt-36 pb-20 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Link href="/servicios" className="text-slate-500 hover:text-slate-300 text-sm font-body transition-colors">Servicios</Link>
            <span className="text-slate-700">/</span>
            <span className="text-cyan-400 text-sm font-body">Agentes de IA</span>
          </div>
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Inteligencia artificial
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
            Automatiza tu negocio{" "}
            <span className="gradient-text">con IA</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-3xl leading-relaxed mb-6">
            Desarrollamos agentes de inteligencia artificial que atienden, califican y convierten clientes
            en WhatsApp, Instagram y tu sitio web, los 365 días del año sin descanso.
          </p>
          <p className="text-slate-400 font-body font-300 max-w-3xl leading-relaxed mb-10">
            Nuestros agentes no son simples chatbots con respuestas predefinidas. Utilizamos modelos de lenguaje
            avanzados que comprenden el contexto de la conversación, se adaptan al tono de tu marca y toman
            decisiones inteligentes en tiempo real. Se integran con tu CRM, calendario, sistema de pagos y
            cualquier API externa para ofrecer una experiencia completamente personalizada a cada cliente.
            El resultado: más ventas, menor carga operativa y clientes más satisfechos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contacto" className="btn-primary text-base px-8 py-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Automatizar mi negocio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats highlight */}
      <section className="py-12 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "70%", label: "reducción en consultas manuales" },
              { val: "24/7", label: "disponibilidad del agente" },
              { val: "3×", label: "más leads calificados" },
              { val: "48h", label: "tiempo de implementación" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display font-700 text-3xl text-cyan-400 mb-2">{s.val}</div>
                <div className="text-slate-400 text-sm font-body font-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">Capacidades del agente</h2>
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

      {/* Use cases */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-10 text-center">¿Para qué industria trabajamos?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((u) => (
              <div key={u.title} className="card-glass p-6 hover:border-cyan-400/20 transition-all duration-200">
                <h3 className="font-display font-600 text-cyan-400 mb-2">{u.title}</h3>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Listo para automatizar tu atención al cliente?"
        subtitle="Implementamos tu agente de IA en menos de 48 horas. Sin contratos largos."
        primaryLabel="Automatizar mi negocio"
        secondaryLabel="Ver todos los servicios"
        secondaryHref="/servicios"
      />
    </>
  );
}
