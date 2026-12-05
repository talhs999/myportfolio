"use client";
import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiVite, 
  SiWordpress, SiPython, SiDocker, SiGithub,
  SiFigma, SiHtml5, SiPhp, SiMysql
} from 'react-icons/si';
import { FaCss3Alt, FaRobot, FaCode, FaPaintBrush } from 'react-icons/fa';

const orbit1Icons = [
  { icon: <SiWordpress color="#21759B" size={40} />, name: "WordPress" },
  { icon: <SiPython color="#3776AB" size={40} />, name: "Python" },
  { icon: <SiDocker color="#2496ED" size={40} />, name: "Docker" },
  { icon: <SiPhp color="#777BB4" size={40} />, name: "PHP" },
  { icon: <SiMysql color="#4479A1" size={40} />, name: "MySQL" },
  { icon: <SiGithub color="#FFFFFF" size={40} />, name: "GitHub" },
  { icon: <FaRobot color="#10A37F" size={40} />, name: "AI/ML" },
];

const orbit2Icons = [
  { icon: <SiReact color="#61DAFB" size={32} />, name: "React" },
  { icon: <SiTypescript color="#3178C6" size={32} />, name: "TypeScript" },
  { icon: <SiJavascript color="#F7DF1E" size={32} />, name: "JavaScript" },
  { icon: <SiTailwindcss color="#06B6D4" size={32} />, name: "Tailwind" },
  { icon: <SiFigma color="#F24E1E" size={32} />, name: "Figma" },
  { icon: <FaPaintBrush color="#31A8FF" size={32} />, name: "Design Tools" },
  { icon: <SiHtml5 color="#E34F26" size={32} />, name: "HTML5" },
  { icon: <FaCss3Alt color="#1572B6" size={32} />, name: "CSS3" },
  { icon: <SiVite color="#646CFF" size={32} />, name: "Vite" },
  { icon: <FaCode color="#007ACC" size={32} />, name: "IDE" }
];

const bgIconsList = [SiReact, SiPython, SiWordpress, SiDocker, FaRobot, FaCode, SiGithub, SiJavascript, FaCss3Alt, SiHtml5, SiTailwindcss, SiVite, SiPhp, SiMysql, FaPaintBrush];
const bgPositions = [
  { top: '10%', left: '15%' }, { top: '8%', left: '80%' }, { top: '25%', left: '5%' },
  { top: '30%', left: '90%' }, { top: '50%', left: '10%' }, { top: '45%', left: '85%' },
  { top: '70%', left: '15%' }, { top: '75%', left: '90%' }, { top: '90%', left: '20%' },
  { top: '85%', left: '80%' }, { top: '20%', left: '40%' }, { top: '15%', left: '60%' },
  { top: '80%', left: '40%' }, { top: '90%', left: '65%' }, { top: '55%', left: '95%' }
];

