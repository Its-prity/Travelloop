import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createStopSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;

  // Check trip access
  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id, is_public')
    .eq('id', tripId)
    .single();

  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: stops, error } = await supabaseAdmin
    .from('stops')
    .select('*')
    .eq('trip_id', tripId)
    .order('order_index', { ascending: true });

  if (error) throw new Error(error.message);

  return NextResponse.json({ stops });
});

export const POST = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const body = await req.json();
  const parsed = createStopSchema.parse(body);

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
    .insert([{ trip_id: tripId, ...parsed }])
    .select()
    .single();

  if (error || !stop) throw new Error(error?.message || 'Failed to create stop');

  return NextResponse.json({ stop }, { status: 201 });
});
