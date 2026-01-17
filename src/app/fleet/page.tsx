import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Ship, Truck, Plane, Warehouse, MapPin } from "lucide-react";

export const metadata = {
    title: "Our Fleet & Global Network",
    description:
        "Explore Aether Maritime's modern vessel fleet and global logistics network spanning 50+ ports worldwide.",
};

const fleetStats = [
    { value: "50+", label: "Vessels" },
    { value: "120+", label: "Trucks" },
    { value: "200+", label: "Warehouses" },
    { value: "150+", label: "Partners" },
];

const fleetCategories = [
    {
        icon: Ship,
        name: "Container Ships",
        description: "Modern container vessels for ocean freight",
        count: "50+",
    },
    {
        icon: Truck,
        name: "Fleet Trucks",
        description: "Reliable road transport vehicles",
        count: "120+",
    },
    {
        icon: Plane,
        name: "Air Partners",
        description: "Strategic airline partnerships",
        count: "30+",
    },
    {
        icon: Warehouse,
        name: "Storage Facilities",
        description: "Secure warehousing locations",
        count: "200+",
    },
];

const regions = [
    { name: "Asia", ports: 25 },
    { name: "Middle East", ports: 10 },
    { name: "Europe", ports: 15 },
    { name: "Americas", ports: 12 },
];

export default function FleetPage() {
    return (
        <>
            <Header />

            <main className="pt-20">
                {/* ==================== PAGE HERO ==================== */}
                <section className="relative py-24 lg:py-32 bg-gradient-to-b from-neutral-900 to-neutral-800 text-white">
                    <div className="container mx-auto px-4 lg:px-20 text-center">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Our Fleet & Global Network
                        </h1>
                        <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
                            Modern vessels and strategic partnerships worldwide. Your cargo in
                            safe hands, anywhere on the planet.
                        </p>
                    </div>
                </section>

                {/* ==================== FLEET STATS ==================== */}
                <section className="py-12 bg-primary text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                            {fleetStats.map((stat) => (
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

                {/* ==================== FLEET GALLERY ==================== */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
                            Our Fleet
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {fleetCategories.map((category) => (
                                <Card
                                    key={category.name}
                                    className="hover:shadow-lg transition-all hover:-translate-y-1"
                                >
                                    {/* TODO: Add fleet images */}
                                    <div className="aspect-video bg-neutral-200 relative">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <category.icon className="h-12 w-12 text-neutral-400" />
                                        </div>
                                    </div>
                                    <CardContent className="p-4">
                                        <h3 className="font-display font-semibold mb-1">
                                            {category.name}
                                        </h3>
                                        <p className="text-sm text-neutral-600 mb-2">
                                            {category.description}
                                        </p>
                                        <p className="text-primary font-bold">{category.count}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== NETWORK MAP ==================== */}
                <section className="py-16 lg:py-24 bg-neutral-900 text-white">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold mb-12 text-center">
                            Global Network
                        </h2>

                        {/* TODO: Add interactive world map */}
                        <div className="aspect-[2/1] bg-neutral-800 rounded-xl mb-12 flex items-center justify-center">
                            <p className="text-neutral-500">
                                [Interactive World Map with Routes]
                            </p>
                        </div>

                        {/* Region Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {regions.map((region) => (
                                <Card key={region.name} className="bg-neutral-800 border-neutral-700">
                                    <CardContent className="p-6 text-center">
                                        <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                                        <h3 className="font-display font-semibold text-white">
                                            {region.name}
                                        </h3>
                                        <p className="text-neutral-400 text-sm">
                                            {region.ports} Ports
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== CTA SECTION ==================== */}
                <section className="py-16 lg:py-24 bg-white text-center">
                    <div className="container mx-auto px-4 lg:px-20">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                            Ready to Ship with Our Fleet?
                        </h2>
                        <p className="text-neutral-600 mb-8 max-w-xl mx-auto">
                            Get a customized quote for your shipping needs.
                        </p>
                        <Button size="lg" className="rounded-xl" asChild>
                            <Link href="/quote">Request a Quote</Link>
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
