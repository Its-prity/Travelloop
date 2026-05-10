import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createChecklistItemSchema } from '@/lib/validations/trip';
import { z } from 'zod';

const updateSchema = createChecklistItemSchema.partial().extend({
  is_packed: z.boolean().optional(),
});

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id: tripId, itemId } = params;
  const body = await req.json();
  const parsed = updateSchema.parse(body);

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
    .update(parsed)
    .eq('id', itemId)
    .eq('trip_id', tripId)
    .select()
    .single();

  if (error || !item) throw new Error(error?.message || 'Failed to update checklist item');

  return NextResponse.json({ item });
});

export const DELETE = withAuth(async (req, { session, params }) => {
  const { id: tripId, itemId } = params;

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabaseAdmin
    .from('checklist_items')
    .delete()
    .eq('id', itemId)
    .eq('trip_id', tripId);

  if (error) throw new Error(error.message);

  return new NextResponse(null, { status: 204 });
});
