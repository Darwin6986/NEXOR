import type { Metadata } from "next";
import FAQItem from "@/components/FAQItem";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes | NEXOR TECHNOLOGY",
  description:
    "Respuestas a las preguntas más comunes sobre nuestros servicios, precios, tiempos y proceso de trabajo.",
};

const faqGroups = [
  {
    category: "Precios y presupuestos",
    items: [
      {
        q: "¿Cómo se determina el precio de un proyecto?",
        a: "El precio de cada proyecto depende de su alcance, complejidad, tecnologías requeridas y el tiempo estimado de desarrollo. Realizamos un análisis inicial gratuito para entender tus necesidades y luego presentamos una propuesta económica detallada. No manejamos precios fijos publicados porque cada proyecto es único.",
      },
      {
        q: "¿Tienen precios en dólares o en moneda local?",
        a: "Trabajamos con cotizaciones en dólares americanos (USD) para mayor estabilidad y transparencia. Sin embargo, podemos coordinar pagos en moneda local según el tipo de cambio oficial vigente. Los pagos se dividen típicamente en hitos del proyecto.",
      },
      {
        q: "¿Qué incluye la consultoría gratuita inicial?",
        a: "La consultoría inicial de 30–45 minutos es totalmente gratuita y sin compromiso. Analizamos tu necesidad, identificamos la mejor solución tecnológica, estimamos tiempos y costos aproximados, y te aclaramos cualquier duda sobre el proceso. Al final recibes una propuesta técnica por escrito.",
      },
      {
        q: "¿Ofrecen facilidades de pago?",
        a: "Sí. Los proyectos se dividen en pagos por hitos: generalmente 40% al inicio, 30% a mitad del proyecto y 30% al entregar. Para planes de soporte mensual, el pago es al inicio de cada mes. Evaluamos planes personalizados según el caso.",
      },
    ],
  },
  {
    category: "Tiempos de desarrollo",
    items: [
      {
        q: "¿Cuánto tiempo tarda en desarrollarse un sitio web?",
        a: "Un sitio corporativo estándar tarda entre 2 y 4 semanas. Un e-commerce puede tomar de 4 a 8 semanas dependiendo del catálogo y funcionalidades. Landing pages optimizadas pueden entregarse en 5–7 días hábiles. Los tiempos se definen con precisión durante la propuesta técnica.",
      },
      {
        q: "¿Cuánto demora el desarrollo de un software a medida?",
        a: "Depende de la complejidad. Un sistema de gestión básico puede estar listo en 6–10 semanas. Sistemas más complejos como ERPs o plataformas SaaS pueden requerir 3–6 meses. Usamos metodología ágil con entregas parciales quincenales para que puedas ver el avance constantemente.",
      },
      {
        q: "¿En cuánto tiempo puedo tener un agente de IA funcionando?",
        a: "La implementación de un agente de IA básico puede completarse en 24–72 horas. Agentes más complejos con integraciones a sistemas externos toman de 1 a 2 semanas. La rapidez es una de las ventajas clave de este servicio.",
      },
    ],
  },
  {
    category: "Proceso de trabajo",
    items: [
      {
        q: "¿Cómo es el proceso desde que contacto hasta que recibo mi proyecto?",
        a: "El proceso tiene 4 etapas: (1) Consultoría inicial gratuita donde entendemos tu necesidad, (2) Propuesta técnica y económica detallada, (3) Desarrollo con demos quincenales y retroalimentación continua, (4) Entrega, capacitación y soporte post-lanzamiento. Tendrás visibilidad total en cada paso.",
      },
      {
        q: "¿Puedo hacer cambios durante el desarrollo del proyecto?",
        a: "Sí, trabajamos con metodología ágil que permite ajustes durante el proceso. Cambios menores dentro del alcance acordado se absorben sin costo. Cambios significativos que amplían el alcance se presupuestan y acuerdan antes de implementarse, siempre con tu aprobación.",
      },
      {
        q: "¿Trabajan con clientes fuera de Bolivia?",
        a: "Sí, trabajamos con clientes de toda Latinoamérica. Toda la comunicación se puede gestionar de forma remota mediante reuniones virtuales, Slack o el canal que prefieras. Hemos entregado proyectos exitosos a clientes en varios países de la región.",
      },
    ],
  },
  {
    category: "Soporte y post-entrega",
    items: [
      {
        q: "¿Qué soporte ofrecen después de entregar el proyecto?",
        a: "Todos los proyectos incluyen soporte post-lanzamiento de 30 días para corregir cualquier incidencia derivada del desarrollo. Después de este período, ofrecemos planes de mantenimiento y soporte mensual para garantizar el funcionamiento continuo de tu solución.",
      },
      {
        q: "¿Me entregan el código fuente de mi proyecto?",
        a: "En proyectos de licencia única, sí: el código fuente te pertenece completamente y te lo entregamos junto con la documentación técnica. En proyectos SaaS o bajo suscripción, el código se mantiene en nuestros repositorios pero tienes garantías contractuales de acceso.",
      },
    ],
  },
  {
    category: "Integración de IA",
    items: [
      {
        q: "¿Los agentes de IA aprenden con el tiempo?",
        a: "Sí. Nuestros agentes mejoran continuamente a través de retroalimentación supervisada y ajuste de los prompts y flujos de conversación. Además, periódicamente revisamos el rendimiento del agente y realizamos optimizaciones sin costo adicional en el primer mes.",
      },
      {
        q: "¿El agente de IA puede integrarse con mi sistema actual?",
        a: "En la gran mayoría de los casos, sí. Nos integramos con CRMs como HubSpot y Salesforce, ERPs, Google Calendar, sistemas de pagos, bases de datos propias y cualquier sistema con API disponible. En la consultoría inicial evaluamos la viabilidad técnica de cada integración.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 100%)" }} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="section-tag">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Preguntas frecuentes
          </span>
          <h1 className="font-display font-700 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Resolvemos tus{" "}
            <span className="gradient-text">dudas</span>
          </h1>
          <p className="text-slate-400 text-xl font-body font-300">
            Respuestas directas a todo lo que necesitas saber antes de comenzar tu proyecto.
          </p>
        </div>
      </section>

      {/* FAQ Groups */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {faqGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-1.5 h-6 bg-cyan-400 rounded-full" />
                <h2 className="font-display font-700 text-xl text-white">{group.category}</h2>
              </div>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <FAQItem key={item.q} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-12 bg-navy-900/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-700 text-2xl text-white mb-4">¿No encontraste lo que buscabas?</h2>
          <p className="text-slate-400 font-body font-300 mb-6">
            Escríbenos directamente y te respondemos en menos de 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/contacto" className="btn-primary">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contactar
            </a>
            <a
              href="https://wa.me/59170000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp directo
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
