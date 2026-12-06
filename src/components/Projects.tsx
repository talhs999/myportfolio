"use client";
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, Category, CONTACT_INFO, withBase } from '../data/portfolio';

type FilterTab = 'all' | Category;

const tabs: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'development', label: 'Websites' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'designing', label: 'Branding & UI' },
  { id: 'marketing', label: 'SEO & Growth' },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [marqueePaused, setMarqueePaused] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured);
  const filteredProjects =
    activeTab === 'all'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Selected Work Section — Exact 2-Column Zip Layout */}
      <section
        id="work"
        className="bg-[#f9f1e7] text-[#090909] py-20 sm:py-28 px-4 sm:px-10 lg:px-20 border-t border-[#090909]/15"
        aria-labelledby="kai-selected-work-heading"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="heading-3d-shell flex justify-center items-center pb-4 mb-10">
            <h2
              id="kai-selected-work-heading"
              className="heading-3d-red text-[clamp(44px,7.2vw,108px)] leading-[0.9] text-center"
            >
              SELECTED WORK
            </h2>
          </div>

          {/* Centered Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] border transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#090909] text-[#f9f1e7] border-[#090909]'
                    : 'bg-transparent text-[#090909] border-[#090909]/25 hover:border-[#090909]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 2-Column Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
            {filteredProjects.map((project, index) => (
              <a
                key={project.id}
                href={project.url || CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="group block min-w-0"
              >
                {/* Cover Frame with Light Sweep & Hover Pill */}
                <div className="relative aspect-[1.42] w-full rounded-[13px] bg-[#090909] overflow-hidden">
                  <img
                    src={withBase(project.image)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="light-sweep pointer-events-none absolute inset-0 z-10" />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-3 bg-[#090909] text-white rounded-full px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.13em] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>VISIT LIVE</span>
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Details Row */}
                <div className="flex items-center gap-3 pt-3.5">
                  <span className="text-xs font-bold text-[#9d968e] self-start mt-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-barabara text-[clamp(20px,1.7vw,26px)] leading-[1.1] text-[#090909] truncate">
                      {project.title}
                    </h3>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.11em] text-[#e80000] mt-1 truncate">
                      {project.source} • {project.tags.slice(0, 3).join(' / ')}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#e80000] text-white flex items-center justify-center flex-none group-hover:bg-[#090909] transition-colors">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Continuous Marquee Section (Exact Zip Style) */}
      <section
        id="case-studies"
        className="bg-[#f9f1e7] text-[#090909] py-20 sm:py-28 border-t border-[#090909]/10 overflow-hidden"
        aria-labelledby="case-studies-heading"
      >
        <div className="heading-3d-shell flex justify-center items-center px-4 mb-14">
          <h2
            id="case-studies-heading"
            className="heading-3d-red text-[clamp(40px,7.1vw,106px)] leading-[0.92] text-center"
          >
            CASE STUDIES
          </h2>
        </div>

        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
        >
          <div
            className="flex w-max animate-marquee-left gap-5 px-4"
            style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}
          >
            {[...featuredProjects, ...featuredProjects].map((proj, idx) => (
              <a
                key={`${proj.id}-${idx}`}
                href={proj.url || CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-[320px] sm:w-[340px] h-[390px] bg-[#090909] text-[#f9f1e7] border border-[#242424] rounded-2xl overflow-hidden flex flex-col justify-between flex-none group hover:border-[#e80000] transition-colors"
              >
                <div className="h-[195px] w-full overflow-hidden bg-black">
                  <img
                    src={withBase(proj.image)}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#e80000]">
                      {proj.source}
                    </span>
                    <h3 className="font-barabara text-2xl text-[#f9f1e7] mt-1.5 mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-[#bdb8b0] line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-extrabold uppercase tracking-wider text-white/80 group-hover:text-[#e80000]">
                    <span>VIEW CASE</span>
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
