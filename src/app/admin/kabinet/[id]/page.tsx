import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import KabinetForm from '@/components/admin/KabinetForm';
import Link from 'next/link';
import { ArrowLeft, Users, Layout, Calendar } from 'lucide-react';

export default async function EditKabinetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: kabinet } = await supabase
    .from('kabinet')
    .select('*')
    .eq('id', id)
    .single();

  if (!kabinet) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/kabinet"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Kabinet
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Kabinet</h1>
        <p className="text-gray-500 mt-1">{kabinet.name}</p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Link
          href={`/admin/kabinet/${id}/pengurus`}
          className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Users size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Pengurus</h3>
              <p className="text-sm text-gray-500">Manage members</p>
            </div>
          </div>
        </Link>

        <Link
          href={`/admin/kabinet/${id}/divisions`}
          className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Layout size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Divisions</h3>
              <p className="text-sm text-gray-500">Manage divisions</p>
            </div>
          </div>
        </Link>

        <Link
          href={`/admin/kabinet/${id}/programs`}
          className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Programs</h3>
              <p className="text-sm text-gray-500">Manage programs</p>
            </div>
          </div>
        </Link>
      </div>

      <KabinetForm mode="edit" initialData={kabinet} />
    </div>
  );
}
