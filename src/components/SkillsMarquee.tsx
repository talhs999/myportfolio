"use client";
import React from 'react';

const skills1 = [
  "SaaS Development", "Software Development", "Back-End Web Development", "Web Design",
  "Wordpress Developer at freelance", "Database Development", "PSD to Wordpress", 
  "Agentic Workflows", "Agentic Automation", "Graphic Design Software", "Front-End Development",
  "RDBMS", "AI/ML", "Query Languages", "WordPress Design", "Full-Stack Development",
  "Machine Learning", "WordPress", "GitHub", "Project Management", "Information Security",
  "Docker", "Model Context Protocol (MCP)", "Ai expert", "JavaScript", "Network Security",
  "Databases", "Adobe Illustrator"
];

const skills2 = [
  "SQL", "Adobe Photoshop", "Agent sdk", "Cyber Defense", "Cybersecurity", "Ai agents sdk",
  "PIAIC", "Artificial Intelligence (AI)", "UNIFIED MENTORS", "Python (Programming Language)",
  "Problem Solving", "Team Collaboration", "Database Management", "Digital Marketing Communications",
  "PHP & SQL", "Landing Page Design", "Figma (Software)", "HTML5 & CSS3", "Web Development",
  "UI/UX Design", "Web Development scretch", "Wordpress Development", "Database Management System (DBMS)",
  "Time Management", "Digital Marketing", "Graphic Design", "Social Media Marketing"
];

export default function SkillsMarquee() {
  return (
    <section className="relative w-full overflow-hidden mt-8 md:mt-20 pb-12 z-20 flex flex-col items-center justify-center pointer-events-none">
      
      {/* Container for rotated banners */}
      <div className="relative w-full max-w-[100vw] h-[150px] md:h-[200px] flex items-center justify-center pointer-events-auto">
        
        {/* White Banner (Tilted down) - Placed in background */}
        <div className="absolute w-[110%] -left-[5%] bg-white text-black py-4 md:py-5 transform rotate-2 z-10 overflow-hidden flex whitespace-nowrap border-y border-black">
          <div className="flex w-max animate-marquee-right items-center">
            {[...skills2, ...skills2].map((skill, index) => (
              <span key={index} className="flex items-center text-xs md:text-sm font-bold tracking-widest uppercase px-4 md:px-6">
                {skill}
                <span className="mx-4 md:mx-6 text-black/50">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Black Banner (Tilted up) - Placed in foreground */}
        <div className="absolute w-[110%] -left-[5%] bg-black text-white py-4 md:py-5 transform -rotate-3 z-20 overflow-hidden flex whitespace-nowrap border-y border-white">
          <div className="flex w-max animate-marquee-left items-center">
            {[...skills1, ...skills1].map((skill, index) => (
              <span key={index} className="flex items-center text-xs md:text-sm font-bold tracking-widest uppercase px-4 md:px-6">
                {skill}
                <span className="mx-4 md:mx-6 text-white/50">•</span>
              </span>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
