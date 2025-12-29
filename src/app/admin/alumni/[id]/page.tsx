import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import AlumniForm from '@/components/admin/AlumniForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditAlumniPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: alumni } = await supabase
    .from('alumni')
    .select('*')
    .eq('id', id)
    .single();

  if (!alumni) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/alumni"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Alumni
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Alumni</h1>
        <p className="text-gray-500 mt-1">{alumni.nama}</p>
      </div>

      <AlumniForm mode="edit" initialData={alumni} />
    </div>
  );
}
