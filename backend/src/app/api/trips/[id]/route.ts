import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { updateTripSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session, params }) => {
  const { id } = params;

  const { data: trip, error } = await supabaseAdmin
    .from('trips')
    .select(`
      *,
      stops (*,
        stop_activities (*)
      ),
      expenses (*)
    `)
    .eq('id', id)
    .single();

  if (error || !trip) {
    return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  }

  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ trip });
});

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id } = params;
  const body = await req.json();
  const parsed = updateTripSchema.parse(body);

  // Verify ownership
  const { data: existing } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', id)
    .single();

  if (!existing || existing.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: trip, error } = await supabaseAdmin
    .from('trips')
    .update(parsed)
    .eq('id', id)
    .select()
    .single();

  if (error || !trip) {
    throw new Error(error?.message || 'Failed to update trip');
  }

  return NextResponse.json({ trip });
});

export const DELETE = withAuth(async (req, { session, params }) => {
  const { id } = params;

  // Verify ownership
  const { data: existing } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', id)
    .single();

  if (!existing || existing.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabaseAdmin
    .from('trips')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return new NextResponse(null, { status: 204 });
});
