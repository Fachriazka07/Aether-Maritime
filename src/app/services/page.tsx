import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
    Ship,
    Plane,
    Truck,
    Warehouse,
    FileCheck,
    ChevronRight,
    ArrowRight,
    ClipboardList,
    Package,
    CheckCircle,
} from "lucide-react";

export const metadata = {
    title: "Our Services",
    description:
        "Comprehensive logistics solutions: Sea Freight, Air Freight, Land Transport, Warehousing, and Customs Clearance.",
};

const services = [
    {
        icon: Ship,
        name: "Sea Freight",
        description: "Global ocean freight shipping with reliable transit times and competitive rates",
        href: "/services/sea-freight",
        color: "bg-red-500",
        accent: "text-red-500",
    },
    {
        icon: Plane,
        name: "Air Freight",
        description: "Express air cargo delivery for time-sensitive shipments worldwide",
        href: "/services/sea-freight",
        color: "bg-blue-500",
        accent: "text-blue-500",
    },
    {
        icon: Truck,
        name: "Land Transport",
        description: "Efficient road and rail transportation across continents",
        href: "/services/land-transport",
        color: "bg-orange-500",
        accent: "text-orange-500",
    },
    {
        icon: Warehouse,
        name: "Warehousing",
        description: "Secure storage and distribution facilities in strategic locations",
        href: "/services/warehousing",
        color: "bg-green-500",
        accent: "text-green-500",
    },
    {
        icon: FileCheck,
        name: "Customs Clearance",
        description: "Expert customs documentation and compliance services",
        href: "/services/customs",
        color: "bg-yellow-500",
        accent: "text-yellow-500",
    },
];

const processSteps = [
    {
        step: 1,
        icon: ClipboardList,
        title: "Quote",
        description: "Request a free quote for your shipment",
    },
    {
        step: 2,
        icon: Package,
        title: "Pickup",
        description: "We collect your cargo from your location",
    },
    {
        step: 3,
        icon: Ship,
        title: "Ship",
        description: "Your cargo travels safely to its destination",
    },
    {
        step: 4,
        icon: CheckCircle,
        title: "Deliver",
        description: "Safe delivery to the final destination",
    },
];

export default function ServicesPage() {
    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-primary to-primary/80 text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="max-w-2xl">
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                International Shipping Services
                            </h1>
                            <p className="text-lg text-primary-foreground/80 mb-8">
                                Comprehensive logistics solutions for businesses worldwide. We
                                handle your cargo with care from origin to destination.
                            </p>
                            <Button size="lg" variant="secondary" asChild>
                                <Link href="/quote">
                                    Get Quote <ChevronRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* ==================== SERVICES GRID ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            Our Services
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {services.map((service) => (
                                <Card
                                    key={service.name}
                                    className="group hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden"
                                >
                                    {/* TODO: Add service images */}
                                    <div className="aspect-video bg-neutral-200 relative">
                                        <div
                                            className={`absolute top-4 left-4 w-10 h-10 ${service.color} rounded-lg flex items-center justify-center`}
                                        >
                                            <service.icon className="h-5 w-5 text-white" />
                                        </div>
                                    </div>
                                    <CardContent className="p-6">
                                        <h3
                                            className={`font-display text-xl font-semibold mb-2 ${service.accent}`}
                                        >
                                            {service.name}
                                        </h3>
                                        <p className="text-neutral-600 text-sm mb-4">
                                            {service.description}
                                        </p>
                                        <Link
                                            href={service.href}
                                            className="text-primary text-sm font-medium inline-flex items-center hover:underline"
                                        >
                                            Learn More <ArrowRight className="ml-1 h-4 w-4" />
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== PROCESS SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            How We Work
                        </h2>
                        <div className="grid md:grid-cols-4 gap-8">
                            {processSteps.map((step, index) => (
                                <div key={step.title} className="text-center relative">
                                    <div className="w-16 h-16 mx-auto mb-4 bg-primary text-white rounded-full flex items-center justify-center">
                                        <step.icon className="h-8 w-8" />
                                    </div>
                                    <p className="font-display text-4xl font-bold text-primary/20 absolute -top-2 left-1/2 -translate-x-1/2">
                                        {step.step}
                                    </p>
                                    <h3 className="font-display text-lg font-semibold mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-neutral-600 text-sm">{step.description}</p>
                                    {index < processSteps.length - 1 && (
                                        <ArrowRight className="hidden md:block absolute top-8 -right-4 h-6 w-6 text-neutral-300" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== CTA SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-primary text-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                            Need a Custom Solution?
                        </h2>
                        <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                            Contact our team to discuss your specific logistics requirements.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" asChild>
                                <Link href="/quote">Request Quote</Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-white text-white hover:bg-white hover:text-primary"
                                asChild
                            >
                                <Link href="/contact">Contact Us</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
