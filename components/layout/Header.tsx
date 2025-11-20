"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "Servicios", href: "#servicios" },
        { name: "Planes", href: "#planes" },
        { name: "Testimonios", href: "#testimonios" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-8 h-8">
                        <Image src="/logo.svg" alt="Agentum Labs Logo" fill className="object-contain" />
                    </div>
                    <span className="text-xl font-bold tracking-tighter text-white">
                        Agentum<span className="text-primary">Labs</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="https://wa.me/51942373416?text=Hola%2C%20vengo%20desde%20la%20web%20de%20Agentum%20Labs%20y%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20sus%20agentes%20de%20IA"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                    >
                        Contacto
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden bg-background border-b border-white/10 p-4"
                >
                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium text-gray-300 hover:text-white"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="https://wa.me/51942373416?text=Hola%2C%20vengo%20desde%20la%20web%20de%20Agentum%20Labs%20y%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20sus%20agentes%20de%20IA"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium w-full text-center"
                        >
                            Contacto
                        </Link>
                    </nav>
                </motion.div>
            )}
        </header>
    );
}
