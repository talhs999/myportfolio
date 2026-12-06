"use client";
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const experiences = [
  {
    role: 'Co-Founder & Lead Full-Stack / AI Developer',
    company: 'Luma Softs (lumasofts.com)',
    period: '2024 – PRESENT',
    description:
      'Co-founded Luma Softs alongside Mustufa Ali & Arhum Noman. Architecting Next.js platforms, custom WordPress & WooCommerce stores, Agentic AI workflows, and technical SEO (GEO) systems.',
  },
  {
    role: 'WordPress Developer & Graphic Designer',
    company: 'Hakam Tech SOL',
    period: '2024 – PRESENT',
    description:
      'Website design and full-stack WordPress development, brand identity systems, and social media visual direction for international clients.',
  },
  {
    role: 'WordPress Developer & Graphic Designer',
    company: 'All Students Academy',
    period: '2023 – 2024',
    description:
      'Built and maintained educational web platforms, managed SQL databases and backups, and designed digital marketing campaigns.',
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#090909] text-[#f9f1e7] py-24 sm:py-32 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-[1510px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#e80000] mb-3">
              06 / EXPERIENCE
            </p>
            <h2 className="font-barabara text-5xl sm:text-7xl leading-[0.88] tracking-tight">
              WHERE I&apos;VE BUILT<span className="text-[#e80000]">.</span>
            </h2>
          </div>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#f9f1e7] text-[#090909] text-xs font-extrabold uppercase tracking-[0.08em] hover:bg-[#e80000] hover:text-[#f9f1e7] transition-colors w-fit"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="border-t border-white/15">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="py-8 sm:py-10 border-b border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-3">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e80000]">
                  {exp.period}
                </span>
                <p className="text-sm font-bold text-white/75 mt-1">{exp.company}</p>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-barabara text-2xl sm:text-3xl text-[#f9f1e7]">
                  {exp.role}
                </h3>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
