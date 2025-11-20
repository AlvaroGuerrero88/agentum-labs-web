import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Plans } from "@/components/sections/Plans";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Agentum Labs",
    url: "https://agentumlabs.com",
    logo: "https://agentumlabs.com/logo.svg",
    description: "Agencia de Inteligencia Artificial especializada en agentes para ventas y atención al cliente.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+51942373416",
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
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
