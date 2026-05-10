import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';

export const POST = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;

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
    .update({ is_packed: false })
    .eq('trip_id', tripId);

  if (error) throw new Error(error.message);

  return NextResponse.json({ message: 'Checklist reset successfully' });
});
