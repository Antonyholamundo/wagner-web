"use client";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="group bg-white p-8 rounded-2xl border border-zinc-200 hover:border-brand-primary hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left">

      {/* Icon Wrapper */}
      <div className="w-14 h-14 rounded-xl bg-brand-light text-brand-primary flex items-center justify-center mb-6 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-brand-primary transition-colors duration-200">
        {title}
      </h3>

      <p className="text-zinc-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-light-border">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight">
            Nuestras Soluciones Core
          </h2>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid of services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <ServiceCard
            title="Desarrollo Web y E-commerce"
            description="Páginas web diseñadas para captar clientes y optimizadas para buscadores. Creamos tiendas en línea que automatizan tus ventas, gestionan tu inventario en tiempo real y procesan cobros de manera segura, sin fricciones para tus compradores."
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12h20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

          <ServiceCard
            title="Aplicaciones Móviles Multiplataforma"
            description="Llega a tus clientes directamente en sus teléfonos. Desarrollamos aplicaciones móviles intuitivas para iOS y Android que facilitan la recompra, automatizan tus catálogos de productos y mantienen activa a tu fuerza de ventas en la calle."
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 18h.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

          <ServiceCard
            title="Sistemas POS y Automatización Comercial"
            description="Puntos de venta en la nube que unifican tu facturación. Conectamos tus ventas de forma directa y automática con los servicios del SRI para autorizar comprobantes electrónicos al instante, evitando colas y multas."
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 9h6M9 13h6M9 17h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 2v2M12 20v2M20 12h2M2 12h2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

        </div>

      </div>
    </section>
  );
}
