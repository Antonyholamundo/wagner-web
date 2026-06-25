import React from "react";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-zinc-50 relative overflow-hidden border-t border-zinc-100">
      
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Centered header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3.5 py-1.5 rounded-full">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight font-display mt-6">
            Soluciones de software diseñadas para el crecimiento de tu negocio
          </h2>
          <p className="text-zinc-600 mt-4 leading-relaxed text-sm sm:text-base">
            No vendemos plantillas genéricas. Diseñamos y desarrollamos herramientas digitales a la medida de tus procesos operativos y comerciales.
          </p>
        </div>

        {/* 3-column symmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Desarrollo Web */}
          <div className="group bg-white p-8 rounded-3xl border border-zinc-200/80 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/5 -translate-y-0 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-start text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-purple-500/20 group-hover:bg-purple-500 transition-all duration-300"></div>
            
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center mb-6 text-purple-600 transition-transform duration-300 group-hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12h20" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-zinc-900 mb-3 font-display tracking-tight">
              Desarrollo Web y E-commerce
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Páginas web rápidas y tiendas en línea diseñadas para captar clientes. Automatizamos tus procesos de venta, gestión de inventario en tiempo real y pasarelas de pago seguras para maximizar tu conversión.
            </p>
          </div>

          {/* Card 2: Apps Móviles */}
          <div className="group bg-white p-8 rounded-3xl border border-zinc-200/80 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5 -translate-y-0 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-start text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-500/20 group-hover:bg-blue-50 transition-all duration-300"></div>
            
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 text-blue-600 transition-transform duration-300 group-hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 18h.01" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-zinc-900 mb-3 font-display tracking-tight">
              Apps Móviles a la Medida
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Aplicaciones móviles intuitivas para iOS y Android. Perfectas para fidelizar clientes, habilitar compras recurrentes, catálogos interactivos y potenciar la operación de tu equipo.
            </p>
          </div>

          {/* Card 3: POS y Facturación */}
          <div className="group bg-white p-8 rounded-3xl border border-zinc-200/80 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5 -translate-y-0 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-start text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-500/20 group-hover:bg-emerald-50 transition-all duration-300"></div>
            
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6 text-emerald-600 transition-transform duration-300 group-hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 9h6M9 13h6M9 17h4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 2v2M12 20v2M20 12h2M2 12h2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-zinc-900 mb-3 font-display tracking-tight">
              POS y Facturación SRI
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Puntos de venta (POS) basados en la nube sincronizados con facturación electrónica. Emitimos y autorizamos tus facturas de forma inmediata y automática con conexión directa al SRI de Ecuador.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
