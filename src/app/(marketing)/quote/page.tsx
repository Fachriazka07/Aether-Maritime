"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Ship,
    Truck,
    Warehouse,
    FileCheck,
    CheckCircle,
    ChevronRight,
    ChevronLeft,
} from "lucide-react";

// Service options from wireframe
const serviceOptions = [
    { id: "sea-freight", name: "Sea Freight", icon: Ship },
    { id: "land-transport", name: "Land Transport", icon: Truck },
    { id: "warehousing", name: "Warehousing", icon: Warehouse },
    { id: "customs", name: "Customs Clearance", icon: FileCheck },
];

// Why choose us points
const benefits = [
    "Free quote within 24 hours",
    "Competitive pricing",
    "No hidden fees",
    "Expert consultation",
];

export default function QuotePage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        service: "",
        originCountry: "",
        originPort: "",
        destCountry: "",
        destPort: "",
        cargoType: "",
        weight: "",
        details: "",
        name: "",
        email: "",
        phone: "",
        company: "",
    });

    const totalSteps = 4;

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleServiceSelect = (serviceId: string) => {
        setFormData({ ...formData, service: serviceId });
    };

    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-16 lg:py-24 bg-gradient-to-b from-primary/10 to-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                            Request a Quote
                        </h1>
                        <p className="text-lg text-neutral-600 max-w-xl mx-auto">
                            Get a customized shipping quote in minutes
                        </p>
                    </div>
                </section>

                {/* ==================== QUOTE FORM ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* Main Form */}
                            <div className="lg:col-span-2">
                                <Card>
                                    <CardContent className="p-8">
                                        {/* Step Indicator */}
                                        <div className="mb-8">
                                            <div className="flex items-center justify-between mb-4">
                                                {["Service", "Route", "Cargo", "Contact"].map(
                                                    (step, index) => (
                                                        <div
                                                            key={step}
                                                            className="flex items-center flex-1"
                                                        >
                                                            <div
                                                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${index + 1 <= currentStep
                                                                        ? "bg-primary text-white"
                                                                        : "bg-neutral-200 text-neutral-500"
                                                                    }`}
                                                            >
                                                                {index + 1 < currentStep ? (
                                                                    <CheckCircle className="h-4 w-4" />
                                                                ) : (
                                                                    index + 1
                                                                )}
                                                            </div>
                                                            <span
                                                                className={`ml-2 text-sm hidden sm:inline ${index + 1 <= currentStep
                                                                        ? "text-neutral-900 font-medium"
                                                                        : "text-neutral-500"
                                                                    }`}
                                                            >
                                                                {step}
                                                            </span>
                                                            {index < 3 && (
                                                                <div
                                                                    className={`flex-1 h-0.5 mx-4 ${index + 1 < currentStep
                                                                            ? "bg-primary"
                                                                            : "bg-neutral-200"
                                                                        }`}
                                                                />
                                                            )}
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        {/* Step 1: Service Selection */}
                                        {currentStep === 1 && (
                                            <div>
                                                <h2 className="font-display text-xl font-bold mb-6">
                                                    Select your service type
                                                </h2>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {serviceOptions.map((service) => (
                                                        <button
                                                            key={service.id}
                                                            type="button"
                                                            onClick={() => handleServiceSelect(service.id)}
                                                            className={`p-4 border rounded-xl text-left transition-all ${formData.service === service.id
                                                                    ? "border-primary bg-primary/5 ring-2 ring-primary"
                                                                    : "border-neutral-200 hover:border-primary"
                                                                }`}
                                                        >
                                                            <service.icon
                                                                className={`h-8 w-8 mb-2 ${formData.service === service.id
                                                                        ? "text-primary"
                                                                        : "text-neutral-400"
                                                                    }`}
                                                            />
                                                            <p className="font-semibold">{service.name}</p>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Step 2: Route Selection */}
                                        {currentStep === 2 && (
                                            <div>
                                                <h2 className="font-display text-xl font-bold mb-6">
                                                    Shipping Route
                                                </h2>
                                                <div className="grid md:grid-cols-2 gap-8">
                                                    <div className="space-y-4">
                                                        <h3 className="font-medium text-neutral-900">
                                                            Origin
                                                        </h3>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Country *
                                                            </label>
                                                            <Input placeholder="Select country" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                City/Port *
                                                            </label>
                                                            <Input placeholder="Select port" />
                                                        </div>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <h3 className="font-medium text-neutral-900">
                                                            Destination
                                                        </h3>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Country *
                                                            </label>
                                                            <Input placeholder="Select country" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                City/Port *
                                                            </label>
                                                            <Input placeholder="Select port" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Step 3: Cargo Details */}
                                        {currentStep === 3 && (
                                            <div>
                                                <h2 className="font-display text-xl font-bold mb-6">
                                                    Cargo Details
                                                </h2>
                                                <div className="space-y-4">
                                                    <div className="grid md:grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Cargo Type *
                                                            </label>
                                                            <Input placeholder="e.g., General Cargo" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Estimated Weight (kg)
                                                            </label>
                                                            <Input type="number" placeholder="e.g., 1000" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm mb-2">
                                                            Additional Details
                                                        </label>
                                                        <textarea
                                                            className="w-full min-h-[120px] px-3 py-2 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                                                            placeholder="Dimensions, special requirements, etc."
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Step 4: Contact Info */}
                                        {currentStep === 4 && (
                                            <div>
                                                <h2 className="font-display text-xl font-bold mb-6">
                                                    Contact Information
                                                </h2>
                                                <div className="space-y-4">
                                                    <div className="grid md:grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Full Name *
                                                            </label>
                                                            <Input placeholder="John Doe" required />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Email *
                                                            </label>
                                                            <Input
                                                                type="email"
                                                                placeholder="john@example.com"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Phone *
                                                            </label>
                                                            <Input
                                                                type="tel"
                                                                placeholder="+62 812 3456 7890"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm mb-2">
                                                                Company
                                                            </label>
                                                            <Input placeholder="Your company name" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Navigation Buttons */}
                                        <div className="flex justify-between mt-8 pt-6 border-t">
                                            {currentStep > 1 ? (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={handleBack}
                                                >
                                                    <ChevronLeft className="mr-2 h-4 w-4" />
                                                    Back
                                                </Button>
                                            ) : (
                                                <div />
                                            )}
                                            {currentStep < totalSteps ? (
                                                <Button type="button" onClick={handleNext}>
                                                    Next Step
                                                    <ChevronRight className="ml-2 h-4 w-4" />
                                                </Button>
                                            ) : (
                                                <Button type="submit">Submit Request</Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Sidebar */}
                            <div>
                                <Card>
                                    <CardContent className="p-6">
                                        <h3 className="font-display font-bold text-lg mb-4">
                                            Why Choose Us?
                                        </h3>
                                        <ul className="space-y-3">
                                            {benefits.map((benefit) => (
                                                <li key={benefit} className="flex items-center gap-3">
                                                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                                    <span className="text-sm text-neutral-600">
                                                        {benefit}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="mt-6 bg-primary text-white">
                                    <CardContent className="p-6">
                                        <h3 className="font-display font-bold text-lg mb-2">
                                            Need Help?
                                        </h3>
                                        <p className="text-primary-foreground/80 text-sm mb-4">
                                            Our team is available 24/7 to assist you.
                                        </p>
                                        <p className="font-semibold">+62 21 1234 5678</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
