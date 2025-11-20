import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentum Labs | Agentes de IA para tu Negocio",
  description: "Transformamos tu negocio con agentes de inteligencia artificial avanzados para ventas, atención al cliente y automatización.",
  icons: {
    icon: "/logo.svg",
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
