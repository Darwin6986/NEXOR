import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto | NEXOR TECHNOLOGY",
  description:
    "Agenda una consultoría gratuita o contáctanos para conocer cómo podemos ayudar a tu empresa.",
};

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "nexor.software@gmail.com",
    href: "mailto:nexor.software@gmail.com",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Teléfono",
    value: "+591 69864144",
    href: "tel:+59169864144",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Horario de atención",
    value: "Lunes a Viernes, 8:00–18:00",
    href: null,
  },
];

export default function ContactoPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Contacto
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Hablemos de tu{" "}
            <span className="gradient-text">proyecto</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300 max-w-xl mx-auto">
            Cuéntanos qué necesitas y te respondemos con una propuesta en menos de 24 horas.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card-glass p-8">
                <h2 className="font-display font-700 text-white text-xl mb-6">Información de contacto</h2>
                <ul className="space-y-6">
                  {contactInfo.map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-slate-200 font-body font-500 hover:text-cyan-400 transition-colors text-sm">
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-slate-200 font-body font-500 text-sm">{item.value}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-white/5 mt-8 pt-8">
                  <p className="text-slate-400 text-sm font-body font-300 mb-4">¿Prefieres WhatsApp?</p>
                  <a
                    href="https://wa.me/59169864144"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 hover:border-green-500/50 px-5 py-3 rounded-xl text-sm font-body font-500 transition-all duration-200 w-full justify-center"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.527 5.845L.057 23.857l6.183-1.622A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.065-1.404l-.363-.216-3.764.988.985-3.667-.237-.377A9.813 9.813 0 012.182 12C2.182 6.593 6.593 2.182 12 2.182S21.818 6.593 21.818 12 17.407 21.818 12 21.818z" />
                    </svg>
                    Escribir por WhatsApp
                  </a>
                </div>
              </div>

              {/* Why us */}
              <div className="card-glass p-8">
                <h3 className="font-display font-600 text-white mb-5">¿Por qué elegirnos?</h3>
                <ul className="space-y-3">
                  {[
                    "Consultoría inicial gratuita",
                    "Respuesta en menos de 24h",
                    "Sin contratos interminables",
                    "Metodología ágil y transparente",
                    "Soporte post-entrega incluido",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-body text-slate-300">
                      <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="font-display font-700 text-white text-xl mb-6">Envíanos un mensaje</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
