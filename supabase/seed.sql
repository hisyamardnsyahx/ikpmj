-- IKPMJ Seed Data
-- Run this after schema.sql to populate initial data
--
-- IMPORTANT: Before running this script:
-- 1. You need to have at least one user registered in Supabase Auth
-- 2. Add that user's email to the INSERT INTO admins statement below

-- =====================================================
-- ADMINS
-- =====================================================
-- Add your admin user email here after creating the user in Supabase Auth
INSERT INTO admins (email, name, role) VALUES
  ('admin@ikpmj.org', 'IKPMJ Admin', 'super_admin');

-- =====================================================
-- KABINET
-- =====================================================
INSERT INTO kabinet (id, name, tagline, year_start, year_end, logo_url, is_active, visi, misi) VALUES
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Rindang Asa',
    'Mewujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama dalam semangat kekeluargaan.',
    2024,
    2025,
    '/img/IKPMJ-DARK.png',
    true,
    'Menjadikan IKPMJ sebagai organisasi mahasiswa daerah yang atraktif, inovatif, dan kolaboratif dengan berlandaskan semangat kekeluargaan dan profesionalisme untuk mewujudkan perubahan yang berkelanjutan.',
    ARRAY[
      'Mempererat tali silaturahmi antar anggota',
      'Mengembangkan potensi akademik dan non-akademik',
      'Menyelenggarakan kegiatan sosial yang bermanfaat',
      'Melestarikan budaya Jember di Yogyakarta',
      'Membangun jaringan alumni yang kuat'
    ]
  );

-- =====================================================
-- PENGURUS (Leadership)
-- =====================================================
INSERT INTO pengurus (kabinet_id, nama, jabatan, division, foto_url, quote, email, instagram, linkedin, "order") VALUES
  -- Ketua Umum
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Fachreza Abi Syahputra',
    'Ketua Umum',
    NULL,
    '/img/placeholder-person.svg',
    'Mari wujudkan IKPMJ sebagai rumah yang teduh untuk tumbuh dan berproses bersama.',
    'ketua@ikpmj.org',
    NULL,
    NULL,
    1
  ),
  -- Wakil Ketua Internal
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Fajar Rizky Hermawan',
    'Wakil Ketua Internal',
    NULL,
    '/img/placeholder-person.svg',
    'Kekeluargaan adalah pondasi utama dalam membangun organisasi yang solid.',
    NULL,
    NULL,
    NULL,
    2
  ),
  -- Wakil Ketua Eksternal
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Raizal Marandi',
    'Wakil Ketua Eksternal',
    NULL,
    '/img/placeholder-person.svg',
    'Kolaborasi dan sinergi dengan pihak luar akan membawa IKPMJ lebih berdaya.',
    NULL,
    NULL,
    NULL,
    3
  ),
  -- Sekretaris 1
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Limbu Nisha Aulia Margareta',
    'Sekretaris 1',
    NULL,
    '/img/placeholder-person.svg',
    NULL,
    'sekretaris@ikpmj.org',
    NULL,
    NULL,
    4
  ),
  -- Sekretaris 2
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Imelia Putika Sari',
    'Sekretaris 2',
    NULL,
    '/img/placeholder-person.svg',
    NULL,
    NULL,
    NULL,
    NULL,
    5
  ),
  -- Bendahara 1
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Dela Indy Rindiani',
    'Bendahara 1',
    NULL,
    '/img/placeholder-person.svg',
    NULL,
    'bendahara@ikpmj.org',
    NULL,
    NULL,
    6
  ),
  -- Bendahara 2
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Jasmine Edien Arija',
    'Bendahara 2',
    NULL,
    '/img/placeholder-person.svg',
    NULL,
    NULL,
    NULL,
    NULL,
    7
  );

