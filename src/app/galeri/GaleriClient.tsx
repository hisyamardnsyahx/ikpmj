'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Calendar, ImagePlus } from 'lucide-react';
import { useRealtime } from '@/hooks/useRealtime';
import { createClient } from '@/lib/supabase/client';
import type { AlbumWithCount } from './page';
import type { GalleryPhoto } from '@/lib/supabase/types';

const categories = ['Semua', 'Kegiatan', 'Budaya', 'Olahraga', 'Sosial'];

interface GaleriClientProps {
  initialData: AlbumWithCount[];
}

export default function GaleriClient({ initialData }: GaleriClientProps) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedAlbum, setSelectedAlbum] = useState<AlbumWithCount | null>(null);
  const [albumPhotos, setAlbumPhotos] = useState<GalleryPhoto[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);

  // Real-time updates for albums
  const albums = useRealtime<AlbumWithCount>('gallery_albums', initialData, {
    column: 'event_date',
    ascending: false
  });

  // Filter albums by category
  const filteredAlbums = useMemo(() => {
    if (activeCategory === 'Semua') return albums;
    return albums.filter(album => album.category === activeCategory);
  }, [albums, activeCategory]);

  // Fetch photos for a specific album
  const fetchAlbumPhotos = async (album: AlbumWithCount) => {
    setIsLoadingPhotos(true);
    const supabase = createClient();

    const { data: photos } = await supabase
      .from('gallery_photos')
      .select('*')
      .eq('album_id', album.id)
      .order('order', { ascending: true });

    setAlbumPhotos(photos || []);
    setSelectedAlbum(album);
    setCurrentPhotoIndex(0);
    setIsLoadingPhotos(false);
  };

  // Close lightbox
  const closeLightbox = () => {
    setSelectedAlbum(null);
    setAlbumPhotos([]);
    setCurrentPhotoIndex(0);
  };

  // Navigate to previous photo
  const previousPhoto = () => {
    setCurrentPhotoIndex((prev) =>
      prev === 0 ? albumPhotos.length - 1 : prev - 1
    );
  };

  // Navigate to next photo
  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) =>
      prev === albumPhotos.length - 1 ? 0 : prev + 1
    );
  };

  // Format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No Date';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  return (
    <>
      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 outline-none ${
              activeCategory === category
                ? 'text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white bg-transparent border border-gray-200'
            }`}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-blue-600 rounded-full shadow-lg shadow-blue-600/25"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>

      {/* Album Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredAlbums.map((album) => (
            <motion.div
              layout
              key={album.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group cursor-pointer"
              onClick={() => fetchAlbumPhotos(album)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 h-full group-hover:border-blue-300 transition-colors duration-300 shadow-sm hover:shadow-lg">
                {/* Image Container */}
                <div className="relative h-80 w-full overflow-hidden">
                  {album.cover_url ? (
                    <Image
                      src={album.cover_url}
                      alt={album.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <ImageIcon className="w-16 h-16 text-gray-400" />
                    </div>
                  )}

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex justify-between items-end mb-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-400 text-black">
                          {album.category || 'Umum'}
                        </span>
                        <span className="text-xs text-white/80 font-medium flex items-center gap-1">
                          <Calendar size={12} />
                          {formatDate(album.event_date)}
                        </span>
                      </div>
                      <h3 className="text-white text-xl font-bold leading-tight mb-1">
                        {album.title}
                      </h3>
                      <p className="text-white/70 text-sm flex items-center gap-1">
                        <ImagePlus size={14} />
                        {album.photo_count} foto
                      </p>
                    </div>
                  </div>

                  {/* Hover Zoom Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 delay-100">
                    <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors shadow-lg">
                      <ImagePlus size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredAlbums.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 border border-gray-200 shadow-sm">
            <ImageIcon className="text-gray-400" size={40} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada album ditemukan</h3>
          <p className="text-gray-500">Coba pilih kategori yang lain.</p>
        </motion.div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md"
            >
              <X size={24} />
            </button>

            {/* Album Info Header */}
            <div className="absolute top-4 left-4 z-50 text-white">
              <h2 className="text-2xl font-bold mb-1">{selectedAlbum.title}</h2>
              <p className="text-white/70 text-sm flex items-center gap-2">
                <Calendar size={14} />
                {formatDate(selectedAlbum.event_date)}
                <span className="mx-2">•</span>
                <ImagePlus size={14} />
                {albumPhotos.length} foto
              </p>
            </div>

            {/* Loading State */}
            {isLoadingPhotos && (
              <div className="text-white text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-white mx-auto mb-4"></div>
                <p>Memuat foto...</p>
              </div>
            )}

            {/* Photo Display */}
            {!isLoadingPhotos && albumPhotos.length > 0 && (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-6xl w-full max-h-[80vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Previous Button */}
                {albumPhotos.length > 1 && (
                  <button
                    onClick={previousPhoto}
                    className="absolute left-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                {/* Current Photo */}
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <div className="relative w-full aspect-video max-h-[70vh]">
                    <Image
                      src={albumPhotos[currentPhotoIndex].url}
                      alt={albumPhotos[currentPhotoIndex].caption || selectedAlbum.title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1536px) 100vw, 1536px"
                      priority
                    />
                  </div>

                  {/* Photo Caption */}
                  {albumPhotos[currentPhotoIndex].caption && (
                    <div className="mt-4 text-center">
                      <p className="text-white text-lg">
                        {albumPhotos[currentPhotoIndex].caption}
                      </p>
                    </div>
                  )}

                  {/* Photo Counter */}
                  <div className="mt-4 text-white/70 text-sm">
                    {currentPhotoIndex + 1} / {albumPhotos.length}
                  </div>
                </div>

                {/* Next Button */}
                {albumPhotos.length > 1 && (
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}
              </motion.div>
            )}

            {/* Empty Album State */}
            {!isLoadingPhotos && albumPhotos.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <ImageIcon className="w-16 h-16 mx-auto mb-4 text-white/50" />
                <h3 className="text-xl font-semibold mb-2">Album Kosong</h3>
                <p className="text-white/70">Belum ada foto dalam album ini.</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
