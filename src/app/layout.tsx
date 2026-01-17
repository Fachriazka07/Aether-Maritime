import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

// Font configurations from Design Phase
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aether Maritime - Global Logistics Solutions",
    template: "%s | Aether Maritime",
  },
  description:
    "Moving the world, one container at a time. Comprehensive logistics solutions including sea freight, land transport, warehousing, and customs clearance.",
  keywords: [
    "logistics",
    "shipping",
    "sea freight",
    "cargo",
    "container",
    "warehousing",
    "customs clearance",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Aether Maritime",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
