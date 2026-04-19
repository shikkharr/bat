# The Batcomputer Dossier: Developer Portfolio Architecture

This document serves as the complete implementation plan and code scaffold for a futuristic, Batman-themed developer portfolio. It combines Next.js, Framer Motion, GSAP, and React Three Fiber to build a cinematic, highly-technical showcase.

---

## 1. Project Scaffold Summary

**Dependencies:**
```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "framer-motion": "^11.0.0",
    "gsap": "^3.12.5",
    "@react-three/fiber": "^8.16.0",
    "@react-three/drei": "^9.105.0",
    "three": "^0.164.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0"
  }
}
```

**Directory Structure:**
```text
.
├── app/
│   ├── layout.tsx         # RootLayout with fonts and providers
│   ├── page.tsx           # Assembles components (Hero, TechStack, Projects, Contact)
├── components/
│   ├── Navbar.tsx         # Navbar with Batcave brand and DigitalClock
│   ├── Hero.tsx           # Split layout: typewriter name & image cutout
│   ├── StringOfLight.tsx  # Global GSAP SVG scroll-driven effect
│   ├── TechStack.tsx      # Dual opposite-direction CSS/Framer marquees
│   ├── Projects.tsx       # Framer Motion animated cards
│   ├── ContactForm.tsx    # Accessible contact dossier
│   └── Batcomputer3D.tsx  # React Three Fiber micro-scene
├── styles/
│   └── globals.css        # Tailwind directives and CSS brightness variables
├── src/lib/
│   ├── techStack.ts       # Tech skills data array
│   └── projects.ts        # Projects placeholder data
├── public/
│   └── placeholders/      # Dummy assets and WebGL fallbacks
├── tailwind.config.ts
└── next.config.mjs
```

---

## 2. Tailwind Configuration & Theme Extension

**`tailwind.config.ts`**
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-shadow': '#0A0A0C',
        'kevlar-dark': '#18181B',
        'kevlar-light': '#27272A',
        'bat-yellow': '#FACC15',
        'tactical-blue': '#1E3A8A',
        'terminal-green': '#4ADE80',
      },
      fontFamily: {
        cinematic: ['var(--font-anton)', 'var(--font-oswald)', 'sans-serif'],
        tactical: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      animation: {
        'marquee-left': 'marqueeLeft 30s linear infinite',
        'marquee-right': 'marqueeRight 30s linear infinite',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
```

---

## 3. Key Code Files

### `styles/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --active-brightness: 1; /* Ranged 0.9 to 1.15 via GSAP */
}

body {
  background-color: theme('colors.deep-shadow');
  color: theme('colors.gray.300');
  /* Global dynamic brightness adjusted by scroll */
  filter: brightness(var(--active-brightness));
  transition: filter 0.1s ease-out;
  overflow-x: hidden;
}

/* Base focus styles for accessibility */
*:focus-visible {
  outline: 2px solid theme('colors.bat-yellow');
  outline-offset: 2px;
}
```

### `app/layout.tsx`
```tsx
import type { Metadata } from 'next';
import { Anton, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';
import Navbar from '@/components/Navbar';
import StringOfLight from '@/components/StringOfLight';

const anton = Anton({ weight: "400", subsets: ['latin'], variable: '--font-anton' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  title: 'Classified Dossier | Full Stack Developer',
  description: 'part time full stack developer and full time batman',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${jetbrains.variable} scroll-smooth`}>
      <body className="bg-deep-shadow text-white relative min-h-screen selection:bg-bat-yellow selection:text-deep-shadow">
        <StringOfLight />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
```

### `components/Navbar.tsx`
```tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

function DigitalClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return <div className="text-terminal-green font-tactical text-xs opacity-0">Loading...</div>;

  const formattedTime = time.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).replace(/,/g, ' ·');

  return (
    <div className="text-terminal-green font-tactical text-xs tracking-widest uppercase">
      {formattedTime}
    </div>
  );
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-deep-shadow/80 backdrop-blur-md border-b border-kevlar-light/50 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <span className="font-cinematic text-2xl tracking-widest text-bat-yellow uppercase">Batcave</span>
        <div className="hidden md:block h-4 w-px bg-kevlar-light mx-2" />
        <DigitalClock />
      </div>
      
      <div className="hidden md:flex gap-8 font-tactical text-sm">
        {['Home', 'Tech', 'Projects', 'Contact'].map(link => (
          <Link key={link} href={`#${link.toLowerCase()}`} className="hover:text-bat-yellow transition-colors">
            {link}
          </Link>
        ))}
      </div>
      
      {/* Mobile Hamburger Placeholder */}
      <button className="md:hidden text-bat-yellow font-tactical" aria-label="Open menu">[ MENU ]</button>
    </nav>
  );
}
```

### `components/Hero.tsx`
```tsx
'use client';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

