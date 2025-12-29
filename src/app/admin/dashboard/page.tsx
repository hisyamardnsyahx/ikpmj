import { createClient } from '@/lib/supabase/server';
import { Users, Building2, Image } from 'lucide-react';
import Link from 'next/link';

async function getStats() {
  const supabase = await createClient();

  const [alumniResult, kabinetResult, albumsResult] = await Promise.all([
    supabase.from('alumni').select('id', { count: 'exact', head: true }),
    supabase.from('kabinet').select('id', { count: 'exact', head: true }),
    supabase.from('gallery_albums').select('id', { count: 'exact', head: true }),
  ]);

  return {
    alumni: alumniResult.count || 0,
    kabinet: kabinetResult.count || 0,
    albums: albumsResult.count || 0,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const statCards = [
    { label: 'Total Alumni', value: stats.alumni, icon: Users, color: 'bg-blue-500' },
    { label: 'Kabinet', value: stats.kabinet, icon: Building2, color: 'bg-purple-500' },
    { label: 'Gallery Albums', value: stats.albums, icon: Image, color: 'bg-amber-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to IKPMJ Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className={`${stat.color} p-3 rounded-xl text-white`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/alumni"
            className="p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center gap-3"
          >
            <Users size={20} className="text-blue-600" />
            <span className="font-medium text-gray-900">Manage Alumni</span>
          </Link>
          <Link
            href="/admin/kabinet"
            className="p-4 rounded-xl border border-gray-200 hover:border-purple-200 hover:bg-purple-50 transition-all flex items-center gap-3"
          >
            <Building2 size={20} className="text-purple-600" />
            <span className="font-medium text-gray-900">Manage Kabinet</span>
          </Link>
          <Link
            href="/admin/gallery"
            className="p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-amber-50 transition-all flex items-center gap-3"
          >
            <Image size={20} className="text-amber-600" />
            <span className="font-medium text-gray-900">Manage Gallery</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
