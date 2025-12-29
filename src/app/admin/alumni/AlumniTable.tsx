'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Pencil, Trash2, Search } from 'lucide-react';
import Link from 'next/link';
import type { Alumni } from '@/lib/supabase/types';

export default function AlumniTable({ initialData }: { initialData: Alumni[] }) {
  const [alumni, setAlumni] = useState(initialData);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const supabase = createClient();

  const filteredAlumni = alumni.filter(item =>
    item.nama.toLowerCase().includes(search.toLowerCase()) ||
    item.universitas.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this alumni?')) return;

    setDeleting(id);
    const { error } = await supabase.from('alumni').delete().eq('id', id);

    if (!error) {
      setAlumni(alumni.filter(a => a.id !== id));
    }
    setDeleting(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or university..."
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
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Angkatan</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">University</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Major</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredAlumni.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{item.nama}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
                    {item.angkatan}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{item.universitas}</td>
                <td className="px-6 py-4 text-gray-600">{item.jurusan}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/alumni/${item.id}`}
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

      {filteredAlumni.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          No alumni found
        </div>
      )}
    </div>
  );
}
