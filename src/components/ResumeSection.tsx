"use client";
import { withBase } from '../data/portfolio';

const resumeItems = [
  { num: '01', topic: 'LUMA SOFTS', summary: 'Co-Founder · 2024–Present' },
  { num: '02', topic: 'HAKAM TECH SOL', summary: 'WP Dev & Designer · 2025–Present' },
  { num: '03', topic: 'FREELANCE & FIVERR', summary: 'Web & Marketing · 2024–2025' },
  { num: '04', topic: 'ALL STUDENTS ACADEMY', summary: 'WP & DB Dev · 2023–2024' },
  { num: '05', topic: 'PIAIC & NED UNIV.', summary: 'Agentic AI & Cyber Security' },
  { num: '06', topic: 'CERTIFICATIONS', summary: 'Anthropic · Google · HP · PITP' },
];

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="bg-[#f9f1e7] text-[#090909] py-20 sm:py-32 px-6 border-t border-[#090909]/10 overflow-hidden"
      aria-labelledby="kai-resume-title"
    >
      <div className="max-w-[1070px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.08fr] gap-12 lg:gap-24 items-center">
        {/* Left Column */}
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#090909] flex items-center gap-3">
            CURRICULUM VITAE
          </p>

          <h2
            id="kai-resume-title"
            className="font-barabara text-[clamp(56px,7.9vw,108px)] font-black leading-[0.95] tracking-[0.015em] text-[#090909] mt-8 mb-7 inline-block"
            style={{
              textShadow:
                '1px 2px #ffc7c6, 2px 3px #f66e6d, 3px 4px #e80000, 4px 5px #b60000, 5px 6px #810000, 8px 15px 17px rgba(92,0,0,0.15)',
            }}
          >
            MY <br />
            RESUME<span className="text-[#e80000]">.</span>
          </h2>

          <p className="text-[15px] text-[#5b554d] leading-[1.75] max-w-[340px]">
            WordPress, full-stack &amp; AI automation developer based in Karachi, Pakistan. Co-Founder of Luma Softs, owning builds end to end from design to production.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-7 text-[9px] font-extrabold uppercase tracking-[0.075em] text-[#8b8177]">
            <span>KARACHI, PK</span>
            <span>·</span>
            <span>PIAIC AGENTIC AI</span>
            <span>·</span>
            <span>NED CYBER SECURITY</span>
          </div>

          <a
            href={withBase('/resume/Talha_Khan_CV.pdf')}
            download="Muhammad_Talha_Khan_CV.pdf"
            className="kai-hire-btn mt-8"
            style={{ justifySelf: 'start', fontSize: 'clamp(19px, 2.05vw, 30px)' }}
          >
            <span>DOWNLOAD RESUME</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href={withBase('/resume/Talha_Khan_CV.pdf')}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-xs text-[#625b53] underline underline-offset-4 hover:text-[#e80000]"
          >
            Preview PDF in browser
          </a>
        </div>

        {/* Right Index Column */}
        <div className="flex flex-col gap-2">
          {resumeItems.map((item) => (
            <div
              key={item.num}
              className="grid grid-cols-[34px_minmax(0,1fr)_auto] items-baseline gap-4 py-4 border-b border-[#090909]/10"
            >
              <span className="text-[10px] font-black tracking-[0.12em] text-[#e80000]">
                {item.num}
              </span>
              <span className="font-barabara text-[clamp(18px,2.2vw,24px)] tracking-[0.015em] text-[#090909]">
                {item.topic}
              </span>
              <span className="text-xs text-[#82786f] whitespace-nowrap">
                {item.summary}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
