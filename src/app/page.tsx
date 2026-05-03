import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-stone-100 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1615397323136-1e0e8548a31e?q=80&w=2938&auto=format&fit=crop" 
            alt="Organic Skincare Background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-800 text-sm font-semibold mb-4 tracking-wider uppercase">100% Organic & Natural</span>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-stone-900 mb-6">
              Discover Your <br/><span className="text-green-700 font-serif italic">True Radiance</span>
            </h1>
            <p className="text-lg text-stone-700 mb-8 max-w-lg leading-relaxed">
              Premium skincare crafted from nature's finest ingredients. Pure, potent, and proven to transform your skin.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-green-800 hover:bg-green-900 text-white rounded-full px-8 h-14 text-lg" asChild>
                <Link href="/products">
                  Shop Collection
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-green-800 text-green-900 hover:bg-green-50 rounded-full px-8 h-14 text-lg bg-transparent backdrop-blur-sm" asChild>
                <Link href="/opportunity">
                  Partner Program
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-900 mb-2">Bestsellers</h2>
              <p className="text-stone-600">Loved by our community.</p>
            </div>
            <Link href="/products" className="hidden sm:block text-green-700 font-medium hover:underline">
              View All &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Mock Data for UI */}
            {[
              { id: "1", name: "Radiance Vitamin C Serum", price: 45.00, category: "Serum", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=987&auto=format&fit=crop" },
              { id: "2", name: "Hydrating Rose Water", price: 28.00, category: "Toner", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=987&auto=format&fit=crop" },
              { id: "3", name: "Night Repair Cream", price: 55.00, category: "Cream", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1053&auto=format&fit=crop" },
              { id: "4", name: "Gentle Matcha Cleanser", price: 32.00, category: "Cleanser", image: "https://images.unsplash.com/photo-1556228720-192b3c2b8ba3?q=80&w=987&auto=format&fit=crop" },
            ].map((p, i) => (
              <ProductCard 
                key={p.id}
                id={p.id}
                name={p.name}
                price={p.price}
                category={p.category}
                imageUrl={p.image}
                description=""
                index={i}
              />
            ))}
          </div>
          <div className="mt-8 sm:hidden text-center">
            <Link href="/products">
              <Button variant="outline" className="w-full">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* MLM CTA Section */}
      <section className="py-24 bg-green-900 text-stone-100">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Empower Your Beauty & Business</h2>
          <p className="text-xl text-green-100/80 mb-10 leading-relaxed">
            Join the AuraPure Partner Program. Earn up to 35% margins, build your network, and share the gift of natural skincare with the world.
          </p>
          <Button size="lg" className="bg-white text-green-900 hover:bg-green-50 rounded-full px-10 h-14 text-lg font-semibold" asChild>
            <Link href="/opportunity">
              Learn More <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
