'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingBag, Heart, Package } from 'lucide-react';
import type { Profile } from '@/lib/types';

interface Props {
  profile: Profile;
}

export function CustomerDashboard({ profile }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">My Account</h1>
          <p className="text-stone-500 mt-1">{profile.email}</p>
        </div>
        <Badge className="bg-stone-100 text-stone-800 hover:bg-stone-100 text-sm px-4 py-1">CUSTOMER</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Orders', value: '5', icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
          { label: 'Wishlist Items', value: '3', icon: Heart, color: 'text-pink-600 bg-pink-50' },
          { label: 'Active Orders', value: '1', icon: Package, color: 'text-green-600 bg-green-50' },
        ].map((stat) => (
          <Card key={stat.label} className="border-stone-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-stone-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-stone-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ₹{stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList className="bg-stone-100">
          <TabsTrigger value="orders">Order History</TabsTrigger>
          <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <Card className="border-stone-200 bg-white">
            <CardHeader><CardTitle>Recent Orders</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: 'ORD-001', date: '2026-05-02', total: 78.50, status: 'SHIPPED', items: 3 },
                  { id: 'ORD-002', date: '2026-04-28', total: 45.00, status: 'COMPLETED', items: 1 },
                  { id: 'ORD-003', date: '2026-04-15', total: 125.40, status: 'COMPLETED', items: 4 },
                ].map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-stone-200 rounded-lg">
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="font-semibold text-stone-900">{order.id}</p>
                        <Badge
                          variant="outline"
                          className={
                            order.status === 'SHIPPED'
                              ? 'border-blue-300 text-blue-700 bg-blue-50'
                              : 'border-green-300 text-green-700 bg-green-50'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-stone-500 mt-1">{order.date} • {order.items} items</p>
                    </div>
                    <p className="font-bold text-stone-900">₹{order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wishlist">
          <Card className="border-stone-200 bg-white">
            <CardHeader><CardTitle>Saved Items</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Nourishing Facial Oil', price: 52.00, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=986&auto=format&fit=crop' },
                  { name: 'Purifying Clay Mask', price: 38.00, image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1170&auto=format&fit=crop' },
                  { name: 'Hydrating Rose Water', price: 28.00, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=987&auto=format&fit=crop' },
                ].map((p) => (
                  <div key={p.name} className="flex gap-3 p-3 border border-stone-200 rounded-lg">
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-medium text-stone-900 text-sm">{p.name}</h4>
                      <p className="text-green-700 font-semibold text-sm mt-1">₹{p.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
