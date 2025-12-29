import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import PengurusForm from '@/components/admin/PengurusForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditPengurusPage({
  params
}: {
  params: Promise<{ id: string; pengurusId: string }>
}) {
  const { id, pengurusId } = await params;
  const supabase = await createClient();

  const { data: pengurus } = await supabase
    .from('pengurus')
    .select('*')
    .eq('id', pengurusId)
    .single();

  if (!pengurus) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href={`/admin/kabinet/${id}/pengurus`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Pengurus
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Pengurus</h1>
        <p className="text-gray-500 mt-1">{pengurus.nama}</p>
      </div>

      <PengurusForm kabinetId={id} mode="edit" initialData={pengurus} />
    </div>
  );
}
