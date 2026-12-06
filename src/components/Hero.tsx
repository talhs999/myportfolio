"use client";
import { useEffect, useRef } from 'react';
import { withBase } from '../data/portfolio';

const WAVE_D =
  'M-43.0867 292.81C179.631 174.299 464.078 116.458 712.699 90.6403C934.59 67.5984 1166.5 74.6231 1436.89 105.117';
const WAVE_TEXT = 'BUILT BY TALHA  •  LESS BUSYWORK. MORE BUSINESS.  •  ';

export default function Hero() {
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const mainRef = useRef<HTMLSpanElement>(null);
  const trail1Ref = useRef<HTMLSpanElement>(null);
  const trail2Ref = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  // Cursor reveal with lagging trails
  useEffect(() => {
    const target = { x: -999, y: -999, r: 0 };
    const t1 = { x: -999, y: -999, r: 0 };
    const t2 = { x: -999, y: -999, r: 0 };
    let raf = 0;

    const apply = (el: HTMLElement | null, p: { x: number; y: number; r: number }) => {
      if (!el) return;
      el.style.setProperty('--x', `${p.x}px`);
      el.style.setProperty('--y', `${p.y}px`);
      el.style.setProperty('--r', `${p.r}px`);
    };

    const loop = () => {
      t1.x += (target.x - t1.x) * 0.25;
      t1.y += (target.y - t1.y) * 0.25;
      t1.r += (target.r - t1.r) * 0.2;
      t2.x += (target.x - t2.x) * 0.1;
      t2.y += (target.y - t2.y) * 0.1;
      t2.r += (target.r - t2.r) * 0.12;
      apply(mainRef.current, target);
      apply(trail1Ref.current, t1);
      apply(trail2Ref.current, t2);
      if (dotRef.current) dotRef.current.style.transform = `translate(${target.x - 3.5}px, ${target.y - 3.5}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const stage = stageRef.current;
    if (!stage) return () => cancelAnimationFrame(raf);

    const move = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.r = Math.max(110, rect.width * 0.24);
    };
    const leave = () => {
      target.r = 0;
      setTimeout(() => {
        if (target.r === 0) {
          target.x = -999;
          target.y = -999;
        }
      }, 400);
    };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerdown', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerdown', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, []);

  // Magnetic portrait + headline tilt
  useEffect(() => {
    const area = areaRef.current;
    if (!area || window.matchMedia('(hover: none)').matches) return;
    const move = (e: MouseEvent) => {
      const r = area.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      if (portraitRef.current) portraitRef.current.style.transform = `translate(${nx * 18}px, ${ny * 14}px)`;
      if (headlineRef.current)
        headlineRef.current.style.transform = `translate(${nx * -14}px, ${ny * -10}px) rotateY(${nx * 8}deg) rotateX(${ny * -6}deg)`;
    };
    const leave = () => {
      if (portraitRef.current) portraitRef.current.style.transform = '';
      if (headlineRef.current) headlineRef.current.style.transform = '';
    };
    area.addEventListener('mousemove', move);
    area.addEventListener('mouseleave', leave);
    return () => {
      area.removeEventListener('mousemove', move);
      area.removeEventListener('mouseleave', leave);
    };
  }, []);

  // Scrolling text along wave path
  useEffect(() => {
    let raf = 0;
    let offset = 0;
    let seg = 0;
    const loop = () => {
      if (!seg && textRef.current) {
        const len = textRef.current.getComputedTextLength();
        seg = len / 4;
      }
      if (seg) {
        offset -= 1.4;
        if (offset <= -seg) offset += seg;
        textPathRef.current?.setAttribute('startOffset', String(offset));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <section id="top" className="kai-hero" aria-labelledby="kai-hero-heading">
        <div className="kai-magnetic-area" ref={areaRef}>
          <div className="kai-hero-grid">
            <div className="kai-hero-image kai-portrait-entrance">
              <div className="kai-magnet-portrait" ref={portraitRef}>
                <button
                  type="button"
                  className="kai-reveal"
                  aria-label="Hover over Talha to reveal the real photograph"
                >
                  <span className="kai-reveal-stage" ref={stageRef}>
                    {/* MAIN: Helmet image */}
                    <img
                      className="kai-reveal-base"
                      src={withBase('/hover-nobg.png')}
                      alt="Talha Khan wearing helmet"
                      draggable={false}
                    />
                    {/* BACK / REVEAL: Real photo inside cream-backed mask */}
                    <span ref={trail2Ref} className="kai-reveal-layer kai-trail-two" aria-hidden="true">
                      <img src={withBase('/image-nobg.png')} alt="" draggable={false} className="w-full h-full object-contain object-bottom block" />
                    </span>
                    <span ref={trail1Ref} className="kai-reveal-layer kai-trail-one" aria-hidden="true">
                      <img src={withBase('/image-nobg.png')} alt="" draggable={false} className="w-full h-full object-contain object-bottom block" />
                    </span>
                    <span ref={mainRef} className="kai-reveal-layer kai-main-layer" aria-hidden="true">
                      <img src={withBase('/image-nobg.png')} alt="" draggable={false} className="w-full h-full object-contain object-bottom block" />
                    </span>
                    <span ref={dotRef} className="kai-cursor-dot" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="kai-hero-copy kai-copy-entrance">
              <div className="kai-magnet-headline" ref={headlineRef}>
                <h1 id="kai-hero-heading" className="kai-hero-heading">
                  <span className="kai-heading-hello">HEY, I&apos;M</span>
                  <strong className="kai-heading-name">TALHA</strong>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curved red wave strip with scrolling text */}
      <section className="kai-wave-strip" aria-label="Built by Talha. Less busywork. More business.">
        <svg viewBox="0 0 1440 370" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <path id="talha-wave-curve" d={`${WAVE_D} L 5000 507`} fill="none" />
            <mask id="talha-wave-mask" maskUnits="userSpaceOnUse" x="-400" y="-400" width="2300" height="1200">
              <path d={WAVE_D} fill="none" stroke="white" strokeWidth="220" strokeLinecap="round" strokeLinejoin="round" />
            </mask>
          </defs>
          <path d={WAVE_D} className="kai-wave-strip-band" fill="none" strokeWidth="154" strokeLinecap="round" strokeLinejoin="round" />
          <g mask="url(#talha-wave-mask)">
            <text ref={textRef} className="kai-wave-strip-text" fontSize="80" dominantBaseline="central">
              <textPath ref={textPathRef} href="#talha-wave-curve" startOffset="0">
                {WAVE_TEXT.repeat(4)}
              </textPath>
            </text>
          </g>
        </svg>
      </section>
    </>
  );
}
