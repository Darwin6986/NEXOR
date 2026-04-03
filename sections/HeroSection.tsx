import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid opacity-60"
        style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-cyan-500/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-navy-700/40 blur-3xl pointer-events-none" />

      {/* Floating dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-16 w-1.5 h-1.5 rounded-full bg-cyan-400/50 animate-pulse-slow" />
        <div className="absolute top-48 right-24 w-1 h-1 rounded-full bg-cyan-400/30 animate-pulse-slow delay-300" />
        <div className="absolute bottom-48 left-1/4 w-2 h-2 rounded-full bg-cyan-400/20 animate-pulse-slow delay-500" />
        <div className="absolute top-1/3 right-1/6 w-1 h-1 rounded-full bg-white/20 animate-pulse-slow delay-200" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-cyan-400/8 border border-cyan-400/20 rounded-full px-4 py-2 mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-sm font-mono font-500 tracking-wide">
            Tecnología que impulsa empresas
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white mb-6 animate-fade-up delay-100">
          Transformamos tu{" "}
          <span className="relative inline-block">
            <span className="gradient-text">negocio</span>
            <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400/60 to-transparent rounded-full" />
          </span>
          <br />
          con tecnología{" "}
          <span className="gradient-text">inteligente</span>
        </h1>

        {/* Sub */}
        <p className="text-slate-400 text-lg md:text-xl font-body font-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
          Soluciones de software, automatización e inteligencia artificial diseñadas
          para hacer crecer tu empresa con eficiencia y escala.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
          <Link href="/contacto" className="btn-primary text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Solicitar asesoría gratuita
          </Link>
          <Link href="/servicios" className="btn-secondary text-base px-8 py-4">
            Ver servicios
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 animate-fade-up delay-400">
          {[
            { value: "+50", label: "Proyectos entregados" },
            { value: "+30", label: "Clientes satisfechos" },
            { value: "3 años", label: "De experiencia" },
            { value: "24/7", label: "Soporte disponible" },
          ].map((stat) => (
            <div key={stat.label} className="bg-navy-900/60 px-6 py-6 text-center">
              <div className="font-display font-700 text-2xl text-cyan-400 mb-1">{stat.value}</div>
              <div className="text-slate-500 text-xs font-body">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-float">
        <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
