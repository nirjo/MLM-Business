import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/ProductCard';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const supabase = await createClient();
  
  // We'll mock the products if the DB is empty so the page still looks good
  let { data: products } = await supabase.from('products').select('*');
  
  if (!products || products.length === 0) {
    products = [
      { id: "1", name: "Radiance Vitamin C Serum", base_price: 35, category: "Serum", image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=987&auto=format&fit=crop", description: "Brightening serum" },
      { id: "2", name: "Hydrating Rose Water", base_price: 20, category: "Toner", image_url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=987&auto=format&fit=crop", description: "Soothing toner" },
      { id: "3", name: "Night Repair Cream", base_price: 40, category: "Cream", image_url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1053&auto=format&fit=crop", description: "Anti-aging night cream" },
      { id: "4", name: "Gentle Matcha Cleanser", base_price: 25, category: "Cleanser", image_url: "https://images.unsplash.com/photo-1556228720-192b3c2b8ba3?q=80&w=987&auto=format&fit=crop", description: "Daily cleanser" },
      { id: "5", name: "Purifying Clay Mask", base_price: 30, category: "Mask", image_url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1170&auto=format&fit=crop", description: "Deep clean clay mask" },
      { id: "6", name: "Nourishing Facial Oil", base_price: 45, category: "Oil", image_url: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=986&auto=format&fit=crop", description: "Organic botanical oil" },
    ];
  }

  // Filter if category is provided
  if (searchParams.category) {
    products = products.filter(p => p.category.toLowerCase() === searchParams.category?.toLowerCase());
  }

  // Calculate Retail Price (assuming +45% overall markup from base_price for retail)
  // Manufacturer +20%, Stockholder +15%, Distributor +10%
  const getRetailPrice = (basePrice: number) => {
    return basePrice * 1.2 * 1.15 * 1.1; // Sequential markup or direct. Let's do sequential.
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-stone-900 mb-4">Our Collection</h1>
        <p className="text-stone-600 max-w-2xl mx-auto">
          Discover our full range of organic, cruelty-free skincare products designed to bring out your natural glow.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product, i) => (
          <ProductCard 
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            price={getRetailPrice(product.base_price)}
            imageUrl={product.image_url}
            category={product.category}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
