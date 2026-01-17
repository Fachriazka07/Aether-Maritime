import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
    Ship,
    Package,
    Thermometer,
    Wrench,
    ChevronRight,
    ChevronDown,
    Globe,
} from "lucide-react";

export const metadata = {
    title: "Sea Freight Services",
    description:
        "Global ocean shipping with reliable transit times and competitive rates. FCL, LCL, Reefer, and Project cargo solutions.",
};

const features = [
    {
        icon: Package,
        name: "FCL",
        description: "Full Container Load",
    },
    {
        icon: Package,
        name: "LCL",
        description: "Shared Container",
    },
    {
        icon: Thermometer,
        name: "Reefer",
        description: "Temperature Controlled",
    },
    {
        icon: Wrench,
        name: "Project Cargo",
        description: "Oversized Shipments",
    },
];

const routes = [
    "Asia - Europe routes",
    "Trans-Pacific routes",
    "Intra-Asia routes",
    "Middle East connections",
];

const pricingTiers = [
    {
        name: "Standard",
        transit: "25-30 days",
        container: "20ft/40ft",
        price: "$1,200",
    },
    {
        name: "Express",
        transit: "18-22 days",
        container: "20ft/40ft",
        price: "$1,800",
    },
    {
        name: "Premium",
        transit: "14-18 days",
        container: "20ft/40ft",
        price: "$2,500",
    },
];

const faqs = [
    {
        question: "What is the transit time for sea freight?",
        answer:
            "Transit times vary depending on the route. Standard shipping typically takes 25-30 days, while express options can reduce this to 14-22 days.",
    },
    {
        question: "What documents do I need?",
        answer:
            "Required documents include Bill of Lading, Commercial Invoice, Packing List, and Certificate of Origin. We handle all documentation for you.",
    },
    {
        question: "Do you offer cargo insurance?",
        answer:
            "Yes, we offer comprehensive cargo insurance options to protect your shipment throughout the journey.",
    },
];

export default function SeaFreightPage() {
    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-red-600 to-red-500 text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <p className="text-sm text-white/70 mb-4">
                            Home &gt; Services &gt; Sea Freight
                        </p>
                        <div className="max-w-2xl">
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Sea Freight Services
                            </h1>
                            <p className="text-lg text-white/80 mb-8">
                                Global ocean shipping with reliable transit times and
                                competitive rates. Trusted by businesses worldwide.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" variant="secondary" asChild>
                                    <Link href="/quote">
                                        Get Quote <ChevronRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-white text-white hover:bg-white hover:text-red-600"
                                    asChild
                                >
                                    <Link href="/contact">Contact Us</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== SERVICE FEATURES ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            What We Offer
                        </h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {features.map((feature) => (
                                <Card
                                    key={feature.name}
                                    className="text-center hover:shadow-lg transition-all hover:-translate-y-1"
                                >
                                    <CardContent className="p-6">
                                        <div className="w-14 h-14 mx-auto mb-4 bg-red-100 rounded-lg flex items-center justify-center">
                                            <feature.icon className="h-7 w-7 text-red-500" />
                                        </div>
                                        <h3 className="font-display font-semibold mb-1">
                                            {feature.name}
                                        </h3>
                                        <p className="text-sm text-neutral-600">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== ROUTES SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            {/* TODO: Add world map image */}
                            <div className="aspect-[4/3] bg-neutral-200 rounded-xl flex items-center justify-center">
                                <Globe className="h-24 w-24 text-neutral-400" />
                            </div>
                            <div>
                                <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
                                    Global Coverage
                                </h2>
                                <p className="text-neutral-600 mb-6">
                                    We operate on all major international shipping lanes, ensuring
                                    your cargo reaches any destination efficiently.
                                </p>
                                <ul className="space-y-3">
                                    {routes.map((route) => (
                                        <li key={route} className="flex items-center gap-3">
                                            <Ship className="h-5 w-5 text-red-500" />
                                            <span>{route}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== PRICING TABLE ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            Service Options
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-neutral-100">
                                        <th className="p-4 text-left font-semibold">Service</th>
                                        <th className="p-4 text-left font-semibold">Transit Time</th>
                                        <th className="p-4 text-left font-semibold">Container</th>
                                        <th className="p-4 text-left font-semibold">Starting From</th>
                                        <th className="p-4"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pricingTiers.map((tier) => (
                                        <tr key={tier.name} className="border-b">
                                            <td className="p-4 font-semibold">{tier.name}</td>
                                            <td className="p-4 text-neutral-600">{tier.transit}</td>
                                            <td className="p-4 text-neutral-600">{tier.container}</td>
                                            <td className="p-4 font-bold text-primary">{tier.price}</td>
                                            <td className="p-4">
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href="/quote">Get Quote</Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* ==================== FAQ SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20 max-w-3xl">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <Card key={faq.question}>
                                    <CardContent className="p-6">
                                        <details className="group">
                                            <summary className="flex justify-between items-center cursor-pointer list-none">
                                                <h3 className="font-semibold pr-4">{faq.question}</h3>
                                                <ChevronDown className="h-5 w-5 text-neutral-500 group-open:rotate-180 transition-transform" />
                                            </summary>
                                            <p className="mt-4 text-neutral-600">{faq.answer}</p>
                                        </details>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== CTA SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-red-600 text-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                            Ready to Ship via Sea?
                        </h2>
                        <p className="text-white/80 mb-8 max-w-xl mx-auto">
                            Get a customized quote for your sea freight needs today.
                        </p>
                        <Button size="lg" variant="secondary" asChild>
                            <Link href="/quote">Request a Quote</Link>
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
