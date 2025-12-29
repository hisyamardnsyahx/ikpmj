import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import DivisionTable from './DivisionTable';

export default async function KabinetDivisionsPage({ params }: { params: Promise<{ id: string }> }) {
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

  const { data: divisions } = await supabase
    .from('divisions')
    .select('*')
    .eq('kabinet_id', id)
    .order('order', { ascending: true });

  return (
    <div>
      <div className="mb-8">
        <Link
          href={`/admin/kabinet/${id}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Kabinet
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Divisions Management</h1>
            <p className="text-gray-500 mt-1">{kabinet.name} - {kabinet.year_start}/{kabinet.year_end}</p>
          </div>
          <Link
            href={`/admin/kabinet/${id}/divisions/new`}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Division
          </Link>
        </div>
      </div>

      <DivisionTable kabinetId={id} initialData={divisions || []} />
    </div>
  );
}
