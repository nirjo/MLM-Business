import Razorpay from 'razorpay';

// Lazy initialization to avoid build-time errors with placeholder env vars
let _razorpay: Razorpay | null = null;

export function getRazorpay() {
  if (!_razorpay) {
    _razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
  }
  return _razorpay;
}

// Keep a direct export for backward compat, but lazily initialized
export const razorpay = {
  orders: {
    create: async (options: any) => {
      return getRazorpay().orders.create(options);
    },
  },
};
