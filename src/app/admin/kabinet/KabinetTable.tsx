'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Pencil, Trash2, Search, Users, Power, PowerOff } from 'lucide-react';
import Link from 'next/link';
import type { Kabinet } from '@/lib/supabase/types';

export default function KabinetTable({ initialData }: { initialData: Kabinet[] }) {
  const [kabinets, setKabinets] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);
  const supabase = createClient();

  const filteredKabinets = kabinets.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.tagline?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this kabinet? This will also delete all associated pengurus, divisions, and programs.')) return;

    setDeleting(id);
    const { error } = await supabase.from('kabinet').delete().eq('id', id);

    if (!error) {
      setKabinets(kabinets.filter(k => k.id !== id));
    }
    setDeleting(null);
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    setToggling(id);
    const { data, error } = await supabase
      .from('kabinet')
      .update({ is_active: !currentStatus })
      .eq('id', id)
      .select()
      .single();

    if (!error && data) {
      setKabinets(kabinets.map(k => k.id === id ? data : k));
    }
    setToggling(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or tagline..."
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
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Name</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Tagline</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Period</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredKabinets.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{item.name}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {item.tagline || '-'}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold">
                    {item.year_start}/{item.year_end}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleToggleActive(item.id, item.is_active)}
                    disabled={toggling === item.id}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                      item.is_active
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    } disabled:opacity-50`}
                  >
                    {item.is_active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/kabinet/${item.id}/pengurus`}
                      className="p-2 rounded-lg hover:bg-purple-50 text-gray-500 hover:text-purple-600 transition-colors"
                      title="Manage Pengurus"
                    >
                      <Users size={18} />
                    </Link>
                    <Link
                      href={`/admin/kabinet/${item.id}`}
                      className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Pencil size={18} />
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting === item.id}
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

      {filteredKabinets.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No kabinet found
        </div>
      )}
    </div>
  );
}
