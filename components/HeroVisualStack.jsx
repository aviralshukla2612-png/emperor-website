'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { HERO_VISUAL_CARDS } from '../data/heroVisuals';
import VisualCard from './VisualCard';
import BackgroundMarquee from './BackgroundMarquee';

export default function HeroVisualStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const totalCards = HERO_VISUAL_CARDS.length;

  // Advance to next card in stack
  const advanceStack = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards);
      setIsTransitioning(false);
    }, 1000);
  }, [totalCards]);

  // Automatic cycling timer (pause on hover)
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setInterval(() => {
      advanceStack();
    }, 3800);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, advanceStack]);

  // Mouse Parallax movement
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    setMouseOffset({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMouseOffset({ x: 0, y: 0 });
  };

  // Get index for visible depth positions
  const getCardAt = (depthOffset) => {
    return HERO_VISUAL_CARDS[(activeIndex + depthOffset) % totalCards];
  };

  // 3 Visible depth layers
  const frontCard = getCardAt(0);
  const middleCard = getCardAt(1);
  const backCard = getCardAt(2);
  const incomingCard = getCardAt(3);

  return (
    <div className="relative w-full py-6 sm:py-8 my-6 flex flex-col items-center justify-center overflow-hidden select-none">
      {/* 1. Giant Background Typography Moving Horizontally */}
      <BackgroundMarquee />

      {/* 2. 3D Perspective Stack Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative z-10 w-full max-w-[430px] sm:max-w-[490px] lg:max-w-[520px] h-[340px] sm:h-[370px] lg:h-[390px] flex items-center justify-center perspective-[1200px] cursor-pointer"
        style={{
          perspective: '1200px',
        }}
      >
        <div className="relative w-full h-full animate-hero-stack-float">
          {/* BACK CARD (Layer 2) */}
          <div
            className="absolute inset-0 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
            style={{
              transform: isTransitioning
                ? `translate3d(${mouseOffset.x * 4}px, ${-18 + mouseOffset.y * 3}px, -40px) scale(0.94) rotateZ(2deg)`
                : `translate3d(${mouseOffset.x * 2}px, ${-34 + mouseOffset.y * 1.5}px, -80px) scale(0.88) rotateZ(-3deg)`,
              opacity: isTransitioning ? 0.75 : 0.45,
              zIndex: isTransitioning ? 20 : 10,
              filter: 'blur(0.5px)',
            }}
          >
            <VisualCard card={backCard} />
          </div>

          {/* MIDDLE CARD (Layer 1) */}
          <div
            className="absolute inset-0 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
            style={{
              transform: isTransitioning
                ? `translate3d(${mouseOffset.x * 8}px, ${0 + mouseOffset.y * 6}px, 0px) scale(1) rotateZ(0deg)`
                : `translate3d(${mouseOffset.x * 4}px, ${-18 + mouseOffset.y * 3}px, -40px) scale(0.94) rotateZ(2deg)`,
              opacity: isTransitioning ? 1 : 0.75,
              zIndex: isTransitioning ? 30 : 20,
            }}
          >
            <VisualCard card={middleCard} />
          </div>

          {/* FRONT ACTIVE CARD (Layer 0) */}
          <div
            className="absolute inset-0 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
            style={{
              transform: isTransitioning
                ? `translate3d(${mouseOffset.x * 8}px, ${-64 + mouseOffset.y * 6}px, 20px) scale(0.88) rotateZ(-4deg)`
                : `translate3d(${mouseOffset.x * 8}px, ${0 + mouseOffset.y * 6}px, 0px) scale(1) rotateZ(0deg)`,
              opacity: isTransitioning ? 0 : 1,
              zIndex: isTransitioning ? 40 : 30,
            }}
          >
            <VisualCard card={frontCard} isFront={true} />
          </div>

          {/* 4th INCOMING CARD PREPARATION (Only visible during transition into back slot) */}
          {isTransitioning && (
            <div
              className="absolute inset-0 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
              style={{
                transform: `translate3d(${mouseOffset.x * 2}px, -34px, -80px) scale(0.88) rotateZ(-3deg)`,
                opacity: 0.45,
                zIndex: 5,
                filter: 'blur(0.5px)',
              }}
            >
              <VisualCard card={incomingCard} />
            </div>
          )}
        </div>
      </div>

      {/* 3. Stack Navigation Indicators (Subtle Minimalist Dots) */}
      <div className="relative z-10 flex items-center justify-center gap-2 mt-4 sm:mt-5">
        {HERO_VISUAL_CARDS.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              if (idx !== activeIndex && !isTransitioning) {
                setIsTransitioning(true);
                setTimeout(() => {
                  setActiveIndex(idx);
                  setIsTransitioning(false);
                }, 400);
              }
            }}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeIndex === idx
                ? 'w-7 h-2 bg-slate-900'
                : 'w-2 h-2 bg-slate-300 hover:bg-slate-500'
            }`}
            aria-label={`Go to slide ${card.index}`}
          />
        ))}
      </div>
    </div>
  );
}
