"use client";
import React from 'react';
import {
  SiWordpress, SiPython, SiShopify, SiWix,
  SiFigma, SiJavascript, SiReact, SiHtml5, SiTailwindcss, SiGithub, SiPhp, SiNextdotjs, SiTypescript, SiDocker, SiMysql
} from 'react-icons/si';
import {
  FaDatabase, FaRobot, FaCode,
  FaServer, FaBullhorn, FaCloud,
  FaNetworkWired, FaShieldAlt, FaCss3Alt
} from 'react-icons/fa';
import { DiPhotoshop } from 'react-icons/di';

const techItems = [
  { name: 'Next.js', icon: <SiNextdotjs color="#FFFFFF" /> },
  { name: 'React', icon: <SiReact color="#61DAFB" /> },
  { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
  { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" /> },
  { name: 'Python', icon: <SiPython color="#3776AB" /> },
  { name: 'Agentic AI', icon: <FaRobot color="#22d3ee" /> },
  { name: 'MCP Protocol', icon: <FaNetworkWired color="#38bdf8" /> },
  { name: 'WordPress', icon: <SiWordpress color="#21759B" /> },
  { name: 'Shopify', icon: <SiShopify color="#95BF47" /> },
  { name: 'PHP', icon: <SiPhp color="#777BB4" /> },
  { name: 'MySQL', icon: <SiMysql color="#F29111" /> },
  { name: 'Figma', icon: <SiFigma color="#F24E1E" /> },
  { name: 'Photoshop', icon: <DiPhotoshop color="#31A8FF" /> },
  { name: 'HTML5', icon: <SiHtml5 color="#E34F26" /> },
  { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" /> },
  { name: 'Docker', icon: <SiDocker color="#2496ED" /> },
  { name: 'GitHub', icon: <SiGithub color="#FFFFFF" /> },
  { name: 'Cybersecurity', icon: <FaShieldAlt color="#38bdf8" /> },
  { name: 'Database Arch', icon: <FaDatabase color="#4479A1" /> },
  { name: 'REST / GraphQL', icon: <FaServer color="#22d3ee" /> },
  { name: 'n8n Automation', icon: <FaCloud color="#38bdf8" /> },
  { name: 'Wix Studio', icon: <SiWix color="#FFFFFF" /> },
  { name: 'Technical SEO', icon: <FaBullhorn color="#38bdf8" /> },
  { name: 'SaaS Systems', icon: <FaCode color="#22d3ee" /> },
];

export default function AllSkills() {
  return (
    <section id="skills" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#030712] border-t border-[#38bdf8]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-sm sm:text-base text-[#38bdf8] uppercase tracking-wider font-semibold">
            Technologies
          </p>
          <h2 className="text-white font-black md:text-[52px] sm:text-[42px] text-[32px] mt-1">
            Tech Stack.
          </h2>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-start gap-4">
          {techItems.map((tech) => (
            <div
              key={tech.name}
              className="card-cyan-border rounded-2xl px-5 py-4 flex items-center gap-3 hover:-translate-y-1 transition-all"
            >
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-sm font-semibold text-white">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Marquee */}
      <div className="mt-14 border-y border-[#38bdf8]/15 bg-[#050a18] py-4 overflow-hidden">
        <div className="flex w-max animate-marquee-left items-center gap-10 whitespace-nowrap">
          {[...techItems, ...techItems].map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-2.5 text-sm text-[#cbd5e1]">
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
