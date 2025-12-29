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
