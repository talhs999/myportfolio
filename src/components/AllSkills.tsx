"use client";
import React, { useRef, useState } from 'react';
import {
  SiWordpress, SiElementor, SiWoocommerce, SiShopify, SiWix,
  SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiHtml5,
  SiTailwindcss, SiPhp, SiMysql, SiPostgresql, SiPrisma,
  SiPython, SiN8N, SiDocker, SiGithub, SiVercel, SiFigma, SiGoogleads
} from 'react-icons/si';
import { FaPlug, FaCss3Alt, FaRobot, FaNetworkWired, FaShieldAlt } from 'react-icons/fa';
import { DiPhotoshop } from 'react-icons/di';

interface WaveTool {
  name: string;
  pitch: number;
  freq: number;
  icon: React.ReactNode;
}

const waveRowOne: WaveTool[] = [
  { name: 'WordPress', pitch: 2, freq: 261.63, icon: <SiWordpress /> },
  { name: 'Elementor', pitch: 3, freq: 293.66, icon: <SiElementor /> },
  { name: 'WP Plugins', pitch: 5, freq: 329.63, icon: <FaPlug /> },
  { name: 'WooCommerce', pitch: 6, freq: 349.23, icon: <SiWoocommerce /> },
  { name: 'Shopify', pitch: 5, freq: 329.63, icon: <SiShopify /> },
  { name: 'Wix', pitch: 3, freq: 293.66, icon: <SiWix /> },
  { name: 'Next.js', pitch: 2, freq: 261.63, icon: <SiNextdotjs /> },
  { name: 'React.js', pitch: 3, freq: 293.66, icon: <SiReact /> },
  { name: 'TypeScript', pitch: 5, freq: 392.0, icon: <SiTypescript /> },
  { name: 'JavaScript', pitch: 7, freq: 440.0, icon: <SiJavascript /> },
  { name: 'HTML5', pitch: 6, freq: 392.0, icon: <SiHtml5 /> },
  { name: 'CSS3', pitch: 4, freq: 349.23, icon: <FaCss3Alt /> },
  { name: 'Tailwind', pitch: 3, freq: 329.63, icon: <SiTailwindcss /> },
  { name: 'PHP', pitch: 5, freq: 392.0, icon: <SiPhp /> },
];

const waveRowTwo: WaveTool[] = [
  { name: 'MySQL / SQL', pitch: 6, freq: 440.0, icon: <SiMysql /> },
  { name: 'PostgreSQL', pitch: 5, freq: 392.0, icon: <SiPostgresql /> },
  { name: 'Prisma', pitch: 3, freq: 349.23, icon: <SiPrisma /> },
  { name: 'Python', pitch: 2, freq: 329.63, icon: <SiPython /> },
  { name: 'Agentic AI', pitch: 4, freq: 392.0, icon: <FaRobot /> },
  { name: 'Gemini / MCP', pitch: 6, freq: 440.0, icon: <FaNetworkWired /> },
  { name: 'n8n AI', pitch: 7, freq: 493.88, icon: <SiN8N /> },
  { name: 'Docker', pitch: 5, freq: 440.0, icon: <SiDocker /> },
  { name: 'GitHub', pitch: 3, freq: 392.0, icon: <SiGithub /> },
  { name: 'Vercel', pitch: 2, freq: 349.23, icon: <SiVercel /> },
  { name: 'Figma UI/UX', pitch: 3, freq: 392.0, icon: <SiFigma /> },
  { name: 'Photoshop', pitch: 5, freq: 440.0, icon: <DiPhotoshop /> },
  { name: 'Ads & SEO', pitch: 7, freq: 523.25, icon: <SiGoogleads /> },
  { name: 'Cyber Security', pitch: 8, freq: 587.33, icon: <FaShieldAlt /> },
];

const allWaveTools = [...waveRowOne, ...waveRowTwo];

