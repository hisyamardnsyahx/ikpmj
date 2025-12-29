-- IKPMJ Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Admins table
CREATE TABLE admins (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alumni table
CREATE TABLE alumni (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nama TEXT NOT NULL,
  foto_url TEXT,
  angkatan INTEGER NOT NULL,
  universitas TEXT NOT NULL,
  jurusan TEXT NOT NULL,
  pekerjaan TEXT,
  perusahaan TEXT,
  location TEXT,
  linkedin TEXT,
  instagram TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kabinet table
CREATE TABLE kabinet (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT,
  year_start INTEGER NOT NULL,
  year_end INTEGER NOT NULL,
  logo_url TEXT,
  is_active BOOLEAN DEFAULT FALSE,
  visi TEXT,
  misi TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pengurus table
CREATE TABLE pengurus (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  kabinet_id UUID REFERENCES kabinet(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  jabatan TEXT NOT NULL,
  division TEXT,
  foto_url TEXT,
  quote TEXT,
  email TEXT,
  instagram TEXT,
  linkedin TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Divisions table
CREATE TABLE divisions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  kabinet_id UUID REFERENCES kabinet(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  accent_color TEXT,
  bg_color TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Programs table
CREATE TABLE programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  kabinet_id UUID REFERENCES kabinet(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  deskripsi TEXT,
  kategori TEXT,
  bulan TEXT,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('completed', 'ongoing', 'upcoming')),
  icon TEXT,
  color TEXT,
  bg_color TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery Albums table
CREATE TABLE gallery_albums (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  event_date DATE,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery Photos table
CREATE TABLE gallery_photos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  album_id UUID REFERENCES gallery_albums(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security Policies

-- Enable RLS on all tables
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE alumni ENABLE ROW LEVEL SECURITY;
ALTER TABLE kabinet ENABLE ROW LEVEL SECURITY;
ALTER TABLE pengurus ENABLE ROW LEVEL SECURITY;
ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;

-- Public read access for content tables
CREATE POLICY "Public can read alumni" ON alumni FOR SELECT USING (true);
CREATE POLICY "Public can read kabinet" ON kabinet FOR SELECT USING (true);
CREATE POLICY "Public can read pengurus" ON pengurus FOR SELECT USING (true);
CREATE POLICY "Public can read divisions" ON divisions FOR SELECT USING (true);
CREATE POLICY "Public can read programs" ON programs FOR SELECT USING (true);
CREATE POLICY "Public can read gallery_albums" ON gallery_albums FOR SELECT USING (true);
CREATE POLICY "Public can read gallery_photos" ON gallery_photos FOR SELECT USING (true);

-- Admin full access (check if user email is in admins table)
CREATE POLICY "Admins can manage alumni" ON alumni FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage kabinet" ON kabinet FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage pengurus" ON pengurus FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage divisions" ON divisions FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage programs" ON programs FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage gallery_albums" ON gallery_albums FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);
CREATE POLICY "Admins can manage gallery_photos" ON gallery_photos FOR ALL USING (
  auth.jwt() ->> 'email' IN (SELECT email FROM admins)
);

-- Admins table: only self-read
CREATE POLICY "Admins can read own profile" ON admins FOR SELECT USING (
  auth.jwt() ->> 'email' = email
);

-- Create indexes for performance
CREATE INDEX idx_alumni_angkatan ON alumni(angkatan);
CREATE INDEX idx_alumni_universitas ON alumni(universitas);
CREATE INDEX idx_pengurus_kabinet ON pengurus(kabinet_id);
CREATE INDEX idx_divisions_kabinet ON divisions(kabinet_id);
CREATE INDEX idx_programs_kabinet ON programs(kabinet_id);
CREATE INDEX idx_gallery_photos_album ON gallery_photos(album_id);
CREATE INDEX idx_kabinet_active ON kabinet(is_active);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for alumni updated_at
CREATE TRIGGER update_alumni_updated_at
    BEFORE UPDATE ON alumni
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Enable realtime for all tables
ALTER PUBLICATION supabase_realtime ADD TABLE alumni;
ALTER PUBLICATION supabase_realtime ADD TABLE kabinet;
ALTER PUBLICATION supabase_realtime ADD TABLE pengurus;
ALTER PUBLICATION supabase_realtime ADD TABLE divisions;
ALTER PUBLICATION supabase_realtime ADD TABLE programs;
ALTER PUBLICATION supabase_realtime ADD TABLE gallery_albums;
ALTER PUBLICATION supabase_realtime ADD TABLE gallery_photos;
