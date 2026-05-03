'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Users, DollarSign, Package, TrendingUp, ShieldCheck, Network } from 'lucide-react';
import type { Profile } from '@/lib/types';
import NetworkTree from './NetworkTree';

interface Props {
  profile: Profile;
}

export function AdminDashboard({ profile }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-red-600" /> Admin Panel
          </h1>
          <p className="text-stone-500 mt-1">Super Admin — {profile.email}</p>
        </div>
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100 text-sm px-4 py-1">ADMIN</Badge>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '156', icon: Users, color: 'text-blue-600 bg-blue-50' },
          { label: 'Total Revenue', value: '₹48,230', icon: DollarSign, color: 'text-green-600 bg-green-50' },
          { label: 'Products Listed', value: '20', icon: Package, color: 'text-purple-600 bg-purple-50' },
          { label: 'Monthly Growth', value: '+24%', icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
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

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-stone-100">
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="commissions">Commission Payouts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="genealogy" className="flex items-center gap-2">
            <Network className="w-4 h-4" /> Genealogy Tree
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>All Users</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Referral Code</TableHead>
                    <TableHead>Wallet</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { email: 'manufacturer@aura.com', role: 'MANUFACTURER', code: 'MFG-A1B2', wallet: 3660, joined: '2026-01-01' },
                    { email: 'stock1@aura.com', role: 'STOCKHOLDER', code: 'STK-C3D4', wallet: 1240, joined: '2026-02-10' },
                    { email: 'stock2@aura.com', role: 'STOCKHOLDER', code: 'STK-E5F6', wallet: 890, joined: '2026-02-15' },
                    { email: 'dist1@aura.com', role: 'DISTRIBUTOR', code: 'DST-G7H8', wallet: 560, joined: '2026-03-01' },
                    { email: 'dist2@aura.com', role: 'DISTRIBUTOR', code: 'DST-I9J0', wallet: 320, joined: '2026-03-05' },
                    { email: 'customer1@gmail.com', role: 'CUSTOMER', code: 'CUS-K1L2', wallet: 0, joined: '2026-04-10' },
                  ].map((u) => (
                    <TableRow key={u.email}>
                      <TableCell className="font-medium">{u.email}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            u.role === 'MANUFACTURER' ? 'border-green-300 text-green-700 bg-green-50' :
                            u.role === 'STOCKHOLDER' ? 'border-purple-300 text-purple-700 bg-purple-50' :
                            u.role === 'DISTRIBUTOR' ? 'border-blue-300 text-blue-700 bg-blue-50' :
                            'border-stone-300 text-stone-700 bg-stone-50'
                          }
                        >
                          {u.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{u.code}</TableCell>
                      <TableCell>₹{u.wallet.toFixed(2)}</TableCell>
                      <TableCell className="text-stone-500">{u.joined}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commissions">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Pending Payouts</CardTitle>
                <Button className="bg-green-700 hover:bg-green-800">Approve All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Receiver</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { receiver: 'dist1@aura.com', amount: 24.50, level: 1, order: 'ORD-045', status: 'PENDING' },
                    { receiver: 'stock1@aura.com', amount: 12.25, level: 2, order: 'ORD-045', status: 'PENDING' },
                    { receiver: 'manufacturer@aura.com', amount: 6.13, level: 3, order: 'ORD-045', status: 'PENDING' },
                    { receiver: 'dist2@aura.com', amount: 18.00, level: 1, order: 'ORD-044', status: 'PENDING' },
                  ].map((c, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{c.receiver}</TableCell>
                      <TableCell className="text-green-700 font-semibold">₹{c.amount.toFixed(2)}</TableCell>
                      <TableCell><Badge variant="outline">Level {c.level}</Badge></TableCell>
                      <TableCell className="font-mono text-xs">{c.order}</TableCell>
                      <TableCell>
                        <Badge className="bg-yellow-100 text-yellow-800">{c.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" className="border-green-600 text-green-700">
                          Approve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-stone-200 bg-white">
              <CardHeader><CardTitle>Revenue by Role</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { role: 'Manufacturer Sales', amount: 18400, pct: 38, color: 'bg-green-500' },
                    { role: 'Stockholder Sales', amount: 15200, pct: 31, color: 'bg-purple-500' },
                    { role: 'Distributor Sales', amount: 14630, pct: 31, color: 'bg-blue-500' },
                  ].map((r) => (
                    <div key={r.role}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-stone-700">{r.role}</span>
                        <span className="font-semibold text-stone-900">₹{r.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-3">
                        <div className={`h-3 rounded-full ₹{r.color}`} style={{ width: `${r.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-stone-200 bg-white">
              <CardHeader><CardTitle>Network Growth</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: 'January', users: 12 },
                    { month: 'February', users: 28 },
                    { month: 'March', users: 45 },
                    { month: 'April', users: 78 },
                    { month: 'May', users: 156 },
                  ].map((m) => (
                    <div key={m.month} className="flex items-center gap-4">
                      <span className="text-sm text-stone-500 w-20">{m.month}</span>
                      <div className="flex-grow bg-stone-100 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-green-400 to-green-600"
                          style={{ width: `${(m.users / 156) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-stone-900 w-10 text-right">{m.users}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="genealogy">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle>Network Visualization</CardTitle>
              <p className="text-sm text-stone-500">Live view of the platform's multi-level hierarchy.</p>
            </CardHeader>
            <CardContent className="p-0">
              <NetworkTree />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
