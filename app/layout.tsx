import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Wagner Web | Consultoría y Desarrollo de Software de Alto Rendimiento",
  description: "Desarrollamos soluciones digitales robustas: desde plataformas web y aplicaciones móviles a la medida hasta sistemas avanzados de punto de venta (POS) integrados con el SRI.",
  openGraph: {
    title: "Wagner Web | Consultoría y Desarrollo de Software de Alto Rendimiento",
    description: "Desarrollamos soluciones digitales robustas: desde plataformas web y aplicaciones móviles a la medida hasta sistemas avanzados de punto de venta (POS) integrados con el SRI.",
    url: "https://wagnerweb.com",
    siteName: "Wagner Web",
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wagner Web | Consultoría y Desarrollo de Software de Alto Rendimiento",
    description: "Desarrollamos soluciones digitales robustas: desde plataformas web y aplicaciones móviles a la medida hasta sistemas avanzados de punto de venta (POS) integrados con el SRI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
