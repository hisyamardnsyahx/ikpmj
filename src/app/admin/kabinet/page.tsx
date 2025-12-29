import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import KabinetTable from './KabinetTable';

export default async function AdminKabinetPage() {
  const supabase = await createClient();
  const { data: kabinets } = await supabase
    .from('kabinet')
    .select('*')
    .order('year_start', { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kabinet</h1>
          <p className="text-gray-500 mt-1">Manage cabinet data and members</p>
        </div>
        <Link
          href="/admin/kabinet/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Kabinet
        </Link>
      </div>

      <KabinetTable initialData={kabinets || []} />
    </div>
  );
}
