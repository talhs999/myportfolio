"use client";
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const services = [
  {
    num: '01',
    title: 'Full-Stack Web & Next.js Apps',
    desc: 'Blazing-fast, SEO-ready React & Next.js web applications with clean TypeScript architecture and scalable backends.',
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js / PHP'],
  },
  {
    num: '02',
    title: 'WordPress, WooCommerce & Shopify',
    desc: 'Custom WordPress themes, bespoke plugins, and high-converting e-commerce stores built for effortless management.',
    tags: ['WordPress', 'WooCommerce', 'Shopify', 'Custom Plugins'],
  },
  {
    num: '03',
    title: 'Agentic AI & WhatsApp Automation',
    desc: 'Autonomous AI agents, RAG knowledge assistants, MCP servers, and n8n + WhatsApp Cloud API workflows.',
    tags: ['Python', 'MCP', 'LangChain', 'n8n / Gemini'],
  },
  {
    num: '04',
    title: 'UI/UX Design & Brand Identity',
    desc: 'Editorial interfaces, Figma design systems, corporate branding, and high-impact social media visuals.',
    tags: ['Figma', 'Photoshop', 'Design Systems', 'Branding'],
  },
  {
    num: '05',
    title: 'SaaS & Database Architecture',
    desc: 'Multi-tenant SaaS platforms, REST/GraphQL APIs, and optimized MySQL/SQL database engineering.',
    tags: ['SaaS', 'MySQL', 'API Design', 'Docker'],
  },
  {
    num: '06',
    title: 'Technical SEO (GEO) & Growth',
    desc: 'Generative Engine Optimization (GEO), schema markup, and automated lead-generation funnels.',
    tags: ['Technical SEO', 'GEO', 'Lead Funnels', 'Analytics'],
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section id="services" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#09090b] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#e5a93c] mb-3">
              Capabilities
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-white">
              What I <span className="font-serif italic font-normal lowercase text-white/70">Build.</span>
            </h2>
          </div>
          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/70 hover:text-[#e5a93c] transition-colors"
          >
            <span>Explore Agency Services at LumaSofts</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="border-t border-white/10">
          {services.map((service, index) => {
            const isActive = activeIdx === index;
            return (
              <div
                key={service.num}
                onMouseEnter={() => setActiveIdx(index)}
                onClick={() => setActiveIdx(index)}
                className={`border-b border-white/10 py-6 sm:py-8 px-3 sm:px-6 transition-colors cursor-pointer ${
                  isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="text-xs font-mono text-[#e5a93c]">{service.num}</span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border border-white/10 text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {isActive && (
                  <p className="mt-4 lg:pl-14 text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
                    {service.desc}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
