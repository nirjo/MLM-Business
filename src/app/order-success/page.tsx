import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShoppingBag } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center py-24 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
        <CheckCircle className="h-10 w-10 text-green-600" />
      </div>
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Order Confirmed!</h1>
      <p className="text-stone-500 mb-8 max-w-md">
        Thank you for your purchase. Your order has been placed successfully and you will receive a confirmation email shortly.
      </p>
      <div className="flex gap-4">
        <Button className="bg-green-700 hover:bg-green-800 rounded-full px-8" asChild>
          <Link href="/products">
            <ShoppingBag className="mr-2 h-4 w-4" /> Continue Shopping
          </Link>
        </Button>
        <Button variant="outline" className="rounded-full px-8" asChild>
          <Link href="/dashboard">
            View Orders
          </Link>
        </Button>
      </div>
    </div>
  );
}
