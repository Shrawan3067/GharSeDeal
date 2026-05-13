'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

const PLACEHOLDER_WORDS = [
  'electricians',
  'plumbers',
  'carpenters',
  'developers',
  'designers',
  'tutors',
  'mechanics',
  'cleaners',
  'photographers',
  'caterers'
];

const ANIM_DURATION = 200; // ms
const CYCLE_DURATION = 2000; // ms

export default function AnimatedPlaceholder() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef(null);

  const animate = useCallback(() => {
    // Start scroll out animation
    setIsAnimating(true);
    
    // Change word and scroll in
    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % PLACEHOLDER_WORDS.length);
      setIsAnimating(false);
    }, ANIM_DURATION);
  }, []);

  useEffect(() => {
    const interval = setInterval(animate, CYCLE_DURATION);
    return () => {
      clearInterval(interval);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [animate]);

  return (
    <span className="inline-flex items-center">
      <span className="text-secondary mr-1">Search </span>
      <span 
        className={`text-secondary transition-all duration-200 ease-in-out ${
          isAnimating ? 'opacity-0 transform -translate-y-2' : 'opacity-100 transform translate-y-0'
        }`}
      >
         "{PLACEHOLDER_WORDS[currentIndex]}"
      </span>
    </span>
  );
}
