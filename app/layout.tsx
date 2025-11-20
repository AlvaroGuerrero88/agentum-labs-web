import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentumlabs.com"), // Replace with your actual domain
  title: {
    default: "Agentum Labs | Agentes de IA para tu Negocio",
    template: "%s | Agentum Labs",
  },
  description: "Transformamos tu negocio con agentes de inteligencia artificial avanzados para ventas, atención al cliente y automatización. Soluciones de IA a medida.",
  keywords: ["Inteligencia Artificial", "Agentes IA", "Automatización", "Chatbots", "Ventas", "Atención al Cliente", "Agentum Labs", "IA Perú", "Software IA"],
  authors: [{ name: "Agentum Labs" }],
  creator: "Agentum Labs",
  publisher: "Agentum Labs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Agentum Labs | Agentes de IA para tu Negocio",
    description: "Potencia tu empresa con agentes de IA que trabajan 24/7. Automatiza ventas y soporte con tecnología de punta.",
    url: "https://agentumlabs.com", // Replace with actual URL when deployed
    siteName: "Agentum Labs",
    images: [
      {
        url: "/logo.svg", // Ideally a larger OG image
        width: 800,
        height: 600,
        alt: "Agentum Labs Logo",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentum Labs | Agentes de IA",
    description: "Automatiza tu negocio con Agentes de Inteligencia Artificial.",
    images: ["/logo.svg"], // Ideally a larger OG image
    creator: "@AgentumLabs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable
        )}
      >
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
