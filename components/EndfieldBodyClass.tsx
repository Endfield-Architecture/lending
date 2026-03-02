'use client';

import { useEffect } from 'react';

/**
 * Adds `endfield-page` to <body> while this page is mounted.
 * This enables the scoped CSS rules:
 *   body.endfield-page { background: var(--bg); cursor: none; ... }
 *
 * Cleaned up automatically when navigating away (App Router soft nav).
 */
export default function EndfieldBodyClass() {
  useEffect(() => {
    document.body.classList.add('endfield-page');
    return () => {
      document.body.classList.remove('endfield-page');
    };
  }, []);

  return null;
}
