"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                "h-[80px] flex items-center bg-white",
                scrolled && "shadow-sm bg-white/90 backdrop-blur-md"
            )}
        >
            <div className="container mx-auto px-4 lg:px-20 flex items-center justify-between h-full">
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="relative w-10 h-10">
                        {/* Fallback to text if image fails or for SEO, but prioritising the requested image */}
                        <Image
                            src="/icons/logo.png"
                            alt="Aether Maritime Logo"
                            width={40}
                            height={40}
                            className="object-contain"
                            priority
                        />
                    </div>
                    <span className="font-display font-bold text-xl uppercase tracking-wide text-neutral-900 transition-colors">
                        AETHER
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "text-[16px] font-medium transition-colors duration-200 font-body",
                                pathname === item.href
                                    ? "text-primary-500"
                                    : "text-neutral-600 hover:text-primary-500"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Button
                        asChild
                        className="w-[150px] h-[40px] bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-primary font-medium transition-all hover:scale-105"
                    >
                        <Link href="/quote">Get Quote</Link>
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={cn(
                        "lg:hidden p-2 transition-colors",
                        "text-neutral-600 hover:text-primary-500"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6 text-neutral-900" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="lg:hidden absolute top-[80px] left-0 right-0 bg-white shadow-lg border-t border-neutral-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "text-lg font-medium py-2 border-b border-neutral-50 last:border-0 font-body",
                                        pathname === item.href
                                            ? "text-primary-600"
                                            : "text-neutral-600"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4">
                                <Button
                                    asChild
                                    className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-xl shadow-primary h-12 font-medium"
                                >
                                    <Link href="/quote">Get Quote</Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
