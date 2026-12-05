"use client";
import { useState } from 'react';
import { MessageCircle, Globe, ArrowUpRight, Phone, CheckCircle2, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import EarthCanvas from './canvas/EarthCanvas';
import StarsCanvas from './canvas/StarsCanvas';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Talha!%0AName: ${encodeURIComponent(name || 'Visitor')}%0AEmail: ${encodeURIComponent(email || 'Not provided')}%0AMessage: ${encodeURIComponent(message || 'Interested in working together.')}`;
    window.open(`https://wa.me/923162975195?text=${text}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#030712] border-t border-[#38bdf8]/15 overflow-hidden"
    >
      <StarsCanvas />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Contact Form + WhatsApp + LumaSofts */}
        <div className="lg:col-span-6 card-cyan-border rounded-3xl p-7 sm:p-9">
          <p className="text-sm text-[#38bdf8] uppercase tracking-wider font-semibold">
            Get in touch
          </p>
          <h2 className="text-white font-black md:text-[48px] sm:text-[38px] text-[30px] mt-1 mb-6">
            Contact.
          </h2>

          {/* Direct WhatsApp & LumaSofts Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <a
              href={CONTACT_INFO.whatsappPrimary.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#25d366]/15 border border-[#25d366]/40 hover:bg-[#25d366]/25 transition-all"
            >
              <MessageCircle size={20} className="text-[#25d366] flex-shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#25d366]">WhatsApp 1</p>
                <p className="text-sm font-bold text-white">{CONTACT_INFO.whatsappPrimary.display}</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.whatsappSecondary.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0ea5e9]/10 border border-[#38bdf8]/30 hover:bg-[#0ea5e9]/20 transition-all"
            >
              <Phone size={18} className="text-[#38bdf8] flex-shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#38bdf8]">WhatsApp 2</p>
                <p className="text-sm font-bold text-white">{CONTACT_INFO.whatsappSecondary.display}</p>
              </div>
            </a>
          </div>

          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full mb-7 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0ea5e9] text-white font-bold text-sm hover:bg-[#38bdf8] transition-all"
          >
            <Globe size={17} />
            <span>Contact on LumaSoft.com</span>
            <ArrowUpRight size={16} />
          </a>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <label className="flex flex-col">
              <span className="text-white font-medium text-sm mb-2">Your Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What's your good name?"
                className="bg-[#050b18] border border-[#38bdf8]/20 py-3.5 px-5 placeholder:text-[#64748b] text-white rounded-xl outline-none focus:border-[#22d3ee] font-medium text-sm"
              />
            </label>

            <label className="flex flex-col">
              <span className="text-white font-medium text-sm mb-2">Your Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="What's your email address?"
                className="bg-[#050b18] border border-[#38bdf8]/20 py-3.5 px-5 placeholder:text-[#64748b] text-white rounded-xl outline-none focus:border-[#22d3ee] font-medium text-sm"
              />
            </label>

            <label className="flex flex-col">
              <span className="text-white font-medium text-sm mb-2">Your Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
                className="bg-[#050b18] border border-[#38bdf8]/20 py-3.5 px-5 placeholder:text-[#64748b] text-white rounded-xl outline-none focus:border-[#22d3ee] font-medium text-sm"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#25d366] text-[#03150a] py-3.5 px-8 rounded-xl font-bold text-sm hover:bg-[#2be470] transition-all cursor-pointer w-fit"
            >
              <Send size={16} />
              <span>Send via WhatsApp</span>
            </button>

            {sent && (
              <p className="flex items-center gap-2 text-xs text-[#22d3ee]">
                <CheckCircle2 size={15} />
                <span>WhatsApp opened! You can also message {CONTACT_INFO.whatsappSecondary.display}.</span>
              </p>
            )}
          </form>
        </div>

        {/* Right: 3D Rotating Earth Canvas (from reference repo) */}
        <div className="lg:col-span-6 h-[380px] sm:h-[480px] lg:h-[560px]">
          <EarthCanvas />
        </div>
      </div>
    </section>
  );
}
