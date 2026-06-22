"use client";

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  iconBg: string;
  icon: React.ReactNode;
}

export default function PortfolioSection() {
  const projects: Project[] = [
    {
      title: "Sistema de Gestión de Registros Clínicos",
      category: "Plataforma de Operación Médica",
      description: "Digitalización integral de expedientes clínicos e historiales de ecografías para centros médicos locales. Reduce a cero el papeleo físico, agiliza la atención al paciente y asegura la confidencialidad de la información médica.",
      tags: ["Gestión Médica", "Expedientes Digitales", "Cero Papel", "Seguridad de Datos"],
      iconBg: "bg-blue-100 text-blue-600",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Motor de Facturación Electrónica Automática",
      category: "Cumplimiento Legal y SRI",
      description: "Servicio automatizado conectado directamente con el SRI para emitir, firmar y autorizar miles de comprobantes electrónicos diariamente de forma transparente para el cliente final, eliminando retrasos y multas.",
      tags: ["Facturación Masiva", "Emisión SRI Inmediata", "Firma Digital", "Cero Errores Legales"],
      iconBg: "bg-purple-100 text-purple-600",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      title: "Generación Dinámica de Catálogos Corporativos",
      category: "Herramienta Comercial y de Ventas",
      description: "Aplicación móvil para la fuerza de ventas que genera catálogos PDF interactivos sincronizados al instante con el inventario actual. Cierra ventas de inmediato sin vender productos fuera de stock.",
      tags: ["Fuerza de Ventas", "Stock Sincronizado", "Catálogos Interactivos", "PDF Automático"],
      iconBg: "bg-cyan-100 text-cyan-600",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-zinc-50 relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-light-border">
            Casos de Éxito
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight">
            Soluciones en Acción
          </h2>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid of Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex flex-col bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-md hover:border-brand-primary transition-all duration-300 group"
            >
              {/* Card visual header */}
              <div className="h-1.5 bg-brand-primary/15 group-hover:bg-brand-primary transition-colors duration-300"></div>

              <div className="p-8 flex-1 flex flex-col items-start">
                {/* Icon and Category */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-lg ${project.iconBg} flex items-center justify-center`}>
                    {project.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-brand-primary transition-colors duration-200">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-600 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-600 text-xs font-semibold border border-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
