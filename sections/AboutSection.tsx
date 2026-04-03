import Link from "next/link";

const pillars = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Velocidad",
    desc: "Entregamos soluciones rápidas sin sacrificar calidad.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Confiabilidad",
    desc: "Sistemas robustos, seguros y con soporte continuo.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    title: "Escalabilidad",
    desc: "Arquitecturas que crecen junto con tu negocio.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Partnership",
    desc: "No somos proveedores, somos socios estratégicos.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-navy-900/40 relative overflow-hidden">
      {/* Side glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="section-tag">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8">
                <circle cx="4" cy="4" r="3" />
              </svg>
              Quiénes somos
            </span>
            <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-6 leading-tight">
              Tu socio tecnológico{" "}
              <span className="gradient-text">de confianza</span>
            </h2>
            <p className="text-slate-400 font-body font-300 text-lg leading-relaxed mb-5">
              NEXOR TECHNOLOGY es una empresa de consultoría y desarrollo tecnológico especializada en
              proveer soluciones integrales que transforman la forma en que las empresas operan.
            </p>
            <p className="text-slate-400 font-body font-300 leading-relaxed mb-8">
              Combinamos software a medida, desarrollo web de alto rendimiento, automatización con inteligencia
              artificial y soporte TI continuo para ofrecer un ecosistema tecnológico completo. Creemos en la
              tecnología como catalizador del crecimiento empresarial.
            </p>
            <Link href="/nosotros" className="btn-secondary">
              Conocer más sobre nosotros
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Right - pillars grid */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="card-glass p-6 hover:border-cyan-400/15 transition-all duration-200 group">
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-400/20 transition-colors">
                  {p.icon}
                </div>
                <h3 className="font-display font-600 text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
