import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { z } from 'zod';

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  language: z.string().optional(),
  photo_url: z.string().url().optional(),
});

export const GET = withAuth(async (req, { params }) => {
  const { id } = params;

  const { data: user, error } = await supabaseAdmin
    .from('users')
    .select('id, name, photo_url, city, country, created_at, trips(id, name, is_public)')
    .eq('id', id)
    .single();

  if (error || !user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const publicTrips = user.trips.filter((t: any) => t.is_public);
  
  return NextResponse.json({
    ...user,
    trips_count: user.trips.length,
    trips: publicTrips
  });
});

export const PATCH = withAuth(async (req, { session, params }) => {
  const { id } = params;

  if (session.user.id !== id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = updateUserSchema.parse(body);

  const { data: user, error } = await supabaseAdmin
    .from('users')
    .update(parsed)
    .eq('id', id)
    .select('id, name, photo_url, city, country, language')
    .single();

  if (error || !user) throw new Error(error?.message || 'Failed to update user');

  return NextResponse.json({ user });
});
