'use client';

import { useEffect } from 'react';

export default function AOSProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize AOS
    const initAOS = async () => {
      const AOS = (await import('aos')).default;
      AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out',
      });
    };
    initAOS();
  }, []);

  return <>{children}</>;
}