export default function TechStackOrbit() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Set variables for the background fluid
    sectionRef.current.style.setProperty('--mouse-x', `${x}px`);
    sectionRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-32 md:py-48 bg-black overflow-hidden flex flex-col items-center justify-center border-t border-surface-raised/5 group"
    >
      {/* Mouse Follower Neon Fluid Background */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.25), transparent 60%)'
        }}
      />

      {/* Scattered Background Icons that glow when hovered/near mouse fluid */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {mounted && bgPositions.map((pos, i) => {
          const Icon = bgIconsList[i % bgIconsList.length];
          return (
            <div 
              key={i} 
              className="absolute text-white/10 transition-colors duration-500"
              style={{ top: pos.top, left: pos.left }}
            >
              <Icon size={40} className="hover:text-[#FFFFFF] hover:drop- pointer-events-auto transition-all duration-300" />
            </div>
          );
        })}
      </div>

      <div className="text-center mb-16 md:mb-24 relative z-20 pointer-events-none">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-surface-raised font-serif italic text-5xl lg:text-7xl mb-4"
        >
          Core <span className="font-sans not-italic font-black text-[#FFFFFF] brightness-150 uppercase drop-">Tech Stack</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-secondary/80 text-base md:text-xl max-w-2xl font-medium mx-auto px-4"
        >
          The languages, tools, and platforms powering my agentic workflows and digital creations.
        </motion.p>
      </div>

      <div className="relative flex items-center justify-center w-[350px] h-[350px] md:w-[750px] md:h-[750px] mt-12 md:mt-24 mb-24 z-20">
        {/* Center Element */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 1 }}
          className="absolute z-30 w-32 h-32 md:w-56 md:h-56 bg-black rounded-full border-4 border-[#FFFFFF]/60  flex items-center justify-center text-center hover:border-[#FFFFFF] hover: transition-all duration-700 cursor-default"
        >
          <span className="font-sans font-black text-white text-lg md:text-3xl leading-tight tracking-widest drop-">
            TECH<br/>STACK
          </span>
        </motion.div>

        {/* Orbit 1 (Inner) */}
        <div className="absolute w-[280px] h-[280px] md:w-[450px] md:h-[450px] border border-[#FFFFFF]/20 rounded-full animate-orbit z-20 hover:border-[#FFFFFF]/40 transition-colors duration-700">
          {orbit1Icons.map((item, i) => {
            const angle = (i / orbit1Icons.length) * 360;
            return (
              <div 
                key={i}
                className="absolute inset-0 pointer-events-none"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div className="absolute top-0 left-1/2 -ml-8 -mt-8 md:-ml-10 md:-mt-10 w-16 h-16 md:w-20 md:h-20 bg-black rounded-full flex items-center justify-center  border-2 border-[#FFFFFF]/30 hover:border-[#FFFFFF] hover: hover:scale-125 transition-all duration-300 z-50 group/icon cursor-pointer pointer-events-auto">
                  <div className="w-full h-full flex items-center justify-center animate-orbit-reverse">
                    <div className="w-full h-full flex items-center justify-center" style={{ transform: `rotate(-${angle}deg)` }}>
                      <motion.div
                        initial={{ y: -800, scale: 2.5, opacity: 0 }}
                        whileInView={{ y: 0, scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 40, 
                          damping: 15,
                          delay: 0.8 + (i * 0.3) // Slowed down gravity drop significantly
                        }}
                        className="w-full h-full flex items-center justify-center relative icon-container"
                      >
                        {item.icon}
                        <span className="absolute -bottom-10 opacity-0 group-hover/icon:opacity-100 transition-opacity bg-surface-raised text-surface-base text-sm font-bold px-3 py-1.5 rounded whitespace-nowrap pointer-events-none z-[100]">
                          {item.name}
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Orbit 2 (Outer) */}
        <div className="absolute w-[400px] h-[400px] md:w-[700px] md:h-[700px] border border-[#FFFFFF]/10 rounded-full animate-orbit-reverse z-10 hover:border-[#FFFFFF]/20 transition-colors duration-700" style={{ animationDuration: '45s' }}>
          {orbit2Icons.map((item, i) => {
            const angle = (i / orbit2Icons.length) * 360;
            return (
              <div 
                key={i}
                className="absolute inset-0 pointer-events-none"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div className="absolute top-0 left-1/2 -ml-6 -mt-6 md:-ml-8 md:-mt-8 w-12 h-12 md:w-16 md:h-16 bg-black rounded-full flex items-center justify-center  border border-[#FFFFFF]/20 hover:border-[#FFFFFF] hover: hover:scale-125 transition-all duration-300 z-40 group/icon cursor-pointer pointer-events-auto">
                  <div className="w-full h-full flex items-center justify-center animate-orbit" style={{ animationDuration: '45s' }}>
                    <div className="w-full h-full flex items-center justify-center" style={{ transform: `rotate(-${angle}deg)` }}>
                      <motion.div
                        initial={{ y: -1000, scale: 3, opacity: 0 }}
                        whileInView={{ y: 0, scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 30, 
                          damping: 18,
                          delay: 1.5 + (i * 0.25) // Slowed down outer orbit gravity drop
                        }}
                        className="w-full h-full flex items-center justify-center relative icon-container"
                      >
                        {item.icon}
                        <span className="absolute -bottom-10 opacity-0 group-hover/icon:opacity-100 transition-opacity bg-surface-raised text-surface-base text-sm font-bold px-3 py-1.5 rounded whitespace-nowrap pointer-events-none z-[100]">
                          {item.name}
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
