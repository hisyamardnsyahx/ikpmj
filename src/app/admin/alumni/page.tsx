import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import AlumniTable from './AlumniTable';

export default async function AdminAlumniPage() {
  const supabase = await createClient();
  const { data: alumni } = await supabase
    .from('alumni')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alumni</h1>
          <p className="text-gray-500 mt-1">Manage alumni directory</p>
        </div>
        <Link
          href="/admin/alumni/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Alumni
        </Link>
      </div>

      <AlumniTable initialData={alumni || []} />
    </div>
  );
}
