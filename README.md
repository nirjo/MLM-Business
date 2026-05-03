# 🌿 AuraPure — MLM E-Commerce Platform

A production-ready Multi-Level Marketing e-commerce platform for organic skincare products, built with **Next.js 15**, **React**, **TypeScript**, **Tailwind CSS**, **Supabase**, and **Razorpay**.

![AuraPure](https://images.unsplash.com/photo-1615397323136-1e0e8548a31e?q=80&w=600&auto=format&fit=crop)

## 📦 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | React framework with server components |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | Accessible, composable UI components |
| Supabase | Auth, PostgreSQL database, Realtime |
| Razorpay | Payment processing (India-ready) |
| Zustand | Client-side state (Cart) |
| Lucide React | Icons |

## 🏗 MLM Structure (3-Level Hierarchy)

```
Manufacturer (sets base price + 20% margin)
  └── Stockholder (buys from Manufacturer + 15% margin)
        └── Distributor (buys from Stockholder + 10% margin)
              └── Customer (buys at final retail price)
```

### Price Example
| Level | Price | Margin |
|---|---|---|
| Base Price | $10.00 | — |
| Manufacturer sells at | $12.00 | +20% |
| Stockholder sells at | $13.80 | +15% |
| Distributor sells at | $15.18 | +10% |
| Customer pays | $15.18 | Retail |

### Commission Structure
| Level | Rate | Description |
|---|---|---|
| Level 1 | 20% | Direct referral sales |
| Level 2 | 10% | Sales by your referral's referrals |
| Level 3 | 5% | Third-level network sales |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Razorpay](https://razorpay.com) test account

### 1. Clone & Install

```bash
cd mlm-ecommerce
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

### 3. Setup Database

1. Go to your Supabase Dashboard → SQL Editor
2. Run the contents of `schema.sql` to create all tables, RLS policies, and triggers
3. Run the SQL from `seed.ts` output to populate sample data:
   ```bash
   npx ts-node seed.ts
   ```
4. Create sample users via Supabase Auth Dashboard and update their roles as shown in the seed script

### 4. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
mlm-ecommerce/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/          # Razorpay order creation
│   │   │   │   └── verify/        # Payment verification
│   │   │   └── webhooks/
│   │   │       └── razorpay/      # Webhook for commission distribution
│   │   ├── auth/
│   │   │   └── actions.ts         # Server Actions (login/signup/signout)
│   │   ├── cart/                   # Shopping cart page
│   │   ├── checkout/               # Checkout with Razorpay
│   │   ├── dashboard/              # Role-based dashboard
│   │   ├── login/                  # Login page
│   │   ├── register/               # Registration with referral code
│   │   ├── opportunity/            # MLM partner program info
│   │   ├── order-success/          # Post-purchase confirmation
│   │   ├── products/               # Product catalog
│   │   │   └── [id]/              # Product detail
│   │   ├── layout.tsx              # Root layout (Navbar, Footer)
│   │   ├── page.tsx                # Homepage
│   │   └── globals.css
│   ├── components/
│   │   ├── dashboards/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ManufacturerDashboard.tsx
│   │   │   ├── StockholderDashboard.tsx
│   │   │   ├── DistributorDashboard.tsx
│   │   │   └── CustomerDashboard.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/                    # shadcn/ui components
│   │   └── ProductCard.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser client
│   │   │   └── server.ts          # Server client
│   │   ├── mlm.ts                 # Pricing & commission calculations
│   │   ├── razorpay.ts            # Razorpay instance
│   │   ├── types.ts               # TypeScript definitions
│   │   └── utils.ts               # shadcn utilities
│   ├── store/
│   │   └── cart.ts                # Zustand cart store
│   └── middleware.ts              # Auth route protection
├── schema.sql                     # Database schema + RLS
├── seed.ts                        # Sample data seed script
├── .env.example                   # Environment variables template
└── README.md
```

## 🔐 User Roles

| Role | Capabilities |
|---|---|
| **Admin** | User management, commission payouts, platform analytics |
| **Manufacturer** | Product CRUD, set base price, view all downline |
| **Stockholder** | Buy from manufacturer, manage inventory, set margin, view downline |
| **Distributor** | Buy from stockholder, sell to customers, refer others, earn commissions |
| **Customer** | Browse products, purchase, view orders, wishlist |

## 💳 Razorpay Integration

- Test mode keys are supported for development
- Webhook endpoint: `/api/webhooks/razorpay`
- Automatic commission distribution on successful payment
- Configure webhook URL in Razorpay Dashboard → Settings → Webhooks

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

Set all environment variables in Vercel Dashboard → Settings → Environment Variables.

### Hostinger
1. Build: `npm run build`
2. Upload the `.next`, `public`, `package.json`, and `node_modules` to your Hostinger Node.js hosting
3. Set start command to `npm start`

## 📜 License

MIT
