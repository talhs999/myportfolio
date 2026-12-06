"use client";
import { useEffect, useRef, useState } from 'react';

const PARAGRAPH =
  "I'm Talha, a WordPress, full-stack and AI automation developer from Karachi, and Co-Founder of Luma Softs. I own projects end to end, from design to deployment. Need a website? Send me the details and I'll make a free homepage demo. Got a business problem? I'll build a free AI or software prototype. Simple as that.";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - r.top) / (vh + r.height * 0.35);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const words = PARAGRAPH.split(' ');
  const totalChars = PARAGRAPH.replace(/ /g, '').length;
  const lit = Math.floor(progress * 1.25 * totalChars);
  let counter = 0;

  return (
    <section ref={sectionRef} className="kai-wave-about" id="about" aria-label="About Talha">
      <div className="kai-wave-content">
        <p className="kai-wave-label">A BIT ABOUT TALHA</p>
        <p className="kai-wave-paragraph">
          {words.map((word, wi) => (
            <span key={wi} className="kai-wave-word">
              {word.split('').map((ch, ci) => {
                const idx = counter++;
                const on = idx < lit;
                const edge = Math.abs(idx - lit) < 6;
                return (
                  <span
                    key={ci}
                    className="kai-wave-char"
                    style={{
                      color: on ? '#090909' : 'rgba(232,0,0,0.32)',
                      transform: edge ? 'translateY(-4px)' : 'none',
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
      <span className="kai-wave-pill kai-wave-pill-a" aria-hidden="true">Built to convert</span>
      <span className="kai-wave-pill kai-wave-pill-b" aria-hidden="true">Less busywork</span>
      <span className="kai-wave-pill kai-wave-pill-c" aria-hidden="true">Pixel picky</span>
    </section>
  );
}
