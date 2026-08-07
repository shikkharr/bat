'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const featuredProjects = [
  {
    id: 1,
    title: "Bling Farms - Ecommerce App",
    description: "Blingfarms is an e-commerce platform for buying and selling organic farm products . It allows users to browse through a wide range of organic products, view detailed information about each product, and contact the seller to make a purchase. It has razorpay payment gateway integration.",
    tech: ["Next.js", "MongoDB", "Socket.IO", "Razorpay"],
    image: "/icons/blingfarms.png",
    href: "https://blingfarms.in"
  },
  {
    id: 2,
    title: "CrowdCraft | Social Platform",
    description: "A real-time social app where users can send friend requests, share posts on a feed, and message each other 1-on-1 or in groups. It also features smooth, high-quality live video calling built directly into the platform.",
    tech: ["React", "Node.js", "WebRTC", "Socket.IO", "TailwindCSS"],
    image: "/icons/crowdcraft.png",
    github: "https://github.com/shikharsingh/crowdcraft"
  }
];

function ProjectCard({ project, idx }: { project: typeof featuredProjects[0], idx: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const linkUrl = project.href || project.github;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.2, duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="relative bg-kevlar-dark border border-kevlar-light/20 flex flex-col group overflow-hidden transition-all duration-500 hover:border-bat-silver/40 hover:shadow-[0_0_30px_rgba(192,192,192,0.1)]"
    >
      {/* Scroll Effect Image Container */}
      <div ref={ref} className="relative h-64 md:h-80 w-full overflow-hidden bg-black/50 border-b border-kevlar-light/20">
        <div className="absolute inset-0 bg-tactical-blue/10 mix-blend-overlay z-10 opacity-30 group-hover:opacity-0 transition-opacity duration-700" />
        <motion.img
          style={{ y }}
          src={project.image}
          alt={project.title}
          className="absolute w-full h-[130%] -top-[15%] object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 ease-in-out"
        />
      </div>

      {/* Info Stack */}
      <div className="p-8 flex flex-col gap-6 flex-1 bg-gradient-to-t from-deep-shadow to-transparent">
        <div className="flex justify-between items-start gap-4">
          <h4 className="font-cinematic text-3xl text-white uppercase group-hover:text-bat-silver transition-colors tracking-wide leading-none">
            {project.title}
          </h4>
          {linkUrl && (
            <a href={linkUrl} target="_blank" rel="noreferrer" className="text-kevlar-light hover:text-bat-silver hover:drop-shadow-[0_0_12px_rgba(192,192,192,0.8)] transition-all duration-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 hover:scale-110 transition-transform">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}
        </div>

        <p className="font-tactical text-gray-400 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Shining Silver Tech Stack */}
        <div className="flex flex-wrap gap-3 mt-auto pt-4">
          {project.tech.map(tech => (
            <span
              key={tech}
              className="text-xs font-tactical px-3 py-1.5 bg-transparent text-bat-silver border border-bat-silver/30 shadow-[0_0_8px_rgba(192,192,192,0.1)] hover:shadow-[0_0_15px_rgba(192,192,192,0.7)] hover:border-bat-silver hover:-translate-y-0.5 transition-all duration-300 cursor-default uppercase"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-20 max-w-7xl mx-auto w-full">
      <h3 className="font-cinematic text-4xl text-white uppercase mb-12 flex items-center gap-4">
        <span className="text-bat-silver drop-shadow-[0_0_8px_rgba(192,192,192,0.8)]">{"//"}</span> Classified Projects
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {featuredProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} idx={idx} />
        ))}
      </div>
    </section>
  );
}
