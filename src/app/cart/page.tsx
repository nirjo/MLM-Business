'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // or a skeleton loader
  }

  if (items.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-24 px-4">
        <ShoppingBag className="h-16 w-16 text-stone-300 mb-6" />
        <h1 className="text-2xl font-bold text-stone-800 mb-2">Your cart is empty</h1>
        <p className="text-stone-500 mb-8">Looks like you haven&apos;t added anything yet.</p>
        <Button className="bg-green-700 hover:bg-green-800 rounded-full px-8" asChild>
          <Link href="/products">
            Browse Products
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.id} className="border-stone-200 bg-white">
              <CardContent className="p-4 flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <h3 className="font-semibold text-stone-900 truncate">{item.name}</h3>
                  <p className="text-green-700 font-medium mt-1">₹{item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-stone-400 hover:text-red-600"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <p className="font-semibold text-stone-900">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-stone-200 bg-white sticky top-20">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-bold text-stone-900">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({items.length} items)</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className="text-green-700">Free</span>
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between font-bold text-lg text-stone-900">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full bg-green-700 hover:bg-green-800 rounded-full h-12 text-lg" asChild>
                <Link href="/checkout" className="block">
                  Proceed to Checkout
                </Link>
              </Button>
              <Button variant="ghost" className="w-full text-stone-500" onClick={clearCart}>
                Clear Cart
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
