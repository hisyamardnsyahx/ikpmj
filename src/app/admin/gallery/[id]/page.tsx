import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import AlbumForm from '@/components/admin/AlbumForm';
import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';

export default async function EditAlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: album } = await supabase
    .from('gallery_albums')
    .select('*')
    .eq('id', id)
    .single();

  if (!album) {
    notFound();
  }

  // Get photo count
  const { count } = await supabase
    .from('gallery_photos')
    .select('*', { count: 'exact', head: true })
    .eq('album_id', id);

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/gallery"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Gallery
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Album</h1>
        <p className="text-gray-500 mt-1">{album.title}</p>
      </div>

      {/* Quick Link to Photos */}
      <div className="mb-6">
        <Link
          href={`/admin/gallery/${id}/photos`}
          className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group inline-flex items-center gap-3"
        >
          <div className="p-2 rounded-lg bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
            <ImageIcon size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Manage Photos</h3>
            <p className="text-sm text-gray-500">{count || 0} photos in this album</p>
          </div>
        </Link>
      </div>

      <AlbumForm mode="edit" initialData={album} />
    </div>
  );
}
