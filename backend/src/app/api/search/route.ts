import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { redis } from '@/lib/redis/client';
import { env } from '@/lib/env';

export const GET = withAuth(async (req) => {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');
  const type = searchParams.get('type') || 'all';
  const city_id = searchParams.get('city_id');

  if (!q) {
    return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
  }

  const cacheKey = `search:${q.toLowerCase()}:${type}:${city_id || 'all'}`;
  
  // 1. Check Redis Cache
  const cachedData = await redis.get(cacheKey);
  if (cachedData) {
    return NextResponse.json({ ...cachedData, source: 'cache' });
  }

  // 2. Not cached: Search DB
  let cities: any[] = [];
  let activities: any[] = [];

  if (type === 'city' || type === 'all') {
    const { data } = await supabaseAdmin
      .from('cities')
      .select('*')
      .ilike('name', `%${q}%`)
      .limit(10);
    cities = data || [];
  }

  if (type === 'activity' || type === 'all') {
    let query = supabaseAdmin
      .from('activities')
      .select('*')
      .ilike('name', `%${q}%`)
      .limit(10);
    
    if (city_id) {
      query = query.eq('city_id', city_id);
    }
    
    const { data } = await query;
    activities = data || [];
  }

  // 3. Fallback/Enrichment to Google Places API (Simple placeholder logic for backend)
  if (cities.length === 0 && (type === 'city' || type === 'all')) {
    try {
      const gRes = await fetch(`https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(q + ' city')}&key=${env.NEXT_PUBLIC_GOOGLE_PLACES_KEY}`);
      const gData = await gRes.json();
      if (gData.results?.length > 0) {
        cities = gData.results.slice(0, 5).map((r: any) => ({
          name: r.name,
          country: 'Unknown (Google Places)',
          lat: r.geometry.location.lat,
          lng: r.geometry.location.lng,
          source: 'google_places'
        }));
      }
    } catch (e) {
      console.error('Google Places API error', e);
    }
  }

  const responseData = { cities, activities };

  // 4. Cache result for 1 hour
  await redis.setex(cacheKey, 3600, JSON.stringify(responseData));

  return NextResponse.json({ ...responseData, source: 'live' });
});
