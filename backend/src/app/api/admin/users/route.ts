import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';

export const GET = withAuth(async (req, { session }) => {
  if ((session.user as any).role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get('limit') || '50', 10);
  const offset = parseInt(searchParams.get('offset') || '0', 10);
  const search = searchParams.get('search');

  let query = supabaseAdmin
    .from('users')
    .select('id, name, email, role, created_at, trips(count)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
  }

  const { data, count, error } = await query;

  if (error) throw new Error(error.message);

  const users = data.map((u: any) => ({
    ...u,
    trip_count: u.trips[0]?.count || 0,
    trips: undefined
  }));

  return NextResponse.json({ users, total: count });
});
