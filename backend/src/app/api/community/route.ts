import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { createCommunityPostSchema } from '@/lib/validations/trip';
import { requireAuth } from '@/lib/auth/session';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);
    // Optional region filter would require a complex join with stops/cities, simplifying for now
    
    const { data: posts, count, error } = await supabaseAdmin
      .from('community_posts')
      .select(`
        *,
        users (name, photo_url),
        trips (name)
      `, { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(error.message);

    return NextResponse.json({ posts, total: count });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export const POST = withAuth(async (req, { session }) => {
  const body = await req.json();
  const parsed = createCommunityPostSchema.parse(body);

  if (parsed.trip_id) {
    const { data: trip } = await supabaseAdmin
      .from('trips')
      .select('user_id')
      .eq('id', parsed.trip_id)
      .single();

    if (!trip || trip.user_id !== session.user.id) {
      return NextResponse.json({ error: 'Cannot post about a trip you do not own' }, { status: 403 });
    }
  }

  const { data: post, error } = await supabaseAdmin
    .from('community_posts')
    .insert([{
      user_id: session.user.id,
      ...parsed
    }])
    .select()
    .single();

  if (error || !post) throw new Error(error?.message || 'Failed to create post');

  return NextResponse.json({ post }, { status: 201 });
});
