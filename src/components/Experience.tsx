"use client";
import { Briefcase, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const experiences = [
  {
    role: 'Co-Founder & Lead Full-Stack / AI Developer',
    company: 'Luma Softs (lumasofts.com)',
    period: '2024 – Present',
    points: [
      'Co-founded Luma Softs alongside Mustufa Ali & Arhum Noman to deliver custom web & software solutions.',
      'Architecting Next.js web apps, WordPress & WooCommerce stores, and Agentic AI WhatsApp workflows.',
      'Managing client delivery, UI/UX systems, and technical SEO (GEO) growth strategies.',
    ],
  },
  {
    role: 'WordPress Developer & Graphic Designer',
    company: 'Hakam Tech SOL',
    period: '2024 – Present',
    points: [
      'End-to-end website design and full-stack WordPress development for international clients.',
      'Brand identity systems, social media visual direction, and responsive UI design.',
    ],
  },
  {
    role: 'WordPress Developer & Graphic Designer',
    company: 'All Students Academy',
    period: '2023 – 2024',
    points: [
      'Developed and maintained educational web platforms with SQL database management and backups.',
      'Designed digital marketing creatives and high-conversion landing pages.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050a18] border-t border-[#38bdf8]/10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <p className="text-sm sm:text-base text-[#38bdf8] uppercase tracking-wider font-semibold">
              What I have done so far
            </p>
            <h2 className="text-white font-black md:text-[52px] sm:text-[42px] text-[32px] mt-1">
              Work Experience.
            </h2>
          </div>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0ea5e9] text-white font-semibold text-sm hover:bg-[#38bdf8] transition-colors"
          >
            <span>Connect on LinkedIn</span>
            <ExternalLink size={15} />
          </a>
        </div>

        <div className="relative border-l-2 border-[#38bdf8]/30 ml-3 sm:ml-6 pl-7 sm:pl-10 flex flex-col gap-10">
          {experiences.map((exp, index) => (
            <div key={index} className="relative card-cyan-border rounded-2xl p-6 sm:p-8">
              <div className="absolute -left-[41px] sm:-left-[53px] top-8 w-5 h-5 rounded-full bg-[#22d3ee] border-4 border-[#050a18] shadow-[0_0_12px_#22d3ee]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#22d3ee]">
                {exp.period}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{exp.role}</h3>
              <p className="text-sm sm:text-base font-medium text-[#cbd5e1] flex items-center gap-2 mt-1">
                <Briefcase size={15} className="text-[#38bdf8]" /> {exp.company}
              </p>
              <ul className="mt-4 space-y-2 list-disc list-inside text-sm text-[#94a3b8]">
                {exp.points.map((pt, i) => (
                  <li key={i} className="leading-relaxed">{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
