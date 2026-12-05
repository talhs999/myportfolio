"use client";

import ProjectFrame from '../../../components/ProjectFrame';
import { projects } from '../../../data/portfolio';

export default function MarketingPage() {
  const marketingProjects = projects.filter(p => p.category === 'marketing');

  return (
    <div className="flex flex-col gap-12">
      {marketingProjects.length > 0 ? marketingProjects.map(project => (
        <ProjectFrame key={project.id} project={project} />
      )) : (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center p-8 border border-white/20 bg-white/5">
          <h2 className="text-3xl font-black mb-4 uppercase tracking-widest text-white/40">Marketing Campaigns</h2>
          <p className="text-white/60 max-w-md">
            Marketing and SEO campaigns will be showcased here shortly.
          </p>
        </div>
      )}
    </div>
  );
}
