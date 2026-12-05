"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ExternalLink, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Tech', href: '/#skills' },
  { label: 'Projects', href: '/#work' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#030712]/85 backdrop-blur-md border-b border-[#38bdf8]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Custom "Talha" Logo */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="Talha Home">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
          >
            <rect
              x="1"
              y="1"
              width="34"
              height="34"
              rx="10"
              fill="#09101f"
              stroke="url(#talha_logo_grad)"
              strokeWidth="1.5"
            />
            <path
              d="M10 12H26M18 12V25"
              stroke="url(#talha_logo_grad)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="24" cy="23" r="2.2" fill="#22d3ee" />
            <defs>
              <linearGradient id="talha_logo_grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22d3ee" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-extrabold text-xl tracking-tight text-white">
            Talha<span className="text-[#22d3ee]">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[#94a3b8] hover:text-[#22d3ee] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border border-[#38bdf8]/35 text-[#38bdf8] hover:bg-[#38bdf8]/10 transition-all"
          >
            <span>LumaSoft.com</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={CONTACT_INFO.whatsappPrimary.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#25d366] text-[#03150a] hover:bg-[#2be470] transition-all"
          >
            <MessageCircle size={14} />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg border border-[#38bdf8]/25 text-white hover:bg-[#38bdf8]/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#060b19] border-b border-[#38bdf8]/20 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#cbd5e1] hover:text-[#22d3ee] py-1"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href={CONTACT_INFO.whatsappPrimary.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-bold bg-[#25d366] text-[#03150a]"
            >
              <MessageCircle size={15} />
              <span>WhatsApp: {CONTACT_INFO.whatsappPrimary.display}</span>
            </a>
            <a
              href={CONTACT_INFO.agencyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold border border-[#38bdf8]/40 text-[#38bdf8]"
            >
              <span>LumaSofts.com</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
