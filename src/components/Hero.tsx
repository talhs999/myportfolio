"use client";
import { motion } from 'framer-motion';
import { MessageCircle, ExternalLink, ArrowDown } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import ComputersCanvas from './canvas/ComputersCanvas';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-screen mx-auto overflow-hidden bg-[#030712] pt-24 pb-12 flex flex-col justify-between"
    >
      {/* Subtle cyan radial glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#0ea5e9]/15 blur-[130px]" />

      {/* Top Content Row */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Reference-style vertical cyan indicator + Heading */}
        <div className="lg:col-span-8 flex flex-row items-start gap-5">
          <div className="flex flex-col justify-center items-center mt-2">
            <div className="w-5 h-5 rounded-full bg-[#22d3ee] shadow-[0_0_20px_#22d3ee]" />
            <div className="w-1 sm:h-64 h-44 bg-gradient-to-b from-[#22d3ee] via-[#38bdf8]/50 to-transparent" />
          </div>

          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#38bdf8] mb-2">
              Co-Founder @ Luma Softs
            </p>
            <h1 className="font-black text-white lg:text-[68px] sm:text-[52px] text-[38px] leading-tight">
              Hi, I&apos;m <span className="text-[#22d3ee]">Talha Khan</span>
            </h1>
            <p className="text-[#cbd5e1] font-medium lg:text-[22px] sm:text-[18px] text-[15px] leading-relaxed mt-3 max-w-2xl">
              Full-Stack Developer, UI/UX Designer &amp; Agentic AI Engineer.
              <br className="hidden sm:block" />I build modern web platforms, WordPress stores &amp; AI automations.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={CONTACT_INFO.whatsappPrimary.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25d366] text-[#03150a] font-bold text-sm hover:bg-[#2be470] transition-all"
              >
                <MessageCircle size={17} />
                <span>WhatsApp ({CONTACT_INFO.whatsappPrimary.display})</span>
              </a>

              <a
                href={CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0ea5e9] text-white font-bold text-sm hover:bg-[#38bdf8] transition-all shadow-lg shadow-[#0ea5e9]/25"
              >
                <span>Contact on LumaSoft</span>
                <ExternalLink size={16} />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#38bdf8]/35 text-[#e0f2fe] font-semibold text-sm hover:bg-[#38bdf8]/10 transition-all"
              >
                <span>View Projects</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Clean Portrait Card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden card-cyan-border">
            <img
              src="/image-nobg.png"
              alt="Muhammad Talha Khan"
              className="w-full h-full object-cover object-top"
              style={{ transform: 'scaleX(-1)' }}
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030712] via-[#030712]/70 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Talha Khan</span>
              <span className="text-[11px] font-medium text-[#22d3ee]">Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Interactive Desktop PC Canvas (from reference repo) */}
      <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[480px] mt-2">
        <ComputersCanvas />
      </div>

      {/* Scroll Down Indicator */}
      <div className="w-full flex justify-center items-center z-20 mt-2">
        <a
          href="#about"
          aria-label="Scroll to About"
          className="w-[34px] h-[58px] rounded-3xl border-2 border-[#38bdf8]/50 flex justify-center items-start p-2 hover:border-[#22d3ee] transition-colors"
        >
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
            className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]"
          />
        </a>
      </div>
    </section>
  );
}
