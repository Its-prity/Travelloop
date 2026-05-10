import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createStopSchema } from '@/lib/validations/trip';

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id: tripId, stopId } = params;
  const body = await req.json();
  const parsed = createStopSchema.partial().parse(body);

  // Check trip ownership
  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: stop, error } = await supabaseAdmin
    .from('stops')
    .update(parsed)
    .eq('id', stopId)
    .eq('trip_id', tripId)
    .select()
    .single();

  if (error || !stop) throw new Error(error?.message || 'Failed to update stop');

  return NextResponse.json({ stop });
});

export const DELETE = withAuth(async (req, { session, params }) => {
  const { id: tripId, stopId } = params;

  // Check trip ownership
  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabaseAdmin
    .from('stops')
    .delete()
    .eq('id', stopId)
    .eq('trip_id', tripId);

  if (error) throw new Error(error.message);

  return new NextResponse(null, { status: 204 });
});
