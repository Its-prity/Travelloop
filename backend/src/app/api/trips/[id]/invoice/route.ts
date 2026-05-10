import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import crypto from 'crypto';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const { searchParams } = new URL(req.url);
  const discountParam = parseFloat(searchParams.get('discount') || '0');

  const { data: trip, error: tripError } = await supabaseAdmin
    .from('trips')
    .select(`
      *,
      users (name, email),
      stops (id, city_id, budget),
      expenses (*)
    `)
    .eq('id', tripId)
    .single();

  if (tripError || !trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });

  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const subtotal = trip.expenses.reduce((sum: number, exp: any) => sum + Number(exp.amount), 0);
  const tax = subtotal * 0.05;
  const grand_total = subtotal + tax - discountParam;
  
  const budget_total = trip.stops.reduce((sum: number, stop: any) => sum + Number(stop.budget || 0), 0);
  const budget_remaining = budget_total - grand_total;

  const invoice = {
    invoice_id: crypto.randomUUID(),
    generated_at: new Date().toISOString(),
    trip: {
      name: trip.name,
      start_date: trip.start_date,
      end_date: trip.end_date,
      city_count: trip.stops.length,
    },
    traveler: {
      name: trip.users.name,
      email: trip.users.email,
    },
    line_items: trip.expenses,
    subtotal,
    tax,
    discount: discountParam,
    grand_total,
    budget_total,
    budget_remaining,
    payment_status: 'pending',
  };

  return NextResponse.json(invoice);
});
