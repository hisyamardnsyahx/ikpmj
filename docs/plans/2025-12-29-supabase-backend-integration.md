# Supabase Backend Integration - Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Integrate Supabase as the backend for Alumni, Kabinet, and Gallery pages with a custom admin dashboard.

**Architecture:** Server-side rendering with Supabase for initial page loads (SEO-friendly), client-side real-time subscriptions for live updates. Admin dashboard at `/admin/*` with protected routes via middleware.

**Tech Stack:** Next.js 14 App Router, Supabase (Database + Auth + Storage + Realtime), TypeScript, Tailwind CSS

---

## Phase 1: Supabase Setup

### Task 1: Install Supabase Dependencies

**Files:**
- Modify: `package.json`

**Step 1: Install packages**

Run:
```bash
npm install @supabase/supabase-js @supabase/ssr
```

**Step 2: Verify installation**

Run: `npm list @supabase/supabase-js @supabase/ssr`
Expected: Both packages listed with versions

**Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add Supabase dependencies"
```

---

### Task 2: Create Environment Variables Template

**Files:**
- Create: `.env.local.example`
- Modify: `.gitignore` (ensure `.env.local` is ignored)

**Step 1: Create environment template**

Create `.env.local.example`:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**Step 2: Verify .gitignore has .env.local**

Check that `.env.local` is in `.gitignore`. If not, add it.

**Step 3: Create actual .env.local (user action required)**

User must create `.env.local` with actual Supabase credentials from their Supabase project dashboard.

**Step 4: Commit**

```bash
git add .env.local.example .gitignore
git commit -m "chore: add Supabase environment template"
```

---

### Task 3: Create Supabase Client Utilities

**Files:**
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/supabase/middleware.ts`

**Step 1: Create browser client**

Create `src/lib/supabase/client.ts`:
```typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

**Step 2: Create server client**

Create `src/lib/supabase/server.ts`:
```typescript
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Called from Server Component - ignore
          }
        },
      },
    }
  )
}
```

**Step 3: Create middleware client**

Create `src/lib/supabase/middleware.ts`:
```typescript
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protect admin routes
  if (request.nextUrl.pathname.startsWith('/admin') && !request.nextUrl.pathname.startsWith('/admin/login')) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }

    // Check if user is admin
    const { data: adminData } = await supabase
      .from('admins')
      .select('id')
      .eq('email', user.email)
      .single()

    if (!adminData) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
```

**Step 4: Commit**

```bash
git add src/lib/supabase/
git commit -m "feat: add Supabase client utilities"
```

---

### Task 4: Create Next.js Middleware

**Files:**
- Create: `src/middleware.ts`

**Step 1: Create middleware**

Create `src/middleware.ts`:
```typescript
import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    '/admin/:path*',
  ],
}
```

**Step 2: Commit**

```bash
git add src/middleware.ts
git commit -m "feat: add middleware for admin route protection"
```

---

### Task 5: Create Database Types

**Files:**
- Create: `src/lib/supabase/types.ts`

**Step 1: Create types file**

Create `src/lib/supabase/types.ts`:
```typescript
export interface Admin {
  id: string
  email: string
  name: string
  role: 'super_admin' | 'admin'
  created_at: string
}

export interface Alumni {
  id: string
  nama: string
  foto_url: string | null
  angkatan: number
  universitas: string
  jurusan: string
  pekerjaan: string | null
  perusahaan: string | null
  location: string | null
  linkedin: string | null
  instagram: string | null
  email: string | null
  created_at: string
  updated_at: string
}

export interface Kabinet {
  id: string
  name: string
  tagline: string | null
  year_start: number
  year_end: number
  logo_url: string | null
  is_active: boolean
  visi: string | null
  misi: string[] | null
  created_at: string
}

export interface Pengurus {
  id: string
  kabinet_id: string
  nama: string
  jabatan: string
  division: string | null
  foto_url: string | null
  quote: string | null
  email: string | null
  instagram: string | null
  linkedin: string | null
  order: number
  created_at: string
}

export interface Division {
  id: string
  kabinet_id: string
  name: string
  description: string | null
  icon: string | null
  accent_color: string | null
  bg_color: string | null
  order: number
  created_at: string
}

export interface Program {
  id: string
  kabinet_id: string
  nama: string
  deskripsi: string | null
  kategori: string | null
  bulan: string | null
  status: 'completed' | 'ongoing' | 'upcoming'
  icon: string | null
  color: string | null
  bg_color: string | null
  order: number
  created_at: string
}

export interface GalleryAlbum {
  id: string
  title: string
  description: string | null
  cover_url: string | null
  event_date: string | null
  category: string | null
  created_at: string
}

