"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/images/hero/heroImg.png')",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/40" /> {/* Dark Overlay */}
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 lg:px-20 h-full flex items-center">
                <div className="max-w-4xl pt-48">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-display font-bold text-white leading-tight mb-6 text-[42px] md:text-[60px]"
                    >
                        MOVING THE WORLD, ONE{" "}
                        <span className="text-red-500">CONTAINER</span> AT A TIME
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="font-body text-neutral-300 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
                    >
                        Seamlessly connecting global trade through vibrant logistics
                        solutions. From sea to land, we orchestrate your cargo&apos;s journey
                        with the precision and reliability your business deserves.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    >
                        <Button
                            size="lg"
                            className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-primary px-8 h-12 text-base font-medium transition-transform hover:scale-105"
                            asChild
                        >
                            <Link href="/quote">Get a Quote</Link>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
