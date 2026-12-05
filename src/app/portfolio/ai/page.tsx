"use client";

import ProjectFrame from '../../../components/ProjectFrame';
import { projects } from '../../../data/portfolio';

export default function AIPage() {
  const aiProjects = projects.filter(p => p.category === 'ai');

  return (
    <div className="flex flex-col gap-12">
      {aiProjects.map(project => (
        <ProjectFrame key={project.id} project={project} />
      ))}
    </div>
  );
}
