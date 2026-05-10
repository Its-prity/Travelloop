-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  photo_url TEXT,
  city TEXT,
  country TEXT,
  language TEXT DEFAULT 'en',
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- TRIPS
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  cover_photo TEXT,
  start_date DATE,
  end_date DATE,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_trips_status ON trips(status);

-- CITIES
CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  cost_index NUMERIC(4,2),
  popularity_score INTEGER DEFAULT 0,
  lat NUMERIC(9,6),
  lng NUMERIC(9,6)
);
CREATE INDEX idx_cities_name ON cities(name);

-- STOPS (multi-city trip sections)
CREATE TABLE stops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  city_id UUID REFERENCES cities(id),
  title TEXT,
  description TEXT,
  arrival_date DATE,
  departure_date DATE,
  budget NUMERIC(10,2),
  order_index INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_stops_trip_id ON stops(trip_id);

-- ACTIVITIES
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT,
  cost NUMERIC(10,2),
  duration_hrs NUMERIC(4,2),
  description TEXT,
  image_url TEXT
);
CREATE INDEX idx_activities_city_id ON activities(city_id);

-- STOP_ACTIVITIES (join table)
CREATE TABLE stop_activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stop_id UUID NOT NULL REFERENCES stops(id) ON DELETE CASCADE,
  activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
  scheduled_date DATE,
  scheduled_time TIME,
  notes TEXT,
  UNIQUE(stop_id, activity_id)
);

-- EXPENSES
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  description TEXT,
  qty NUMERIC(6,2) DEFAULT 1,
  unit_cost NUMERIC(10,2) NOT NULL,
  amount NUMERIC(10,2) GENERATED ALWAYS AS (qty * unit_cost) STORED,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_expenses_trip_id ON expenses(trip_id);

-- CHECKLIST ITEMS
CREATE TABLE checklist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL DEFAULT 'General',
  label TEXT NOT NULL,
  is_packed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_checklist_trip_id ON checklist_items(trip_id);

-- NOTES
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  stop_id UUID REFERENCES stops(id) ON DELETE SET NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  note_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_notes_trip_id ON notes(trip_id);
CREATE INDEX idx_notes_created_at ON notes(created_at);

-- COMMUNITY POSTS
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trip_id UUID REFERENCES trips(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_community_posts_created_at ON community_posts(created_at);

-- ROW-LEVEL SECURITY
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE stops ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own trips" ON trips
  FOR ALL USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users see own stops" ON stops
  FOR ALL USING (
    trip_id IN (SELECT id FROM trips WHERE user_id::text = auth.uid()::text)
  );

CREATE POLICY "Community posts are public" ON community_posts
  FOR SELECT USING (TRUE);
