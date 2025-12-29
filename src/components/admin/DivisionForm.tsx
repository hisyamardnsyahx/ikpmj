'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2 } from 'lucide-react';
import type { Division } from '@/lib/supabase/types';

interface DivisionFormProps {
  kabinetId: string;
  initialData?: Division;
  mode: 'create' | 'edit';
}

export default function DivisionForm({ kabinetId, initialData, mode }: DivisionFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    icon: initialData?.icon || '',
    accent_color: initialData?.accent_color || '#3B82F6',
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
        description: formData.description || null,
        icon: formData.icon || null,
        accent_color: formData.accent_color || null,
        bg_color: formData.bg_color || null,
      };

      if (mode === 'create') {
        // Get the max order for new division
        const { data: maxOrder } = await supabase
          .from('divisions')
          .select('order')
          .eq('kabinet_id', kabinetId)
          .order('order', { ascending: false })
          .limit(1)
          .single();

        const newOrder = maxOrder ? maxOrder.order + 1 : 0;
        const { error } = await supabase.from('divisions').insert([{ ...dataToSave, order: newOrder }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('divisions')
          .update(dataToSave)
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      router.push(`/admin/kabinet/${kabinetId}/divisions`);
      router.refresh();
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
            Division Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Humas, Keuangan"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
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
            placeholder="lucide icon name (e.g., Users, Megaphone)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            Icon name from lucide-react library
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            placeholder="Brief description of this division..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Accent Color
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="color"
              name="accent_color"
              value={formData.accent_color}
              onChange={handleChange}
              className="w-16 h-12 rounded-lg border border-gray-200 cursor-pointer"
            />
            <input
              type="text"
              value={formData.accent_color}
              onChange={(e) => setFormData(prev => ({ ...prev, accent_color: e.target.value }))}
              placeholder="#3B82F6"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono text-sm"
            />
          </div>
        </div>

        <div>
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
            color: formData.accent_color,
          }}
        >
          {formData.icon && (
            <span className="text-sm font-mono">[{formData.icon}]</span>
          )}
          <span className="font-semibold">{formData.name || 'Division Name'}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push(`/admin/kabinet/${kabinetId}/divisions`)}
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
          {mode === 'create' ? 'Create Division' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
