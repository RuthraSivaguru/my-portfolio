import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import type { ProjectType } from "./ProjectCard";

const projects: ProjectType[] = [
  {
    id: "neuratask",
    title: "NeuraTask",
    tagline: "AI-Powered Task Management System",
    description:
      "Full stack AI-powered task management system built using React.js and NestJS. Features secure JWT authentication, role-based access control, and seamless Gemini LLM integration for AI-driven task generation and smart scheduling. Includes type-safe API validation via Zod and efficient server-state caching via TanStack Query.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    techStack: [
      "React.js",
      "Tailwind CSS",
      "Tan Stack Query",
      "Zod",
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Gemini LLM",
    ],
  },
];

export function ProjectList() {
  return (
    <div className="w-full">
      <div className="mb-12 md:mb-16">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">
          Selected Works
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          A showcase of recent enterprise-level projects, featuring scalable architecture, modern frontend frameworks, and robust backend integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
