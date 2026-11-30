'use client';

import { Toaster } from '@/components/ui/sonner';
import GtmTracker from '@/components/GtmTracker';

// Client-only providers mounted once in the root layout.
export default function Providers() {
  return (
    <>
      <Toaster position="top-center" richColors />
      <GtmTracker />
    </>
  );
}
