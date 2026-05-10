import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

// Load .env.local manually for script
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log("🌱 Starting database seed...");

  // 1. Create Users
  console.log("Creating users...");
  const passwordHash = await bcrypt.hash('Test1234', 12);
  const adminPasswordHash = await bcrypt.hash('Admin1234', 12);

  const { data: users, error: userError } = await supabase.from('users').insert([
    { name: 'Regular User', email: 'user@traveloop.com', password_hash: passwordHash, role: 'user' },
    { name: 'Admin User', email: 'admin@traveloop.com', password_hash: adminPasswordHash, role: 'admin' },
    { name: 'Traveler Joe', email: 'traveler@traveloop.com', password_hash: passwordHash, role: 'user' }
  ]).select();

  if (userError) {
    if (userError.code === '23505') {
      console.log("Users already exist. Skipping user creation.");
    } else {
      console.error(userError);
      return;
    }
  }

  // Fetch the created user
  const { data: mainUser } = await supabase.from('users').select('id').eq('email', 'user@traveloop.com').single();
  const userId = mainUser?.id;

  if (!userId) {
    console.error("Failed to find main user.");
    return;
  }

  // 2. Create Cities
  console.log("Creating cities...");
  const citiesData = [
    { name: 'Paris', country: 'France', cost_index: 4.5, popularity_score: 100, lat: 48.8566, lng: 2.3522 },
    { name: 'Rome', country: 'Italy', cost_index: 4.0, popularity_score: 95, lat: 41.9028, lng: 12.4964 },
    { name: 'Tokyo', country: 'Japan', cost_index: 4.2, popularity_score: 98, lat: 35.6762, lng: 139.6503 },
    { name: 'Barcelona', country: 'Spain', cost_index: 3.8, popularity_score: 90, lat: 41.3851, lng: 2.1734 },
    { name: 'Mumbai', country: 'India', cost_index: 2.5, popularity_score: 85, lat: 19.0760, lng: 72.8777 },
    { name: 'Bangkok', country: 'Thailand', cost_index: 2.0, popularity_score: 92, lat: 13.7563, lng: 100.5018 },
    { name: 'Singapore', country: 'Singapore', cost_index: 4.8, popularity_score: 88, lat: 1.3521, lng: 103.8198 },
  ];

  let citiesMap: Record<string, string> = {};
  for (const city of citiesData) {
    const { data } = await supabase.from('cities').upsert(city, { onConflict: 'name' }).select().single();
    if (data) citiesMap[data.name] = data.id;
  }

  // 3. Create Activities
  console.log("Creating activities...");
  const activitiesData = [
    { city_id: citiesMap['Paris'], name: 'Louvre Museum', type: 'culture', cost: 20 },
    { city_id: citiesMap['Paris'], name: 'Eiffel Tower', type: 'landmark', cost: 30 },
    { city_id: citiesMap['Rome'], name: 'Colosseum', type: 'landmark', cost: 25 },
    { city_id: citiesMap['Tokyo'], name: 'Shibuya Crossing', type: 'landmark', cost: 0 },
    { city_id: citiesMap['Mumbai'], name: 'Gateway of India', type: 'landmark', cost: 0 },
  ];
  await supabase.from('activities').upsert(activitiesData, { onConflict: 'name' });

  // 4. Create Trips for user@traveloop.com
  console.log("Creating trips for user...");
  const tripsData = [
    { user_id: userId, name: 'Europe Adventure', status: 'ongoing', start_date: '2024-05-01', end_date: '2024-05-15', is_public: true },
    { user_id: userId, name: 'Asia Discovery', status: 'upcoming', start_date: '2024-10-01', end_date: '2024-10-20', is_public: false },
    { user_id: userId, name: 'India Road Trip', status: 'completed', start_date: '2023-12-01', end_date: '2023-12-10', is_public: true },
  ];

  const { data: createdTrips, error: tripsError } = await supabase.from('trips').insert(tripsData).select();
  if (tripsError) {
    console.error("Trips error", tripsError);
    return;
  }

  const euroTrip = createdTrips.find(t => t.name === 'Europe Adventure');

  if (euroTrip) {
    console.log("Creating stops, expenses, and checklists for Europe trip...");
    
    // Stops
    const { data: stops } = await supabase.from('stops').insert([
      { trip_id: euroTrip.id, city_id: citiesMap['Paris'], title: '3 Days in Paris', budget: 1000, order_index: 0 },
      { trip_id: euroTrip.id, city_id: citiesMap['Rome'], title: 'Rome Getaway', budget: 800, order_index: 1 }
    ]).select();

    // Expenses
    await supabase.from('expenses').insert([
      { trip_id: euroTrip.id, created_by: userId, category: 'Flights', description: 'NYC to Paris', qty: 1, unit_cost: 600 },
      { trip_id: euroTrip.id, created_by: userId, category: 'Accommodation', description: 'Hotel Paris', qty: 3, unit_cost: 150 },
      { trip_id: euroTrip.id, created_by: userId, category: 'Food', description: 'Dinner at Eiffel Tower', qty: 1, unit_cost: 120 }
    ]);

    // Checklist
    await supabase.from('checklist_items').insert([
      { trip_id: euroTrip.id, user_id: userId, category: 'Documents', label: 'Passport', is_packed: true },
      { trip_id: euroTrip.id, user_id: userId, category: 'Clothing', label: 'Jacket', is_packed: false },
    ]);

    // Notes
    await supabase.from('notes').insert([
      { trip_id: euroTrip.id, user_id: userId, title: 'Flight details', body: 'Terminal 4, Gate A2' }
    ]);
  }

  // 5. Community Posts
  console.log("Creating community posts...");
  await supabase.from('community_posts').insert([
    { user_id: userId, trip_id: euroTrip?.id, body: 'Just arrived in Paris! It is beautiful!', likes_count: 5 },
    { user_id: userId, body: 'Does anyone have recommendations for street food in Bangkok?', likes_count: 12 }
  ]);

  console.log("✅ Database seeding complete!");
}

seed().catch(console.error);
