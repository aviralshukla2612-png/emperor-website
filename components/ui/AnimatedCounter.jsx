'use client';

import React, { useEffect, useState, useRef } from 'react';

/**
 * AnimatedCounter
 * Smoothly animates numbers from 0 to target when scrolled into viewport.
 * Supports both `end={50} suffix="+"` and `value="50+"`.
 */
export default function AnimatedCounter({ 
  value,
  end, 
  target,
  decimals,
  duration = 2000, 
  prefix = '', 
  suffix = '',
  className = '' 
}) {
  // Resolve target number, prefix, and suffix
  let targetNum = 0;
  let resolvedPrefix = prefix;
  let resolvedSuffix = suffix;
  let resolvedDecimals = decimals;

  if (typeof end === 'number') {
    targetNum = end;
  } else if (typeof target === 'number') {
    targetNum = target;
  } else if (value !== undefined && value !== null) {
    const str = String(value).trim();
    // Match optional prefix, number (with decimals/commas), and optional suffix
    const match = str.match(/^([^\d.-]*)([\d,.]+)(.*)$/);
    if (match) {
      if (!resolvedPrefix && match[1]) resolvedPrefix = match[1];
      const parsedNum = parseFloat(match[2].replace(/,/g, ''));
      targetNum = isNaN(parsedNum) ? 0 : parsedNum;
      if (!resolvedSuffix && match[3]) resolvedSuffix = match[3];

      // Auto-detect decimals if not explicitly set
      if (resolvedDecimals === undefined) {
        const decSplit = match[2].split('.');
        resolvedDecimals = decSplit.length > 1 ? decSplit[1].length : 0;
      }
    } else {
      const parsed = parseFloat(str);
      targetNum = isNaN(parsed) ? 0 : parsed;
    }
  }

  if (resolvedDecimals === undefined) {
    resolvedDecimals = 0;
  }

  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0] && entries[0].isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(node);

    // If already in viewport on mount, trigger animation immediately
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setHasAnimated(true);
      observer.disconnect();
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasAnimated) return;
    if (targetNum === 0) {
      setDisplayValue(0);
      return;
    }

    let startTimestamp = null;
    let animationFrameId = null;

    // Smooth ease-out cubic
    const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      const currentVal = easedProgress * targetNum;
      setDisplayValue(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(targetNum);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [hasAnimated, targetNum, duration]);

  const formatted = resolvedDecimals > 0 
    ? displayValue.toFixed(resolvedDecimals) 
    : Math.floor(displayValue).toLocaleString();

  return (
    <span ref={elementRef} className={className}>
      {resolvedPrefix}{formatted}{resolvedSuffix}
    </span>
  );
}
