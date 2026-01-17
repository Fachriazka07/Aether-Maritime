import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
    Ship,
    Truck,
    Warehouse,
    CheckCircle,
    Star,
    ArrowRight,
    Users,
    Briefcase,
    Package,
    Scale,
} from "lucide-react";

export const metadata = {
    title: "About Us",
    description:
        "Learn about Aether Maritime - Your trusted partner in global logistics since 1983.",
};

const stats = [
    { value: "25+", label: "Years Experience", icon: Briefcase },
    { value: "254+", label: "Employees", icon: Users },
    { value: "990+", label: "Projects Completed", icon: Package },
    { value: "974k", label: "Cargo Tons", icon: Scale },
];

const services = [
    {
        icon: Ship,
        name: "Sea Freight",
        description: "Reliable ocean shipping services for your cargo needs",
        href: "/services/sea-freight",
    },
    {
        icon: Truck,
        name: "Land Transport",
        description: "Efficient road and rail transportation solutions",
        href: "/services/land-transport",
    },
    {
        icon: Warehouse,
        name: "Warehousing",
        description: "Secure storage and distribution facilities",
        href: "/services/warehousing",
    },
];

const benefits = [
    {
        title: "Safe & Secure",
        description: "Every shipment is handled with maximum care and security.",
        image: "/images/warehouse.jpg",
        reverse: false,
    },
    {
        title: "Fast Delivery",
        description: "On-time delivery rate of 98.5% across all shipments.",
        image: "/images/truck.jpg",
        reverse: true,
    },
];

export default function AboutPage() {
    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-primary/10 to-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <p className="text-sm text-neutral-500 mb-4">Home &gt; About Us</p>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
                            Your Gateway to Any Destination in the World
                        </h1>
                    </div>
                </section>

                {/* ==================== COMPANY STORY ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
                                    Company Fueled by Passion for Logistics
                                </h2>
                                <p className="text-neutral-600 leading-relaxed mb-6">
                                    Since our founding in 1983, we&apos;ve been committed to
                                    providing exceptional logistics services worldwide. Our
                                    passion for excellence drives everything we do.
                                </p>
                                <div className="flex gap-8">
                                    <div>
                                        <p className="font-display text-3xl font-bold text-primary">
                                            40+
                                        </p>
                                        <p className="text-sm text-neutral-600">Years Experience</p>
                                    </div>
                                    <div>
                                        <p className="font-display text-3xl font-bold text-primary">
                                            150+
                                        </p>
                                        <p className="text-sm text-neutral-600">
                                            Offices Worldwide
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {/* TODO: Add images */}
                                <div className="aspect-[4/5] bg-neutral-200 rounded-xl" />
                                <div className="aspect-[4/5] bg-neutral-200 rounded-xl mt-8" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== OUR SERVICES ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            Our Services
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {services.map((service) => (
                                <Card
                                    key={service.name}
                                    className="hover:shadow-lg transition-all hover:-translate-y-1"
                                >
                                    <CardContent className="p-6">
                                        <service.icon className="h-10 w-10 text-primary mb-4" />
                                        <h3 className="font-display text-xl font-semibold mb-2">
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

                {/* ==================== WHY CHOOSE US ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                {/* TODO: Add port workers image */}
                                <div className="aspect-[4/3] bg-neutral-200 rounded-xl" />
                            </div>
                            <div>
                                <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
                                    Why Choose Us
                                </h2>
                                <p className="text-neutral-600 leading-relaxed mb-6">
                                    Comprehensive logistics solutions tailored to your business
                                    needs. We are committed to excellence in every shipment.
                                </p>
                                <ul className="space-y-3">
                                    {[
                                        "24/7 Customer Support",
                                        "Real-time Tracking",
                                        "Competitive Pricing",
                                        "Experienced Team",
                                    ].map((item) => (
                                        <li key={item} className="flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-green-500" />
                                            <span className="text-neutral-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== BENEFITS ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            The Unparalleled Benefits
                        </h2>
                        <div className="space-y-12">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={benefit.title}
                                    className={`grid lg:grid-cols-2 gap-12 items-center ${benefit.reverse ? "lg:flex-row-reverse" : ""
                                        }`}
                                >
                                    {benefit.reverse ? (
                                        <>
                                            <div>
                                                <h3 className="font-display text-2xl font-bold mb-4">
                                                    {benefit.title}
                                                </h3>
                                                <p className="text-neutral-600">{benefit.description}</p>
                                            </div>
                                            <div className="aspect-[4/3] bg-neutral-200 rounded-xl" />
                                        </>
                                    ) : (
                                        <>
                                            <div className="aspect-[4/3] bg-neutral-200 rounded-xl" />
                                            <div>
                                                <h3 className="font-display text-2xl font-bold mb-4">
                                                    {benefit.title}
                                                </h3>
                                                <p className="text-neutral-600">{benefit.description}</p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== STATS ==================== */}
                <section className="py-16 bg-primary text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="font-display text-4xl lg:text-5xl font-bold mb-2">
                                        {stat.value}
                                    </p>
                                    <p className="text-primary-foreground/80 text-sm">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== CTA ==================== */}
                <section className="py-16 lg:py-24 bg-white text-center">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                            Ready to Partner With Us?
                        </h2>
                        <p className="text-neutral-600 mb-8 max-w-xl mx-auto">
                            Contact us today to discuss your logistics needs.
                        </p>
                        <Button size="lg" className="rounded-xl" asChild>
                            <Link href="/contact">Get in Touch</Link>
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
