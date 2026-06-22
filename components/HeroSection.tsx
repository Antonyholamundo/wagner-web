"use client";

export default function HeroSection() {
  const whatsappUrl = "https://wa.me/593900000000?text=Hola%20Wagner%20Web,%20me%20gustaría%20conversar%20sobre%20un%20proyecto%20tecnológico%20para%20mi%20empresa!";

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

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-zinc-900 mb-6">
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
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-zinc-300 text-zinc-700 hover:text-brand-primary hover:border-brand-primary transition-all duration-300 font-bold text-center"
              >
                Ver Casos de Éxito
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 sm:gap-12 mt-12 pt-8 border-t border-zinc-200 w-full">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">100%</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Operatividad</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800">SOPORTE</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Local Continuo</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-800">PRO</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">Sistemas Estables</p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean SaaS Mockup */}
          <div className="lg:col-span-5 relative flex justify-center items-center">

            {/* Main Mockup Container */}
            <div className="relative w-full max-w-lg bg-white rounded-2xl border border-zinc-200 shadow-xl overflow-hidden font-sans text-xs text-zinc-600 select-none">

              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-50 border-b border-zinc-200">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                </div>
                <span className="text-[10px] text-zinc-500 font-bold tracking-wide">panel.wagnerweb.com</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-6">

                {/* Upper metrics row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Ventas Digitales</span>
                    <p className="text-xl font-bold text-zinc-800 mt-1">$14,892.40</p>
                    <span className="text-[10px] text-emerald-600 font-semibold block mt-1">↑ 18.2% esta semana</span>
                  </div>
                  <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Disponibilidad Web</span>
                    <p className="text-xl font-bold text-zinc-800 mt-1">99.98%</p>
                    <span className="text-[10px] text-emerald-600 font-semibold block mt-1">Conexión SRI Activa</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider">
                    <span className="text-zinc-400">Procesamiento de Comprobantes SRI</span>
                    <span className="text-brand-primary font-bold">100% Éxito</span>
                  </div>
                  <div className="w-full bg-zinc-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-primary h-full w-full rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-[9px] text-zinc-400">
                    <span>1,842 Facturas procesadas</span>
                    <span>0 Errores detectados</span>
                  </div>
                </div>

                {/* Transaction history */}
                <div className="space-y-2">
                  <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">Últimas Acciones</span>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span className="text-zinc-700 font-medium">Factura Autorizada SRI #401</span>
                    </div>
                    <span className="text-zinc-400">Hace 4s</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span className="text-zinc-700 font-medium">Pedido Sincronizado - Móvil</span>
                    </div>
                    <span className="text-zinc-400">Hace 1m</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 flex justify-between items-center text-[10px] text-zinc-400">
                  <span>Modo Automático</span>
                  <span>Certificación SSL</span>
                  <span className="text-brand-primary font-bold">Wagner Engine</span>
                </div>
              </div>
            </div>

            {/* Value tag */}
            <div className="absolute -bottom-6 -right-4 bg-white border border-zinc-200 p-4 rounded-xl shadow-lg items-center gap-3 hidden sm:flex">
              <div className="w-8 h-8 rounded-lg bg-brand-light border border-brand-light-border flex items-center justify-center text-brand-primary font-bold">
                ✓
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-800 leading-none">Operación Continua</p>
                <p className="text-[10px] text-zinc-400 mt-1">Soporte local en Ecuador</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
