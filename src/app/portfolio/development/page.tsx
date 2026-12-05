"use client";

import ProjectFrame from '../../../components/ProjectFrame';
import { projects } from '../../../data/portfolio';

export default function DevelopmentPage() {
  const developmentProjects = projects.filter(p => p.category === 'development');

  return (
    <div className="flex flex-col gap-12">
      {developmentProjects.map(project => (
        <ProjectFrame key={project.id} project={project} />
      ))}
    </div>
  );
}
