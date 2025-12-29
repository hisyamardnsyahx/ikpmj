import AlbumForm from '@/components/admin/AlbumForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewAlbumPage() {
  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/gallery"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Gallery
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Create New Album</h1>
      </div>

      <AlbumForm mode="create" />
    </div>
  );
}
