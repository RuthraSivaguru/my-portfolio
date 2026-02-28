import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Terminal } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    role: "Software Engineer",
    company: "AstraOps",
    period: "April 2025 - Present",
    description:
      "Contributed to a production-grade SaaS platform focused on multi-cloud architecture design, visualization, and deployment.",
    highlights: [
      "Developed scalable frontend features using React.js, Next.js, and TypeScript.",
      "Implemented advanced drag-and-drop workflows with React Flow for cloud infrastructure modeling.",
      "Handled complex state management using Zustand and Tan Stack Query.",
      "Integrated real-time system status updates via Socket.io.",
    ],
  },
  {
    role: "Software Developer",
    company: "Blue Bottle Software Solution",
    period: "Nov 2023 - Mar 2025",
    description:
      "Developed and maintained cross-platform mobile applications using React Native for enterprise use cases.",
    highlights: [
      "Built a Sales Team Management application with task planning and live visit tracking.",
      "Developed a real-time student and staff monitoring system with role-based access.",
      "Integrated RESTful APIs for secure offline-first data synchronization.",
      "Optimized application performance across lower-end Android devices.",
    ],
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the container to animate the central glowing line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="w-full max-w-5xl mx-auto py-20" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-32"
      >
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-300 to-gray-600 mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          Career <span className="text-purple-500">Trajectory</span>
        </h2>
        <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
          A timeline of orchestrating complex architectures and delivering
          enterprise-grade solutions.
        </p>
      </motion.div>

      <div className="relative">
        {/* Central glowing background line */}
        <div className="absolute left-4 md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-white/10" />

        {/* Animated glowing fill line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 md:left-1/2 md:-ml-[2px] top-0 w-[4px] bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] z-0 rounded-full"
        />

        <div className="space-y-32">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: isEven ? -50 : 50,
                  filter: "blur(10px)",
                }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className={`relative flex flex-col md:flex-row items-center justify-between w-full group ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Orb */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-black border-4 border-cyan-400 transform -translate-x-[11px] md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(34,211,238,1)] group-hover:scale-125 transition-transform duration-500" />

                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-16 md:pl-0 drop-shadow-2xl">
                  <div
                    className={`p-8 rounded-3xl backdrop-blur-md border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden ${
                      isEven ? "text-left md:text-right" : "text-left"
                    }`}
                  >
                    {/* Hover Glow Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div
                      className={`flex flex-col gap-2 mb-6 ${isEven ? "md:items-end" : "items-start"}`}
                    >
                      <span className="px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        {exp.period}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-purple-400 font-bold">
                        <Briefcase size={16} />
                        {exp.company}
                      </div>
                    </div>

                    <p className="text-gray-400 leading-relaxed mb-8">
                      {exp.description}
                    </p>

                    <div className="space-y-3">
                      {exp.highlights.map((highlight, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-3 ${isEven ? "md:flex-row-reverse" : ""}`}
                        >
                          <Terminal
                            size={14}
                            className="mt-1 flex-shrink-0 text-cyan-500"
                          />
                          <p className="text-sm text-gray-300">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
