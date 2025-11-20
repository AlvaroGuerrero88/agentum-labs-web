"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Carlos Rodríguez",
        role: "CEO, TechFlow",
        content:
            "Agentum Labs transformó completamente nuestra atención al cliente. Ahora respondemos en segundos, no en horas.",
        rating: 5,
    },
    {
        name: "Ana Martínez",
        role: "Directora de Ventas, InmoFuture",
        content:
            "Los agentes de voz son increíbles. Han calificado más leads en un mes que nuestro equipo humano en un trimestre.",
        rating: 5,
    },
    {
        name: "Javier López",
        role: "Fundador, E-Shop Pro",
        content:
            "La automatización de facturas nos ahorró contratar a dos personas más. Eficiencia pura.",
        rating: 5,
    },
];

export function Testimonials() {
    return (
        <section id="testimonios" className="py-20 bg-background relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Lo que dicen nuestros clientes
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl bg-card/50 border border-white/5 hover:bg-card transition-colors"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="w-5 h-5 fill-yellow-500 text-yellow-500"
                                    />
                                ))}
                            </div>
                            <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                            <div>
                                <p className="text-white font-semibold">{testimonial.name}</p>
                                <p className="text-primary text-sm">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
