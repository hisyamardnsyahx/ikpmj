import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import AlbumTable from './AlbumTable';

export default async function AdminGalleryPage() {
  const supabase = await createClient();

  // Get albums with photo count
  const { data: albums } = await supabase
    .from('gallery_albums')
    .select('*, gallery_photos(count)')
    .order('created_at', { ascending: false });

  // Transform data to include photo count
  const albumsWithCount = albums?.map(album => ({
    ...album,
    photo_count: album.gallery_photos?.[0]?.count || 0
  })) || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery Albums</h1>
          <p className="text-gray-500 mt-1">Manage photo albums and galleries</p>
        </div>
        <Link
          href="/admin/gallery/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Album
        </Link>
      </div>

      <AlbumTable initialData={albumsWithCount} />
    </div>
  );
}
