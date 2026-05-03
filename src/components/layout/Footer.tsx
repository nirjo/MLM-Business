import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-100 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">AuraPure</h3>
          <p className="text-sm text-green-200/80">
            Premium organic skincare crafted from nature's finest ingredients. Elevate your beauty, empower your life.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link href="/products?category=serums" className="hover:text-white transition-colors">Serums</Link></li>
            <li><Link href="/products?category=creams" className="hover:text-white transition-colors">Creams</Link></li>
            <li><Link href="/products?category=cleansers" className="hover:text-white transition-colors">Cleansers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link href="/opportunity" className="hover:text-white transition-colors">Partner Program</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/returns" className="hover:text-white transition-colors">Return Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-green-800/50 text-center text-sm text-green-300/60">
        &copy; {new Date().getFullYear()} AuraPure Skincare. All rights reserved.
      </div>
    </footer>
  );
}
