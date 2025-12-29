'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Plus, Trash2, GripVertical, X, Save, Loader2, ArrowUp, ArrowDown } from 'lucide-react';
import type { GalleryPhoto } from '@/lib/supabase/types';

interface PhotosGridProps {
  albumId: string;
  initialPhotos: GalleryPhoto[];
}

export default function PhotosGrid({ albumId, initialPhotos }: PhotosGridProps) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const [newPhoto, setNewPhoto] = useState({
    url: '',
    caption: '',
  });

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Get max order
      const maxOrder = photos.length > 0 ? Math.max(...photos.map(p => p.order)) : 0;

      const { data, error } = await supabase
        .from('gallery_photos')
        .insert([{
          album_id: albumId,
          url: newPhoto.url,
          caption: newPhoto.caption || null,
          order: maxOrder + 1,
        }])
        .select()
        .single();

      if (error) throw error;

      setPhotos([...photos, data]);
      setNewPhoto({ url: '', caption: '' });
      setShowAddForm(false);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to add photo');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    setDeleting(id);
    const { error } = await supabase.from('gallery_photos').delete().eq('id', id);

    if (!error) {
      setPhotos(photos.filter(p => p.id !== id));
    }
    setDeleting(null);
  };

  const movePhoto = async (index: number, direction: 'up' | 'down') => {
    const newPhotos = [...photos];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newPhotos.length) return;

    // Swap
    [newPhotos[index], newPhotos[targetIndex]] = [newPhotos[targetIndex], newPhotos[index]];

    // Update order values
    newPhotos.forEach((photo, idx) => {
      photo.order = idx;
    });

    setPhotos(newPhotos);

    // Update in database
    await Promise.all([
      supabase.from('gallery_photos').update({ order: targetIndex }).eq('id', newPhotos[targetIndex].id),
      supabase.from('gallery_photos').update({ order: index }).eq('id', newPhotos[index].id),
    ]);
  };

  return (
    <div>
      {/* Add Photo Button */}
      {!showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="mb-6 flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Photo
        </button>
      )}

      {/* Add Photo Form */}
      {showAddForm && (
        <form onSubmit={handleAddPhoto} className="mb-6 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Add New Photo</h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL *
              </label>
              <input
                type="url"
                value={newPhoto.url}
                onChange={(e) => setNewPhoto({ ...newPhoto, url: e.target.value })}
                required
                placeholder="https://example.com/photo.jpg"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                Note: Image upload will be available in a future update. For now, use an external URL.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Caption (optional)
              </label>
              <input
                type="text"
                value={newPhoto.caption}
                onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                placeholder="Photo description..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>

            {newPhoto.url && (
              <div>
                <img
                  src={newPhoto.url}
                  alt="Preview"
                  className="w-full max-w-md h-48 object-cover rounded-xl border border-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-4 mt-6 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
            >
              <X size={20} />
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
              Add Photo
            </button>
          </div>
        </form>
      )}

      {/* Photos Grid */}
      {photos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <div key={photo.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden group">
              <div className="relative aspect-square">
                <img
                  src={photo.url}
                  alt={photo.caption || 'Photo'}
                  className="w-full h-full object-cover"
                />

                {/* Overlay with actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => movePhoto(index, 'up')}
                    disabled={index === 0}
                    className="p-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Move up"
                  >
                    <ArrowUp size={18} />
                  </button>
                  <button
                    onClick={() => movePhoto(index, 'down')}
                    disabled={index === photos.length - 1}
                    className="p-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Move down"
                  >
                    <ArrowDown size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(photo.id)}
                    disabled={deleting === photo.id}
                    className="p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Order indicator */}
                <div className="absolute top-2 left-2 px-2 py-1 rounded-lg bg-black/70 text-white text-xs font-medium">
                  #{index + 1}
                </div>
              </div>

              {photo.caption && (
                <div className="p-3">
                  <p className="text-sm text-gray-600 line-clamp-2">{photo.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No photos in this album yet. Click &quot;Add Photo&quot; to get started.</p>
        </div>
      )}
    </div>
  );
}
