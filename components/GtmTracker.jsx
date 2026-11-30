'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initGtm, trackPageView } from '@/lib/gtm';

const GtmTracker = () => {
  const pathname = usePathname();

  useEffect(() => {
    initGtm();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => trackPageView(pathname), 50);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
};

export default GtmTracker;
