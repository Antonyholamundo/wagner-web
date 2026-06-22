"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Servicios", href: "#services" },
    { name: "Portafolio", href: "#portfolio" },
    { name: "Nosotros", href: "#why-us" },
    { name: "Contacto", href: "#contact" },
  ];

  const legalLinks = [
    { name: "Términos de Servicio", href: "#" },
    { name: "Política de Privacidad", href: "#" },
    { name: "Acuerdo de Confidencialidad (NDA)", href: "#" },
  ];

  return (
    <footer className="bg-zinc-50 text-zinc-600 border-t border-zinc-200 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">

          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <span className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                W
              </span>
              <span className="text-lg font-bold tracking-tight text-zinc-900">
                Wagner<span className="text-brand-primary font-black">Web</span>
              </span>
            </a>
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed mb-6">
              Estudio de ingeniería de software dedicado a construir soluciones digitales robustas, escalables y orientadas a la optimización de procesos de negocio.
            </p>
            {/* Social / Professional Networks */}
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 flex items-center justify-center transition-colors border border-zinc-200"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 flex items-center justify-center transition-colors border border-zinc-200"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-zinc-800 font-bold text-sm tracking-wide mb-6 uppercase">Navegación</h4>
            <ul className="space-y-4 text-sm">
              {links.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-brand-primary transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Info */}
          <div className="md:col-span-4">
            <h4 className="text-zinc-800 font-bold text-sm tracking-wide mb-6 uppercase">Legal y Soporte</h4>
            <ul className="space-y-4 text-sm">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-brand-primary transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium">
          <p>© {currentYear} Wagner Web. Todos los derechos reservados.</p>
          <p>
            Diseñado con pasión por{" "}
            <a href="#" className="text-zinc-500 hover:text-brand-primary transition-colors">
              Wagner Web Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
