import type { Metadata, Viewport } from "next";
import type React from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://baselayersystems.com"),
  title: "Base Layer Systems | Sistemas Web para Negocios",
  description:
    "Desarrollo de sistemas web para ventas, clinicas, restaurantes y negocios que necesitan ordenar procesos, automatizar tareas y crecer con tecnologia.",
  keywords: [
    "Base Layer Systems",
    "sistemas web",
    "sistema de ventas",
    "sistema clinico",
    "sistema para restaurantes",
    "inteligencia artificial",
    "desarrollo de software"
  ],
  openGraph: {
    title: "Base Layer Systems",
    description: "Sistemas web a medida desde S/ 1,000 hasta S/ 3,000.",
    type: "website",
    locale: "es_PE"
  },
  twitter: {
    card: "summary_large_image",
    title: "Base Layer Systems",
    description: "Sistemas de ventas, clinicos, restaurantes y automatizacion con IA."
  },
  icons: {
    icon: "/logo-basic.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
