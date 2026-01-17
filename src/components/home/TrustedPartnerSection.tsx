"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, Radio } from "lucide-react";

export function TrustedPartnerSection() {
    return (
        <section className="py-24 bg-white font-display overflow-hidden">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Content */}
                    <div className="order-2 lg:order-1">
                        <div className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-6">
                            Who We Are
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 leading-[1.15] mb-8">
                            Your Trusted Partner in <br />
                            <span className="text-blue-600">Global Logistics</span>
                        </h2>
                        <p className="text-neutral-600 text-lg mb-10 leading-relaxed">
                            We bridge distances and simplify complex supply chains. With our dedicated team and global network, we ensure your business keeps moving forward without interruption.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Clock className="w-6 h-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-2">Delivery on Time</h3>
                                    <p className="text-neutral-500">Optimized routes and scheduling to ensure punctuality for every shipment.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Radio className="w-6 h-6 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-2">42/7 Tracking</h3>
                                    <p className="text-neutral-500">Advanced real-time monitoring systems giving you visibility at every stage.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Image Stack */}
                    <div className="order-1 lg:order-2 relative px-4 lg:px-0">
                        <div className="relative z-10 rounded-[12px] overflow-hidden shadow-2xl">
                            {/* Fallback mock image, replace with actual asset */}
                            <div className="aspect-[5/5] bg-neutral-200 relative">
                                <Image
                                    src="/images/aboutImg.png"
                                    alt="Logistics Operations"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-blue-600 rounded-3xl -z-0 opacity-10" />
                        <div className="absolute top-1/2 -right-8 w-24 h-24 bg-orange-500 rounded-full blur-2xl opacity-20" />
                    </div>
                </div>
            </div>
        </section>
    );
}
