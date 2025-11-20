"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
    {
        name: "Básico",
        description: "Para startups y pequeños negocios.",
        features: [
            "1 Agente de Chat IA",
            "Integración a 1 canal (WhatsApp, Facebook, Instagram o Web)",
            "Dashboard en Tiempo Real",
            "Reportes Mensuales",
        ],
        highlight: false,
        whatsappMessage: "Hola%2C%20estoy%20interesado%20en%20el%20Plan%20B%C3%A1sico%20de%20Agentum%20Labs",
    },
    {
        name: "Pro",
        description: "Para empresas en crecimiento.",
        features: [
            "2 Agentes de Chat IA en Web y WhatsApp",
            "Personalización Avanzada",
            "Agendamiento de reuniones",
            "Recordatorios y confirmación de citas",
            "Integración CRM",
            "Dashboard en Tiempo Real",
            "Soporte Prioritario",
        ],
        highlight: true,
        whatsappMessage: "Hola%2C%20estoy%20interesado%20en%20el%20Plan%20Pro%20de%20Agentum%20Labs",
    },
    {
        name: "Enterprise",
        description: "Soluciones a medida para corporaciones.",
        features: [
            "4 Agentes de Chat IA en simultaneo (WhatsApp, Facebook, Instagram y Web)",
            "Desarrollo de página web a medida",
            "Interacción por voz - Mensajes de audio y llamadas telefónicas",
            "Agendamiento de reuniones",
            "Recordatorios y confirmación de citas",
            "API Dedicada",
            "CRM 100% personalizado",
            "Capacitación a personal 1 vez al mes en herramientas de IA",
            "Soporte Prioritario",
        ],
        highlight: false,
        whatsappMessage: "Hola%2C%20estoy%20interesado%20en%20el%20Plan%20Enterprise%20de%20Agentum%20Labs",
    },
];

export function Plans() {
    return (
        <section id="planes" className="py-20 bg-black">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Planes Flexibles
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Escala tus operaciones con la potencia de la IA. Elige el plan que
                        mejor se adapte a tus necesidades.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={cn(
                                "p-8 rounded-2xl border transition-all duration-300 hover:scale-105",
                                plan.highlight
                                    ? "bg-white/5 border-primary shadow-lg shadow-primary/20"
                                    : "bg-neutral-900/50 border-white/10 hover:border-white/20"
                            )}
                        >
                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <p className="text-gray-400 mb-6">{plan.description}</p>
                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="w-5 h-5 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={`https://wa.me/51942373416?text=${plan.whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    "w-full py-3 rounded-full font-semibold transition-colors block text-center",
                                    plan.highlight
                                        ? "bg-primary text-white hover:bg-primary/90"
                                        : "bg-white text-black hover:bg-gray-200"
                                )}
                            >
                                Consultar Plan
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
