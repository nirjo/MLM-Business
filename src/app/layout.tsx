import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AuraPure | Premium Organic Skincare & Partner Program",
  description: "Discover nature's finest organic skincare. Join our multi-level partner program to earn generous commissions and build your beauty empire.",
  keywords: ["organic skincare", "MLM", "natural beauty", "AuraPure", "skincare business", "partner program"],
  openGraph: {
    title: "AuraPure | Premium Organic Skincare",
    description: "Discover nature's finest organic skincare. Join our multi-level partner program to earn generous commissions.",
    type: "website",
    url: "https://aurapure.com",
    images: [
      {
        url: "https://images.unsplash.com/photo-1615397323136-1e0e8548a31e?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "AuraPure Skincare",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AuraPure | Premium Organic Skincare",
    description: "Discover nature's finest organic skincare. Join our multi-level partner program to earn generous commissions.",
    images: ["https://images.unsplash.com/photo-1615397323136-1e0e8548a31e?q=80&w=1200&auto=format&fit=crop"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-stone-50">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