export interface GalleryPhoto {
  id: string
  album_id: string
  url: string
  caption: string | null
  order: number
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      admins: {
        Row: Admin
        Insert: Omit<Admin, 'id' | 'created_at'>
        Update: Partial<Omit<Admin, 'id' | 'created_at'>>
      }
      alumni: {
        Row: Alumni
        Insert: Omit<Alumni, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Alumni, 'id' | 'created_at' | 'updated_at'>>
      }
      kabinet: {
        Row: Kabinet
        Insert: Omit<Kabinet, 'id' | 'created_at'>
        Update: Partial<Omit<Kabinet, 'id' | 'created_at'>>
      }
      pengurus: {
        Row: Pengurus
        Insert: Omit<Pengurus, 'id' | 'created_at'>
        Update: Partial<Omit<Pengurus, 'id' | 'created_at'>>
      }
      divisions: {
        Row: Division
        Insert: Omit<Division, 'id' | 'created_at'>
        Update: Partial<Omit<Division, 'id' | 'created_at'>>
      }
      programs: {
        Row: Program
        Insert: Omit<Program, 'id' | 'created_at'>
        Update: Partial<Omit<Program, 'id' | 'created_at'>>
      }
      gallery_albums: {
        Row: GalleryAlbum
        Insert: Omit<GalleryAlbum, 'id' | 'created_at'>
        Update: Partial<Omit<GalleryAlbum, 'id' | 'created_at'>>
      }
      gallery_photos: {
        Row: GalleryPhoto
        Insert: Omit<GalleryPhoto, 'id' | 'created_at'>
        Update: Partial<Omit<GalleryPhoto, 'id' | 'created_at'>>
      }
    }
  }
}
```

**Step 2: Commit**

```bash
git add src/lib/supabase/types.ts
git commit -m "feat: add Supabase database types"
```

---

### Task 6: Create SQL Schema (for Supabase Dashboard)

**Files:**
- Create: `supabase/schema.sql`

**Step 1: Create schema file**

Create `supabase/schema.sql`:
```sql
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
```

**Step 2: Commit**

```bash
git add supabase/
git commit -m "feat: add Supabase database schema"
```

---

## Phase 2: Admin Dashboard

### Task 7: Create Admin Layout

**Files:**
- Create: `src/app/admin/layout.tsx`
- Create: `src/components/admin/Sidebar.tsx`

**Step 1: Create admin sidebar**

Create `src/components/admin/Sidebar.tsx`:
```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Building2,
  Image,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

const menuItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/alumni', label: 'Alumni', icon: Users },
  { href: '/admin/kabinet', label: 'Kabinet', icon: Building2 },
  { href: '/admin/gallery', label: 'Gallery', icon: Image },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">I</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900">IKPMJ</h1>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {isActive && <ChevronRight size={16} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all w-full"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
```

**Step 2: Create admin layout**

Create `src/app/admin/layout.tsx`:
```tsx
import Sidebar from '@/components/admin/Sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
```

**Step 3: Commit**

```bash
git add src/app/admin/layout.tsx src/components/admin/Sidebar.tsx
git commit -m "feat: add admin layout and sidebar"
```

---

### Task 8: Create Admin Login Page

**Files:**
- Create: `src/app/admin/login/page.tsx`

**Step 1: Create login page**

Create `src/app/admin/login/page.tsx`:
```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      // Check if user is admin
      const { data: adminData, error: adminError } = await supabase
        .from('admins')
        .select('id')
        .eq('email', email)
        .single();

      if (adminError || !adminData) {
        await supabase.auth.signOut();
        throw new Error('You are not authorized as admin');
      }

      router.push('/admin/dashboard');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">I</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
            <p className="text-gray-500 mt-2">IKPMJ Dashboard</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600">
              <AlertCircle size={20} />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ikpmj.org"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/admin/login/
git commit -m "feat: add admin login page"
```

---

### Task 9: Create Admin Dashboard Page

**Files:**
- Create: `src/app/admin/dashboard/page.tsx`

**Step 1: Create dashboard page**

Create `src/app/admin/dashboard/page.tsx`:
```tsx
import { createClient } from '@/lib/supabase/server';
import { Users, Building2, Image, Calendar } from 'lucide-react';

async function getStats() {
  const supabase = await createClient();

  const [alumniResult, kabinetResult, albumsResult] = await Promise.all([
    supabase.from('alumni').select('id', { count: 'exact', head: true }),
    supabase.from('kabinet').select('id', { count: 'exact', head: true }),
    supabase.from('gallery_albums').select('id', { count: 'exact', head: true }),
  ]);

  return {
    alumni: alumniResult.count || 0,
    kabinet: kabinetResult.count || 0,
    albums: albumsResult.count || 0,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const statCards = [
    { label: 'Total Alumni', value: stats.alumni, icon: Users, color: 'bg-blue-500' },
    { label: 'Kabinet', value: stats.kabinet, icon: Building2, color: 'bg-purple-500' },
    { label: 'Gallery Albums', value: stats.albums, icon: Image, color: 'bg-amber-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to IKPMJ Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className={`${stat.color} p-3 rounded-xl text-white`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/admin/alumni"
            className="p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center gap-3"
          >
            <Users size={20} className="text-blue-600" />
            <span className="font-medium text-gray-900">Manage Alumni</span>
          </a>
          <a
            href="/admin/kabinet"
            className="p-4 rounded-xl border border-gray-200 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center gap-3"
          >
            <Building2 size={20} className="text-purple-600" />
            <span className="font-medium text-gray-900">Manage Kabinet</span>
          </a>
          <a
            href="/admin/gallery"
            className="p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-amber-50 transition-all flex items-center gap-3"
          >
            <Image size={20} className="text-amber-600" />
            <span className="font-medium text-gray-900">Manage Gallery</span>
          </a>
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/admin/dashboard/
git commit -m "feat: add admin dashboard page"
```

---

### Task 10: Create Admin Alumni Page (List)

**Files:**
- Create: `src/app/admin/alumni/page.tsx`

**Step 1: Create alumni list page**

Create `src/app/admin/alumni/page.tsx`:
```tsx
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import AlumniTable from './AlumniTable';

export default async function AdminAlumniPage() {
  const supabase = await createClient();
  const { data: alumni } = await supabase
    .from('alumni')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alumni</h1>
          <p className="text-gray-500 mt-1">Manage alumni directory</p>
        </div>
        <Link
          href="/admin/alumni/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Alumni
        </Link>
      </div>

      <AlumniTable initialData={alumni || []} />
    </div>
  );
}
```

**Step 2: Create client table component**

Create `src/app/admin/alumni/AlumniTable.tsx`:
```tsx
'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, Search } from 'lucide-react';
import Link from 'next/link';
import type { Alumni } from '@/lib/supabase/types';

export default function AlumniTable({ initialData }: { initialData: Alumni[] }) {
  const [alumni, setAlumni] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const filteredAlumni = alumni.filter(item =>
    item.nama.toLowerCase().includes(search.toLowerCase()) ||
    item.universitas.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this alumni?')) return;

    setDeleting(id);
    const { error } = await supabase.from('alumni').delete().eq('id', id);

    if (!error) {
      setAlumni(alumni.filter(a => a.id !== id));
    }
    setDeleting(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or university..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Name</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Angkatan</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">University</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Major</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredAlumni.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{item.nama}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
                    {item.angkatan}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{item.universitas}</td>
                <td className="px-6 py-4 text-gray-600">{item.jurusan}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/alumni/${item.id}`}
                      className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Pencil size={18} />
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting === item.id}
                      className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors disabled:opacity-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAlumni.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No alumni found
        </div>
      )}
    </div>
  );
}
```

**Step 3: Commit**

```bash
git add src/app/admin/alumni/
git commit -m "feat: add admin alumni list page"
```

---

### Task 11: Create Admin Alumni Form (Add/Edit)

**Files:**
- Create: `src/app/admin/alumni/new/page.tsx`
- Create: `src/app/admin/alumni/[id]/page.tsx`
- Create: `src/components/admin/AlumniForm.tsx`

**Step 1: Create alumni form component**

Create `src/components/admin/AlumniForm.tsx`:
```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2 } from 'lucide-react';
import type { Alumni } from '@/lib/supabase/types';

interface AlumniFormProps {
  initialData?: Alumni;
  mode: 'create' | 'edit';
}

export default function AlumniForm({ initialData, mode }: AlumniFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    nama: initialData?.nama || '',
    angkatan: initialData?.angkatan || new Date().getFullYear(),
    universitas: initialData?.universitas || '',
    jurusan: initialData?.jurusan || '',
    pekerjaan: initialData?.pekerjaan || '',
    perusahaan: initialData?.perusahaan || '',
    location: initialData?.location || '',
    email: initialData?.email || '',
    linkedin: initialData?.linkedin || '',
    instagram: initialData?.instagram || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'create') {
        const { error } = await supabase.from('alumni').insert([formData]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('alumni')
          .update(formData)
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      router.push('/admin/alumni');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'angkatan' ? parseInt(value) || 0 : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nama Lengkap *
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Angkatan *
          </label>
          <input
            type="number"
            name="angkatan"
            value={formData.angkatan}
            onChange={handleChange}
            required
            min={2000}
            max={2030}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Universitas *
          </label>
          <input
            type="text"
            name="universitas"
            value={formData.universitas}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jurusan *
          </label>
          <input
            type="text"
            name="jurusan"
            value={formData.jurusan}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pekerjaan
          </label>
          <input
            type="text"
            name="pekerjaan"
            value={formData.pekerjaan}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Perusahaan
          </label>
          <input
            type="text"
            name="perusahaan"
            value={formData.perusahaan}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lokasi
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Jakarta, Indonesia"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Instagram
          </label>
          <input
            type="text"
            name="instagram"
            value={formData.instagram}
            onChange={handleChange}
            placeholder="@username"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push('/admin/alumni')}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
        >
          <X size={20} />
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
          {mode === 'create' ? 'Create Alumni' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
```

**Step 2: Create new alumni page**

Create `src/app/admin/alumni/new/page.tsx`:
```tsx
import AlumniForm from '@/components/admin/AlumniForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewAlumniPage() {
  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/alumni"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Alumni
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Add New Alumni</h1>
      </div>

      <AlumniForm mode="create" />
    </div>
  );
}
```

**Step 3: Create edit alumni page**

Create `src/app/admin/alumni/[id]/page.tsx`:
```tsx
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import AlumniForm from '@/components/admin/AlumniForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditAlumniPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: alumni } = await supabase
    .from('alumni')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!alumni) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/alumni"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Alumni
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Alumni</h1>
        <p className="text-gray-500 mt-1">{alumni.nama}</p>
      </div>

      <AlumniForm mode="edit" initialData={alumni} />
    </div>
  );
}
```

**Step 4: Commit**

```bash
git add src/app/admin/alumni/ src/components/admin/AlumniForm.tsx
git commit -m "feat: add admin alumni form (create/edit)"
```

---

## Phase 3: Public Pages Integration

### Task 12: Update Alumni Page to Fetch from Supabase

**Files:**
- Modify: `src/app/alumni/page.tsx`

**Step 1: Refactor alumni page**

Replace the content of `src/app/alumni/page.tsx` with a version that:
1. Fetches initial data server-side
2. Passes data to a client component
3. Subscribes to real-time updates

Create the updated page that imports data from Supabase instead of using hardcoded arrays. The page should:
- Use `createClient` from `@/lib/supabase/server` for initial SSR fetch
- Pass the fetched `alumni` data to a client component
- The client component handles filtering and real-time subscriptions

**Step 2: Commit**

```bash
git add src/app/alumni/
git commit -m "feat: connect alumni page to Supabase"
```

---

### Task 13: Create Real-time Hook

**Files:**
- Create: `src/hooks/useRealtime.ts`

**Step 1: Create realtime hook**

Create `src/hooks/useRealtime.ts`:
```typescript
'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@supabase/supabase-js';

export function useRealtime<T>(
  table: string,
  initialData: T[],
  orderBy?: { column: string; ascending?: boolean }
) {
  const [data, setData] = useState<T[]>(initialData);
  const supabase = createClient();

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  useEffect(() => {
    const channel: RealtimeChannel = supabase
      .channel(`${table}_changes`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table },
        async () => {
          // Refetch data on any change
          let query = supabase.from(table).select('*');
          if (orderBy) {
            query = query.order(orderBy.column, { ascending: orderBy.ascending ?? false });
          }
          const { data: newData } = await query;
          if (newData) {
            setData(newData as T[]);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, supabase, orderBy]);

  return data;
}
```

**Step 2: Commit**

```bash
git add src/hooks/
git commit -m "feat: add realtime subscription hook"
```

---

### Task 14-20: Remaining Tasks

The following tasks follow the same pattern:

- **Task 14:** Create Admin Kabinet pages (list, form, pengurus management)
- **Task 15:** Create Admin Gallery pages (albums list, photos management)
- **Task 16:** Create Admin Settings page (profile, password change)
- **Task 17:** Update Kabinet page to fetch from Supabase
- **Task 18:** Update Struktur page to fetch from Supabase
- **Task 19:** Update Galeri page to fetch from Supabase
- **Task 20:** Create image upload component for Supabase Storage

Each task follows the same structure:
1. Create necessary files
2. Implement functionality
3. Test the feature
4. Commit

---

## Seed Data Migration

### Task 21: Migrate Existing Hardcoded Data

**Files:**
- Create: `supabase/seed.sql`

**Step 1: Create seed file**

Create `supabase/seed.sql` containing INSERT statements for:
- Initial admin user
- Current alumni data
- Current kabinet data (Rindang Asa)
- Current pengurus data
- Current divisions data
- Current programs data

**Step 2: Commit**

```bash
git add supabase/seed.sql
git commit -m "feat: add seed data for initial migration"
```

---

## Final Steps

### Task 22: Test End-to-End

**Checklist:**
- [ ] Admin login works
- [ ] Admin can CRUD alumni
- [ ] Admin can CRUD kabinet
- [ ] Admin can CRUD gallery
- [ ] Public pages load data from Supabase
- [ ] Real-time updates work on public pages
- [ ] Image uploads work via Supabase Storage
- [ ] RLS policies are enforced

### Task 23: Final Commit

```bash
git add .
git commit -m "feat: complete Supabase backend integration"
```
