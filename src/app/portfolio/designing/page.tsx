"use client";

import ProjectFrame from '../../../components/ProjectFrame';
import { projects } from '../../../data/portfolio';

export default function DesigningPage() {
  const designingProjects = projects.filter(p => p.category === 'designing');

  return (
    <div className="flex flex-col gap-12">
      {designingProjects.map(project => (
        <ProjectFrame key={project.id} project={project} />
      ))}
    </div>
  );
}
