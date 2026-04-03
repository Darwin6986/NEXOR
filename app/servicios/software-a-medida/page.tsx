import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Software a medida | NEXOR TECHNOLOGY",
  description:
    "Desarrollo de sistemas ERP, CRM y plataformas empresariales a medida. Arquitectura escalable, cloud y API integrations.",
};

const features = [
  { title: "Arquitectura personalizada", desc: "Diseñamos la arquitectura técnica específica para los requerimientos y volumen de tu empresa." },
  { title: "Sistemas escalables", desc: "Soluciones que crecen contigo: desde startups hasta grandes corporaciones." },
  { title: "Despliegue en la nube", desc: "AWS, Google Cloud o Azure. Alta disponibilidad y rendimiento garantizado." },
  { title: "Integración de APIs", desc: "Conectamos tu sistema con cualquier plataforma externa: pagos, logística, ERP, CRM." },
  { title: "Seguridad y rendimiento", desc: "Código auditado, cifrado de datos, autenticación robusta y optimización de queries." },
  { title: "Modelos SaaS", desc: "Diseñamos productos SaaS multitenant listos para comercializar con tu propia marca." },
];

const steps = [
  { num: "01", title: "Diagnóstico", desc: "Analizamos tus procesos actuales e identificamos oportunidades de mejora." },
  { num: "02", title: "Propuesta técnica", desc: "Entregamos arquitectura detallada, stack tecnológico y presupuesto." },
  { num: "03", title: "Desarrollo ágil", desc: "Iteraciones quincenales con demos y retroalimentación continua." },
  { num: "04", title: "Despliegue y soporte", desc: "Lanzamiento, capacitación al equipo y soporte post-entrega." },
];

export default function SoftwareAMedidaPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Link href="/servicios" className="text-slate-500 hover:text-slate-300 text-sm font-body transition-colors">Servicios</Link>
            <span className="text-slate-700">/</span>
            <span className="text-cyan-400 text-sm font-body">Software a medida</span>
          </div>
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Desarrollo de software
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
            Software construido{" "}
            <span className="gradient-text">para tu empresa</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-3xl leading-relaxed mb-10">
            Desarrollamos sistemas ERP, CRM, plataformas de gestión y soluciones empresariales completamente a medida.
            Cada línea de código está pensada para resolver tus procesos específicos, no los de otro.
            Ofrecemos tanto licencias de uso único como modelos SaaS por suscripción mensual, adaptándonos a tu modelo de negocio.
          </p>
          <p className="text-slate-400 font-body font-300 max-w-3xl leading-relaxed mb-10">
            Nuestro equipo combina experiencia en arquitecturas modernas, integraciones complejas y optimización de rendimiento
            para entregar sistemas que son tan robustos como intuitivos. Trabajamos en metodología ágil con entregas parciales,
            garantizando visibilidad total del proyecto en cada etapa. Desde el análisis de requerimientos hasta el soporte
            post-lanzamiento, somos tu socio tecnológico a largo plazo.
          </p>
          <Link href="/contacto" className="btn-primary text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Solicitar cotización
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-12 text-center">
            Qué incluye este servicio
          </h2>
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

      {/* Pricing */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>Modelos de precios</span>
            <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-4">Elige tu modelo</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-glass p-8 hover:border-cyan-400/20 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-5">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-display font-700 text-white text-xl mb-2">Licencia única</h3>
              <p className="text-slate-400 text-sm font-body font-300 leading-relaxed mb-4">
                Pago único por el desarrollo completo. El sistema es tuyo: código fuente, documentación y soporte de lanzamiento incluido.
              </p>
              <ul className="space-y-2 text-sm font-body text-slate-300">
                {["Código fuente entregado", "Documentación técnica", "Soporte 30 días post-lanzamiento", "Sin costos recurrentes"].map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-glass p-8 border-cyan-400/20 hover:border-cyan-400/35 transition-all duration-200 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="bg-cyan-400/20 text-cyan-400 text-xs font-mono px-2.5 py-1 rounded-full border border-cyan-400/20">Popular</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-5">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-display font-700 text-white text-xl mb-2">Suscripción SaaS</h3>
              <p className="text-slate-400 text-sm font-body font-300 leading-relaxed mb-4">
                Pago mensual con hosting, mantenimiento, actualizaciones y soporte continuo incluidos. Ideal para escalar sin fricciones.
              </p>
              <ul className="space-y-2 text-sm font-body text-slate-300">
                {["Hosting y backups incluidos", "Actualizaciones continuas", "Soporte prioritario mensual", "Escalado según demanda"].map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-center text-slate-500 text-sm font-body mt-6">
            Los precios se definen según el alcance del proyecto. <Link href="/contacto" className="text-cyan-400 hover:text-cyan-300 transition-colors">Solicita una cotización gratuita →</Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-700 text-3xl text-white mb-12 text-center">Nuestro proceso</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-12 h-12 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-mono text-cyan-400 text-sm font-500">{s.num}</span>
                </div>
                <h3 className="font-display font-600 text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Tienes un proyecto en mente?"
        subtitle="Cuéntanos tus necesidades y te entregamos una propuesta técnica sin costo."
        primaryLabel="Solicitar cotización"
        secondaryLabel="Ver todos los servicios"
        secondaryHref="/servicios"
      />
    </>
  );
}
