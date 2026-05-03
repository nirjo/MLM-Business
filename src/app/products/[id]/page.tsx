import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/server';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  
  // Mock fallback logic
  const mockProducts = [
    { id: "1", name: "Radiance Vitamin C Serum", base_price: 35, category: "Serum", image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=987&auto=format&fit=crop", description: "A potent Vitamin C serum that brightens, evens skin tone, and reduces the appearance of fine lines and wrinkles. Made with 100% organic botanicals." },
    // ...
  ];

  let { data: product } = await supabase.from('products').select('*').eq('id', params.id).single();
  
  if (!product) {
    product = mockProducts.find(p => p.id === params.id) || mockProducts[0];
  }

  const retailPrice = product.base_price * 1.2 * 1.15 * 1.1;

  return (
    <div className="container mx-auto px-4 py-12 lg:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100">
          <img 
            src={product.image_url} 
            alt={product.name} 
            className="object-cover w-full h-full"
          />
        </div>
        
        <div>
          <span className="text-green-700 font-semibold uppercase tracking-wider text-sm mb-2 block">{product.category}</span>
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 mb-4">{product.name}</h1>
          <p className="text-3xl text-stone-800 font-light mb-6">₹{retailPrice.toFixed(2)}</p>
          
          <div className="prose prose-stone mb-8">
            <p>{product.description}</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-green-700 hover:bg-green-800 text-white flex-1 h-14 text-lg rounded-full">
              Add to Cart
            </Button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-stone-200">
            <h3 className="font-semibold mb-4 text-stone-900">Why you'll love it</h3>
            <ul className="space-y-2 text-stone-600">
              <li className="flex items-center">✓ 100% Organic & Natural</li>
              <li className="flex items-center">✓ Cruelty-Free</li>
              <li className="flex items-center">✓ Sourced Sustainably</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
