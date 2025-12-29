import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import DivisionForm from '@/components/admin/DivisionForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditDivisionPage({
  params
}: {
  params: Promise<{ id: string; divisionId: string }>
}) {
  const { id, divisionId } = await params;
  const supabase = await createClient();

  const { data: division } = await supabase
    .from('divisions')
    .select('*')
    .eq('id', divisionId)
    .single();

  if (!division) {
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
        <h1 className="text-2xl font-bold text-gray-900">Edit Division</h1>
        <p className="text-gray-500 mt-1">{division.name}</p>
      </div>

      <DivisionForm kabinetId={id} mode="edit" initialData={division} />
    </div>
  );
}
