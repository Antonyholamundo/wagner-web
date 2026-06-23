interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
}

function ServiceCard({ title, description, icon, accent }: ServiceCardProps) {
  return (
    <div className="group bg-white p-8 rounded-2xl border border-zinc-200 hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${accent} transition-all duration-300 group-hover:h-2`}></div>

      <div className="w-14 h-14 rounded-xl bg-brand-light text-brand-primary flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-zinc-900 mb-3 font-display tracking-tight">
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
    <section id="services" className="py-24 bg-zinc-50 relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Editorial intro — sin badge, sin divider */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight font-display">
              Construimos las herramientas digitales que tu negocio necesita
            </h2>
            <p className="text-zinc-600 mt-4 leading-relaxed text-sm">
              Cada proyecto es una solución específica para un problema real. No vendemos plantillas; diseñamos y desarrollamos software a la medida de tus procesos.
            </p>
          </div>

          {/* Grid of services — asimétrico */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <ServiceCard
                title="Desarrollo Web y E-commerce"
                description="Páginas web diseñadas para captar clientes y optimizadas para buscadores. Creamos tiendas en línea que automatizan tus ventas, gestionan tu inventario en tiempo real y procesan cobros de manera segura, sin fricciones para tus compradores."
                accent="bg-brand-primary/30"
                icon={
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12h20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
              />
            </div>

            <ServiceCard
              title="Apps Móviles Multiplataforma"
              description="Aplicaciones para iOS y Android que facilitan la recompra, automatizan catálogos y mantienen activa a tu fuerza de ventas en la calle."
              accent="bg-blue-400/30"
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 18h.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />

            <ServiceCard
              title="POS y Automatización Comercial"
              description="Puntos de venta en la nube que unifican tu facturación. Conectamos tus ventas con el SRI para autorizar comprobantes electrónicos al instante."
              accent="bg-amber-400/30"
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
      </div>
    </section>
  );
}
