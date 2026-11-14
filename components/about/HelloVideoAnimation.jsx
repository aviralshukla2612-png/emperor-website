'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import './HelloVideoAnimation.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * HelloVideoAnimation (Cinematic Scroll-Zoom Video Reveal)
 * Pins on scroll, zooms "Hello!" letters towards the screen, 
 * expanding seamlessly into the permanently muted full-screen video showreel.
 */
export default function HelloVideoAnimation() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const zoomWrapperRef = useRef(null);
  const maskRectRef = useRef(null);
  const eyebrowRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Autoplay muted video on mount
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1
        }
      });

      // 1. Surrounding text dissolves as user starts scrolling
      tl.to([eyebrowRef.current, subtitleRef.current], {
        opacity: 0,
        y: -30,
        duration: 0.25,
        ease: 'power2.out'
      }, 0)

      // 2. Hello text zooms in dramatically from the true dead center of the screen
      .to(zoomWrapperRef.current, {
        scale: 25,
        transformOrigin: 'center center',
        duration: 0.8,
        ease: 'power2.inOut'
      }, 0.05)

      // 3. Mask overlay fades out smoothly as zoom completes, revealing full video
      .to(maskRectRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out'
      }, 0.6)

      // 4. Subtle cinematic scale on the underlying video
      .fromTo(videoRef.current, {
        scale: 1.15
      }, {
        scale: 1,
        duration: 1,
        ease: 'none'
      }, 0);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="hello-scroll-section"
      aria-label="Interactive Hello Video Experience"
    >
      {/* Underlying Video Player (Permanently Muted) */}
      <div className="hello-video-wrapper">
        <video
          ref={videoRef}
          src="/videos/Software_developers_writing_code_20261026120258_gwr_video_mvp_2K_upscaled.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="hello-bg-video"
        />
      </div>

      {/* HTML Zoom Wrapper with SVG Mask Overlay: centered on screen at 50% 50% */}
      <div 
        ref={zoomWrapperRef} 
        className="hello-zoom-wrapper"
      >
        <svg 
          className="hello-svg-overlay" 
          viewBox="0 0 1920 1080" 
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id="helloHoleMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              {/* White area retains the background */}
              <rect width="1920" height="1080" fill="white" />
              {/* Black text punches a hole revealing the video from exact geometric center */}
              <text 
                x="960" 
                y="540" 
                dominantBaseline="central"
                textAnchor="middle" 
                fill="black" 
                fontSize="260" 
                fontWeight="900" 
                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                letterSpacing="-0.03em"
              >
                Hello!
              </text>
            </mask>
          </defs>
          {/* Full-viewport canvas filled with background and hole mask applied */}
          <rect 
            ref={maskRectRef}
            width="1920" 
            height="1080" 
            fill="#F7F7F5" 
            mask="url(#helloHoleMask)" 
          />
        </svg>
      </div>

      {/* UI Content Layer: Eyebrow, Subtitle & Scroll Prompt */}
      <div className="hello-ui-overlay">
        {/* Monospace Eyebrow Badge */}
        <div 
          ref={eyebrowRef} 
          className="hello-eyebrow"
        >
          <span className="hello-pulse-dot" />
          <span>WELCOME TO EMPEROR SMART SOLUTIONS</span>
        </div>

        {/* Center spacer allowing Hello! to be the central visual */}
        <div className="flex-1" />

        {/* Narrative & Scroll Hint */}
        <div ref={subtitleRef} className="hello-subtitle-group">
          <div className="hello-hairline" />
          <p className="hello-subtitle-text">
            Engineering ideas into intelligent digital experiences. Driven by precision, code quality, and purposeful partnerships.
          </p>
          <div className="hello-scroll-hint">
            <span>Scroll to dive into our reel</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
