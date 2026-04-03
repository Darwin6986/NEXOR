import type { Metadata } from "next";
import HeroSection from "@/sections/HeroSection";
import ServicesSection from "@/sections/ServicesSection";
import AboutSection from "@/sections/AboutSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "NEXOR TECHNOLOGY | Software, Web e IA para empresas",
  description:
    "Transformamos tu negocio con tecnología inteligente. Desarrollo de software a medida, web, agentes de IA y soporte TI.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
