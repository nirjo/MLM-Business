import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Leaf, Heart, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 bg-stone-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1615397323136-1e0e8548a31e?q=80&w=2000&auto=format&fit=crop"
            alt="AuraPure origins"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-stone-900 mb-6">
            Rooted in <span className="text-green-700 italic font-serif">Nature</span>
          </h1>
          <p className="text-xl text-stone-700 leading-relaxed mb-8">
            AuraPure began with a simple belief: that the earth provides everything we need to heal, protect, and nourish our skin. We are more than a skincare brand; we are a movement towards purity, transparency, and shared success.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16 max-w-6xl mx-auto">
            <div className="w-full md:w-1/2 relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=987&auto=format&fit=crop"
                alt="Organic ingredients"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <span className="text-green-700 font-semibold tracking-wider uppercase text-sm">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900">
                Uncompromising Quality
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed">
                For years, the beauty industry has relied on harsh chemicals and synthetic fillers. We decided to take a different path. Every AuraPure product is meticulously crafted using only organic, ethically sourced ingredients that work in harmony with your skin's natural microbiome.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  { icon: Leaf, text: '100% Plant-based & Cruelty-free' },
                  { icon: ShieldCheck, text: 'No parabens, sulfates, or artificial fragrances' },
                  { icon: Heart, text: 'Ethically sourced from sustainable farms' }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-800 font-medium">
                    <div className="bg-green-100 p-2 rounded-full">
                      <item.icon className="w-5 h-5 text-green-700" />
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community Model */}
      <section className="py-24 bg-green-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Empowering Our Community</h2>
          <p className="text-xl text-green-100 mb-12 leading-relaxed">
            Instead of spending millions on traditional advertising, we chose to invest in you. Our unique multi-level partner program allows our most passionate customers to become stockholders and distributors, sharing the products they love while building their own independent businesses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-12">
            <div>
              <p className="text-5xl font-bold text-green-300 mb-2">50k+</p>
              <p className="text-green-100 font-medium">Active Partners</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-green-300 mb-2">₹2M+</p>
              <p className="text-green-100 font-medium">Commissions Paid</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-green-300 mb-2">100%</p>
              <p className="text-green-100 font-medium">Organic Sourced</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-stone-50 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-stone-900 mb-6">Join the Revolution</h2>
          <p className="text-stone-600 mb-10 max-w-2xl mx-auto text-lg">
            Whether you're here to transform your skin or transform your life through our partner program, we're thrilled to welcome you to the AuraPure family.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-green-800 hover:bg-green-900 text-white rounded-full px-8 h-14 text-lg" asChild>
              <Link href="/products">
                Shop Collection
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-green-800 text-green-900 hover:bg-green-50 rounded-full px-8 h-14 text-lg" asChild>
              <Link href="/opportunity">
                Partner With Us <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
