'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, DollarSign, Users, TrendingUp, Plus } from 'lucide-react';
import type { Profile } from '@/lib/types';

interface Props {
  profile: Profile;
}

export function ManufacturerDashboard({ profile }: Props) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Manufacturer Dashboard</h1>
          <p className="text-stone-500 mt-1">Welcome back, {profile.email}</p>
        </div>
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-sm px-4 py-1">
          {profile.role}
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Products', value: '20', icon: Package, color: 'text-blue-600 bg-blue-50' },
          { label: 'Total Revenue', value: '₹12,450', icon: DollarSign, color: 'text-green-600 bg-green-50' },
          { label: 'Active Stockholders', value: '8', icon: Users, color: 'text-purple-600 bg-purple-50' },
          { label: 'Monthly Growth', value: '+18%', icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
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

      {/* Tabs */}
      <Tabs defaultValue="products" className="space-y-6">
        <TabsList className="bg-stone-100">
          <TabsTrigger value="products">My Products</TabsTrigger>
          <TabsTrigger value="downline">Downline</TabsTrigger>
          <TabsTrigger value="earnings">Earnings</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-stone-900">Product Catalog</h2>
            <Button className="bg-green-700 hover:bg-green-800">
              <Plus className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Vitamin C Serum', base: 10, category: 'Serum' },
              { name: 'Night Repair Cream', base: 15, category: 'Cream' },
              { name: 'Rose Water Toner', base: 8, category: 'Toner' },
            ].map((p) => (
              <Card key={p.name} className="border-stone-200 bg-white">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-stone-900">{p.name}</h3>
                      <Badge variant="outline" className="mt-1 text-xs">{p.category}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-stone-400">Base Price</p>
                      <p className="text-lg font-bold text-green-700">₹{p.base.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between text-xs text-stone-500">
                    <span>→ Stockholder: ₹{(p.base * 1.2).toFixed(2)}</span>
                    <span>→ Retail: ₹{(p.base * 1.2 * 1.15 * 1.1).toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="downline">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Your Network</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-stone-300 mx-auto mb-4" />
                <p className="text-stone-500">Your referral code: <span className="font-mono font-bold text-green-700">{profile.referral_code || 'MFG-XXXX'}</span></p>
                <p className="text-sm text-stone-400 mt-2">Share this code with potential stockholders to grow your network.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="earnings">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Earnings Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <div>
                    <p className="text-sm text-stone-500">Wallet Balance</p>
                    <p className="text-3xl font-bold text-green-800">₹{profile.wallet_balance?.toFixed(2) || '0.00'}</p>
                  </div>
                  <Button variant="outline" className="border-green-700 text-green-700">
                    Withdraw
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-stone-50 rounded-lg">
                    <p className="text-xs text-stone-400">Level 1 (20%)</p>
                    <p className="text-lg font-bold text-stone-900">₹2,450</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-lg">
                    <p className="text-xs text-stone-400">Level 2 (10%)</p>
                    <p className="text-lg font-bold text-stone-900">₹890</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-lg">
                    <p className="text-xs text-stone-400">Level 3 (5%)</p>
                    <p className="text-lg font-bold text-stone-900">₹320</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
