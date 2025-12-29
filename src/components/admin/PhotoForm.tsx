'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2 } from 'lucide-react';
import type { GalleryPhoto } from '@/lib/supabase/types';

interface PhotoFormProps {
  albumId: string;
  initialData?: GalleryPhoto;
  mode: 'create' | 'edit';
  onSuccess?: () => void;
}

export default function PhotoForm({ albumId, initialData, mode, onSuccess }: PhotoFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    url: initialData?.url || '',
    caption: initialData?.caption || '',
    order: initialData?.order || 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const dataToSubmit = {
        album_id: albumId,
        url: formData.url,
        caption: formData.caption || null,
        order: formData.order,
      };

      if (mode === 'create') {
        const { error } = await supabase.from('gallery_photos').insert([dataToSubmit]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('gallery_photos')
          .update({
            url: formData.url,
            caption: formData.caption || null,
            order: formData.order,
          })
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      if (onSuccess) {
        onSuccess();
      } else {
        router.push(`/admin/gallery/${albumId}/photos`);
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'order' ? parseInt(value) || 0 : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image URL *
          </label>
          <input
            type="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            required
            placeholder="https://example.com/photo.jpg"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
          <p className="text-sm text-gray-500 mt-2">
            Note: Image upload will be available in a future update. For now, use an external URL.
          </p>
          {formData.url && (
            <div className="mt-4">
              <img
                src={formData.url}
                alt="Preview"
                className="w-full max-w-md h-64 object-cover rounded-xl border border-gray-200"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Caption
          </label>
          <textarea
            name="caption"
            value={formData.caption}
            onChange={handleChange}
            rows={3}
            placeholder="Photo description or caption..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Order
          </label>
          <input
            type="number"
            name="order"
            value={formData.order}
            onChange={handleChange}
            min={0}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
          <p className="text-sm text-gray-500 mt-2">
            Lower numbers appear first. You can also reorder photos using the drag handle in the photos grid.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push(`/admin/gallery/${albumId}/photos`)}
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
          {mode === 'create' ? 'Add Photo' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
