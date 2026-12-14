import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const title = "Agentum Labs | Webs y plataformas a medida";
const description = "Creamos webs, plataformas a medida y automatizaciones con IA para mypes, empresas e instituciones educativas en Lima. Entregamos en días, no en meses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentumlabs.com"), // Replace with your actual domain
  title: {
    default: title,
    template: "%s | Agentum Labs",
  },
  description,
  keywords: ["Diseño web en Lima", "Plataformas a medida", "Automatización con IA", "Agentum Labs"],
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
    title: title,
    description,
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
    title: title,
    description,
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
