"use client";
import { useEffect, useRef, useState } from 'react';

const ROAD_D =
  'M 220 40 C 650 80, 780 240, 680 340 C 560 460, 200 440, 240 620 C 280 780, 740 760, 720 930 C 700 1080, 320 1090, 260 1160';

const serviceStops = [
  {
    num: '01',
    align: 'right',
    title: 'WEBSITES',
    examples: 'WordPress · Next.js · WooCommerce · Shopify · SEO-ready builds',
    getText: 'Fast, responsive websites built around your business.',
    handleText: 'I plan, design, build, test and launch the website.',
    cta: 'Plan my website',
  },
  {
    num: '02',
    align: 'left',
    title: 'WEB APPLICATIONS',
    examples: 'Admin portals · POS systems · SaaS dashboards · Prisma & PostgreSQL',
    getText: 'Custom applications that simplify everyday business operations.',
    handleText: 'I architect workflows, databases, integrations and production builds.',
    cta: 'Plan my web app',
  },
  {
    num: '03',
    align: 'right',
    title: 'AI & AUTOMATION',
    examples: 'WhatsApp AI agents · n8n workflows · Gemini & MCP · Python ML',
    getText: 'Autonomous chatbots and workflows that save hours every week.',
    handleText: 'I connect LLMs, APIs, Google Sheets and WhatsApp end to end.',
    cta: 'Plan my AI agent',
  },
  {
    num: '04',
    align: 'left',
    title: 'UI/UX & MARKETING',
    examples: 'Figma UI/UX · Custom WP Plugins · Branding · Google Ads & SEO',
    getText: 'Cohesive product interfaces and campaigns designed to convert.',
    handleText: 'I design graphics, custom plugins, landing pages and growth funnels.',
    cta: 'Plan my brand',
  },
];

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [carState, setCarState] = useState({ x: 220, y: 40, angle: 0 });

  useEffect(() => {
    const updateRoad = () => {
      const track = trackRef.current;
      const path = pathRef.current;
      if (!track || !path) return;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.65 - rect.top) / Math.max(1, rect.height - vh * 0.2);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);

      const totalLen = path.getTotalLength();
      const currentLen = totalLen * clamped;
      const pt = path.getPointAtLength(currentLen);
      const ahead = path.getPointAtLength(Math.min(totalLen, currentLen + 4));
      const behind = path.getPointAtLength(Math.max(0, currentLen - 4));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
      setCarState({ x: pt.x, y: pt.y, angle });
    };

    updateRoad();
    window.addEventListener('scroll', updateRoad, { passive: true });
    window.addEventListener('resize', updateRoad);
    return () => {
      window.removeEventListener('scroll', updateRoad);
      window.removeEventListener('resize', updateRoad);
    };
  }, []);

  return (
    <section
      id="services"
      className="bg-[#f9f1e7] text-[#090909] py-24 px-5 sm:px-10 lg:px-20 overflow-hidden relative isolate border-t border-[#090909]/10"
      aria-labelledby="kai-services-heading"
    >
      <div className="max-w-[1380px] mx-auto">
        <p className="text-[11px] font-black tracking-[0.18em] uppercase flex items-center gap-3 mb-9">
          <span className="inline-block w-[30px] h-[3px] bg-[#e80000]" />
          02 / SERVICES
        </p>

        <div className="max-w-[1120px] mb-10">
          <h2
            id="kai-services-heading"
            className="font-barabara text-[clamp(60px,11vw,160px)] font-black leading-[0.78] tracking-[-0.05em] flex flex-col m-0"
          >
            <span
              className="block w-max max-w-full text-[#090909]"
              style={{ textShadow: '5px 6px 0 rgba(9,9,9,0.12)' }}
            >
              THINGS
            </span>
            <span
              className="block w-max max-w-full text-[#e80000] mt-[0.13em] ml-[clamp(44px,12vw,180px)]"
              style={{ textShadow: '5px 6px 0 rgba(9,9,9,0.78)' }}
            >
              I BUILD.
            </span>
          </h2>
          <p className="text-[#56514b] text-[15px] font-semibold leading-[1.7] max-w-[460px] mt-9 ml-auto">
            From WordPress and Next.js platforms to WhatsApp AI automation — owned end to end from design to production.
          </p>
        </div>

        {/* Winding Road Track */}
        <div ref={trackRef} className="relative py-8 lg:py-12 min-h-[1120px]">
          {/* Desktop Winding Road SVG */}
          <svg
            viewBox="0 0 1000 1200"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
          >
            <path
              ref={pathRef}
              d={ROAD_D}
              fill="none"
              stroke="#d8d0c5"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={ROAD_D}
              fill="none"
              stroke="#e80000"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - progress}
            />
            <path
              d={ROAD_D}
              fill="none"
              stroke="#090909"
              strokeWidth="2"
              strokeDasharray="10 12"
              strokeLinecap="round"
            />
            <g transform={`translate(${carState.x}, ${carState.y}) rotate(${carState.angle})`}>
              <rect x="-19" y="-11" width="38" height="22" rx="6" fill="#090909" />
              <rect x="-9" y="-8" width="17" height="16" rx="3" fill="#55514d" />
              <rect x="10" y="-7" width="4" height="14" rx="1.5" fill="#DCD6CC" />
              <rect x="-20" y="-7" width="3" height="5" rx="1" fill="#E80000" />
              <rect x="-20" y="2" width="3" height="5" rx="1" fill="#E80000" />
            </g>
          </svg>

          {/* Alternating Service Stops */}
          <div className="relative z-10 flex flex-col gap-10 lg:gap-14">
            {serviceStops.map((stop) => (
              <div
                key={stop.num}
                className={`w-full flex items-center lg:h-[260px] ${
                  stop.align === 'right' ? 'lg:justify-end' : 'lg:justify-start'
                }`}
              >
                <article className="w-full lg:w-[44%] bg-[#090909] text-[#f9f1e7] border border-[#090909]/25 rounded-[19px] p-7 relative shadow-[0_18px_26px_-22px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 hover:shadow-[0_25px_37px_-23px_rgba(0,0,0,0.5)] transition-all">
                  <span
                    aria-hidden="true"
                    className="font-barabara text-[clamp(29px,3.5vw,50px)] leading-none text-[#f9f1e7] absolute top-4 right-6"
                    style={{ textShadow: '3px 3px #e80000, 6px 6px #510000' }}
                  >
                    {stop.num}
                  </span>

                  <h3 className="font-barabara text-[clamp(25px,2.5vw,38px)] leading-[1.05] tracking-[-0.03em] m-0 mr-14 mb-2">
                    {stop.title}
                  </h3>
                  <p className="text-[#d3cac1] text-xs font-semibold leading-relaxed mb-4">
                    {stop.examples}
                  </p>

                  <div className="border-t border-[#49433e] pt-3 pb-2 space-y-2">
                    <p className="flex items-baseline gap-2.5 text-xs leading-snug m-0">
                      <strong className="text-[#ff4545] text-[10px] font-black tracking-[0.04em] whitespace-nowrap">
                        WHAT YOU GET
                      </strong>
                      <span className="text-[#f2eae1]">{stop.getText}</span>
                    </p>
                    <p className="flex items-baseline gap-2.5 text-xs leading-snug m-0">
                      <strong className="text-[#ff4545] text-[10px] font-black tracking-[0.04em] whitespace-nowrap">
                        I HANDLE
                      </strong>
                      <span className="text-[#f2eae1]">{stop.handleText}</span>
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 text-[#f9f1e7] border-b-2 border-[#e80000] pt-1.5 pb-1 mt-1 text-xs font-black hover:text-[#ff6969] hover:gap-4 transition-all"
                  >
                    <span>{stop.cta}</span>
                    <span className="text-[#ff3a3a] text-base leading-none" aria-hidden="true">↗</span>
                  </a>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