const sentence = "BRUCE WAYNE"; // Placeholder name

export default function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(sentence.slice(0, i));
      i++;
      if (i > sentence.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center px-6 md:px-20 pt-20">
      <div className="flex-1 flex flex-col justify-center space-y-6 z-10 w-full">
        <motion.p 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} 
          className="font-tactical text-terminal-green text-sm tracking-widest uppercase"
        >
          &gt; location : GOTHAM CITY
        </motion.p>
        
        <h1 className="font-cinematic text-6xl md:text-9xl text-white uppercase tracking-tighter">
          {typed}
          <motion.span 
            animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-4 h-[1em] bg-bat-yellow ml-2 align-middle"
          />
        </h1>
        
        <motion.h2 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="font-tactical text-kevlar-light text-xl md:text-2xl uppercase"
        >
          Full Stack Developer
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="font-tactical text-sm text-gray-400 max-w-md lowercase"
        >
          part time full stack developer and full time batman.
        </motion.p>

        <motion.a 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}
          href="#resume" 
          className="w-max px-8 py-4 bg-transparent border border-bat-yellow text-bat-yellow font-tactical text-sm hover:bg-bat-yellow hover:text-deep-shadow transition-colors"
        >
          ACCESS_DOSSIER.exe
        </motion.a>
      </div>

      <div className="flex-1 h-full w-full flex items-center justify-center relative mt-12 md:mt-0">
        {/* Placeholder for the Image Cutout Mask */}
        <div className="relative w-72 h-96 md:w-96 md:h-[32rem] bg-kevlar-dark clip-path-batman flex items-center justify-center border border-kevlar-light/20 overflow-hidden group">
           <div className="absolute inset-0 bg-tactical-blue/10 mix-blend-overlay" />
           {/* Animated Edge Shine (CSS/Framer) */}
           <motion.div 
             animate={{ top: ['-100%', '200%'] }} 
             transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
             className="absolute -left-10 right-0 h-10 w-[200%] bg-gradient-to-b from-transparent via-bat-yellow/40 to-transparent rotate-45"
           />
           <span className="font-tactical text-kevlar-light/50 group-hover:text-bat-yellow/50 transition-colors">IMAGE_TARGET</span>
        </div>
      </div>
    </section>
  );
}
```

### `components/StringOfLight.tsx`
```tsx
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export default function StringOfLight() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }
    
    // Accessibility check: disable if user prefers reduced motion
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
        
        // Dynamically shift brightness between 0.9 (dark) and 1.15 (bright peak focus)
        const activeBrightness = 0.9 + (self.progress * 0.25);
        document.documentElement.style.setProperty('--active-brightness', activeBrightness.toString());
      }
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <svg className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen" preserveAspectRatio="none">
       {/* Cinematic winding path spanning the document height */}
      <path
        ref={pathRef}
        d="M 100,0 Q 300,500 100,1000 T 80,2000 T 200,3000 T 50,4000"
        stroke="#FACC15"
        strokeWidth="3"
        fill="none"
        className="drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]"
      />
    </svg>
  );
}
```

### `components/TechStack.tsx`
```tsx
'use client';
import { motion } from 'framer-motion';
import { techStack } from '@/src/lib/techStack';

