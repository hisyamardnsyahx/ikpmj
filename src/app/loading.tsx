'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        {/* Animated Logo/Spinner */}
        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="h-16 w-16 rounded-full border-4 border-slate-200" />
          <div className="absolute inset-0 h-16 w-16 rounded-full border-4 border-transparent border-t-emerald-500" />
        </motion.div>
        
        {/* Loading Text */}
        <motion.p
          className="text-sm font-medium text-slate-500"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Memuat...
        </motion.p>
      </div>
    </div>
  );
}
