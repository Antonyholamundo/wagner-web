"use client";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Hola%20Wagner%20Web,%20me%20gustaría%20conversar%20sobre%20un%20proyecto%20tecnológico%20para%20mi%20empresa!`;

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center bg-white">

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3e8ff_1px,transparent_1px),linear-gradient(to_bottom,#f3e8ff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-light border border-brand-light-border mb-6">
              Tecnología Confiable para tu Empresa
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-zinc-900 mb-6 font-display">
              Desarrollamos la <span className="text-brand-primary">tecnología que asegura</span> el crecimiento de tu negocio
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
                Ver Casos de Éxito
              </a>
            </div>

            {/* Trust metrics — específicas, no genéricas */}
            <div className="grid grid-cols-3 gap-6 sm:gap-12 mt-12 pt-8 border-t border-zinc-200 w-full">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary font-display">SRI</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Integración Directa</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800 font-display">8+</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Años de Experiencia</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800 font-display">Local</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Soporte en Ecuador</p>
              </div>
            </div>
          </div>

          {/* Right Column: Panel auténtico en vez de mockup genérico */}
          <div className="lg:col-span-5 relative flex justify-center items-center">

            <div className="relative w-full max-w-lg animate-[float_6s_ease-in-out_infinite]">
              <div className="bg-zinc-900 rounded-3xl p-8 text-white overflow-hidden shadow-2xl">

                {/* Top accent */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">En Operación</span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">Wagner Engine v3</span>
                </div>

                <h3 className="text-xl font-bold font-display mb-2 text-white">
                  Stack Tecnológico
                </h3>
                <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
                  Construimos sobre tecnología moderna y probada para garantizar rendimiento, seguridad y escalabilidad.
                </p>

                {/* Tech stack items */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
                      SRI
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Facturación Electrónica</p>
                      <p className="text-xs text-zinc-400">Conexión directa con SRI Ecuador</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                      WEB
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Plataformas Web</p>
                      <p className="text-xs text-zinc-400">Next.js, React, Node.js, bases de datos SQL</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs">
                      APP
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Apps Móviles</p>
                      <p className="text-xs text-zinc-400">iOS y Android con Flutter y React Native</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xs">
                      POS
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Puntos de Venta</p>
                      <p className="text-xs text-zinc-400">Sistemas POS en la nube con API SRI</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-zinc-500">
                  <span>Certificación SSL</span>
                  <span className="text-emerald-400 font-semibold">99.9% Uptime</span>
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
      `}</style>
    </section>
  );
}
