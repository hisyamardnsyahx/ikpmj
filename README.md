# IKPMJ — Official Website & Admin Portal

<div align="center">
  <img src="public/img/IKPMJ.png" alt="Logo IKPMJ" width="120" />
  <p><strong>Ikatan Keluarga Pelajar Mahasiswa Jember (IKPMJ)</strong></p>
  <p>Platform web resmi dan portal manajemen organisasi berbasis <strong>Next.js</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong>, dan <strong>Supabase</strong>.</p>

  [![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![Supabase](https://img.shields.io/badge/Supabase-Auth%20%7C%20DB%20%7C%20Storage-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
</div>

---

## Ringkasan Proyek

Repositori ini menyatukan **Frontend (Public Website & Admin UI)** dan **Backend Integration (Supabase PostgreSQL, Auth, Storage, & Middleware)** untuk IKPMJ dalam satu aplikasi full-stack Next.js App Router.

### Fitur Utama

#### Website Publik
- **Beranda (`/`)**: Halaman utama dengan profil organisasi, sorotan kegiatan, layanan, dan bagian alumni.
- **Sejarah (`/sejarah`)**: Lini masa dan latar belakang berdirinya IKPMJ.
- **Kabinet (`/kabinet`)**: Informasi kabinet aktif, visi & misi, daftar pengurus, dan program kerja.
- **Struktur Organisasi (`/struktur`)**: Bagan organisasi dan rincian divisi.
- **Direktori Alumni (`/alumni`)**: Daftar alumni lengkap dengan pencarian dan filter.
- **Galeri Kegiatan (`/galeri`)**: Album dokumentasi kegiatan organisasi.
- **Kontak (`/kontak`)**: Informasi kontak resmi IKPMJ.
- **SEO & Performa**: `sitemap.ts`, `not-found.tsx`, `loading.tsx`, serta smooth scrolling (Lenis) dan animasi (Framer Motion & AOS).

#### Portal Admin (`/admin`)
- **Autentikasi (`/admin/login`)**: Login aman menggunakan Supabase Auth dan proteksi rute melalui `src/middleware.ts`.
- **Dashboard (`/admin/dashboard`)**: Ringkasan data organisasi secara terpusat.
- **Manajemen Kabinet (`/admin/kabinet`)**: CRUD Kabinet, Divisi, Pengurus, dan Program Kerja.
- **Manajemen Alumni (`/admin/alumni`)**: CRUD data alumni.
- **Manajemen Galeri (`/admin/gallery`)**: CRUD album dan unggah foto langsung ke Supabase Storage (`images` bucket).

---

## Arsitektur & Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, Server & Client Components) |
| **Bahasa** | TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, Radix UI, Lucide Icons, Framer Motion, AOS, Lenis |
| **Backend & Database** | Supabase (PostgreSQL, Row Level Security, Realtime) |
| **Autentikasi & Storage** | `@supabase/ssr`, `@supabase/supabase-js`, Supabase Storage (`images`) |
| **Linting & Typecheck** | ESLint (`eslint-config-next`), TypeScript (`tsc --noEmit`) |

### Skema Database (`supabase/schema.sql`)

Database PostgreSQL di Supabase terdiri dari tabel utama berikut:
- `admins` — Data akun admin terotorisasi
- `kabinet` — Periode kabinet, visi, misi, dan informasi umum
- `divisions` — Divisi dalam kabinet
- `pengurus` — Data pengurus per kabinet/divisi
- `programs` — Program kerja per kabinet/divisi
- `alumni` — Direktori data alumni
- `gallery_albums` & `gallery_photos` — Album dan foto dokumentasi kegiatan

---

## Struktur Direktori

```text
.
├── docs/
│   └── plans/                  # Dokumen perencanaan desain & integrasi backend
├── public/                     # Aset statis (gambar, ikon, font, CSS/JS)
├── scripts/                    # Skrip utilitas pengembangan
├── src/
│   ├── app/                    # Next.js App Router (halaman publik & /admin)
│   │   ├── admin/              # Portal admin (dashboard, kabinet, alumni, gallery, login)
│   │   ├── alumni/             # Halaman direktori alumni
│   │   ├── galeri/             # Halaman galeri foto
│   │   ├── kabinet/            # Halaman profil kabinet
│   │   ├── kontak/             # Halaman kontak
│   │   ├── sejarah/            # Halaman sejarah
│   │   └── struktur/           # Halaman struktur organisasi
│   ├── components/             # Komponen UI modular (public, admin, home, ui)
│   ├── hooks/                  # Custom React hooks (useRealtime.ts)
│   ├── lib/
│   │   ├── supabase/           # Client, server, middleware, dan database types
│   │   └── utils.ts            # Utilitas umum
│   ├── types/                  # Definisi tipe global TypeScript
│   └── middleware.ts           # Proteksi rute & sinkronisasi sesi Supabase
├── supabase/
│   ├── schema.sql              # Definisi skema tabel PostgreSQL & RLS
│   └── seed.sql                # Data awal (seed) untuk pengembangan
├── .env.local.example          # Template variabel lingkungan
├── .eslintrc.json              # Konfigurasi ESLint
├── next.config.mjs             # Konfigurasi Next.js
├── package.json                # Dependensi dan skrip npm
└── tsconfig.json               # Konfigurasi TypeScript
```

---

## Memulai Secara Lokal

### Prasyarat
- **Node.js** `>= 18.17` (disarankan LTS)
- **npm** `>= 9`
- Akun & proyek **Supabase**

### 1. Clone Repositori

```bash
git clone https://github.com/hisyamardnsyahx/ikpmj.git
cd ikpmj
```

### 2. Instalasi Dependensi

```bash
npm install
```

### 3. Konfigurasi Variabel Lingkungan

Salin file contoh `.env.local.example` menjadi `.env.local` (atau `.env`), lalu isi dengan kredensial proyek Supabase Anda:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

> **Catatan Keamanan:** Jangan pernah melakukan commit file `.env` atau `.env.local`, dan jaga kerahasiaan `SUPABASE_SERVICE_ROLE_KEY`.

### 4. Setup Database & Storage Supabase

1. Buka **SQL Editor** di Dashboard Supabase Anda.
2. Jalankan isi file [`supabase/schema.sql`](supabase/schema.sql) untuk membuat tabel dan kebijakan akses.
3. *(Opsional)* Jalankan [`supabase/seed.sql`](supabase/seed.sql) untuk mengisi data awal.
4. Buka menu **Storage** di Dashboard Supabase dan buat bucket publik bernama **`images`** untuk unggahan foto admin/galeri.

### 5. Jalankan Server Pengembangan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---

## Skrip yang Tersedia

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Next.js |
| `npm run build` | Membangun aplikasi untuk produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |
| `npx tsc --noEmit` | Memeriksa tipe TypeScript tanpa menghasilkan output build |

---

## Kontribusi

1. Fork repositori ini.
2. Buat branch fitur baru (`git checkout -b feat/nama-fitur`).
3. Commit perubahan Anda dengan pesan yang jelas (`git commit -m "feat: tambah fitur baru"`).
4. Push ke branch tersebut (`git push origin feat/nama-fitur`).
5. Ajukan Pull Request.

---

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).
