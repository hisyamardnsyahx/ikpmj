'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Pencil, Trash2, Search, Image as ImageIcon, Calendar } from 'lucide-react';
import Link from 'next/link';
import type { GalleryAlbum } from '@/lib/supabase/types';

interface AlbumWithCount extends GalleryAlbum {
  photo_count: number;
}

export default function AlbumTable({ initialData }: { initialData: AlbumWithCount[] }) {
  const [albums, setAlbums] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const supabase = createClient();

  const filteredAlbums = albums.filter(album =>
    album.title.toLowerCase().includes(search.toLowerCase()) ||
    album.category?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this album? All photos in this album will also be deleted.')) return;

    setDeleting(id);

    // First delete all photos in the album
    await supabase.from('gallery_photos').delete().eq('album_id', id);

    // Then delete the album
    const { error } = await supabase.from('gallery_albums').delete().eq('id', id);

    if (!error) {
      setAlbums(albums.filter(a => a.id !== id));
    }
    setDeleting(null);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title or category..."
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
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Album</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Category</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Event Date</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Photos</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredAlbums.map((album) => (
              <tr key={album.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {album.cover_url ? (
                      <img
                        src={album.cover_url}
                        alt={album.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                        <ImageIcon size={20} className="text-gray-400" />
                      </div>
                    )}
                    <div>
                      <span className="font-medium text-gray-900 block">{album.title}</span>
                      {album.description && (
                        <span className="text-sm text-gray-500 line-clamp-1">{album.description}</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {album.category ? (
                    <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                      {album.category}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-sm">{formatDate(album.event_date)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <ImageIcon size={16} className="text-gray-400" />
                    <span className="text-sm font-medium">{album.photo_count}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/gallery/${album.id}`}
                      className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Pencil size={18} />
                    </Link>
                    <button
                      onClick={() => handleDelete(album.id)}
                      disabled={deleting === album.id}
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

      {filteredAlbums.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No albums found
        </div>
      )}
    </div>
  );
}
