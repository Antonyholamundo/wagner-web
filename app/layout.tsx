import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
      className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
