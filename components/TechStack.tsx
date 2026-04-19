'use client';
import { motion } from 'framer-motion';
import { techStack } from '@/src/lib/techStack';

const MarqueeRow = ({ skills, direction = 'left' }: { skills: typeof techStack, direction?: 'left' | 'right' }) => (
  <div className="relative flex overflow-hidden w-full group py-4">
    <div className={`flex w-[200%] gap-6 ${direction === 'left' ? 'animate-[marqueeLeft_30s_linear_infinite]' : 'animate-[marqueeRight_30s_linear_infinite]'} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}>
      {[...skills, ...skills].map((skill, idx) => (
        <motion.div
          key={`${skill.slug}-${idx}`}
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(192, 192, 192, 0.4)" }}
          className="flex-shrink-0 flex flex-col items-center justify-center gap-4 bg-kevlar-dark border border-kevlar-light rounded-sm cursor-crosshair w-32 h-32"
        >
          <img 
            src={skill.faviconSrc} 
            alt={skill.displayName} 
            className="w-12 h-12 object-contain"
          />
          <span className="font-tactical text-xs text-center text-gray-300 uppercase tracking-widest">{skill.displayName}</span>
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
    <section id="tech" className="py-24 relative overflow-hidden px-4 md:px-20 border-y border-kevlar-light/20 bg-deep-shadow/50">
      <div className="max-w-7xl mx-auto w-full">
        <h3 className="font-cinematic text-4xl text-white uppercase text-center mb-16 flex items-center justify-center gap-4">
          <span className="text-terminal-green">{"//"}</span> Tools & Technologies
        </h3>
        {/* Mask allows continuous scrolling to smoothly enter/exit the contained box without hard cuts from the exact edge of the screen */}
        <div className="flex flex-col gap-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <MarqueeRow skills={row1} direction="left" />
          <MarqueeRow skills={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
