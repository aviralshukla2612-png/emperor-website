'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

const TOTAL_FRAMES = 240;
const FRAME_PATH = '/animations/laptop/frame-';
const FRAME_EXT = '.webp';
const PRELOAD_AHEAD = 30;
const PRELOAD_BEHIND = 10;
const INITIAL_PRELOAD = 25;
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;

function getFrameSrc(index) {
  const num = String(Math.max(1, Math.min(index + 1, TOTAL_FRAMES))).padStart(4, '0');
  return `${FRAME_PATH}${num}${FRAME_EXT}`;
}

export default function LaptopScrollAnimation() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const frameCache = useRef(new Map());
  const currentFrame = useRef(0);
  const rafId = useRef(null);
  const isDrawing = useRef(false);
  const scrollTriggerRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  // Load a single frame image and cache it
  const loadFrame = useCallback((index) => {
    if (index < 0 || index >= TOTAL_FRAMES) return Promise.resolve(null);
    if (frameCache.current.has(index)) return Promise.resolve(frameCache.current.get(index));

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        frameCache.current.set(index, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = getFrameSrc(index);
    });
  }, []);

  // Preload a range of frames around a center index
  const preloadRange = useCallback((center) => {
    const start = Math.max(0, center - PRELOAD_BEHIND);
    const end = Math.min(TOTAL_FRAMES - 1, center + PRELOAD_AHEAD);
    for (let i = start; i <= end; i++) {
      if (!frameCache.current.has(i)) {
        loadFrame(i);
      }
    }
  }, [loadFrame]);

  // Draw a specific frame to the canvas
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = frameCache.current.get(index);
    if (!img) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgRatio = FRAME_WIDTH / FRAME_HEIGHT;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawHeight = canvasHeight;
      drawWidth = drawHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = canvasWidth;
      drawHeight = drawWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Request animation frame to draw current frame
  const requestDraw = useCallback(() => {
    if (isDrawing.current) return;
    isDrawing.current = true;

    rafId.current = requestAnimationFrame(() => {
      drawFrame(currentFrame.current);
      isDrawing.current = false;
    });
  }, [drawFrame]);

  // Resize canvas for high-DPI
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    requestDraw();
  }, [requestDraw]);

  useEffect(() => {
    // Check reduced motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    // Preload initial frames
    const initialPromises = [];
    for (let i = 0; i < INITIAL_PRELOAD; i++) {
      initialPromises.push(loadFrame(i));
    }

    Promise.all(initialPromises).then(() => {
      setIsReady(true);
      resizeCanvas();
      drawFrame(0);
      preloadRange(INITIAL_PRELOAD);
    });

    // Use native scroll listener with manual progress calculation
    // This avoids GSAP/ScrollTrigger webpack module resolution issues in Next.js
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
      const newFrame = Math.round(progress * (TOTAL_FRAMES - 1));

      if (newFrame !== currentFrame.current) {
        currentFrame.current = newFrame;
        requestDraw();
        preloadRange(newFrame);
      }
    };

    // Use passive scroll for performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      frameCache.current.clear();
    };
  }, [loadFrame, preloadRange, drawFrame, requestDraw, resizeCanvas]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 40 }}
      aria-hidden="true"
    >
      {/* Full-viewport Canvas — laptop in the foreground */}
      <canvas
        ref={canvasRef}cd 
        className={`w-full h-full transition-opacity duration-700 ease-out ${isReady ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

