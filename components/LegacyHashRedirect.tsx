'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Old links used /work#publications; publications now live at /research. */
export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    if (window.location.hash === '#publications') router.replace('/research');
  }, [router]);
  return null;
}
