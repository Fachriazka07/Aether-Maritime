import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
    MapPin,
    Phone,
    Mail,
    Globe,
    Clock,
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
} from "lucide-react";

export const metadata = {
    title: "Contact Us",
    description:
        "Get in touch with Aether Maritime. We'd love to hear from you and discuss your logistics needs.",
};

const contactInfo = [
    {
        icon: MapPin,
        title: "Our Office",
        lines: ["Jl. Sudirman No. 123", "Jakarta Selatan 12345", "Indonesia"],
    },
    {
        icon: Phone,
        title: "Phone",
        lines: ["+62 21 1234 5678", "+62 21 8765 4321"],
    },
    {
        icon: Mail,
        title: "Email",
        lines: ["info@aether-maritime.com", "support@aether-maritime.com"],
    },
    {
        icon: Globe,
        title: "Website",
        lines: ["www.aether-maritime.com"],
    },
];

const businessHours = [
    { day: "Monday - Friday", hours: "08:00 - 17:00" },
    { day: "Saturday", hours: "08:00 - 12:00" },
    { day: "Sunday", hours: "Closed" },
];

const socialLinks = [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Instagram", href: "#", icon: Instagram },
];

export default function ContactPage() {
    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-primary/10 to-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4">
                            Get in Touch
                        </h1>
                        <p className="text-lg text-neutral-600 max-w-xl mx-auto">
                            We&apos;d love to hear from you. Contact us for any inquiries
                            about our logistics services.
                        </p>
                    </div>
                </section>

                {/* ==================== CONTACT SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Contact Info */}
                            <div>
                                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-8">
                                    Contact Information
                                </h2>

                                <div className="space-y-6 mb-8">
                                    {contactInfo.map((item) => (
                                        <div key={item.title} className="flex gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <item.icon className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-neutral-900 mb-1">
                                                    {item.title}
                                                </h3>
                                                {item.lines.map((line) => (
                                                    <p key={line} className="text-neutral-600 text-sm">
                                                        {line}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Business Hours */}
                                <Card className="mb-8">
                                    <CardContent className="p-6">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Clock className="h-5 w-5 text-primary" />
                                            <h3 className="font-semibold text-neutral-900">
                                                Business Hours
                                            </h3>
                                        </div>
                                        <div className="space-y-2">
                                            {businessHours.map((item) => (
                                                <div
                                                    key={item.day}
                                                    className="flex justify-between text-sm"
                                                >
                                                    <span className="text-neutral-600">{item.day}</span>
                                                    <span className="font-medium">{item.hours}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Social Links */}
                                <div className="flex gap-4">
                                    {socialLinks.map((social) => (
                                        <Link
                                            key={social.name}
                                            href={social.href}
                                            className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                                        >
                                            <social.icon className="h-5 w-5" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Contact Form */}
                            <Card>
                                <CardContent className="p-8">
                                    <h2 className="font-display text-2xl font-bold text-neutral-900 mb-6">
                                        Send us a Message
                                    </h2>

                                    <form className="space-y-4">
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Full Name *
                                                </label>
                                                <Input placeholder="John Doe" required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Email *
                                                </label>
                                                <Input type="email" placeholder="john@example.com" required />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Phone
                                                </label>
                                                <Input type="tel" placeholder="+62 812 3456 7890" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Subject *
                                                </label>
                                                <Input placeholder="How can we help?" required />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Message *
                                            </label>
                                            <textarea
                                                className="w-full min-h-[150px] px-3 py-2 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                                                placeholder="Tell us more about your inquiry..."
                                                required
                                            />
                                        </div>

                                        <Button type="submit" className="w-full rounded-xl" size="lg">
                                            Send Message
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* ==================== MAP SECTION ==================== */}
                <section className="h-[400px] bg-neutral-200">
                    {/* TODO: Add Google Maps embed */}
                    <div className="w-full h-full flex items-center justify-center text-neutral-500">
                        [Google Maps Embed - Office Location]
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