-- =====================================================
-- DIVISIONS
-- =====================================================
INSERT INTO divisions (kabinet_id, name, description, icon, accent_color, bg_color, "order") VALUES
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Pendidikan',
    'Fokus pada pengembangan akademik, literasi, dan intelektual anggota serta masyarakat umum.',
    'BookOpen',
    'text-cyan-600',
    'bg-cyan-100',
    1
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Sosial',
    'Mengelola kegiatan sosial kemasyarakatan dan kepedulian terhadap sesama.',
    'Heart',
    'text-pink-600',
    'bg-pink-100',
    2
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Minat & Bakat',
    'Mewadahi dan mengembangkan potensi non-akademik anggota dalam bidang seni dan kreativitas.',
    'Palette',
    'text-violet-600',
    'bg-violet-100',
    3
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Olahraga',
    'Memfasilitasi kegiatan olahraga untuk menjaga kesehatan dan sportivitas anggota.',
    'Trophy',
    'text-blue-600',
    'bg-blue-100',
    4
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Hubungan Luar',
    'Membangun jejaring dan kerjasama dengan organisasi eksternal serta alumni.',
    'Globe',
    'text-indigo-600',
    'bg-indigo-100',
    5
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Kesekretariatan',
    'Mengelola administrasi, surat-menyurat, dan inventaris organisasi.',
    'FileText',
    'text-fuchsia-600',
    'bg-fuchsia-100',
    6
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Divisi Media & Kreatif',
    'Bertanggung jawab atas branding, publikasi, dan dokumentasi kegiatan organisasi.',
    'Camera',
    'text-purple-600',
    'bg-purple-100',
    7
  );

-- =====================================================
-- PROGRAMS (Program Kerja)
-- =====================================================
INSERT INTO programs (kabinet_id, nama, deskripsi, kategori, bulan, status, icon, color, bg_color, "order") VALUES
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Welcoming Party',
    'Penyambutan mahasiswa baru asal Jember sekaligus pengenalan IKPMJ.',
    'PSDM',
    'September 2024',
    'completed',
    'PartyPopper',
    'text-violet-600',
    'bg-violet-100',
    1
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Makrab IKPMJ',
    'Malam Keakraban untuk mempererat kekeluargaan antar anggota.',
    'PSDM',
    'Oktober 2024',
    'completed',
    'Users',
    'text-indigo-600',
    'bg-indigo-100',
    2
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Bernas (Berbagi Nasi)',
    'Kegiatan sosial berbagi nasi bungkus setiap Selasa malam.',
    'Pemas',
    'Rutin Mingguan',
    'ongoing',
    'HeartHandshake',
    'text-pink-600',
    'bg-pink-100',
    3
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'IKPMJ Ngeluyur',
    'Kegiatan rekreasi bersama untuk menyegarkan pikiran dan keakraban.',
    'Olahraga & Rekreasi',
    'Desember 2024',
    'completed',
    'Bus',
    'text-cyan-600',
    'bg-cyan-100',
    4
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Sparing Olahraga',
    'Latihan bersama futsal, badminton, basket, dan e-sport.',
    'Olahraga',
    'Rutin Bulanan',
    'ongoing',
    'Trophy',
    'text-blue-600',
    'bg-blue-100',
    5
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Latihan Patrol & Tari',
    'Pelestarian kesenian khas Jember: musik patrol dan tari daerah.',
    'Kesenian',
    'Rutin Mingguan',
    'ongoing',
    'Music',
    'text-fuchsia-600',
    'bg-fuchsia-100',
    6
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'SAPA RAMAH',
    'Kegiatan sowan atau silaturahmi ke alumni-alumni IKPMJ.',
    'Humas',
    'Januari 2025',
    'upcoming',
    'MessageCircle',
    'text-purple-600',
    'bg-purple-100',
    7
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Sosialisasi Kampus',
    'Kunjungan ke sekolah-sekolah di Jember untuk pengenalan kampus.',
    'Humas',
    'Februari 2025',
    'upcoming',
    'School',
    'text-teal-600',
    'bg-teal-100',
    8
  ),
  (
    'b0e1a2b3-c4d5-6e7f-8901-2a3b4c5d6e7f',
    'Awarding Night',
    'Malam penghargaan dan perayaan ulang tahun IKPMJ.',
    'PSDM',
    'Juni 2025',
    'upcoming',
    'Award',
    'text-rose-600',
    'bg-rose-100',
    9
  );

