'use client';

import { useEffect } from 'react';

export default function CaseStudiesPage() {
  useEffect(() => {
    window.location.replace('/portfolio/');
  }, []);
  return null;
}

