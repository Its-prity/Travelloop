import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createTripSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session }) => {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search');
  const limit = parseInt(searchParams.get('limit') || '20', 10);
  const offset = parseInt(searchParams.get('offset') || '0', 10);

  let query = supabaseAdmin
    .from('trips')
    .select('*', { count: 'exact' })
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (status) {
    query = query.eq('status', status);
  }
  if (search) {
    query = query.ilike('name', `%${search}%`);
  }

  const { data: trips, count, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return NextResponse.json({ trips, total: count });
});

export const POST = withAuth(async (req, { session }) => {
  const body = await req.json();
  const parsed = createTripSchema.parse(body);

  const { data: trip, error } = await supabaseAdmin
    .from('trips')
    .insert([
      {
        user_id: session.user.id,
        ...parsed,
      },
    ])
    .select()
    .single();

  if (error || !trip) {
    throw new Error(error?.message || 'Failed to create trip');
  }

  return NextResponse.json({ trip }, { status: 201 });
});
