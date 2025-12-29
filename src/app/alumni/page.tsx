import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Building2, GraduationCap, Home, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import AlumniClient from './AlumniClient';

export default async function AlumniPage() {
  const supabase = await createClient();
  const { data: alumni } = await supabase
    .from('alumni')
    .select('*')
    .order('created_at', { ascending: false });

  const alumniData = alumni || [];
  const totalAlumni = alumniData.length;
  const uniqueUniversities = new Set(alumniData.map(a => a.universitas)).size;
  const uniqueCompanies = new Set(alumniData.filter(a => a.perusahaan).map(a => a.perusahaan)).size;

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-40 pb-20 bg-[#FAFAFA]">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container relative z-10 mx-auto px-4">
            <div className="flex flex-col items-center text-center">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-gray-500 text-sm font-medium mb-8 bg-white px-6 py-2 rounded-full border border-gray-200 shadow-sm">
                <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Beranda
                </Link>
                <ChevronRight className="w-4 h-4 text-gray-300" />
                <span className="text-gray-900">Alumni</span>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                  <span className="text-sm font-semibold text-black">Jejaring Alumni</span>
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                <span className="text-gray-900">Alumni</span>{' '}
                <span className="text-gray-400">IKPMJ</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-500 max-w-2xl mb-12 leading-relaxed">
                Menjalin silaturahmi, membangun negeri. Jaringan alumni tersebar di berbagai bidang, perusahaan, dan institusi pendidikan terbaik di Indonesia.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-4xl">
                {[
                  { icon: Users, label: "Alumni Terdaftar", value: `${totalAlumni}+` },
                  { icon: Building2, label: "Perusahaan", value: `${uniqueCompanies}+` },
                  { icon: GraduationCap, label: "Universitas", value: `${uniqueUniversities}+` },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="group flex flex-col items-center p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="p-3 rounded-full bg-blue-100 group-hover:bg-blue-200 text-blue-600 mb-4 transition-colors">
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</span>
                    <span className="text-sm text-gray-500 font-medium tracking-widest uppercase text-xs">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LIST SECTION */}
        <section className="py-20 relative bg-[#F3F4F6] min-h-screen">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <AlumniClient initialData={alumniData} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
