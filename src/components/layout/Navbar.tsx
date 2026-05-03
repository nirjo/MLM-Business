'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, User, Menu } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { useEffect, useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-green-900/10 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold tracking-tighter text-green-800">Aura<span className="text-green-500">Pure</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">
            Shop All
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">
            Our Story
          </Link>
          <Link href="/opportunity" className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">
            Partner With Us
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5 text-gray-700" />
              {mounted && items.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">
                  {items.length}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex" asChild>
            <Link href="/login">
              <User className="h-5 w-5 text-gray-700" />
            </Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5 text-gray-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <nav className="flex flex-col space-y-4 mt-8">
                <Link href="/products" className="text-lg font-medium text-gray-800">
                  Shop All
                </Link>
                <Link href="/about" className="text-lg font-medium text-gray-800">
                  Our Story
                </Link>
                <Link href="/opportunity" className="text-lg font-medium text-gray-800">
                  Partner With Us
                </Link>
                <div className="border-t pt-4">
                  <Link href="/login" className="flex items-center text-lg font-medium text-gray-800">
                    <User className="mr-2 h-5 w-5" /> Account / Login
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
