'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Pencil, Trash2, Search, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import type { Program } from '@/lib/supabase/types';

interface ProgramTableProps {
  kabinetId: string;
  initialData: Program[];
}

export default function ProgramTable({ kabinetId, initialData }: ProgramTableProps) {
  const [programs, setPrograms] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const supabase = createClient();

  const filteredPrograms = programs.filter(item =>
    item.nama.toLowerCase().includes(search.toLowerCase()) ||
    item.deskripsi?.toLowerCase().includes(search.toLowerCase()) ||
    item.kategori?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this program?')) return;

    setDeleting(id);
    const { error } = await supabase.from('programs').delete().eq('id', id);

    if (!error) {
      setPrograms(programs.filter(p => p.id !== id));
    }
    setDeleting(null);
  };

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const currentIndex = programs.findIndex(p => p.id === id);
    if (currentIndex === -1) return;
    if (direction === 'up' && currentIndex === 0) return;
    if (direction === 'down' && currentIndex === programs.length - 1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const newPrograms = [...programs];
    [newPrograms[currentIndex], newPrograms[newIndex]] = [newPrograms[newIndex], newPrograms[currentIndex]];

    // Update order in database
    const updates = newPrograms.map((p, idx) =>
      supabase.from('programs').update({ order: idx }).eq('id', p.id)
    );

    await Promise.all(updates);

    // Update local state with new order values
    setPrograms(newPrograms.map((p, idx) => ({ ...p, order: idx })));
  };

  const getStatusBadge = (status: Program['status']) => {
    const badges = {
      completed: 'bg-green-100 text-green-700',
      ongoing: 'bg-blue-100 text-blue-700',
      upcoming: 'bg-amber-100 text-amber-700',
    };
    return badges[status] || badges.upcoming;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, description, or category..."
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
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Category</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Month</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredPrograms.map((item, index) => (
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
                        disabled={index === filteredPrograms.length - 1}
                        className="text-gray-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-gray-400"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{item.nama}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {item.kategori || '-'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {item.bulan || '-'}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/kabinet/${kabinetId}/programs/${item.id}`}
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

      {filteredPrograms.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No programs found
        </div>
      )}
    </div>
  );
}
