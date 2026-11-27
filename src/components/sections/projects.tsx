
import ProjectCard from '@/components/project-card';
import { projects } from '@/data/projects';

export default function ProjectsSection() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Optimized grid for 6 projects: Single row on desktop, 3x2 on tablet */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 max-w-[1600px] mx-auto">
        {projects.map((project) => (
          <div key={project.id} data-reveal className="h-full">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