const MarqueeRow = ({ skills, direction }: { skills: typeof techStack, direction: 'left' | 'right' }) => (
  <div className="relative flex overflow-hidden w-full group py-4">
    <div className={`flex w-[200%] gap-4 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}>
      {/* Render twice for seamless looping */}
      {[...skills, ...skills].map((skill, idx) => (
        <motion.div 
          key={`${skill.slug}-${idx}`}
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(250, 204, 21, 0.4)" }}
          className="flex-shrink-0 flex items-center gap-3 bg-kevlar-dark border border-kevlar-light px-6 py-3 rounded-sm cursor-crosshair"
        >
          <div className="w-5 h-5 bg-tactical-blue/30 rounded-sm flex items-center justify-center text-xs">
            {/* Favicon placeholder */} ❖
          </div>
          <span className="font-tactical text-sm text-gray-300 uppercase tracking-widest">{skill.displayName}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

export default function TechStack() {
  const half = Math.ceil(techStack.length / 2);
  const row1 = techStack.slice(0, half);
  const row2 = techStack.slice(half);

  return (
    <section id="tech" className="py-24 relative overflow-hidden px-4 border-y border-kevlar-light/20 bg-deep-shadow/50">
      <h3 className="font-cinematic text-4xl text-white uppercase text-center mb-12 flex items-center justify-center gap-4">
        <span className="text-terminal-green">{"//"}</span> Weapons & Gadgets
      </h3>
      <div className="flex flex-col gap-6">
        <MarqueeRow skills={row1} direction="left" />
        <MarqueeRow skills={row2} direction="right" />
      </div>
    </section>
  );
}
```

### `src/lib/techStack.ts`
```typescript
export const techStack = [
  { slug: 'dsa', displayName: 'DSA', faviconSrc: '/icons/dsa.svg' },
  { slug: 'cpp', displayName: 'C++', faviconSrc: '/icons/cpp.svg' },
  { slug: 'react', displayName: 'React', faviconSrc: '/icons/react.svg' },
  { slug: 'js', displayName: 'JavaScript', faviconSrc: '/icons/js.svg' },
  { slug: 'ts', displayName: 'TypeScript', faviconSrc: '/icons/ts.svg' },
  { slug: 'node', displayName: 'Node.js', faviconSrc: '/icons/node.svg' },
  { slug: 'next', displayName: 'Next.js', faviconSrc: '/icons/next.svg' },
  { slug: 'sql', displayName: 'SQL', faviconSrc: '/icons/sql.svg' },
  { slug: 'oops', displayName: 'OOPs', faviconSrc: '/icons/oops.svg' },
  { slug: 'mongo', displayName: 'MongoDB', faviconSrc: '/icons/mongo.svg' },
  { slug: 'postgres', displayName: 'PostgreSQL', faviconSrc: '/icons/postgres.svg' },
  { slug: 'express', displayName: 'Express.js', faviconSrc: '/icons/express.svg' },
  { slug: 'socket', displayName: 'Socket.io', faviconSrc: '/icons/socket.svg' },
  { slug: 'aws', displayName: 'AWS (EC2)', faviconSrc: '/icons/aws.svg' },
  { slug: 'docker', displayName: 'Docker', faviconSrc: '/icons/docker.svg' },
  { slug: 'github', displayName: 'GitHub', faviconSrc: '/icons/github.svg' },
  { slug: 'postman', displayName: 'Postman', faviconSrc: '/icons/postman.svg' },
  { slug: 'rest', displayName: 'REST APIs', faviconSrc: '/icons/rest.svg' },
];
```

### `components/Batcomputer3D.tsx`
```tsx
'use client';
import { Canvas } from '@react-three/fiber';
import { Environment, Grid } from '@react-three/drei';
import { Suspense, useEffect, useState } from 'react';

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#4ADE80" />
      {/* A glowing tactical grid plane */}
      <Grid 
        infiniteGrid fadeDistance={50} sectionColor="#4ADE80" cellColor="#18181B" position={[0, -2, 0]}
      />
      {/* Floating Holographic Ring Placeholder */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={2} wireframe />
      </mesh>
    </>
  );
}

export default function Batcomputer3D() {
  const [hasWebGL, setHasWebGL] = useState(true);

  // Quick fallback check
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      setHasWebGL(!!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))));
    } catch(e) { setHasWebGL(false); }
  }, []);

  if (!hasWebGL) return <div className="h-96 border border-terminal-green/30 flex items-center justify-center font-tactical text-terminal-green text-sm">[ WEBGL_OFFLINE ]</div>;

  return (
    <div className="h-96 w-full relative -z-10 opacity-70">
      <Canvas camera={{ position: [0, 2, 8] }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <Scene />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
```

---

## 4. Animation Implementation Notes

1. **Framer Motion for Micro-interactions:** Use `motion.div` heavily on buttons and cards (`TechStack`, `Projects`). Keep hover states (`scale: 1.05`, glowing yellow box shadows) managed here. The **Typewriter** effect on the Hero banner uses standard React state loops combined with `motion.span` for the blinking cursor element.
2. **GSAP & ScrollTrigger for Macro Timelines:** `StringOfLight` uses surgical GSAP to animate `strokeDashoffset` to exactly map scroll progress. We also tie document-level CSS variable adjustments (`--active-brightness`) to the scroll progress, creating an ambient "pulsing" or "revealing" effect as the user moves down the page.
3. **Combining Both:** We prefer **CSS + Framer** for the tech stack continuous marquee due to GPU offloading and ease of pausing on hover. We only use **GSAP** when tying precise timeline scrubs to scroll-depths.
4. **Cinematic Hero Assembly:** We can achieve the Apple-style assembly by attaching an `initial` array in `Hero.tsx` components. Staggering delays (`transition={{ delay: 1 }}`) causes the location, name, subtitle, and CTA to load in progressively like a boot sequence.

---

## 5. Accessibility & Performance Checklist

- [ ] **Prefers Reduced Motion:** Implemented `motion-reduce:animate-none` on all marquees and CSS animations. The `StringOfLight` effect is explicitly exited in JS if `(prefers-reduced-motion: reduce)` is native.
- [ ] **Keyboard Accessibility:** All interactable blocks have specific Tailwind styling: `focus-visible:outline-bat-yellow`. 
- [ ] **Semantic Landmarks:** Nav, header (hero), main sections, and footers correctly utilize HTML5 semantic tags. Forms must link inputs with strict `id` and `htmlFor` pairings.
- [ ] **Heavy Script Loading:** The 3D Batcomputer is lazily loaded and relies on an explicit WebGL capability fallback.

---

## 6. Deployment & Dev Commands

**Local Development:**
```bash
# Install dependencies
npm install

# Start development server
npm run dev
# The site operates on http://localhost:3000. Check console for hydration errors.
```

**Build & Deploy:**
```bash
# Production test build
npm run build
npm run start
```
*Vercel Deployment:* Next.js App Router applications are heavily optimized for Vercel. Connect the GitHub repository directly through the Vercel dashboard. Ensure there are no unhandled `three.js` or `window` objects executed server-side.

---

## 7. Visual Motion Storyboard (User Flow)

1. **Initializing (Load):** The background is entirely #0A0A0C. A digital clock spins to current local time. "GOTHAM CITY" fades in.
2. **Identity Reveal:** The name types out aggressively like a terminal log. Subtitle and CTA slide up. The right layout cutout mask begins a slow internal edge rotation with yellow gradients.
3. **Downward Scroll:** 
   - The yellow `StringOfLight` SVG path literally "travels" down the page mapping to scroll percentage. 
   - The page `filter: brightness()` slightly boosts up towards 1.15 as you center a section, making the active page area literally glow into prominence.
4. **Tech Interrogation:** Two rows of tech skills continuously slide horizontally. Mousing over "C++" gracefully pauses the row and casts a yellow glow outward from the card.
5. **The Final Terminal:** Arriving at the bottom, a subtle 3D glowing grid layout rotates in parallax, inviting the user to fill out the contact form to "Message The Batman".

---

## 8. Optional Add-ons

- **CI/CD Linting:** Recommend adding Husky pre-commit hooks to enforce ESLint rules natively.
- **Analytics:** @vercel/analytics library is natively supported and lightweight to trace how long employers spend dissecting the tech stack.
- **Dossier PDF:** Exposing a simple link on the CTA Button (`/public/resume.pdf` with `download="Classified_Resume.pdf"`) keeps the aesthetic deeply tied into the action.
