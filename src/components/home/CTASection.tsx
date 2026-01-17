"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTASection() {
    return (
        <section className="py-20 font-display">
            <div className="container mx-auto px-8 lg:px-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-xl overflow-hidden min-h-[400px] flex items-center shadow-2xl"
                >
                    {/* Background Image Container */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/CTA/cta-ship-bg.png"
                            alt="Global Logistics Ship"
                            fill
                            className="object-cover"
                            priority={false}
                        />
                        <div className="absolute inset-0 bg-black/40 z-10" />
                    </div>

                    {/* Content */}
                    <div className="relative z-20 w-full px-8 py-16 lg:px-16 flex flex-col items-center lg:items-start text-center lg:text-left gap-8">
                        <h2 className="text-[40px] font-bold text-white leading-tight max-w-2xl drop-shadow-sm font-display">
                            Ready to Streamline Your <br className="hidden lg:block" />
                            Global Logistics?
                        </h2>

                        <Button
                            asChild
                            className="bg-white text-blue-500 hover:bg-neutral-100 text-base font-bold px-8 h-12 rounded-md shadow-lg transition-transform hover:scale-105"
                        >
                            <Link href="/quote">
                                Get a Quote
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

