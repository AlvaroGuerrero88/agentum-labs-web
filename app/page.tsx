import { internationalPhone } from "@/lib/contact";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Services, Process } from "@/components/sections/Services";
import { Plans } from "@/components/sections/Plans";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Agentum Labs",
    url: "https://agentumlabs.com",
    logo: "https://agentumlabs.com/logo.svg",
    description: "Webs, plataformas a medida y automatizaciones con IA para mypes, empresas e instituciones educativas en Lima.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: internationalPhone,
      contactType: "sales",
      areaServed: "PE",
      availableLanguage: "Spanish",
    },
    sameAs: [
      "https://twitter.com/AgentumLabs",
      "https://linkedin.com/company/agentum-labs",
      "https://instagram.com/agentumlabs",
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <Hero />
      <Services />
      <Plans />
      <Process />
      <ContactForm />
      <Footer />
    </main>
  );
}
