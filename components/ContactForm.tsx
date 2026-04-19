'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message encrypted and sent to Batcave secure servers.');
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-20 max-w-4xl mx-auto w-full">
      <div className="bg-kevlar-dark border border-bat-silver/30 p-8 shadow-[0_0_30px_rgba(250,204,21,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-bat-silver/10 blur-3xl rounded-full" />

        <h3 className="font-cinematic text-4xl text-white uppercase mb-8 flex items-center gap-4 relative z-10">
          <span className="text-bat-silver">{"//"}</span> Secure Comms
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-tactical text-xs text-terminal-green uppercase">Alias / Name</label>
              <input id="name" required type="text" className="bg-deep-shadow border border-kevlar-light focus:border-bat-silver text-white px-4 py-3 font-tactical text-sm outline-none transition-colors"
                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-tactical text-xs text-terminal-green uppercase">Email</label>
              <input id="email" required type="email" className="bg-deep-shadow border border-kevlar-light focus:border-bat-silver text-white px-4 py-3 font-tactical text-sm outline-none transition-colors"
                value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="font-tactical text-xs text-terminal-green uppercase">Digits (Phone Number)</label>
            <input id="phone" type="tel" className="bg-deep-shadow border border-kevlar-light focus:border-bat-silver text-white px-4 py-3 font-tactical text-sm outline-none transition-colors"
              value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-tactical text-xs text-terminal-green uppercase">Your Message</label>
            <textarea id="message" required rows={5} className="bg-deep-shadow border border-kevlar-light focus:border-bat-silver text-white px-4 py-3 font-tactical text-sm outline-none transition-colors resize-none"
              value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <button type="submit" className="self-start px-8 py-3 bg-bat-silver text-deep-shadow font-tactical text-sm font-bold hover:bg-white transition-colors mt-4">
            TRANSMIT
          </button>
        </form>
      </div>
    </section>
  );
}
