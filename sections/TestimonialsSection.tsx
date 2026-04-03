const testimonials = [
  {
    quote:
      "NEXOR entregó nuestro sistema de gestión interno en tiempo y forma. La solución superó nuestras expectativas: escalable, intuitiva y con soporte impecable. Lo recomendamos sin dudarlo.",
    author: "María González",
    role: "Gerente de Operaciones",
    company: "LogíMax S.A.",
    initials: "MG",
    color: "from-cyan-500 to-blue-600",
  },
  {
    quote:
      "El agente de WhatsApp que implementaron automatizó el 70% de nuestras consultas. Nuestro equipo ahora se enfoca en ventas de mayor valor. Una inversión que se pagó sola en 2 meses.",
    author: "Carlos Mendoza",
    role: "Director Comercial",
    company: "VentaPro",
    initials: "CM",
    color: "from-purple-500 to-cyan-600",
  },
  {
    quote:
      "Necesitábamos un e-commerce a medida y NEXOR lo entregó con diseño profesional, muy rápido y bien posicionado en Google. Las ventas en línea crecieron un 40% en el primer trimestre.",
    author: "Ana Ríos",
    role: "CEO",
    company: "Tienda Moderna",
    initials: "AR",
    color: "from-emerald-500 to-cyan-500",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] rounded-full bg-navy-800/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="3" />
            </svg>
            Testimonios
          </span>
          <h2 className="font-display font-700 text-4xl md:text-5xl text-white mb-5">
            Lo que dicen{" "}
            <span className="gradient-text">nuestros clientes</span>
          </h2>
          <p className="text-slate-400 text-lg font-body font-300 max-w-xl mx-auto">
            Empresas que ya transformaron sus operaciones con nuestras soluciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.author} className="card-glass p-8 hover:border-white/12 transition-all duration-300 hover:-translate-y-1 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 font-body font-300 leading-relaxed mb-8 flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="font-display font-700 text-white text-sm">{t.initials}</span>
                </div>
                <div>
                  <div className="font-display font-600 text-white text-sm">{t.author}</div>
                  <div className="text-slate-500 text-xs font-body">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
