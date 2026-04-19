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
        <span className="flex items-center">
          <img src="/icons/batlogo.jpg" alt="Batcave Logo" className="h-10 md:h-12 w-auto object-contain mix-blend-lighten" />
        </span>
        <div className="hidden md:block h-4 w-px bg-kevlar-light mx-2" />
        <DigitalClock />
      </div>

      <div className="hidden md:flex gap-8 font-tactical text-sm">
        {['Home', 'Tech', 'Projects', 'Contact'].map(link => (
          <Link key={link} href={`#${link.toLowerCase()}`} className="hover:text-bat-silver transition-colors">
            {link}
          </Link>
        ))}
      </div>

      <button className="md:hidden text-bat-silver font-tactical" aria-label="Open menu">[ MENU ]</button>
    </nav>
  );
}
