import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "neuratask",
    title: "NeuraTask",
    tagline: "AI-Powered Task Management System",
    description:
      "Full stack AI-powered task management system integrating Gemini LLM for AI-driven generation and smart scheduling. Built on a robust NestJS backend with secure Role-Based Access Control.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200", // High contrast dark tech image
    techStack: [
      "React.js",
      "Tailwind",
      "TanStack Query",
      "NestJS",
      "PostgreSQL",
      "Gemini LLM",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: "sales-team",
    title: "SalesForce Mobile",
    tagline: "Enterprise Sales Team Management",
    description:
      "A React Native cross-platform application enabling task planning, visit tracking, and competitor analysis. Features offline-first architecture with background sync capabilities.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200", // Dashboard image
    techStack: ["React Native", "Node.js", "REST APIs", "Async Storage"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "monitoring-sys",
    title: "EduMonitor",
    tagline: "Student & Staff Monitoring System",
    description:
      "Real-time institutional monitoring platform. Delivers instant notifications, role-based access control, and complex structured form handling for efficient data logging on mobile devices.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1200", // Clean tech image
    techStack: ["React Native", "Zustand", "Node.js", "MongoDB"],
    color: "from-emerald-500 to-teal-500",
  },
];

export default function Projects() {
  return (
    <div className="w-full max-w-7xl mx-auto py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 text-white text-center md:text-left drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          Selected{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">
            Works
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-12 md:gap-24">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="group relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden cursor-pointer isolate"
          >
            {/* Background Image with Parallax-like scale effect */}
            <div className="absolute inset-0 w-full h-full bg-black z-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 ease-out mix-blend-luminosity group-hover:mix-blend-normal"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>

            {/* Glowing accent border */}
            <div
              className={`absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-3xl transition-colors duration-500 z-20`}
            />

            {/* Content Container */}
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-16 z-30 flex flex-col md:flex-row items-end justify-between gap-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4 transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-bold uppercase tracking-widest text-white/70 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3
                  className={`text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-2 drop-shadow-2xl`}
                >
                  {project.title}
                </h3>
                <p
                  className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${project.color} mb-6`}
                >
                  {project.tagline}
                </p>
                <p className="text-gray-300 max-w-2xl text-lg font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 hidden md:block">
                  {project.description}
                </p>
              </div>

              {/* Interaction Button */}
              <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500 hover-glow">
                <ArrowUpRight className="w-8 h-8 group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
