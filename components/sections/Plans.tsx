"use client";

import { whatsappUrl } from "@/lib/contact";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

import { plans, customPlan } from "@/lib/plans";

function inquiry(name: string) {
    return `${whatsappUrl}?text=${encodeURIComponent("Hola, quisiera cotizar el servicio de " + name + ".")}`;
}

export function Plans() {
    return (
        <section id="planes" className="py-20 bg-black">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Planes
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Precios de lanzamiento. No incluyen IGV cuando corresponda.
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
                            <p className="text-gray-400 mb-6">{plan.price}</p>
                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="w-5 h-5 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={inquiry(plan.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    "w-full py-3 rounded-full font-semibold transition-colors block text-center",
                                    plan.highlight
                                        ? "bg-primary text-white hover:bg-primary/90"
                                        : "bg-white text-black hover:bg-gray-200"
                                )}
                            >
                                Consultar plan
                            </Link>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center mt-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{customPlan.name}</h3>
                    <Link href={inquiry(customPlan.name)} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105">
                        {customPlan.action}
                    </Link>
                </div>
            </div>
        </section>
    );
}
