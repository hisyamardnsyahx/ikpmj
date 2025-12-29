'use client';

import { useState, useRef, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Upload, ImagePlus, X, Loader2 } from 'lucide-react';

/**
 * IMPORTANT: Supabase Storage Bucket Setup Required
 *
 * Before using this component, you need to:
 * 1. Go to Supabase Dashboard > Storage
 * 2. Create a new bucket named 'images' (or your custom bucket name)
 * 3. Set the bucket to public OR create appropriate policies:
 *    - For public bucket: Toggle "Public bucket" in bucket settings
 *    - For private bucket: Create RLS policies for authenticated users
 *
 * Example RLS policy for authenticated uploads:
 * CREATE POLICY "Allow authenticated uploads" ON storage.objects
 *   FOR INSERT TO authenticated
 *   WITH CHECK (bucket_id = 'images');
 *
 * CREATE POLICY "Allow public reads" ON storage.objects
 *   FOR SELECT TO public
 *   USING (bucket_id = 'images');
 */

interface ImageUploadProps {
  value?: string; // Current image URL
  onChange: (url: string | null) => void; // Callback when image URL changes
  bucket?: string; // Supabase Storage bucket name (default: 'images')
  folder?: string; // Folder path within bucket (e.g., 'alumni', 'gallery', 'kabinet')
  maxSize?: number; // Max file size in bytes (default: 5MB)
  accept?: string; // Accepted file types (default: image/*)
  className?: string;
}

export default function ImageUpload({
  value,
  onChange,
  bucket = 'images',
  folder = '',
  maxSize = 5 * 1024 * 1024, // 5MB default
  accept = 'image/*',
  className = '',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxSize) {
      const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1);
      return `File size must be less than ${maxSizeMB}MB`;
    }

    // Check file type
    const acceptedTypes = accept.split(',').map(t => t.trim());
    const isValidType = acceptedTypes.some(type => {
      if (type === 'image/*') {
        return file.type.startsWith('image/');
      }
      return file.type === type;
    });

    if (!isValidType) {
      return `File type must be ${accept}`;
    }

    return null;
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError('');
    setProgress(0);

    try {
      // Validate file
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }

      // Generate unique file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = folder ? `${folder}/${fileName}` : fileName;

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 100);

      // Upload to Supabase Storage
      const { data, error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      clearInterval(progressInterval);

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      setProgress(100);
      onChange(publicUrl);

      // Reset progress after a short delay
      setTimeout(() => {
        setProgress(0);
      }, 500);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload image');
      setProgress(0);
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadFile(file);
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadFile(file);
    }
  }, []);

  const handleRemove = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
      />

      {!value && !uploading && (
        <div
          onClick={handleClick}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
            transition-all duration-200
            ${isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 bg-gray-50'
            }
          `}
        >
          <div className="flex flex-col items-center gap-3">
            <div className={`
              p-4 rounded-full transition-colors
              ${isDragging ? 'bg-blue-100' : 'bg-gray-100'}
            `}>
              <ImagePlus className={`
                w-8 h-8 transition-colors
                ${isDragging ? 'text-blue-600' : 'text-gray-400'}
              `} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">
                Click or drag to upload image
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {accept} up to {(maxSize / (1024 * 1024)).toFixed(0)}MB
              </p>
            </div>
          </div>
        </div>
      )}

      {uploading && (
        <div className="border-2 border-gray-300 rounded-xl p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Uploading...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {value && !uploading && (
        <div className="relative group">
          <img
            src={value}
            alt="Uploaded image"
            className="w-full h-64 object-cover rounded-xl border-2 border-gray-200"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3EError%3C/text%3E%3C/svg%3E';
            }}
          />
          <button
            type="button"
            onClick={handleRemove}
            className="
              absolute top-3 right-3 p-2 rounded-lg bg-red-500 text-white
              opacity-0 group-hover:opacity-100 transition-opacity
              hover:bg-red-600 focus:opacity-100
            "
            title="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleClick}
            className="
              absolute bottom-3 right-3 px-4 py-2 rounded-lg bg-white/90 backdrop-blur-sm
              text-sm font-medium text-gray-700 border border-gray-300
              opacity-0 group-hover:opacity-100 transition-opacity
              hover:bg-white focus:opacity-100 flex items-center gap-2
            "
          >
            <Upload className="w-4 h-4" />
            Replace
          </button>
        </div>
      )}

      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
