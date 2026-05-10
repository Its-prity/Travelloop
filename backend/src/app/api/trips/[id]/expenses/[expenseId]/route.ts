import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createExpenseSchema } from '@/lib/validations/trip';

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id: tripId, expenseId } = params;
  const body = await req.json();
  const parsed = createExpenseSchema.partial().parse(body);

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
    .update(parsed)
    .eq('id', expenseId)
    .eq('trip_id', tripId)
    .select()
    .single();

  if (error || !expense) throw new Error(error?.message || 'Failed to update expense');

  return NextResponse.json({ expense });
});

export const DELETE = withAuth(async (req, { session, params }) => {
  const { id: tripId, expenseId } = params;

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabaseAdmin
    .from('expenses')
    .delete()
    .eq('id', expenseId)
    .eq('trip_id', tripId);

  if (error) throw new Error(error.message);

  return new NextResponse(null, { status: 204 });
});
