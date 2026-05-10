import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createExpenseSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;

  // Verify access
  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id, is_public')
    .eq('id', tripId)
    .single();

  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: expenses, error } = await supabaseAdmin
    .from('expenses')
    .select('*')
    .eq('trip_id', tripId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  const totals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {} as Record<string, number>);

  const grand_total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

  return NextResponse.json({ expenses, totals, grand_total });
});

export const POST = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const body = await req.json();
  const parsed = createExpenseSchema.parse(body);

  // Verify ownership
  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: expense, error } = await supabaseAdmin
    .from('expenses')
    .insert([{
      trip_id: tripId,
      created_by: session.user.id,
      ...parsed
    }])
    .select()
    .single();

  if (error || !expense) throw new Error(error?.message || 'Failed to add expense');

  return NextResponse.json({ expense }, { status: 201 });
});
