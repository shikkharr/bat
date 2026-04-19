'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const sentence = "SHIKHAR SINGH";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [isOn, setIsOn] = useState(false);
  const [booting, setBooting] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(sentence.slice(0, i));
      i++;
      if (i > sentence.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handlePower = () => {
    if (!isOn) {
      setBooting(true);
      setIsOn(true);
      setTimeout(() => setBooting(false), 1200);
    } else {
      setIsOn(false);
      setBooting(false);
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center px-6 md:px-20 pt-20">
      <div className="flex-1 flex flex-col justify-center space-y-6 z-10 w-full">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="font-tactical text-terminal-green text-sm tracking-widest uppercase"
        >
          &gt; location : Lucknow, Uttar Pradesh
        </motion.p>

        <h1 className="font-cinematic text-6xl md:text-9xl text-white uppercase tracking-tighter">
          {typed}
          <motion.span
            animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-4 h-[1em] bg-bat-silver ml-2 align-middle"
          />
        </h1>

        <motion.h2
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="font-tactical text-kevlar-light text-xl md:text-2xl uppercase"
        >
          {"Full Stack Developer".split("").map((char, index) => (
            <span
              key={index}
              className="transition-all duration-500 hover:duration-75 hover:text-bat-silver hover:drop-shadow-[0_0_12px_rgba(192,192,192,0.8)] cursor-default"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="font-tactical text-sm text-gray-400 max-w-md lowercase"
        >
          I am a full stack developer with a passion for building innovative and user-friendly applications.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}
          href="https://drive.google.com/file/d/1qbPV-p2Qh2cGjv-yrqLdiLQsshcI5EXP/view?usp=sharing"
          className="w-max px-8 py-4 bg-transparent border border-bat-silver text-bat-silver font-tactical text-sm hover:bg-bat-silver hover:text-deep-shadow transition-colors"
        >
          Download CV
        </motion.a>
      </div>

      {/* Right half — interactive laptop + power button, no box/border */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="flex-1 flex items-center justify-center relative mt-12 md:mt-0"
      >
        <div className="flex items-end gap-6 md:gap-8">
          {/* Laptop assembly */}
          <div className="relative">
            {/* Ambient screen glow */}
            <AnimatePresence>
              {isOn && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute -inset-8 md:-inset-12 rounded-full pointer-events-none z-0"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(245,190,85,0.12) 0%, rgba(30,58,95,0.08) 40%, transparent 70%)',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Screen */}
            <div className="relative z-10">
              <div
                className="w-64 h-40 md:w-[22rem] md:h-56 rounded-t-md overflow-hidden relative"
                style={{
                  background: '#0a0a0a',
                  border: '2px solid #2a2a2a',
                  borderBottom: 'none',
                }}
              >
                {/* Screen bezel inner */}
                <div className="absolute inset-[3px] rounded-t-sm overflow-hidden bg-black">
                  {/* Off state — blank dark screen */}
                  <div className="absolute inset-0 bg-[#050505]" />

                  {/* Boot flicker */}
                  <AnimatePresence>
                    {booting && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.3, 1, 0.6, 1] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, times: [0, 0.1, 0.2, 0.4, 0.5, 0.7] }}
                        className="absolute inset-0 bg-white/5 z-30"
                      />
                    )}
                  </AnimatePresence>

                  {/* Wallpaper — shown when on */}
                  <AnimatePresence>
                    {isOn && (
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.6, delay: booting ? 0.8 : 0 }}
                        className="absolute inset-0 z-10"
                      >
                        <img
                          src="/icons/img1.png"
                          alt="Gotham wallpaper"
                          className="w-full h-full object-cover"
                        />
                        {/* Subtle screen reflection */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Scan lines overlay when on */}
                  {isOn && (
                    <div
                      className="absolute inset-0 z-20 pointer-events-none opacity-[0.03]"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
                      }}
                    />
                  )}

                  {/* Webcam dot */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#1a1a1a] z-30 border border-[#333]" />
                </div>
              </div>

              {/* Screen chin / bottom bezel */}
              <div
                className="w-64 md:w-[22rem] h-3 md:h-4 rounded-b-sm relative"
                style={{
                  background: 'linear-gradient(to bottom, #1a1a1a, #111)',
                  border: '2px solid #2a2a2a',
                  borderTop: 'none',
                }}
              >
                {/* Brand notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 md:w-14 h-1 rounded-b bg-[#222]" />
              </div>

              {/* Hinge */}
              <div
                className="w-[108%] -ml-[4%] h-2 md:h-2.5 rounded-b-lg"
                style={{
                  background: 'linear-gradient(to bottom, #222, #0d0d0d)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                }}
              />

              {/* Keyboard base */}
              <div
                className="w-[112%] -ml-[6%] h-4 md:h-5 rounded-b-xl relative"
                style={{
                  background: 'linear-gradient(to bottom, #141414 0%, #0a0a0a 100%)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                }}
              >
                {/* Trackpad hint */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 md:w-20 h-2 md:h-2.5 rounded-t border border-b-0 border-[#222]" />
              </div>
            </div>

            {/* Table / desk surface */}
            <div className="relative mt-1">
              <div
                className="w-[140%] -ml-[20%] h-[3px]"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #333 20%, #444 50%, #333 80%, transparent 100%)',
                }}
              />
              <div
                className="w-[140%] -ml-[20%] h-[1px] mt-[1px]"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #222 30%, #222 70%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Power button */}
          <div className="flex flex-col items-center gap-2 pb-4 md:pb-6">
            <button
              onClick={handlePower}
              className="group relative w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none"
              style={{
                background: isOn
                  ? 'radial-gradient(circle, #1a3a1a 0%, #0a0a0a 70%)'
                  : 'radial-gradient(circle, #1a1a1a 0%, #0a0a0a 70%)',
                border: `1.5px solid ${isOn ? '#3abb3a55' : '#333'}`,
                boxShadow: isOn
                  ? '0 0 15px rgba(58,187,58,0.2), inset 0 0 8px rgba(58,187,58,0.05)'
                  : '0 0 8px rgba(0,0,0,0.3)',
              }}
              aria-label="Toggle laptop power"
            >
              {/* Power icon */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                className="transition-colors duration-300"
                style={{
                  stroke: isOn ? '#3abb3a' : '#555',
                  filter: isOn ? 'drop-shadow(0 0 4px rgba(58,187,58,0.5))' : 'none',
                }}
              >
                <line x1="12" y1="2" x2="12" y2="12" />
                <path d="M16.24 7.76a6 6 0 1 1-8.49 0" />
              </svg>

              {/* Pulse ring when on */}
              {isOn && (
                <motion.div
                  animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-green-500/30 pointer-events-none"
                />
              )}
            </button>
            <span
              className="font-tactical text-[10px] tracking-widest uppercase transition-colors duration-300"
              style={{ color: isOn ? '#3abb3a' : '#444' }}
            >
              {isOn ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
