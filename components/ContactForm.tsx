"use client";

import { useState } from "react";

const services = [
  "Software a medida",
  "Desarrollo web",
  "Agentes de IA",
  "Soporte TI",
  "Otro / No sé",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    empresa: "",
    servicio: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("sending");

  try {
    const phone = "59169864144"; // Tu número WhatsApp

    const message = `
*NUEVO CONTACTO DESDE LA WEB*

👤 Nombre: ${form.nombre}
📧 Email: ${form.email}
🏢 Empresa: ${form.empresa || "No especificada"}
🛠️ Servicio: ${form.servicio}

📝 Mensaje:
${form.mensaje}
    `;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // Abrir WhatsApp
    window.open(url, "_blank");

    setStatus("sent");

  } catch (error) {
    console.error(error);
    setStatus("error");
  }
};

  if (status === "sent") {
    return (
      <div className="card-glass p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display font-700 text-white text-2xl mb-3">¡Mensaje enviado!</h3>
        <p className="text-slate-400 font-body font-300 mb-6">
          Gracias por contactarnos. Nuestro equipo se pondrá en contacto contigo en menos de 24 horas.
        </p>
        <button
          onClick={() => { setStatus("idle"); setForm({ nombre: "", email: "", empresa: "", servicio: "", mensaje: "" }); }}
          className="btn-secondary text-sm"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-glass p-8 md:p-10 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="nombre" className="block text-sm font-display font-500 text-slate-300 mb-2">
            Nombre completo <span className="text-cyan-400">*</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            value={form.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm font-body focus:outline-none focus:border-cyan-400/50 focus:bg-white/8 transition-all duration-200"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-display font-500 text-slate-300 mb-2">
            Email <span className="text-cyan-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="nexor.software@gmail.com"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm font-body focus:outline-none focus:border-cyan-400/50 focus:bg-white/8 transition-all duration-200"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="empresa" className="block text-sm font-display font-500 text-slate-300 mb-2">
            Empresa <span className="text-slate-500 font-300">(opcional)</span>
          </label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            value={form.empresa}
            onChange={handleChange}
            placeholder="Nombre de tu empresa"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm font-body focus:outline-none focus:border-cyan-400/50 focus:bg-white/8 transition-all duration-200"
          />
        </div>
        <div>
          <label htmlFor="servicio" className="block text-sm font-display font-500 text-slate-300 mb-2">
            Servicio de interés <span className="text-cyan-400">*</span>
          </label>
          <select
            id="servicio"
            name="servicio"
            required
            value={form.servicio}
            onChange={handleChange}
            className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-cyan-400/50 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="" disabled>Seleccionar servicio</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mensaje" className="block text-sm font-display font-500 text-slate-300 mb-2">
          Mensaje <span className="text-cyan-400">*</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          value={form.mensaje}
          onChange={handleChange}
          placeholder="Cuéntanos sobre tu proyecto o necesidad..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm font-body focus:outline-none focus:border-cyan-400/50 focus:bg-white/8 transition-all duration-200 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Enviando...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Enviar mensaje
          </>
        )}
      </button>
    </form>
  );
}
