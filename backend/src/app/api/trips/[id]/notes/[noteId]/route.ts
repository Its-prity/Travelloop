import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createNoteSchema } from '@/lib/validations/trip';

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id: tripId, noteId } = params;
  const body = await req.json();
  const parsed = createNoteSchema.partial().parse(body);

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: note, error } = await supabaseAdmin
    .from('notes')
    .update(parsed)
    .eq('id', noteId)
    .eq('trip_id', tripId)
    .select()
    .single();

  if (error || !note) throw new Error(error?.message || 'Failed to update note');

  return NextResponse.json({ note });
});

export const DELETE = withAuth(async (req, { session, params }) => {
  const { id: tripId, noteId } = params;

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id')
    .eq('id', tripId)
    .single();

  if (!trip || trip.user_id !== session.user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabaseAdmin
    .from('notes')
    .delete()
    .eq('id', noteId)
    .eq('trip_id', tripId);

  if (error) throw new Error(error.message);

  return new NextResponse(null, { status: 204 });
});
