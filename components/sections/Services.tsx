"use client";

import { motion } from "framer-motion";
import { Bot, Phone, FileText, ArrowRight, GraduationCap } from "lucide-react";

const icons = [
    <Bot key="bot" className="w-10 h-10 text-primary" />,
    <Phone key="phone" className="w-10 h-10 text-secondary" />,
    <FileText key="file" className="w-10 h-10 text-accent" />,
];

export function Services() {
    return <CardSection id="servicios" title="Servicios" subtitle="¿Qué necesitas para tu negocio?" items={[
        { title: "Webs para negocios", description: "Creamos webs para restaurantes, consultorios, tiendas y negocios de servicios.", icon: icons[1] },
        {
            title: "Webs para instituciones educativas",
            description: "Presenta tu nido o colegio y guía a las familias en el proceso de admisión.",
            icon: <GraduationCap className="w-10 h-10 text-primary" />,
            href: "https://educa.agentumlabs.com",
        },
        { title: "Plataformas a medida", description: "Gestiona reservas y pedidos desde un portal para tus clientes.", icon: icons[2] },
        { title: "Automatización e IA", description: "Creamos chatbots para responder consultas y automatizamos tareas repetitivas.", icon: icons[0] },
    ]} />;
}

export function Process() {
    return <CardSection id="proceso" title="Cómo trabajamos" subtitle="De la primera conversación a tu web publicada en tres pasos." items={[
        { title: "1. Conversamos por WhatsApp", description: "Nos cuentas qué hace tu negocio y qué quieres que tus clientes puedan hacer en tu web." },
        { title: "2. Diseñamos tu propuesta", description: "Definimos contigo las secciones, las funciones y el plazo de entrega." },
        { title: "3. Publicamos tu web", description: "Revisamos contigo el resultado y, con tu aprobación, publicamos tu web." },
    ]} />;
}

type CardSectionProps = {
    id: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; icon?: React.ReactNode; href?: string }[];
};

function CardSection({ id, title, subtitle, items }: CardSectionProps) {
    return (
        <section id={id} className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        {title}
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                <div className={`grid grid-cols-1 gap-8 ${id === "servicios" ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className={`group p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)] ${id === "servicios" ? "flex flex-col" : ""}`}
                        >
                            <div className="mb-6 p-4 rounded-full bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                                {item.icon ?? icons[index]}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {item.description}
                            </p>
                            {id === "servicios" && (
                                <a href={item.href ?? "#contacto"} className="mt-auto flex items-center text-sm font-medium text-primary cursor-pointer group-hover:translate-x-1 transition-transform">
                                    {item.href ? "Conoce más" : "Saber más"} <ArrowRight className="w-4 h-4 ml-1" />
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
