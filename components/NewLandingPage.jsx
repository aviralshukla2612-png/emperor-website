'use client';

import { useEffect } from 'react';
import { LANDING_BODY_HTML } from './landingBody';

export default function NewLandingPage() {
  useEffect(() => {
    if (window.__emperorLandingLoaded || document.getElementById('emperor-landing-runtime')) return;
    window.__emperorLandingLoaded = true;

    const origAdd = document.addEventListener.bind(document);
    document.addEventListener = function (type, fn, opts) {
      if (type === 'DOMContentLoaded' && document.readyState !== 'loading') {
        setTimeout(fn, 0);
        return;
      }
      return origAdd(type, fn, opts);
    };

    const script = document.createElement('script');
    script.id = 'emperor-landing-runtime';
    script.src = '/landing-runtime.js?v=12';
    script.async = false;
    document.body.appendChild(script);
  }, []);

  return (
    <>
      <link rel="stylesheet" href="/landing-styles.css?v=12" />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: LANDING_BODY_HTML }} />
    </>
  );
}
