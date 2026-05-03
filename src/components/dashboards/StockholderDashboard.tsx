'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, DollarSign, Users, Wallet, ShoppingCart, Copy } from 'lucide-react';
import type { Profile } from '@/lib/types';
import { toast } from 'sonner';

interface Props {
  profile: Profile;
}

export function StockholderDashboard({ profile }: Props) {
  const copyReferral = () => {
    navigator.clipboard.writeText(`${window.location.origin}/register?ref=${profile.referral_code || 'STK-XXXX'}`);
    toast.success('Referral link copied!');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Stockholder Dashboard</h1>
          <p className="text-stone-500 mt-1">{profile.email}</p>
        </div>
        <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100 text-sm px-4 py-1">STOCKHOLDER</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Inventory Items', value: '45', icon: Package, color: 'text-blue-600 bg-blue-50' },
          { label: 'Total Sales', value: '₹8,320', icon: DollarSign, color: 'text-green-600 bg-green-50' },
          { label: 'My Distributors', value: '12', icon: Users, color: 'text-purple-600 bg-purple-50' },
          { label: 'Wallet', value: `₹${profile.wallet_balance?.toFixed(2) || '0.00'}`, icon: Wallet, color: 'text-orange-600 bg-orange-50' },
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

      {/* Referral Link */}
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-green-900">Your Referral Link</h3>
            <p className="text-sm text-green-700 font-mono mt-1">
              {typeof window !== 'undefined' ? window.location.origin : 'https://aurapure.com'}/register?ref={profile.referral_code || 'STK-XXXX'}
            </p>
          </div>
          <Button onClick={copyReferral} variant="outline" className="border-green-700 text-green-700 shrink-0">
            <Copy className="mr-2 h-4 w-4" /> Copy Link
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="bg-stone-100">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="purchase">Purchase from Manufacturer</TabsTrigger>
          <TabsTrigger value="downline">Downline Tree</TabsTrigger>
          <TabsTrigger value="commissions">Commissions</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>My Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Vitamin C Serum', qty: 15, buyPrice: 12.00, sellPrice: 13.80 },
                  { name: 'Night Repair Cream', qty: 8, buyPrice: 18.00, sellPrice: 20.70 },
                  { name: 'Rose Water Toner', qty: 22, buyPrice: 9.60, sellPrice: 11.04 },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-4 bg-stone-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-stone-900">{item.name}</h4>
                      <p className="text-sm text-stone-500">Qty: {item.qty} | Bought at: ₹{item.buyPrice.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-stone-400">Sell Price (+15%)</p>
                      <p className="font-bold text-green-700">₹{item.sellPrice.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchase">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Available from Manufacturer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Vitamin C Serum', price: 12.00, category: 'Serum' },
                  { name: 'Night Repair Cream', price: 18.00, category: 'Cream' },
                  { name: 'Rose Water Toner', price: 9.60, category: 'Toner' },
                  { name: 'Purifying Clay Mask', price: 14.40, category: 'Mask' },
                ].map((p) => (
                  <div key={p.name} className="flex items-center justify-between p-4 border border-stone-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-stone-900">{p.name}</h4>
                      <Badge variant="outline" className="text-xs mt-1">{p.category}</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-bold text-stone-900">₹{p.price.toFixed(2)}</p>
                      <Button size="sm" className="bg-green-700 hover:bg-green-800">
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="downline">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Downline Network</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center py-8">
                {/* Simple Tree Visualization */}
                <div className="flex flex-col items-center">
                  <div className="px-6 py-3 bg-purple-100 text-purple-800 rounded-xl font-semibold border-2 border-purple-300">
                    You (Stockholder)
                  </div>
                  <div className="w-px h-8 bg-stone-300" />
                  <div className="flex gap-8">
                    {['Distributor A', 'Distributor B', 'Distributor C'].map((d, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="px-4 py-2 bg-blue-50 text-blue-800 rounded-lg text-sm font-medium border border-blue-200">
                          {d}
                        </div>
                        <div className="w-px h-6 bg-stone-200" />
                        <div className="flex gap-3">
                          {['C1', 'C2'].map((c, j) => (
                            <div key={j} className="px-3 py-1 bg-stone-100 text-stone-600 rounded text-xs border border-stone-200">
                              Customer {c}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commissions">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Commission History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '2026-05-02', amount: 24.50, level: 1, from: 'Distributor A', status: 'PAID' },
                  { date: '2026-05-01', amount: 12.00, level: 2, from: 'Customer X via Dist B', status: 'PAID' },
                  { date: '2026-04-30', amount: 5.50, level: 3, from: 'Customer Y via Dist C', status: 'PENDING' },
                ].map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-stone-50 rounded-lg">
                    <div>
                      <p className="font-medium text-stone-900">Level {c.level} Commission</p>
                      <p className="text-sm text-stone-500">{c.from} • {c.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-bold text-green-700">+${c.amount.toFixed(2)}</p>
                      <Badge variant={c.status === 'PAID' ? 'default' : 'outline'} className={c.status === 'PAID' ? 'bg-green-100 text-green-800' : ''}>
                        {c.status}
                      </Badge>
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
