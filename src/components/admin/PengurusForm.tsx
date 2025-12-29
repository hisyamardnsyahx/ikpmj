'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2 } from 'lucide-react';
import type { Pengurus } from '@/lib/supabase/types';
import ImageUpload from './ImageUpload';

interface PengurusFormProps {
  kabinetId: string;
  initialData?: Pengurus;
  mode: 'create' | 'edit';
}

export default function PengurusForm({ kabinetId, initialData, mode }: PengurusFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    nama: initialData?.nama || '',
    jabatan: initialData?.jabatan || '',
    division: initialData?.division || '',
    foto_url: initialData?.foto_url || '',
    quote: initialData?.quote || '',
    email: initialData?.email || '',
    instagram: initialData?.instagram || '',
    linkedin: initialData?.linkedin || '',
    order: initialData?.order ?? 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const dataToSave = {
        ...formData,
        kabinet_id: kabinetId,
        division: formData.division || null,
        foto_url: formData.foto_url || null,
        quote: formData.quote || null,
        email: formData.email || null,
        instagram: formData.instagram || null,
        linkedin: formData.linkedin || null,
      };

      if (mode === 'create') {
        // Get the max order for new pengurus
        const { data: maxOrder } = await supabase
          .from('pengurus')
          .select('order')
          .eq('kabinet_id', kabinetId)
          .order('order', { ascending: false })
          .limit(1)
          .single();

        const newOrder = maxOrder ? maxOrder.order + 1 : 0;
        const { error } = await supabase.from('pengurus').insert([{ ...dataToSave, order: newOrder }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('pengurus')
          .update(dataToSave)
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      router.push(`/admin/kabinet/${kabinetId}/pengurus`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nama Lengkap *
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jabatan *
          </label>
          <input
            type="text"
            name="jabatan"
            value={formData.jabatan}
            onChange={handleChange}
            required
            placeholder="e.g., Ketua Umum, Sekretaris"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Division
          </label>
          <input
            type="text"
            name="division"
            value={formData.division}
            onChange={handleChange}
            placeholder="e.g., Humas, Keuangan"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Foto Profil
          </label>
          <ImageUpload
            value={formData.foto_url}
            onChange={(url) => setFormData(prev => ({ ...prev, foto_url: url || '' }))}
            folder="pengurus"
            bucket="images"
            maxSize={5 * 1024 * 1024}
            accept="image/*"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quote
          </label>
          <textarea
            name="quote"
            value={formData.quote}
            onChange={handleChange}
            rows={2}
            placeholder="Personal quote or motto..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Instagram
          </label>
          <input
            type="text"
            name="instagram"
            value={formData.instagram}
            onChange={handleChange}
            placeholder="@username"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
            placeholder="https://linkedin.com/in/username"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push(`/admin/kabinet/${kabinetId}/pengurus`)}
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
          {mode === 'create' ? 'Create Pengurus' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
