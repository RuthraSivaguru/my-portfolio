import { ArrowUpRight } from "lucide-react";

export interface ProjectType {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  techStack: string[];
}

export function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <div className="group flex flex-col w-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      {/* Target aspect ratio for enterprise images */}
      <div className="relative w-full aspect-video overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        {/* Subtle overlay for image consistency */}
        <div className="absolute inset-0 bg-black/5 mix-blend-overlay" />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-bold text-foreground tracking-tight">
            {project.title}
          </h3>
          <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center flex-shrink-0 bg-background group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors text-muted-foreground">
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </div>

        <p className="text-primary font-medium mb-4 text-sm md:text-base">
          {project.tagline}
        </p>

        <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-8 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground border border-border/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
