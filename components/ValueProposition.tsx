"use client";

interface ValuePoint {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ValueProposition() {
  const points: ValuePoint[] = [
    {
      num: "01",
      title: "Soporte y Proximidad",
      description: "Acompañamiento local directo para garantizar la continuidad operativa de tu negocio. Estamos siempre disponibles cuando nos necesitas, eliminando demoras.",
      icon: (
        <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      num: "02",
      title: "Experiencia Real en Ventas Digitales",
      description: "No solo escribimos código; entendemos a fondo la infraestructura comercial, el posicionamiento estratégico de productos y las métricas clave de conversión.",
      icon: (
        <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
      )
    },
    {
      num: "03",
      title: "Sistemas Preparados para Crecer",
      description: "Diseñamos software estructurado de forma ordenada para que pueda ampliarse en el futuro sin necesidad de empezar desde cero, protegiendo tu inversión a largo plazo.",
      icon: (
        <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Side: Dynamic Statement */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-light-border">
              ¿Por Qué Elegirnos?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight leading-tight">
              Soluciones de software enfocadas en los resultados de tu empresa
            </h2>
            <p className="text-zinc-600 mt-6 leading-relaxed">
              En Wagner Web, unimos la solidez técnica con una visión comercial profunda. Creamos sistemas digitales estables, de alto rendimiento y diseñados para asegurar tu operación diaria.
            </p>

            {/* Visual Callout */}
            <div className="mt-8 p-6 rounded-2xl bg-zinc-50 border border-zinc-200 w-full">
              <p className="text-sm font-semibold text-zinc-800">
                "Un sistema estable y bien estructurado es la base que permite a tu negocio crecer de forma segura y sin límites."
              </p>
              <p className="text-xs font-bold text-brand-primary mt-3">— Wagner Web Team</p>
            </div>
          </div>

          {/* Right Side: Key Points list */}
          <div className="lg:col-span-7 space-y-8">
            {points.map((point, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border border-zinc-200 bg-zinc-50 hover:bg-white transition-all duration-300"
              >
                {/* Visual Number & Icon */}
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                  <span className="text-2xl font-black text-brand-primary/40 font-mono">
                    {point.num}
                  </span>
                  <div className="p-2.5 rounded-lg bg-brand-primary/10 flex items-center justify-center">
                    {point.icon}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-2">
                    {point.title}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
