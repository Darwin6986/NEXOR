import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Nosotros | NEXOR TECHNOLOGY",
  description:
    "Conoce al equipo detrás de NEXOR TECHNOLOGY, nuestra misión, visión y los valores que guían nuestro trabajo.",
};

const values = [
  {
    title: "Innovación constante",
    desc: "Nos mantenemos a la vanguardia tecnológica para ofrecer siempre las mejores soluciones del mercado.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  },
  {
    title: "Transparencia total",
    desc: "Comunicación clara en cada etapa del proyecto: sin sorpresas, sin letra chica, sin excusas.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
  },
  {
    title: "Orientados a resultados",
    desc: "No entregamos código, entregamos soluciones que generan valor real y medible para tu negocio.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  },
  {
    title: "Partnership a largo plazo",
    desc: "Construimos relaciones duraderas. Tu éxito es nuestro éxito, y eso guía cada decisión que tomamos.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
];

const team = [
  { name: "Alejandro Herrera", role: "CEO & Fundador", initials: "AH", color: "from-cyan-500 to-blue-600" },
  { name: "Valeria Montaño", role: "Directora de Tecnología", initials: "VM", color: "from-purple-500 to-cyan-500" },
  { name: "Diego Quispe", role: "Líder de Desarrollo", initials: "DQ", color: "from-emerald-500 to-cyan-400" },
  { name: "Camila Ramos", role: "IA & Automatización", initials: "CR", color: "from-orange-500 to-pink-500" },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Nosotros
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-6 leading-tight">
            Tecnología con{" "}
            <span className="gradient-text">propósito</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-2xl mx-auto">
            Somos un equipo apasionado por resolver problemas reales con tecnología de vanguardia.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-tag">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                Nuestra historia
              </span>
              <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-6">
                Nacimos para cerrar la brecha tecnológica
              </h2>
              <p className="text-slate-400 font-body font-300 leading-relaxed mb-5">
                NEXOR TECHNOLOGY nació de una convicción clara: muchas empresas latinoamericanas tienen el potencial
                para competir globalmente, pero carecen de las herramientas tecnológicas para hacerlo.
              </p>
              <p className="text-slate-400 font-body font-300 leading-relaxed mb-5">
                Fundada por un equipo con experiencia en startups tecnológicas internacionales, nuestra misión es
                democratizar el acceso a soluciones de software de clase mundial para empresas de todos los tamaños.
              </p>
              <p className="text-slate-400 font-body font-300 leading-relaxed">
                Hoy trabajamos con empresas en Bolivia y la región, ayudándolas a automatizar procesos,
                digitalizarse y crecer con tecnología que realmente funciona.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Misión", text: "Transformar empresas con tecnología accesible, eficiente y de alto impacto." },
                { label: "Visión", text: "Ser el referente tecnológico de confianza para empresas latinoamericanas." },
                { label: "Enfoque", text: "Soluciones personalizadas, no productos genéricos de caja." },
                { label: "Compromiso", text: "Estar presentes durante y después de cada proyecto que entregamos." },
              ].map((item) => (
                <div key={item.label} className="card-glass p-6">
                  <div className="text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">{item.label}</div>
                  <p className="text-slate-300 text-sm font-body font-300 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>Valores</span>
            <h2 className="font-display font-700 text-3xl md:text-4xl text-white">Lo que nos define</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="card-glass p-7 hover:border-cyan-400/20 transition-all duration-200 group text-center">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mx-auto mb-5 group-hover:bg-cyan-400/20 transition-colors">
                  {v.icon}
                </div>
                <h3 className="font-display font-600 text-white mb-3">{v.title}</h3>
                <p className="text-slate-400 text-sm font-body font-300 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>Equipo</span>
            <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-4">Las personas detrás de NEXOR</h2>
            <p className="text-slate-400 font-body font-300 max-w-xl mx-auto">
              Un equipo multidisciplinario con experiencia en startups, corporaciones y proyectos internacionales.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {team.map((member) => (
              <div key={member.name} className="card-glass p-6 text-center hover:border-white/12 transition-all duration-200">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <span className="font-display font-700 text-white text-lg">{member.initials}</span>
                </div>
                <h3 className="font-display font-600 text-white text-sm mb-1">{member.name}</h3>
                <p className="text-slate-400 text-xs font-body font-300">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
