'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Pencil, Trash2, Search, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import type { Division } from '@/lib/supabase/types';

interface DivisionTableProps {
  kabinetId: string;
  initialData: Division[];
}

export default function DivisionTable({ kabinetId, initialData }: DivisionTableProps) {
  const [divisions, setDivisions] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const supabase = createClient();

  const filteredDivisions = divisions.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.description?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this division?')) return;

    setDeleting(id);
    const { error } = await supabase.from('divisions').delete().eq('id', id);

    if (!error) {
      setDivisions(divisions.filter(d => d.id !== id));
    }
    setDeleting(null);
  };

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const currentIndex = divisions.findIndex(d => d.id === id);
    if (currentIndex === -1) return;
    if (direction === 'up' && currentIndex === 0) return;
    if (direction === 'down' && currentIndex === divisions.length - 1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const newDivisions = [...divisions];
    [newDivisions[currentIndex], newDivisions[newIndex]] = [newDivisions[newIndex], newDivisions[currentIndex]];

    // Update order in database
    const updates = newDivisions.map((d, idx) =>
      supabase.from('divisions').update({ order: idx }).eq('id', d.id)
    );

    await Promise.all(updates);

    // Update local state with new order values
    setDivisions(newDivisions.map((d, idx) => ({ ...d, order: idx })));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or description..."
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
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Order</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Name</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Description</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Icon</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Colors</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredDivisions.map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-600 font-medium">{item.order + 1}</span>
                    <div className="flex flex-col">
                      <button
                        onClick={() => handleReorder(item.id, 'up')}
                        disabled={index === 0}
                        className="text-gray-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-gray-400"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        onClick={() => handleReorder(item.id, 'down')}
                        disabled={index === filteredDivisions.length - 1}
                        className="text-gray-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-gray-400"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{item.name}</span>
                </td>
                <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">
                  {item.description || '-'}
                </td>
                <td className="px-6 py-4">
                  {item.icon ? (
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-gray-700 text-xs font-mono">
                      {item.icon}
                    </span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {item.accent_color && (
                      <div
                        className="w-6 h-6 rounded border border-gray-200"
                        style={{ backgroundColor: item.accent_color }}
                        title={item.accent_color}
                      />
                    )}
                    {item.bg_color && (
                      <div
                        className="w-6 h-6 rounded border border-gray-200"
                        style={{ backgroundColor: item.bg_color }}
                        title={item.bg_color}
                      />
                    )}
                    {!item.accent_color && !item.bg_color && (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/kabinet/${kabinetId}/divisions/${item.id}`}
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

      {filteredDivisions.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No divisions found
        </div>
      )}
    </div>
  );
}
