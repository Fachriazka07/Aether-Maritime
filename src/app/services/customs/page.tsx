import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { FileCheck, FileText, Shield, Clock, ChevronRight, ChevronDown } from "lucide-react";

export const metadata = {
    title: "Customs Clearance Services",
    description: "Expert customs documentation and compliance services for smooth international trade.",
};

const features = [
    { icon: FileCheck, name: "Documentation", description: "Complete Paperwork" },
    { icon: FileText, name: "Compliance", description: "Regulatory Expertise" },
    { icon: Shield, name: "Duty Optimization", description: "Cost Reduction" },
    { icon: Clock, name: "Fast Processing", description: "Quick Clearance" },
];

const faqs = [
    { question: "What documents do you handle?", answer: "We handle all import/export documentation including Bill of Lading, Commercial Invoice, Packing List, Certificate of Origin, and customs declarations." },
    { question: "How long does customs clearance take?", answer: "Standard clearance takes 1-3 business days. We also offer express services for urgent shipments." },
];

export default function CustomsPage() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-yellow-600 to-yellow-500 text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <p className="text-sm text-white/70 mb-4">Home &gt; Services &gt; Customs Clearance</p>
                        <div className="max-w-2xl">
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Customs Clearance</h1>
                            <p className="text-lg text-white/80 mb-8">Expert customs documentation and compliance services for hassle-free international trade.</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" variant="secondary" asChild><Link href="/quote">Get Quote <ChevronRight className="ml-2 h-4 w-4" /></Link></Button>
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-yellow-600" asChild><Link href="/contact">Contact Us</Link></Button>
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
                                    <CardContent className="p-6"><div className="w-14 h-14 mx-auto mb-4 bg-yellow-100 rounded-lg flex items-center justify-center"><f.icon className="h-7 w-7 text-yellow-600" /></div><h3 className="font-display font-semibold mb-1">{f.name}</h3><p className="text-sm text-neutral-600">{f.description}</p></CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-24 bg-neutral-50">
                    <div className="container mx-auto px-4 lg:px-20 max-w-3xl">
                        <h2 className="font-display text-3xl font-bold text-neutral-900 mb-12 text-center">FAQ</h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (<Card key={faq.question}><CardContent className="p-6"><details className="group"><summary className="flex justify-between items-center cursor-pointer list-none"><h3 className="font-semibold pr-4">{faq.question}</h3><ChevronDown className="h-5 w-5 text-neutral-500 group-open:rotate-180 transition-transform" /></summary><p className="mt-4 text-neutral-600">{faq.answer}</p></details></CardContent></Card>))}
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-24 bg-yellow-600 text-white text-center">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl font-bold mb-4">Need Customs Assistance?</h2>
                        <p className="text-white/80 mb-8">Let our experts handle your customs clearance.</p>
                        <Button size="lg" variant="secondary" asChild><Link href="/quote">Request a Quote</Link></Button>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
