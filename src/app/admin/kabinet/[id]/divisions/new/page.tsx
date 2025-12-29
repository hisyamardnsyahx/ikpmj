import DivisionForm from '@/components/admin/DivisionForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export default async function NewDivisionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: kabinet } = await supabase
    .from('kabinet')
    .select('name')
    .eq('id', id)
    .single();

  if (!kabinet) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href={`/admin/kabinet/${id}/divisions`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Divisions
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Add New Division</h1>
        <p className="text-gray-500 mt-1">{kabinet.name}</p>
      </div>

      <DivisionForm kabinetId={id} mode="create" />
    </div>
  );
}
