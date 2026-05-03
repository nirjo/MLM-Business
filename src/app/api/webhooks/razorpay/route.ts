import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { COMMISSION_RATES } from '@/lib/mlm';

// Lazy-init to avoid build-time errors with placeholder env vars
let _supabaseAdmin: SupabaseClient | null = null;
function getSupabaseAdmin() {
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
  }
  return _supabaseAdmin;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET || '')
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(body);

    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      const orderId = payment.order_id;
      const supabase = getSupabaseAdmin();

      // Update order status
      const { data: order } = await supabase
        .from('orders')
        .update({ status: 'PAID', razorpay_payment_id: payment.id })
        .eq('razorpay_order_id', orderId)
        .select()
        .single();

      if (order) {
        // Calculate and distribute commissions up the referral chain
        await distributeCommissions(order.buyer_id, order.id, order.total_amount);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

async function distributeCommissions(buyerId: string, orderId: string, totalAmount: number) {
  const supabase = getSupabaseAdmin();
  const rates = [COMMISSION_RATES.LEVEL_1, COMMISSION_RATES.LEVEL_2, COMMISSION_RATES.LEVEL_3];
  let currentUserId = buyerId;

  for (let level = 0; level < 3; level++) {
    // Get upline
    const { data: profile } = await supabase
      .from('profiles')
      .select('upline_id')
      .eq('id', currentUserId)
      .single();

    if (!profile?.upline_id) break;

    const commissionAmount = Math.round(totalAmount * rates[level] * 100) / 100;

    // Insert commission record
    await supabase.from('commissions').insert({
      receiver_id: profile.upline_id,
      order_id: orderId,
      amount: commissionAmount,
      level: level + 1,
      status: 'PENDING',
    });

    // Credit wallet
    await supabase.rpc('increment_wallet', {
      user_id: profile.upline_id,
      amount: commissionAmount,
    });

    currentUserId = profile.upline_id;
  }
}
