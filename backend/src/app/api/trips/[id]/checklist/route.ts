import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createChecklistItemSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id, is_public')
    .eq('id', tripId)
    .single();

  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: items, error } = await supabaseAdmin
    .from('checklist_items')
    .select('*')
    .eq('trip_id', tripId)
    .order('created_at', { ascending: true });

  if (error) throw new Error(error.message);

  const categories = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, any[]>);

  const progress = {
    packed: items.filter(i => i.is_packed).length,
    total: items.length,
  };

  return NextResponse.json({ categories, progress });
});

export const POST = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const body = await req.json();
  const parsed = createChecklistItemSchema.parse(body);

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: item, error } = await supabaseAdmin
    .from('checklist_items')
    .insert([{
      trip_id: tripId,
      user_id: session.user.id,
      ...parsed
    }])
    .select()
    .single();

  if (error || !item) throw new Error(error?.message || 'Failed to add checklist item');

  return NextResponse.json({ item }, { status: 201 });
});
