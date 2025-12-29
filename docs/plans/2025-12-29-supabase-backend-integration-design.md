# Supabase Backend Integration Design

**Date:** 2025-12-29
**Status:** Approved
**Project:** IKPMJ Website

## Overview

Full backend integration using Supabase to make all content dynamic. Includes a custom admin dashboard for content management, real-time updates for visitors, and Supabase Storage for images.

## Requirements

- **Scope:** Alumni, Kabinet/Structure, Gallery - full backend integration
- **Admin Dashboard:** Custom CMS built into the site
- **Authentication:** Admin-only login (pengurus/admins manage content)
- **Real-time:** Changes appear instantly for all visitors
- **Storage:** Supabase Storage for all images
- **Complexity:** Simple & functional admin UI

## Database Schema

### Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `admins` | Admin users | id, email, name, role, created_at |
| `alumni` | Alumni directory | id, name, angkatan, university, jurusan, photo_url, linkedin, instagram, created_at |
| `kabinet` | Cabinet periods | id, name, year_start, year_end, tagline, logo_url, is_active |
| `pengurus` | Cabinet members | id, kabinet_id, name, position, division, photo_url, quote, order |
| `divisions` | Organizational divisions | id, kabinet_id, name, description, icon |
| `programs` | Cabinet programs | id, kabinet_id, title, description, category, icon |
| `gallery_albums` | Photo albums | id, title, description, cover_url, event_date |
| `gallery_photos` | Individual photos | id, album_id, url, caption, order |

### Relationships

- `pengurus` → belongs to `kabinet`
- `divisions` → belongs to `kabinet`
- `programs` → belongs to `kabinet`
- `gallery_photos` → belongs to `gallery_albums`

## Authentication & Security

### Admin Authentication Flow

1. Admin visits `/admin/login`
2. Logs in with email/password via Supabase Auth
3. System checks if email exists in `admins` table
4. If valid → redirect to `/admin/dashboard`
5. If not → reject login (not authorized)

### Row Level Security (RLS) Policies

| Table | Public (visitors) | Authenticated (admins) |
|-------|-------------------|------------------------|
| `alumni` | SELECT only | Full CRUD |
| `kabinet` | SELECT only | Full CRUD |
| `pengurus` | SELECT only | Full CRUD |
| `divisions` | SELECT only | Full CRUD |
| `programs` | SELECT only | Full CRUD |
| `gallery_*` | SELECT only | Full CRUD |
| `admins` | No access | SELECT own profile |

### Storage Buckets

| Bucket | Purpose | Public Access |
|--------|---------|---------------|
| `alumni-photos` | Alumni profile pictures | Yes (read) |
| `pengurus-photos` | Pengurus profile pictures | Yes (read) |
| `gallery` | Gallery images | Yes (read) |
| `kabinet-assets` | Kabinet logos, icons | Yes (read) |

All buckets: Public read, admin-only write.

## Admin Dashboard Structure

### Route Structure

```
/admin
├── /login          → Login page
├── /dashboard      → Overview stats (total alumni, active kabinet, etc.)
├── /alumni         → List, add, edit, delete alumni
├── /kabinet        → Manage cabinet periods
│   └── /[id]       → Edit specific kabinet (pengurus, divisions, programs)
├── /gallery        → Manage albums
│   └── /[id]       → Manage photos in album
└── /settings       → Admin profile, change password
```

### Dashboard Features

- Quick stats cards (total alumni, pengurus count, albums count)
- Recent activity (last 5 additions/edits)
- Quick links to each section

### List Pages (Alumni, Kabinet, Gallery)

- Table view with key columns
- Search by name
- Add new button
- Edit/Delete actions per row

### Form Pages

- Simple form fields matching database columns
- Image upload with preview
- Save/Cancel buttons
- Success/error toast notifications

### UI Approach

- Reuse existing Tailwind setup
- Simple sidebar navigation
- Consistent with main site's design language (but simpler)

## Public Pages - Data Fetching & Real-time

### Fetching Strategy

| Page | Initial Load | Real-time |
|------|--------------|-----------|
| `/alumni` | Server-side fetch (SSR) for SEO | Subscribe to changes |
| `/kabinet` | Fetch active kabinet + pengurus | Subscribe to changes |
| `/struktur` | Fetch active kabinet divisions | Subscribe to changes |
| `/galeri` | Fetch albums with cover photos | Subscribe to changes |

### How It Works

1. **Initial Load (Server Component):**
   - Page loads with data already rendered (good for SEO)
   - Fast first paint

2. **Real-time Layer (Client Component):**
   - After hydration, subscribe to Supabase Realtime
   - Any admin changes push instantly to all visitors
   - No refresh needed

### Caching

- Use Next.js `revalidate` for static-ish pages
- Real-time subscription overrides stale cache

## Project Structure

### New Dependencies

```
@supabase/supabase-js    → Database client
@supabase/ssr            → Server-side auth helpers for Next.js
```

### New File Structure

```
src/
├── lib/
│   ├── supabase/
│   │   ├── client.ts       → Browser client (public pages)
│   │   ├── server.ts       → Server client (SSR, API routes)
│   │   ├── admin.ts        → Admin client (service role for admin ops)
│   │   └── types.ts        → Generated TypeScript types from schema
│   └── utils.ts            → Existing utilities
├── app/
│   ├── admin/
│   │   ├── layout.tsx      → Admin layout (sidebar, auth check)
│   │   ├── login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── alumni/page.tsx
│   │   ├── alumni/[id]/page.tsx
│   │   ├── kabinet/page.tsx
│   │   ├── kabinet/[id]/page.tsx
│   │   ├── gallery/page.tsx
│   │   └── gallery/[id]/page.tsx
│   └── (existing pages - updated to fetch from Supabase)
├── components/
│   ├── admin/
│   │   ├── Sidebar.tsx
│   │   ├── DataTable.tsx
│   │   ├── ImageUpload.tsx
│   │   └── FormFields.tsx
│   └── (existing components - updated to accept data as props)
├── hooks/
│   ├── useSupabase.ts      → Client-side Supabase hook
│   └── useRealtime.ts      → Real-time subscription hook
└── middleware.ts           → Protect /admin routes
```

### Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Implementation Summary

### What We're Building

| Component | Description |
|-----------|-------------|
| Supabase Setup | 8 tables, RLS policies, 4 storage buckets |
| Auth System | Admin-only login with email/password |
| Admin Dashboard | 8 pages for managing all content |
| Public Pages | Updated to fetch from Supabase with real-time |
| Middleware | Route protection for `/admin/*` |

### Migration Path

1. Set up Supabase project & schema
2. Create Supabase client utilities
3. Build admin auth flow (login, middleware)
4. Build admin dashboard (CRUD for each entity)
5. Migrate existing hardcoded data to Supabase
6. Update public pages to fetch from database
7. Add real-time subscriptions
8. Test end-to-end

### What Stays the Same

- All existing UI components and styling
- Public page layouts and design
- Navbar, Footer, animations

### What Changes

- Data comes from Supabase instead of hardcoded arrays
- Components receive data as props instead of defining it internally
