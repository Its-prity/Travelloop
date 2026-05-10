import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';

export const GET = withAuth(async (req) => {
  const { searchParams } = new URL(req.url);
  const popular = searchParams.get('popular') === 'true';
  const country = searchParams.get('country');

  let query = supabaseAdmin.from('cities').select('*');

  if (popular) {
    query = query.order('popularity_score', { ascending: false }).limit(20);
  } else {
    query = query.order('name', { ascending: true });
  }

  if (country) {
    query = query.eq('country', country);
  }

  const { data: cities, error } = await query;

  if (error) throw new Error(error.message);

  return NextResponse.json({ cities });
});
