import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = ['Home', 'Tech', 'Projects', 'Contact'];
  const socialLinks = [
    { faviconSrc: '/icons/git.png', name: 'GitHub', url: 'https://github.com/shikkharr' },
    { faviconSrc: '/icons/linkedin.svg', name: 'LinkedIn', url: 'https://www.linkedin.com/in/shikkharr/' },
    { faviconSrc: '/icons/snap.svg', name: 'Snapchat', url: 'https://www.snapchat.com/add/shikharrrr_01' }
  ];

  return (
    <footer className="w-full border-t border-kevlar-light/30 bg-deep-shadow py-12 px-6 md:px-20 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">

        {/* Brand & Ops Info */}
        <div className="flex flex-col gap-4 max-w-sm">
          <span className="font-cinematic text-3xl tracking-widest text-white uppercase">
            I AM OR AM I?
          </span>
          <p className="font-tactical text-xs text-gray-400 capitalize leading-relaxed">
            Part time Full Stack Developer / Full time Batman. Building future, one line of code at a time.
          </p>
          <span className="font-tactical text-xs text-terminal-green uppercase mt-2">
            // Over n Out.
          </span>
        </div>

        {/* Links Grid */}
        <div className="flex gap-16 md:gap-24">
          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <span className="font-tactical text-xs text-bat-silver uppercase tracking-widest mb-1">Directory</span>
            <div className="flex flex-col gap-3">
              {navLinks.map(link => (
                <Link key={link} href={`#${link.toLowerCase()}`} className="font-tactical text-sm text-gray-400 hover:text-white transition-colors uppercase flex items-center gap-2">
                  <span className="text-bat-silver opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Comms */}
          <div className="flex flex-col gap-4">
            <span className="font-tactical text-xs text-bat-silver uppercase tracking-widest mb-1">Comms Network</span>
            <div className="flex flex-col gap-3">
              {socialLinks.map(social => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="font-tactical text-sm text-gray-400 hover:text-white transition-colors uppercase flex items-center gap-3 group">
                  <img src={social.faviconSrc} alt={social.name} className="w-5 h-5 object-contain brightness-0 invert opacity-50 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100 transition-all duration-300" />
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto w-full h-px bg-kevlar-light/30 my-8" />

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-tactical text-xs text-gray-500 uppercase tracking-widest">
          © {currentYear} Shikhar Singh. All rights reserved.
        </span>
        <span className="font-tactical text-xs text-bat-silver/50 tracking-widest uppercase">
          Classification: Top Secret
        </span>
      </div>
    </footer>
  );
}
