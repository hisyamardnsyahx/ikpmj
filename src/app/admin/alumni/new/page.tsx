import AlumniForm from '@/components/admin/AlumniForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewAlumniPage() {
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
        <h1 className="text-2xl font-bold text-gray-900">Add New Alumni</h1>
      </div>

      <AlumniForm mode="create" />
    </div>
  );
}
