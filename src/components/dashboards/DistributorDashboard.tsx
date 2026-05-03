'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, DollarSign, Users, Wallet, ShoppingCart, Copy, Share2 } from 'lucide-react';
import type { Profile } from '@/lib/types';
import { toast } from 'sonner';

interface Props {
  profile: Profile;
}

export function DistributorDashboard({ profile }: Props) {
  const copyReferral = () => {
    navigator.clipboard.writeText(`${window.location.origin}/register?ref=${profile.referral_code || 'DST-XXXX'}`);
    toast.success('Referral link copied!');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Distributor Dashboard</h1>
          <p className="text-stone-500 mt-1">{profile.email}</p>
        </div>
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 text-sm px-4 py-1">DISTRIBUTOR</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Products in Stock', value: '32', icon: Package, color: 'text-blue-600 bg-blue-50' },
          { label: 'Total Sales', value: '₹4,580', icon: DollarSign, color: 'text-green-600 bg-green-50' },
          { label: 'My Referrals', value: '7', icon: Users, color: 'text-purple-600 bg-purple-50' },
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

      {/* Referral Card */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-blue-900 flex items-center gap-2">
              <Share2 className="h-5 w-5" /> Share & Earn
            </h3>
            <p className="text-sm text-blue-700 mt-1">Refer customers and earn 20% on their first purchase!</p>
            <p className="text-xs text-blue-600 font-mono mt-2">Code: {profile.referral_code || 'DST-XXXX'}</p>
          </div>
          <Button onClick={copyReferral} className="bg-blue-700 hover:bg-blue-800 shrink-0">
            <Copy className="mr-2 h-4 w-4" /> Copy Referral Link
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="bg-stone-100">
          <TabsTrigger value="inventory">My Inventory</TabsTrigger>
          <TabsTrigger value="purchase">Buy from Stockholder</TabsTrigger>
          <TabsTrigger value="downline">Referrals</TabsTrigger>
          <TabsTrigger value="wallet">Wallet</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory">
          <Card className="border-stone-200 bg-white">
            <CardHeader><CardTitle>Current Stock</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Vitamin C Serum', qty: 10, cost: 13.80, retail: 15.18 },
                  { name: 'Night Repair Cream', qty: 5, cost: 20.70, retail: 22.77 },
                  { name: 'Rose Water Toner', qty: 18, cost: 11.04, retail: 12.14 },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-4 bg-stone-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-stone-900">{item.name}</h4>
                      <p className="text-sm text-stone-500">Qty: {item.qty} | Cost: ₹{item.cost.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-stone-400">Retail Price (+10%)</p>
                      <p className="font-bold text-green-700">₹{item.retail.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchase">
          <Card className="border-stone-200 bg-white">
            <CardHeader><CardTitle>Available from your Stockholder</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Vitamin C Serum', price: 13.80, category: 'Serum' },
                  { name: 'Night Repair Cream', price: 20.70, category: 'Cream' },
                  { name: 'Rose Water Toner', price: 11.04, category: 'Toner' },
                  { name: 'Purifying Clay Mask', price: 16.56, category: 'Mask' },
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
            <CardHeader><CardTitle>Your Referred Customers</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { email: 'alice@example.com', joined: '2026-04-15', orders: 3, spent: 125.40 },
                  { email: 'bob@example.com', joined: '2026-04-20', orders: 1, spent: 45.00 },
                  { email: 'carol@example.com', joined: '2026-04-28', orders: 2, spent: 78.60 },
                ].map((c) => (
                  <div key={c.email} className="flex items-center justify-between p-4 bg-stone-50 rounded-lg">
                    <div>
                      <p className="font-medium text-stone-900">{c.email}</p>
                      <p className="text-sm text-stone-500">Joined {c.joined} • {c.orders} orders</p>
                    </div>
                    <p className="font-bold text-stone-700">₹{c.spent.toFixed(2)} spent</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wallet">
          <Card className="border-stone-200 bg-white">
            <CardHeader><CardTitle>E-Wallet</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center p-6 bg-gradient-to-r from-green-600 to-green-800 rounded-xl text-white">
                <div>
                  <p className="text-sm text-green-100">Available Balance</p>
                  <p className="text-4xl font-bold mt-1">₹{profile.wallet_balance?.toFixed(2) || '0.00'}</p>
                </div>
                <Button className="bg-white text-green-800 hover:bg-green-50">
                  Withdraw
                </Button>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-stone-900">Recent Transactions</h4>
                {[
                  { desc: 'Level 1 Commission - alice@example.com', amount: '+₹9.00', date: '2026-05-02' },
                  { desc: 'Level 1 Commission - bob@example.com', amount: '+₹4.50', date: '2026-05-01' },
                  { desc: 'Withdrawal to Bank', amount: '-₹50.00', date: '2026-04-28' },
                ].map((tx, i) => (
                  <div key={i} className="flex justify-between items-center p-3 border-b border-stone-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-stone-800">{tx.desc}</p>
                      <p className="text-xs text-stone-400">{tx.date}</p>
                    </div>
                    <p className={`font-semibold ₹{tx.amount.startsWith('+') ? 'text-green-700' : 'text-red-600'}`}>
                      {tx.amount}
                    </p>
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
