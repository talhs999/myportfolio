"use client";

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../data/portfolio';

export default function ProjectFrame({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  // Generate screenshot via Microlink API, fallback to placeholder if no URL or error
  const screenshotUrl = project.url 
    ? `https://api.microlink.io/?url=${encodeURIComponent(project.url)}&screenshot=true&meta=false&embed=screenshot.url`
    : `https://placehold.co/800x600/111111/ffffff?text=${encodeURIComponent(project.title)}`;

  return (
    <div className="group relative flex flex-col w-full max-w-4xl mx-auto mb-16">
      {/* Blurred background glow */}
      <div className="absolute -inset-4 bg-white/5 rounded-3xl  group-hover:bg-white/10 transition-colors duration-500 z-0"></div>

      {/* Frame Container */}
      <div className="relative z-10 w-full bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden  transition-all duration-500 hover:border-white/30 hover:-translate-y-2">
        
        {/* Mac/Browser Top Bar */}
        <div className="h-10 border-b border-white/10 bg-[#141414] flex items-center px-4 gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-white/20"></div>
            <div className="w-3 h-3 rounded-full bg-white/20"></div>
            <div className="w-3 h-3 rounded-full bg-white/20"></div>
          </div>
          <div className="mx-auto bg-black/50 border border-white/5 rounded-md px-4 py-1 text-xs text-white/50 font-mono truncate max-w-[200px] md:max-w-[400px]">
            {project.url || 'localhost:3000'}
          </div>
          <div className="w-12"></div> {/* Spacer to center the URL */}
        </div>

        {/* Content Area */}
        <div className="relative aspect-video bg-black overflow-hidden group/image">
          <img 
            src={imgError ? `https://placehold.co/800x600/111111/ffffff?text=${encodeURIComponent(project.title)}` : screenshotUrl}
            alt={project.title}
            className="w-full h-full object-cover object-top opacity-80 group-hover/image:opacity-100 transition-opacity duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
          
          {/* Overlay with Link */}
          {project.url && (
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/image:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-">
              <a 
                href={project.url} 
                target="_blank" 
                rel="noreferrer"
                className="px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Visit Site <ExternalLink size={16} />
              </a>
            </div>
          )}
        </div>

        {/* Project Details Footer */}
        <div className="p-6 bg-gradient-to-b from-transparent to-black/80">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-white/60 text-sm">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-end">
              {project.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
