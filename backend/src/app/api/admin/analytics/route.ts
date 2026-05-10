import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';

export const GET = withAuth(async (req, { session }) => {
  if ((session.user as any).role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Basic analytics logic placeholder for hackathon
  // In reality, this requires complex SQL aggregation or dedicated analytics tables
  
  const { count: total_users } = await supabaseAdmin.from('users').select('*', { count: 'exact', head: true });
  const { count: total_trips } = await supabaseAdmin.from('trips').select('*', { count: 'exact', head: true });
  
  const { data: popular_cities } = await supabaseAdmin
    .from('cities')
    .select('name, popularity_score')
    .order('popularity_score', { ascending: false })
    .limit(10);

  const analytics = {
    total_users: total_users || 0,
    total_trips: total_trips || 0,
    avg_trip_length_days: 5, // Mocked for simplicity
    top_destination: popular_cities?.[0]?.name || 'Paris',
    trips_by_month: [
      { month: 'Jan', count: 10 },
      { month: 'Feb', count: 15 },
      { month: 'Mar', count: 20 },
    ],
    user_growth: [
      { month: 'Jan', count: 50 },
      { month: 'Feb', count: 70 },
      { month: 'Mar', count: 120 },
    ],
    popular_cities: popular_cities?.map((c: any) => ({ name: c.name, visits: c.popularity_score })) || [],
    popular_activities: [
      { name: 'Louvre Museum', uses: 45 },
      { name: 'Colosseum', uses: 30 },
    ],
  };

  return NextResponse.json(analytics);
});
