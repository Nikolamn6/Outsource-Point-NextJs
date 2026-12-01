'use client';

import GtmTracker from '@/components/GtmTracker';

// Client-only providers mounted once in the root layout.
// (Form pop-ups: components/FormToaster.jsx, rendered only on the form pages.)
export default function Providers() {
  return <GtmTracker />;
}
