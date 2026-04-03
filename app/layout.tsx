import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexortechnology.com"),
  title: {
    default: "NEXOR TECHNOLOGY | Desarrollo de Software, Web e IA",
    template: "%s | NEXOR TECHNOLOGY",
  },
  description:
    "Soluciones tecnológicas integrales: desarrollo de software a medida, desarrollo web, agentes de inteligencia artificial y soporte TI para empresas.",
  keywords: [
    "desarrollo de software",
    "desarrollo web",
    "automatización con IA",
    "sistemas a medida",
    "soporte TI",
    "agentes inteligentes",
    "ERP",
    "CRM",
    "Bolivia",
  ],
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: "https://nexortechnology.com",
    siteName: "NEXOR TECHNOLOGY",
    title: "NEXOR TECHNOLOGY | Tecnología que transforma empresas",
    description:
      "Software a medida, desarrollo web, IA y soporte TI para hacer crecer tu empresa.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-navy-950 text-slate-50 font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
