import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createNoteSchema } from '@/lib/validations/trip';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const { searchParams } = new URL(req.url);
  const filter = searchParams.get('filter') || 'all';

  const { data: trip } = await supabaseAdmin
    .from('trips')
    .select('user_id, is_public')
    .eq('id', tripId)
    .single();

  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let query = supabaseAdmin
    .from('notes')
    .select('*, stops(title)')
    .eq('trip_id', tripId)
    .order('created_at', { ascending: false });

  if (filter === 'stop') {
    query = query.not('stop_id', 'is', null);
  }

  const { data: notes, error } = await query;

  if (error) throw new Error(error.message);

  if (filter === 'day') {
    const grouped = notes.reduce((acc, note) => {
      const date = note.note_date || 'No Date';
      if (!acc[date]) acc[date] = [];
      acc[date].push(note);
      return acc;
    }, {} as Record<string, any[]>);
    return NextResponse.json({ notes: grouped });
  }

  return NextResponse.json({ notes });
});

export const POST = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;
  const body = await req.json();
  const parsed = createNoteSchema.parse(body);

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
    .insert([{
      trip_id: tripId,
      user_id: session.user.id,
      ...parsed
    }])
    .select()
    .single();

  if (error || !note) throw new Error(error?.message || 'Failed to add note');

  return NextResponse.json({ note }, { status: 201 });
});
