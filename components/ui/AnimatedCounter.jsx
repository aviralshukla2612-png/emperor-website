'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * AnimatedCounter
 * Animates number count up from 0 to target value whenever it enters the viewport.
 * Resets and re-runs every time the user scrolls back into view.
 * 
 * @param {string|number} value - e.g. "50+", "30+", "100%", 50
 * @param {number} duration - Animation duration in ms (default: 1600ms)
 * @param {string} className - Additional CSS classes
 */
export default function AnimatedCounter({ value, duration = 1600, className = '' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const animationRef = useRef(null);

  // Extract numeric portion and any non-numeric prefix/suffix (e.g., "50+" -> numeric: 50, suffix: "+")
  const valueStr = String(value);
  const match = valueStr.match(/^([^\d]*)([\d,.]+)([^\d]*)$/);

  const prefix = match ? match[1] : '';
  const numericString = match ? match[2].replace(/,/g, '') : '0';
  const targetNumber = parseFloat(numericString) || 0;
  const suffix = match ? match[3] : '';
  const isDecimal = numericString.includes('.');

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    let startTime = null;

    const startAnimation = () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      startTime = null;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Cubic ease-out curve for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = targetNumber * easeOut;

        setDisplayValue(current);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(step);
        } else {
          setDisplayValue(targetNumber);
        }
      };

      animationRef.current = requestAnimationFrame(step);
    };

    const resetAnimation = () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      setDisplayValue(0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
        } else {
          resetAnimation();
        }
      },
      {
        threshold: 0.2, // Trigger when 20% of element is visible
      }
    );

    observer.observe(node);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      observer.disconnect();
    };
  }, [targetNumber, duration]);

  // Format displayed number
  const formattedNumber = isDecimal
    ? displayValue.toFixed(1)
    : Math.floor(displayValue).toString();

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}
