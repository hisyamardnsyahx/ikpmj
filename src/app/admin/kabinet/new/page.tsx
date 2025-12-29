import KabinetForm from '@/components/admin/KabinetForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewKabinetPage() {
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
        <h1 className="text-2xl font-bold text-gray-900">Add New Kabinet</h1>
      </div>

      <KabinetForm mode="create" />
    </div>
  );
}
