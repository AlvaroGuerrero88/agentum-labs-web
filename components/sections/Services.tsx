"use client";

import { motion } from "framer-motion";
import { Bot, Phone, FileText, ArrowRight } from "lucide-react";

const services = [
    {
        icon: <Bot className="w-10 h-10 text-primary" />,
        title: "Atención al Cliente y Ventas",
        description:
            "Agentes de IA disponibles 24/7 que responden consultas, califican leads y cierran ventas automáticamente.",
    },
    {
        icon: <Phone className="w-10 h-10 text-secondary" />,
        title: "Agentes de Voz Telefónicos",
        description:
            "Sistemas de voz natural que gestionan llamadas entrantes y salientes, agendan citas y resuelven dudas complejas.",
    },
    {
        icon: <FileText className="w-10 h-10 text-accent" />,
        title: "Automatización de Facturas",
        description:
            "Procesamiento inteligente de documentos que extrae datos, genera facturas y las envía a tu sistema contable sin error humano.",
    },
];

export function Services() {
    return (
        <section id="servicios" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Nuestras Soluciones
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Potencia cada área de tu empresa con agentes especializados.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)]"
                        >
                            <div className="mb-6 p-4 rounded-full bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="flex items-center text-sm font-medium text-primary cursor-pointer group-hover:translate-x-1 transition-transform">
                                Saber más <ArrowRight className="w-4 h-4 ml-1" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
