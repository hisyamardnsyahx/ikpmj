import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import PhotosGrid from './PhotosGrid';

export default async function AlbumPhotosPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  // Get album info
  const { data: album } = await supabase
    .from('gallery_albums')
    .select('*')
    .eq('id', id)
    .single();

  if (!album) {
    notFound();
  }

  // Get all photos in this album
  const { data: photos } = await supabase
    .from('gallery_photos')
    .select('*')
    .eq('album_id', id)
    .order('order', { ascending: true });

  return (
    <div>
      <div className="mb-8">
        <Link
          href={`/admin/gallery/${id}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Album
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Photos</h1>
            <p className="text-gray-500 mt-1">{album.title}</p>
          </div>
        </div>
      </div>

      <PhotosGrid albumId={id} initialPhotos={photos || []} />
    </div>
  );
}
