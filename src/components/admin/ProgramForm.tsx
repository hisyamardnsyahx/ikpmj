'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2 } from 'lucide-react';
import type { Program } from '@/lib/supabase/types';

interface ProgramFormProps {
  kabinetId: string;
  initialData?: Program;
  mode: 'create' | 'edit';
}

export default function ProgramForm({ kabinetId, initialData, mode }: ProgramFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    nama: initialData?.nama || '',
    deskripsi: initialData?.deskripsi || '',
    kategori: initialData?.kategori || '',
    bulan: initialData?.bulan || '',
    status: initialData?.status || 'upcoming' as Program['status'],
    icon: initialData?.icon || '',
    color: initialData?.color || '#3B82F6',
    bg_color: initialData?.bg_color || '#EFF6FF',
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
        deskripsi: formData.deskripsi || null,
        kategori: formData.kategori || null,
        bulan: formData.bulan || null,
        icon: formData.icon || null,
        color: formData.color || null,
        bg_color: formData.bg_color || null,
      };

      if (mode === 'create') {
        // Get the max order for new program
        const { data: maxOrder } = await supabase
          .from('programs')
          .select('order')
          .eq('kabinet_id', kabinetId)
          .order('order', { ascending: false })
          .limit(1)
          .single();

        const newOrder = maxOrder ? maxOrder.order + 1 : 0;
        const { error } = await supabase.from('programs').insert([{ ...dataToSave, order: newOrder }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('programs')
          .update(dataToSave)
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      router.push(`/admin/kabinet/${kabinetId}/programs`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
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
            Program Name *
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            placeholder="e.g., Webinar Series, Training"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <input
            type="text"
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            placeholder="e.g., Workshop, Event"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Month
          </label>
          <input
            type="text"
            name="bulan"
            value={formData.bulan}
            onChange={handleChange}
            placeholder="e.g., Januari, Februari"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          >
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="deskripsi"
            value={formData.deskripsi}
            onChange={handleChange}
            rows={3}
            placeholder="Brief description of this program..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Icon
          </label>
          <input
            type="text"
            name="icon"
            value={formData.icon}
            onChange={handleChange}
            placeholder="lucide icon name (e.g., Calendar, Users)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            Icon name from lucide-react library
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Text Color
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
              className="w-16 h-12 rounded-lg border border-gray-200 cursor-pointer"
            />
            <input
              type="text"
              value={formData.color}
              onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
              placeholder="#3B82F6"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono text-sm"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Background Color
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="color"
              name="bg_color"
              value={formData.bg_color}
              onChange={handleChange}
              className="w-16 h-12 rounded-lg border border-gray-200 cursor-pointer"
            />
            <input
              type="text"
              value={formData.bg_color}
              onChange={(e) => setFormData(prev => ({ ...prev, bg_color: e.target.value }))}
              placeholder="#EFF6FF"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono text-sm"
            />
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="mt-6 p-6 rounded-xl border-2 border-dashed border-gray-200">
        <p className="text-sm font-medium text-gray-700 mb-3">Preview</p>
        <div
          className="inline-flex items-center gap-3 px-6 py-4 rounded-xl"
          style={{
            backgroundColor: formData.bg_color,
            color: formData.color,
          }}
        >
          {formData.icon && (
            <span className="text-sm font-mono">[{formData.icon}]</span>
          )}
          <div>
            <div className="font-semibold">{formData.nama || 'Program Name'}</div>
            {formData.kategori && (
              <div className="text-sm opacity-80">{formData.kategori}</div>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push(`/admin/kabinet/${kabinetId}/programs`)}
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
          {mode === 'create' ? 'Create Program' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