export default function AllSkills() {
  const [soundOn, setSoundOn] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playNote = (freq: number, force = false) => {
    if (!soundOn && !force) return;
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch {
      // Ignore audio errors when blocked by browser autoplay rules
    }
  };

  const renderWaveRow = (items: WaveTool[], rowKey: string, extraClass = '') => (
    <div className={`hidden md:block relative max-w-[1300px] h-[340px] mx-auto ${extraClass}`}>
      {items.map((tool, i) => {
        const key = `${rowKey}-${tool.name}`;
        const isActive = activeKey === key;
        return (
          <button
            key={key}
            type="button"
            onMouseEnter={() => {
              setActiveKey(key);
              playNote(tool.freq);
            }}
            onMouseLeave={() => setActiveKey(null)}
            onClick={() => {
              setActiveKey(key);
              playNote(tool.freq, true);
            }}
            style={{
              left: `${((i + 0.5) * 100) / items.length}%`,
              top: `${(9 - tool.pitch) * 18}px`,
            }}
            className="absolute -translate-x-1/2 flex flex-col items-center gap-3 bg-transparent border-0 p-0 cursor-pointer group"
            aria-label={tool.name}
          >
            <span
              className={`w-[52px] h-[52px] lg:w-[58px] lg:h-[58px] rounded-full grid place-items-center text-[22px] transition-all duration-200 ${
                isActive
                  ? 'bg-[#e80000] text-white -translate-y-2 scale-110 shadow-[0_10px_#090909]'
                  : 'bg-[#090909] text-[#f9f1e7] shadow-[0_5px_#4a4039] group-hover:bg-[#e80000] group-hover:-translate-y-2 group-hover:scale-110 group-hover:shadow-[0_10px_#090909]'
              }`}
            >
              {tool.icon}
            </span>
            <span
              className={`font-barabara text-[clamp(13px,1.25vw,18px)] leading-none whitespace-nowrap transition-colors [writing-mode:vertical-rl] ${
                isActive ? 'text-[#e80000]' : 'text-[#090909] group-hover:text-[#e80000]'
              }`}
            >
              {tool.name}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="skills"
      className="bg-[#f9f1e7] text-[#090909] py-20 sm:py-28 px-4 sm:px-10 lg:px-20 border-t border-[#090909]/10 overflow-hidden"
      aria-labelledby="kai-tech-title"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="heading-3d-shell flex justify-center items-center pb-5">
          <h2
            id="kai-tech-title"
            className="heading-3d-red text-[clamp(44px,7.25vw,106px)] leading-[0.92] text-center"
          >
            TOOLS I USE
          </h2>
        </div>

        {/* Sound Controls Row */}
        <div className="max-w-[1150px] mx-auto mt-8 flex flex-wrap justify-between items-center gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#77716a]">
            ENABLE SOUND FOR THE REVEAL — OR HOVER TO PLAY (28 CORE TOOLS)
          </span>
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={() => setSoundOn((prev) => !prev)}
            className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] border transition-all ${
              soundOn
                ? 'bg-[#e80000] border-[#e80000] text-white'
                : 'bg-[#090909] border-[#090909] text-[#f9f1e7]'
            }`}
          >
            <span aria-hidden="true">♪</span>
            <span>SOUND {soundOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Desktop 2-Wave Score (All 28 Skills) */}
        {renderWaveRow(waveRowOne, 'r1', 'mt-12')}
        {renderWaveRow(waveRowTwo, 'r2', 'mt-4')}

        {/* Mobile Grid (All 28 Skills) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-6 md:hidden mt-10">
          {allWaveTools.map((tool) => {
            const key = `m-${tool.name}`;
            const isActive = activeKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setActiveKey(key);
                  playNote(tool.freq, true);
                }}
                className="flex flex-col items-center gap-3 bg-transparent border-0 p-0 group"
              >
                <span
                  className={`w-12 h-12 rounded-full grid place-items-center text-xl transition-colors ${
                    isActive
                      ? 'bg-[#e80000] text-white shadow-[0_6px_#090909]'
                      : 'bg-[#090909] text-[#f9f1e7] shadow-[0_4px_#4a4039] group-hover:bg-[#e80000]'
                  }`}
                >
                  {tool.icon}
                </span>
                <span className="font-barabara text-xs text-[#090909] group-hover:text-[#e80000] text-center">
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
