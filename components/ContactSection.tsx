"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    projectType: "Web",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Hola%20Wagner%20Web,%20me%20gustaría%20iniciar%2520un%2520proyecto!`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Error al enviar");

      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        projectType: "Web",
        message: "",
      });
    } catch {
      alert("Ocurrió un error al enviar tu mensaje. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-white text-zinc-900 relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-light-border">
                Ponte en Contacto
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-6 tracking-tight leading-tight">
                ¿Listo para hacer crecer tu negocio?
              </h2>
              <p className="text-zinc-600 mt-6 leading-relaxed">
                Cuéntanos cuáles son tus objetivos comerciales o los retos que deseas resolver. Nuestro equipo diseñará una propuesta técnica y comercial a tu medida para optimizar tus operaciones.
              </p>

              {/* Support channels */}
              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-brand-primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 font-bold uppercase">Escríbenos por correo</p>
                    <a href="mailto:soporte@wagnerweb.com" className="text-sm font-semibold text-zinc-800 hover:text-brand-primary transition-colors">
                      soporte@wagnerweb.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-brand-primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 font-bold uppercase">Ubicación</p>
                    <p className="text-sm font-semibold text-zinc-800">Machala, Ecuador</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="mt-16 lg:mt-14 p-6 rounded-2xl bg-zinc-50 border border-zinc-200">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-zinc-800">Asesoría Directa</h4>
                  <p className="text-xs text-zinc-500 mt-1">¿Prefieres conversar por chat? Agenda una llamada de inmediato.</p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shadow-sm"
                >
                  Chat Directo
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 rounded-3xl p-8 sm:p-10 shadow-sm h-full flex flex-col justify-center">

              {isSubmitted ? (
                <div className="text-center py-12 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-brand-light text-brand-primary border border-brand-light-border flex items-center justify-center mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 mb-3">¡Propuesta Recibida!</h3>
                  <p className="text-zinc-600 text-sm max-w-md mx-auto leading-relaxed mb-8">
                    Gracias por ponerte en contacto. Nuestro equipo comercial revisará tus requisitos y te contactará en menos de 24 horas laborables.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-bold text-brand-primary hover:underline cursor-pointer"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Name field */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Tu nombre y apellido"
                      className="w-full px-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-primary transition-colors text-sm"
                    />
                  </div>

                  {/* Grid fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ejemplo@correo.com"
                        className="w-full px-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-primary transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                        Tipo de Proyecto
                      </label>
                      <div className="relative">
                        <select
                          name="projectType"
                          id="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-brand-primary transition-colors text-sm appearance-none cursor-pointer"
                        >
                          <option value="Web">Desarrollo Web / E-commerce</option>
                          <option value="App">Aplicación Móvil</option>
                          <option value="POS">Sistemas POS / SRI API</option>
                          <option value="Otro">Otro requerimiento</option>
                        </select>
                        <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 10l5 5 5-5z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                      Mensaje / Requisitos
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      placeholder="Cuéntanos un poco sobre lo que deseas construir..."
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-primary transition-colors text-sm resize-none"
                    ></textarea>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm tracking-wide transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Procesando...
                      </>
                    ) : (
                      "Enviar Propuesta"
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
