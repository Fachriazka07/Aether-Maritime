"use client";

import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const stats = [
    { value: "25+", label: "Years Experience", color: "text-red-500", border: "border-red-500/20", shadow: "shadow-red" },
    { value: "500+", label: "Vessels Fleet", color: "text-orange-500", border: "border-orange-500/20", shadow: "shadow-orange" },
    { value: "50+", label: "Global Ports", color: "text-blue-500", border: "border-blue-500/20", shadow: "shadow-primary" },
    { value: "98%", label: "Satisfaction", color: "text-green-500", border: "border-green-500/20", shadow: "shadow-green" },
];

function Counter({ value, className }: { value: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-10px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 }); // Smooth duration 2s

    // Parse number and suffix
    const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
    const suffix = value.replace(/[0-9]/g, "");

    useEffect(() => {
        if (inView) {
            motionValue.set(numericValue);
        }
    }, [inView, numericValue, motionValue]);

    // Format for display (no decimal points)
    const displayValue = useTransform(springValue, (latest) => `${Math.round(latest)}${suffix}`);

    return <motion.span ref={ref} className={className}>{displayValue}</motion.span>;
}

export function StatsSection() {
    return (
        <section className="py-12 bg-white font-display">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className={cn(
                                "w-full max-w-[262px] h-[180px] p-6 rounded-[20px] bg-white border border-opacity-50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center flex flex-col items-center justify-center",
                                stat.border,
                            )}
                            style={{
                                boxShadow: "0px 10px 30px rgba(0,0,0,0.04)"
                            }}
                        >
                            <Counter
                                value={stat.value}
                                className={cn("text-4xl lg:text-5xl font-bold mb-2", stat.color)}
                            />
                            <span className="text-neutral-600 font-medium text-lg">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
