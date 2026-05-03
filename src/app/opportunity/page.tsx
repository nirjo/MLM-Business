import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, TrendingUp, DollarSign, Award, ArrowRight } from 'lucide-react';

export default function OpportunityPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-950 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <span className="inline-block py-1 px-4 rounded-full bg-green-700/50 text-green-200 text-sm font-semibold mb-6 tracking-wider uppercase border border-green-600/30">
            Partner Program
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
            Build Your Beauty <span className="text-green-300 italic font-serif">Empire</span>
          </h1>
          <p className="text-xl text-green-100/80 mb-10 leading-relaxed">
            Join AuraPure&apos;s multi-level partner program. Earn generous margins, grow your network, and be part of the organic skincare revolution.
          </p>
          <Button size="lg" className="bg-white text-green-900 hover:bg-green-50 rounded-full px-10 h-14 text-lg font-semibold" asChild>
            <Link href="/register">
              Join Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-stone-900 mb-4">How the MLM Structure Works</h2>
          <p className="text-center text-stone-500 mb-14 max-w-2xl mx-auto">
            Our transparent 3-level system ensures everyone earns fairly.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                role: 'Manufacturer',
                margin: '+20%',
                desc: 'Sets the base price and adds a 20% margin. The origin of all products.',
                color: 'from-green-500 to-green-600',
                example: 'Base ₹10 → Sells at ₹12',
              },
              {
                role: 'Stockholder',
                margin: '+15%',
                desc: 'Purchases from the Manufacturer at their price and adds a 15% margin.',
                color: 'from-purple-500 to-purple-600',
                example: 'Buys at ₹12 → Sells at ₹13.80',
              },
              {
                role: 'Distributor',
                margin: '+10%',
                desc: 'Purchases from a Stockholder and adds a 10% margin for retail.',
                color: 'from-blue-500 to-blue-600',
                example: 'Buys at ₹13.80 → Sells at ₹15.18',
              },
              {
                role: 'Customer',
                margin: 'Retail',
                desc: 'Purchases products at the final retail price from any Distributor.',
                color: 'from-stone-500 to-stone-600',
                example: 'Pays ₹15.18',
              },
            ].map((level, i) => (
              <Card key={level.role} className="border-none shadow-lg overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ₹{level.color}`} />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-stone-900">{level.role}</h3>
                    <span className="text-sm font-bold text-green-700 bg-green-100 px-2 py-1 rounded">{level.margin}</span>
                  </div>
                  <p className="text-sm text-stone-600 mb-4">{level.desc}</p>
                  <div className="p-3 bg-stone-50 rounded-lg text-sm font-mono text-stone-700">
                    {level.example}
                  </div>
                  {i < 3 && (
                    <div className="hidden md:flex justify-center mt-4 text-stone-300">
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Hierarchy */}
      <section className="py-20 bg-stone-100 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Your Future Network</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              A visual example of how your multi-level marketing tree expands and generates passive income.
            </p>
          </div>

          <div className="flex flex-col items-center max-w-5xl mx-auto">
            {/* Level 1: YOU */}
            <div className="flex flex-col items-center relative z-10">
              <div className="w-24 h-24 rounded-full border-4 border-green-500 overflow-hidden shadow-lg mb-3">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" alt="You - Stockholder" className="w-full h-full object-cover" />
              </div>
              <div className="bg-white px-4 py-2 rounded-full shadow border border-stone-200 text-center">
                <p className="font-bold text-stone-900 leading-tight">YOU</p>
                <p className="text-xs text-green-700 font-semibold">Stockholder</p>
              </div>
            </div>

            {/* Connecting line to Level 2 */}
            <div className="w-px h-12 bg-green-300 relative z-0"></div>
            <div className="w-[80%] md:w-[60%] h-px bg-green-300 relative z-0"></div>

            {/* Level 2: Distributors */}
            <div className="flex justify-between w-full md:w-[80%] relative z-10 mt-[-1px]">
              {[
                { name: 'Sarah', role: 'Distributor', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
                { name: 'David', role: 'Distributor', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
                { name: 'Maria', role: 'Distributor', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' }
              ].map((person, i) => (
                <div key={i} className="flex flex-col items-center w-1/3">
                  <div className="w-px h-8 bg-green-300 mb-0"></div>
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-blue-400 overflow-hidden shadow-md mb-2">
                    <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-white px-3 py-1 rounded shadow-sm border border-stone-200 text-center">
                    <p className="text-sm font-bold text-stone-900 leading-tight">{person.name}</p>
                    <p className="text-[10px] text-blue-700 font-semibold">{person.role}</p>
                  </div>
                  {/* Connecting line to Level 3 */}
                  <div className="w-px h-8 bg-blue-200 mt-2"></div>
                  <div className="w-[80%] h-px bg-blue-200"></div>
                  
                  {/* Level 3: Customers */}
                  <div className="flex justify-between w-full mt-[-1px]">
                    <div className="flex flex-col items-center w-1/2">
                      <div className="w-px h-6 bg-blue-200 mb-0"></div>
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-300 overflow-hidden">
                        <img src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop&sig=${i}1`} alt="Customer" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div className="flex flex-col items-center w-1/2">
                      <div className="w-px h-6 bg-blue-200 mb-0"></div>
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-stone-300 overflow-hidden">
                        <img src={`https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop&sig=${i}2`} alt="Customer" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center bg-white p-6 rounded-2xl shadow-sm border border-stone-200 max-w-2xl">
              <p className="text-stone-700 italic">
                "When Sarah (Level 1) sells a ₹100 product to her customer (Level 2), she earns 20%. Because you recruited Sarah, you automatically earn 10% from her sales as passive income!"
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-stone-900 mb-14">Commission Structure</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { level: 'Level 1', pct: '20%', desc: 'Direct referral sales', icon: Award, color: 'text-green-600 bg-green-50 border-green-200' },
              { level: 'Level 2', pct: '10%', desc: 'Sales by your referrals\' referrals', icon: TrendingUp, color: 'text-purple-600 bg-purple-50 border-purple-200' },
              { level: 'Level 3', pct: '5%', desc: 'Third-level network sales', icon: Users, color: 'text-blue-600 bg-blue-50 border-blue-200' },
            ].map((c) => (
              <Card key={c.level} className={`border-2 ₹{c.color} text-center`}>
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 ₹{c.color}`}>
                    <c.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 mb-1">{c.level}</h3>
                  <p className="text-4xl font-bold text-stone-900 mb-3">{c.pct}</p>
                  <p className="text-sm text-stone-600">{c.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-stone-500 mb-2">Example: A ₹100 sale by a customer you referred earns you <strong className="text-green-700">₹20</strong> directly.</p>
            <p className="text-stone-500">If they refer someone who also buys ₹100, you earn <strong className="text-green-700">₹10</strong> more.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-900 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <DollarSign className="h-12 w-12 mx-auto mb-6 text-green-300" />
          <h2 className="text-4xl font-bold mb-6">Ready to Start Earning?</h2>
          <p className="text-xl text-green-100/80 mb-10">
            Create your free account, get your unique referral code, and start building your network today.
          </p>
          <Button size="lg" className="bg-white text-green-900 hover:bg-green-50 rounded-full px-10 h-14 text-lg font-semibold" asChild>
            <Link href="/register">
              Get Started Free
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
