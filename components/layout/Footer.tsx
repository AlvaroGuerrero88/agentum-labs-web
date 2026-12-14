import { contactPhone, internationalPhone } from "@/lib/contact";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Linkedin, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="relative w-8 h-8">
                                <Image src="/logo.svg" alt="Agentum Labs Logo" fill className="object-contain" />
                            </div>
                            <span className="text-2xl font-bold tracking-tighter text-white">
                                Agentum<span className="text-primary">Labs</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 max-w-sm">
                            Webs, plataformas a medida y automatizaciones para tu negocio.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Servicios</h3>
                        <ul className="space-y-2">
                            <li><Link href="#servicios" className="text-gray-400 hover:text-primary transition-colors">Webs para negocios</Link></li>
                            <li><Link href="#servicios" className="text-gray-400 hover:text-primary transition-colors">Plataformas a medida</Link></li>
                            <li><Link href="#servicios" className="text-gray-400 hover:text-primary transition-colors">Automatización</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Contacto</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-gray-400">
                                <Mail className="w-4 h-4" />
                                aguerrero@agentumlabs.com
                            </li>
                            <li>
                                <a href={`tel:${internationalPhone}`} className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors">
                                    <Phone className="w-4 h-4" />
                                    {contactPhone}
                                </a>
                            </li>
                            <li className="flex gap-4 mt-4">
                                <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></Link>
                                <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></Link>
                                <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Agentum Labs. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <Link href="#privacidad" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link href="#" className="hover:text-white transition-colors">Términos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
