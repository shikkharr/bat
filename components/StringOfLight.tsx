'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function StringOfLight() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !pathRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();

    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        gsap.to(path, {
          strokeDashoffset: length - (length * self.progress),
          duration: 0.1,
          overwrite: 'auto',
          ease: 'none'
        });

        const activeBrightness = 0.9 + (self.progress * 0.25);
        document.documentElement.style.setProperty('--active-brightness', activeBrightness.toString());
      }
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <svg className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen" preserveAspectRatio="none">
      <path
        ref={pathRef}
        d="M 100,0 Q 300,500 100,1000 T 80,2000 T 200,3000 T 50,4000"
        stroke="#fefefeff"
        strokeWidth="3"
        fill="none"
        className="drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]"
      />
    </svg>
  );
}
