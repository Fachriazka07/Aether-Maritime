"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const testimonials = [
    {
        quote: "Excellent service! They delivered on time every time. Highly recommended for any shipping needs.",
        author: "John Smith",
        role: "CEO, Acme Corp",
        rating: 5,
    },
    {
        quote: "Best logistics partner we've had. Professional team and transparent communication throughout the process.",
        author: "Sarah Johnson",
        role: "Director, Global Trade",
        rating: 5,
    },
    {
        quote: "Reliable and efficient. Our supply chain has improved significantly since partnering with Aether.",
        author: "Robert Chen",
        role: "Ops Manager, TechFlow",
        rating: 5,
    },
];

export function TestimonialsSection() {
    return (
        <section className="py-24 bg-neutral-50 font-display">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <div className="inline-block px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-semibold mb-4">
                            Testimonials
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900">
                            What Our Customer Say
                        </h2>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-neutral-200 hover:border-blue-600 hover:text-blue-600">
                            <ChevronLeft className="w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-neutral-200 hover:border-red-600 hover:text-red-600">
                            <ChevronRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-none shadow-sm hover:shadow-xl transition-shadow duration-300 rounded-[20px]">
                                <CardContent className="p-8 flex flex-col h-full">
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-neutral-600 text-lg leading-relaxed mb-8 flex-grow italic">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-4 pt-6 border-t border-neutral-100">
                                        <div className="w-12 h-12 bg-neutral-200 rounded-full" /> {/* Avatar Placeholder */}
                                        <div>
                                            <p className="font-bold text-neutral-900">{testimonial.author}</p>
                                            <p className="text-sm text-neutral-500">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
