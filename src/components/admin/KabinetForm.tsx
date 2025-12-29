'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Save, X, Loader2, Plus, Trash2 } from 'lucide-react';
import type { Kabinet } from '@/lib/supabase/types';

interface KabinetFormProps {
  initialData?: Kabinet;
  mode: 'create' | 'edit';
}

export default function KabinetForm({ initialData, mode }: KabinetFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    tagline: initialData?.tagline || '',
    year_start: initialData?.year_start || new Date().getFullYear(),
    year_end: initialData?.year_end || new Date().getFullYear() + 1,
    logo_url: initialData?.logo_url || '',
    is_active: initialData?.is_active ?? false,
    visi: initialData?.visi || '',
    misi: initialData?.misi || [''],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Filter out empty misi items
      const cleanedMisi = formData.misi.filter(m => m.trim() !== '');

      const dataToSave = {
        ...formData,
        misi: cleanedMisi.length > 0 ? cleanedMisi : null,
        tagline: formData.tagline || null,
        logo_url: formData.logo_url || null,
        visi: formData.visi || null,
      };

      if (mode === 'create') {
        const { error } = await supabase.from('kabinet').insert([dataToSave]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('kabinet')
          .update(dataToSave)
          .eq('id', initialData!.id);
        if (error) throw error;
      }

      router.push('/admin/kabinet');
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

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      is_active: e.target.checked,
    }));
  };

  const handleMisiChange = (index: number, value: string) => {
    const newMisi = [...formData.misi];
    newMisi[index] = value;
    setFormData(prev => ({ ...prev, misi: newMisi }));
  };

  const addMisi = () => {
    setFormData(prev => ({ ...prev, misi: [...prev.misi, ''] }));
  };

  const removeMisi = (index: number) => {
    setFormData(prev => ({
      ...prev,
      misi: prev.misi.filter((_, i) => i !== index),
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
            Kabinet Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Kabinet Sinergi"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tagline
          </label>
          <input
            type="text"
            name="tagline"
            value={formData.tagline}
            onChange={handleChange}
            placeholder="e.g., Bersama Membangun Harmoni"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year Start *
          </label>
          <input
            type="number"
            name="year_start"
            value={formData.year_start}
            onChange={handleChange}
            required
            min={2000}
            max={2050}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year End *
          </label>
          <input
            type="number"
            name="year_end"
            value={formData.year_end}
            onChange={handleChange}
            required
            min={2000}
            max={2050}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Logo URL
          </label>
          <input
            type="url"
            name="logo_url"
            value={formData.logo_url}
            onChange={handleChange}
            placeholder="https://example.com/logo.png"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_active}
              onChange={handleCheckboxChange}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500/20"
            />
            <span className="text-sm font-medium text-gray-700">
              Active Kabinet
            </span>
          </label>
          <p className="text-xs text-gray-500 mt-1 ml-7">
            Mark this kabinet as the currently active one
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visi
          </label>
          <textarea
            name="visi"
            value={formData.visi}
            onChange={handleChange}
            rows={3}
            placeholder="Enter the vision statement..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
          />
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Misi
            </label>
            <button
              type="button"
              onClick={addMisi}
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              <Plus size={16} />
              Add Misi
            </button>
          </div>
          <div className="space-y-3">
            {formData.misi.map((misi, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={misi}
                  onChange={(e) => handleMisiChange(index, e.target.value)}
                  placeholder={`Misi ${index + 1}`}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
                />
                {formData.misi.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMisi(index)}
                    className="p-3 rounded-xl border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push('/admin/kabinet')}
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
          {mode === 'create' ? 'Create Kabinet' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
