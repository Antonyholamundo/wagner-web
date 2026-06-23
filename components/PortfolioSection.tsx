interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  accentColor: string;
}

export default function PortfolioSection() {
  const plans: Plan[] = [
    {
      name: "Landing Page",
      price: "$100",
      description: "Sitio web profesional de una página ideal para negocios que inician su presencia digital y necesitan resultados rápidos.",
      features: [
        "Diseño responsive profesional",
        "Optimización SEO básica",
        "Formulario de contacto",
        "Hosting 1 año gratis",
        "Dominio .com.ec incluido",
      ],
      cta: "Lo Quiero",
      accentColor: "border-t-brand-primary",
    },
    {
      name: "POS + Facturación SRI",
      price: "$379",
      description: "Sistema de punto de venta en la nube con facturación electrónica conectada directamente al SRI. Ideal para comercios y restaurantes.",
      features: [
        "Punto de venta intuitivo",
        "Facturación electrónica SRI",
        "Inventario en tiempo real",
        "Reportes de ventas",
        "Soporte técnico local",
        "Multi-sucursal",
      ],
      cta: "Lo Quiero",
      highlighted: true,
      accentColor: "border-t-brand-primary",
    },
    {
      name: "Suite Comercial Completa",
      price: "$799",
      description: "Solución integral que unifica tu tienda online, sistema POS, app móvil y facturación SRI en un solo ecosistema digital.",
      features: [
        "Landing page + E-commerce",
        "POS con facturación SRI",
        "App móvil (iOS y Android)",
        "Dashboard gerencial",
        "API para integraciones",
        "Soporte prioritario 24/7",
      ],
      cta: "Cotizar",
      accentColor: "border-t-brand-primary",
    },
  ];

  return (
    <section id="planes" className="py-24 bg-zinc-50 relative overflow-hidden border-t border-zinc-100">

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight font-display">
            Planes y Precios
          </h2>
          <p className="text-zinc-600 mt-4 leading-relaxed">
            Soluciones claras, precios directos. Elige el plan que mejor se ajuste a tu negocio o contáctanos para un desarrollo a la medida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col bg-white rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 z-10 ${
                plan.highlighted
                  ? "border-brand-primary shadow-lg"
                  : "border-zinc-200 hover:border-brand-primary/50"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-4 right-4 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Más Popular
                </div>
              )}

              <div className={`h-1.5 ${plan.accentColor.replace("border-t-", "bg-")}`}></div>

              <div className="p-8 flex flex-col items-start flex-1">
                <h3 className={`text-lg font-bold text-zinc-900 mb-1 font-display tracking-tight ${plan.highlighted ? "text-brand-primary" : ""}`}>
                  {plan.name}
                </h3>

                <div className="mt-3 mb-5">
                  <span className="text-4xl font-extrabold text-zinc-900 font-display">{plan.price}</span>
                  <span className="text-sm text-zinc-500 ml-1">{plan.name === "Landing Page" ? "pago único" : plan.name === "POS + Facturación SRI" ? "instalación" : "instalación"}</span>
                </div>

                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8 w-full flex-1">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-sm text-zinc-700">
                      <svg className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.cta === "Cotizar" ? "#contact" : `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Hola,%20quiero%20el%20plan%20${encodeURIComponent(plan.name)}`}
                  target={plan.cta === "Cotizar" ? undefined : "_blank"}
                  rel={plan.cta === "Cotizar" ? undefined : "noopener noreferrer"}
                  className={`w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                    plan.highlighted
                      ? "bg-brand-primary hover:bg-brand-primary-hover text-white shadow-md"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-zinc-400 mt-10">
          Precios en USD. Todos los planes incluyen soporte técnico local en Ecuador.
        </p>
      </div>
    </section>
  );
}
