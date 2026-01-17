"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-[#0B1120] text-white pt-20 pb-10 font-display relative overflow-hidden">
            {/* Background World Map Graphic Accent - Optional Implementation */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('/images/world-map-dots.png')] bg-center bg-no-repeat bg-contain" />

            <div className="container mx-auto px-6 lg:px-20 relative z-10">

                {/* Newsletter Section */}
                <div className="bg-blue-600 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 mb-20 shadow-2xl shadow-blue-900/20">
                    <div className="max-w-xl">
                        <h3 className="text-2xl lg:text-3xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                        <p className="text-blue-100">Stay updated with the latest logistics news and insights.</p>
                    </div>
                    <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 w-full max-w-md">
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 rounded-xl focus:bg-white/20 focus:border-white w-full"
                        />
                        <Button className="bg-white text-blue-600 hover:bg-blue-50 h-12 px-8 rounded-xl font-bold">
                            Subscribe
                        </Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/icons/logo.png"
                                    alt="Aether Maritime Logo"
                                    width={40}
                                    height={40}
                                    className="object-contain brightness-0 invert"
                                />
                            </div>
                            <span className="font-bold text-2xl tracking-wide">AETHER</span>
                        </Link>
                        <p className="text-neutral-400 leading-relaxed">
                            Seamlessly connecting global trade with efficiency. We are your trusted partner in moving the world, one container at a time.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Useful Links</h4>
                        <ul className="space-y-4 text-neutral-400">
                            {['About Us', 'Services', 'Our Fleet', 'Track Shipment', 'Contact Us'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                        <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Our Services</h4>
                        <ul className="space-y-4 text-neutral-400">
                            {['Sea Freight', 'Air Freight', 'Land Transport', 'Warehousing', 'Customs Clearance'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-5 text-neutral-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                                <span>
                                    Jl. Sudirman No. 123<br />
                                    Jakarta Selatan, 12190
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                                <span>+62 21 574 328 301</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                                <span>info@aether-maritime.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
                    <p>© 2026 Aether Maritime. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
