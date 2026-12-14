"use client";

import { whatsappUrl } from "@/lib/contact";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";

export function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        country: "",
        whatsapp: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Construct WhatsApp message
        const text = `Hola, soy ${formData.name} de ${formData.country}.\n\n*Email:* ${formData.email}\n*WhatsApp:* ${formData.whatsapp}\n\n*Consulta:* ${formData.message}`;
        const url = `${whatsappUrl}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    return (
        <section id="contacto" className="py-20 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Contacto
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-xl text-gray-400"
                    >
                        Cuéntanos qué necesitas y conversemos por WhatsApp sobre tu proyecto.
                    </motion.p>
                </div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    onSubmit={handleSubmit}
                    className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">
                                Tu Nombre Completo
                            </label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                placeholder="Ej. Juan Pérez"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">
                                Correo Electrónico
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                placeholder="juan@empresa.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">
                                Selecciona tu país
                            </label>
                            <select
                                name="country"
                                required
                                value={formData.country}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                            >
                                <option value="" disabled>Seleccionar...</option>
                                <option value="Argentina">Argentina</option>
                                <option value="Bolivia">Bolivia</option>
                                <option value="Chile">Chile</option>
                                <option value="Colombia">Colombia</option>
                                <option value="Costa Rica">Costa Rica</option>
                                <option value="Ecuador">Ecuador</option>
                                <option value="España">España</option>
                                <option value="Estados Unidos">Estados Unidos</option>
                                <option value="México">México</option>
                                <option value="Panamá">Panamá</option>
                                <option value="Paraguay">Paraguay</option>
                                <option value="Perú">Perú</option>
                                <option value="Uruguay">Uruguay</option>
                                <option value="Otro">Otro</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">
                                Número de WhatsApp
                            </label>
                            <input
                                type="tel"
                                name="whatsapp"
                                required
                                value={formData.whatsapp}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                placeholder="Ej. 999888777"
                            />
                            <p className="text-xs text-gray-500">Sin código de país</p>
                        </div>
                    </div>

                    <div className="space-y-2 mb-8">
                        <label className="text-sm font-medium text-gray-300">
                            Describe brevemente tu consulta
                        </label>
                        <textarea
                            name="message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                            placeholder="Necesito una web para mi negocio..."
                        />
                    </div>

                    <p className="text-sm text-gray-400 mb-6">
                        Antes de enviar tu consulta, revisa nuestra <a href="#privacidad" className="text-primary">política de privacidad</a>.
                    </p>
                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                    >
                        Enviar por WhatsApp
                        <Send className="w-5 h-5" />
                    </button>
                    <div id="privacidad" className="text-sm text-gray-400 mt-4">
                        <h3 className="font-semibold text-white">Política de privacidad del formulario</h3>
                        <p>El formulario abre WhatsApp con tu nombre, país, correo, teléfono y consulta.
                            Puedes revisar el mensaje antes de enviarlo a Agentum Labs para que responda tu solicitud.
                            Para consultar, corregir o solicitar la eliminación de tus datos, escríbenos a aguerrero@agentumlabs.com.</p>
                    </div>
                </motion.form>
            </div>
        </section>
    );
}
