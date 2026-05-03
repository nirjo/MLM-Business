'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cart';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  index?: number;
}

export default function ProductCard({ id, name, price, imageUrl, category, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="overflow-hidden group flex flex-col h-full border-green-900/10 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
      <Link href={`/products/${id}`} className="flex-grow">
        <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
          {/* Using img tag for simplicity with external urls, next/image preferred for local */}
          <img 
            src={imageUrl} 
            alt={name} 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 left-2 bg-white/90 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-green-800 rounded">
            {category}
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">{name}</h3>
          <p className="text-green-700 font-medium">₹{price.toFixed(2)}</p>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-green-700 hover:bg-green-800 text-white rounded-full"
          onClick={(e) => {
            e.preventDefault(); // Prevent navigating to product page
            addItem({
              id,
              name,
              price,
              quantity: 1,
              imageUrl,
            });
            toast.success(`${name} added to cart`);
          }}
        >
          Add to Cart
        </Button>
      </CardFooter>
      </Card>
    </motion.div>
  );
}