-- =====================================================
-- SAMPLE ALUMNI
-- =====================================================
INSERT INTO alumni (nama, angkatan, universitas, jurusan, pekerjaan, perusahaan, location, email) VALUES
  ('Ahmad Fadillah', 2020, 'Universitas Gadjah Mada', 'Teknik Informatika', 'Software Engineer', 'Tokopedia', 'Jakarta', 'ahmad.fadillah@email.com'),
  ('Siti Nurhaliza', 2019, 'Universitas Negeri Yogyakarta', 'Pendidikan Bahasa Inggris', 'Guru', 'SMA Negeri 1 Jember', 'Jember', NULL),
  ('Budi Santoso', 2018, 'Universitas Islam Indonesia', 'Teknik Sipil', 'Project Manager', 'PT Waskita Karya', 'Surabaya', 'budi.s@email.com'),
  ('Dewi Lestari', 2021, 'Universitas Gadjah Mada', 'Kedokteran', 'Dokter Umum', 'RSUP Dr. Sardjito', 'Yogyakarta', NULL),
  ('Rizky Pratama', 2020, 'Institut Teknologi Bandung', 'Teknik Elektro', 'Hardware Engineer', 'Samsung Indonesia', 'Bandung', 'rizky.p@email.com'),
  ('Nurul Hidayah', 2019, 'Universitas Airlangga', 'Farmasi', 'Apoteker', 'Apotek Kimia Farma', 'Surabaya', NULL),
  ('Fajar Ramadhan', 2021, 'Universitas Brawijaya', 'Agribisnis', 'Entrepreneur', 'Own Business', 'Jember', 'fajar.r@email.com'),
  ('Putri Anggraini', 2020, 'Universitas Diponegoro', 'Akuntansi', 'Auditor', 'Deloitte Indonesia', 'Jakarta', NULL);

-- =====================================================
-- SAMPLE GALLERY ALBUMS
-- =====================================================
INSERT INTO gallery_albums (id, title, description, cover_url, event_date, category) VALUES
  (
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'Welcoming Party 2024',
    'Penyambutan mahasiswa baru asal Jember angkatan 2024',
    '/img/events-image-1.png',
    '2024-09-15',
    'Kegiatan'
  ),
  (
    'b2c3d4e5-f678-90ab-cdef-123456789012',
    'Pentas Seni Daerah',
    'Pertunjukan seni dan budaya khas Jember',
    '/img/activities-image-1.png',
    '2024-02-20',
    'Budaya'
  ),
  (
    'c3d4e5f6-7890-abcd-ef12-345678901234',
    'Turnamen Futsal Cup',
    'Kompetisi futsal antar anggota IKPMJ',
    '/img/campus-image-1.png',
    '2024-03-10',
    'Olahraga'
  ),
  (
    'd4e5f678-90ab-cdef-1234-567890123456',
    'Bakti Sosial Ramadhan',
    'Berbagi kebahagiaan di bulan suci Ramadhan',
    '/img/news-image-1.png',
    '2024-04-05',
    'Sosial'
  ),
  (
    'e5f67890-abcd-ef12-3456-789012345678',
    'Malam Keakraban 2024',
    'Mempererat tali persaudaraan antar anggota',
    '/img/events-image-2.png',
    '2024-10-20',
    'Kegiatan'
  );

-- =====================================================
-- SAMPLE GALLERY PHOTOS
-- =====================================================
INSERT INTO gallery_photos (album_id, url, caption, "order") VALUES
  -- Welcoming Party photos
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '/img/events-image-1.png', 'Pembukaan acara Welcoming Party', 1),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '/img/events-image-2.png', 'Sesi perkenalan mahasiswa baru', 2),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '/img/activities-image-1.png', 'Games dan ice breaking', 3),
  -- Pentas Seni photos
  ('b2c3d4e5-f678-90ab-cdef-123456789012', '/img/activities-image-1.png', 'Tari tradisional Jember', 1),
  ('b2c3d4e5-f678-90ab-cdef-123456789012', '/img/activities-image-2.png', 'Penampilan musik patrol', 2),
  -- Futsal photos
  ('c3d4e5f6-7890-abcd-ef12-345678901234', '/img/campus-image-1.png', 'Final pertandingan futsal', 1),
  ('c3d4e5f6-7890-abcd-ef12-345678901234', '/img/campus-image-2.png', 'Penyerahan piala juara', 2),
  -- Bakti Sosial photos
  ('d4e5f678-90ab-cdef-1234-567890123456', '/img/news-image-1.png', 'Pembagian takjil', 1),
  ('d4e5f678-90ab-cdef-1234-567890123456', '/img/news-image-2.png', 'Kunjungan ke panti asuhan', 2),
  -- Malam Keakraban photos
  ('e5f67890-abcd-ef12-3456-789012345678', '/img/events-image-2.png', 'Acara api unggun', 1);
