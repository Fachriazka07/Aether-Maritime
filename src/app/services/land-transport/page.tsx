import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Truck, Package, Clock, MapPin, ChevronRight, ChevronDown } from "lucide-react";

export const metadata = {
    title: "Land Transport Services",
    description:
        "Efficient road and rail transportation across continents with real-time tracking and on-time delivery.",
};

const features = [
    { icon: Truck, name: "FTL", description: "Full Truckload" },
    { icon: Package, name: "LTL", description: "Less Than Truckload" },
    { icon: Clock, name: "Express", description: "Same-day Delivery" },
    { icon: MapPin, name: "Cross-border", description: "International Routes" },
];

const faqs = [
    {
        question: "What areas do you cover?",
        answer: "We cover all major routes across Asia Pacific, including Indonesia, Singapore, Malaysia, Thailand, and Vietnam.",
    },
    {
        question: "Do you offer real-time tracking?",
        answer: "Yes, all our trucks are equipped with GPS tracking for real-time shipment visibility.",
    },
];

export default function LandTransportPage() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-orange-600 to-orange-500 text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <p className="text-sm text-white/70 mb-4">Home &gt; Services &gt; Land Transport</p>
                        <div className="max-w-2xl">
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Land Transport Services</h1>
                            <p className="text-lg text-white/80 mb-8">Efficient road and rail transportation with real-time tracking and on-time delivery guarantee.</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" variant="secondary" asChild><Link href="/quote">Get Quote <ChevronRight className="ml-2 h-4 w-4" /></Link></Button>
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600" asChild><Link href="/contact">Contact Us</Link></Button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl font-bold text-neutral-900 mb-12 text-center">What We Offer</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {features.map((f) => (
                                <Card key={f.name} className="text-center hover:shadow-lg transition-all hover:-translate-y-1">
                                    <CardContent className="p-6">
                                        <div className="w-14 h-14 mx-auto mb-4 bg-orange-100 rounded-lg flex items-center justify-center">
                                            <f.icon className="h-7 w-7 text-orange-500" />
                                        </div>
                                        <h3 className="font-display font-semibold mb-1">{f.name}</h3>
                                        <p className="text-sm text-neutral-600">{f.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20 max-w-3xl">
                        <h2 className="font-display text-3xl font-bold text-neutral-900 mb-12 text-center">FAQ</h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <Card key={faq.question}><CardContent className="p-6"><details className="group"><summary className="flex justify-between items-center cursor-pointer list-none"><h3 className="font-semibold pr-4">{faq.question}</h3><ChevronDown className="h-5 w-5 text-neutral-500 group-open:rotate-180 transition-transform" /></summary><p className="mt-4 text-neutral-600">{faq.answer}</p></details></CardContent></Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-24 bg-orange-600 text-white text-center">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl font-bold mb-4">Ready to Ship via Road?</h2>
                        <p className="text-white/80 mb-8">Get a customized quote for your land transport needs.</p>
                        <Button size="lg" variant="secondary" asChild><Link href="/quote">Request a Quote</Link></Button>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
