"use client";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Hola%20Wagner%20Web,%20me%20gustaría%20conversar%20sobre%20un%20proyecto%20tecnológico%20para%20mi%20empresa!`;

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center bg-white">

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3e8ff_1px,transparent_1px),linear-gradient(to_bottom,#f3e8ff_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-zinc-900 mb-6 font-display">
              Desarrollamos la tecnología que asegura el crecimiento de tu negocio
            </h1>

            <p className="text-lg text-zinc-600 mb-8 max-w-2xl leading-relaxed">
              Creamos plataformas web rápidas, aplicaciones móviles intuitivas y sistemas de facturación electrónica automatizados. Soluciones digitales robustas y estables diseñadas para multiplicar tus ventas y optimizar tu operación diaria.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold transition-all shadow-md duration-300 cursor-pointer text-center"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.488 1.977 14.03 1.957 12 1.957 6.566 1.957 2.143 6.327 2.14 11.756c-.002 1.708.452 3.376 1.312 4.885l-.995 3.634 3.737-.98l.056-.03z" />
                </svg>
                Escríbenos por WhatsApp
              </a>
              <a
                href="#planes"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-zinc-300 text-zinc-700 hover:text-brand-primary hover:border-brand-primary transition-all duration-300 font-bold text-center"
              >
                Cotizar un proyecto
              </a>
            </div>

            {/* Trust metrics — específicas, no genéricas */}
            <div className="grid grid-cols-3 gap-6 sm:gap-12 mt-12 pt-8 border-t border-zinc-200 w-full">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary font-display">SRI</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Integración Directa</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800 font-display">2+</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Años de Experiencia</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800 font-display">Local</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Soporte en Ecuador</p>
              </div>
            </div>
          </div>

          {/* Right Column: Panel dinámico de operaciones */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Ambient blur background (rotating/shifting gradient) */}
            <div className="absolute inset-0 ambient-glow rounded-3xl blur-2xl opacity-25 pointer-events-none animate-[float_6s_ease-in-out_infinite]"></div>

            {/* Glowing border container */}
            <div className="relative w-full max-w-lg p-[1.5px] rounded-3xl glow-border shadow-2xl animate-[float_6s_ease-in-out_infinite]">
              <div className="bg-zinc-950 rounded-[23px] p-6 sm:p-8 text-white overflow-hidden relative z-10">

                <h3 className="text-lg font-bold font-display mb-1 text-white">
                  Infraestructura y Rendimiento
                </h3>
                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  Garantizamos estabilidad absoluta, velocidad y cumplimiento fiscal para el crecimiento sostenible de tu negocio.
                </p>

                {/* Operational/Infrastructure features */}
                <div className="space-y-3 mb-6">
                  
                  {/* Item 1: Facturación SRI */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Facturación Electrónica SRI</p>
                      <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Autorización inmediata y automática de comprobantes directamente con el SRI.</p>
                    </div>
                  </div>

                  {/* Item 2: Velocidad */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Velocidad Optimizada</p>
                      <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Estructura web de carga rápida diseñada para maximizar tus ventas y mejorar el SEO.</p>
                    </div>
                  </div>

                  {/* Item 3: POS & Gestión */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Gestión y POS Centralizado</p>
                      <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Controla tu inventario y cajas registradoras en la nube desde cualquier dispositivo.</p>
                    </div>
                  </div>

                  {/* Item 4: Seguridad */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Seguridad y Respaldos Diarios</p>
                      <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Certificados SSL incluidos y copias de seguridad automáticas para proteger tu información.</p>
                    </div>
                  </div>

                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between text-xs text-zinc-500">
                  <span>Conexión Encriptada SSL</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    99.9% Uptime
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .glow-border {
          background: linear-gradient(90deg, #581c87, #a855f7, #10b981, #581c87);
          background-size: 300% auto;
          animation: gradient 8s linear infinite;
        }
        .ambient-glow {
          background: linear-gradient(90deg, #581c87, #a855f7, #10b981, #581c87);
          background-size: 300% auto;
          animation: gradient 8s linear infinite;
        }
      `}</style>
    </section>
  );
}
