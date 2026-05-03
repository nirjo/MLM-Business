export type UserRole = 'ADMIN' | 'MANUFACTURER' | 'STOCKHOLDER' | 'DISTRIBUTOR' | 'CUSTOMER';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  upline_id: string | null;
  referral_code: string;
  wallet_balance: number;
  created_at: string;
}

export interface Product {
  id: string;
  manufacturer_id: string;
  name: string;
  description: string;
  image_url: string;
  category: string;
  base_price: number;
  created_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  seller_id: string | null;
  total_amount: number;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'COMPLETED';
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  shipping_address: string | null;
  created_at: string;
}

export interface Commission {
  id: string;
  receiver_id: string;
  order_id: string;
  amount: number;
  level: number;
  status: 'PENDING' | 'PAID';
  created_at: string;
}

export interface InventoryItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
}
