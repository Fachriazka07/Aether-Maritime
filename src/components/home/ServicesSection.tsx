"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TrainTrack, Truck, Plane, Ship, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
    {
        icon: TrainTrack,
        name: "Rail Freight",
        description: "Efficient rail transport solutions",
        color: "text-brand-red",
        bg: "bg-brand-red/10",
    },
    {
        icon: Truck,
        name: "Land Transport",
        description: "Reliable road transportation",
        color: "text-brand-orange",
        bg: "bg-brand-orange/10",
    },
    {
        icon: Plane,
        name: "Air Freight",
        description: "Express global air delivery",
        color: "text-brand-red",
        bg: "bg-red-50",
    },
    {
        icon: Ship,
        name: "Ocean Freight",
        description: "Cost-effective sea shipping",
        color: "text-brand-blue",
        bg: "bg-brand-blue/10",
    },
];

export function ServicesSection() {
    return (
        <section className="py-20 bg-neutral-50 font-display">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Left Column */}
                    <div className="lg:col-span-5 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-6">
                                Our Logistics Services
                            </h2>
                            <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                                Comprehensive solutions tailored to your supply chain needs. We ensure efficiency and reliability in every shipment.
                            </p>
                            <Button asChild size="lg" className="rounded-full px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-primary">
                                <Link href="/services">
                                    View All Services
                                </Link>
                            </Button>
                        </motion.div>
                    </div>

                    {/* Right Column: Vertical List */}
                    <div className="lg:col-span-7 grid gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.name}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group flex items-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-neutral-100"
                            >
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center ${service.bg} mr-6 transition-colors`}>
                                    <service.icon className={`w-7 h-7 ${service.color}`} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">
                                        {service.name}
                                    </h3>
                                    <p className="text-neutral-500 text-sm mt-1">{service.description}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                    <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-blue-600" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
