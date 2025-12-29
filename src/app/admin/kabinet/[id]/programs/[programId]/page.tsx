import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import ProgramForm from '@/components/admin/ProgramForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditProgramPage({
  params
}: {
  params: Promise<{ id: string; programId: string }>
}) {
  const { id, programId } = await params;
  const supabase = await createClient();

  const { data: program } = await supabase
    .from('programs')
    .select('*')
    .eq('id', programId)
    .single();

  if (!program) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href={`/admin/kabinet/${id}/programs`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Programs
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Program</h1>
        <p className="text-gray-500 mt-1">{program.nama}</p>
      </div>

      <ProgramForm kabinetId={id} mode="edit" initialData={program} />
    </div>
  );
}
