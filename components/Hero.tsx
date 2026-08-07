'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import ChatbotPanel from './ChatbotPanel';

const sentence = "SHIKHAR SINGH";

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
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-stretch px-6 md:px-20 pt-20 gap-6 md:gap-10">
      {/* Left half — identity + info */}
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

      {/* Right half — Batcave AI chatbot */}
      <div className="flex-1 flex items-center justify-center w-full">
        <ChatbotPanel />
      </div>
    </section>
  );
}