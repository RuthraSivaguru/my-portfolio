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
      "Developed scalable frontend features using React.js, Next.js, and TypeScript following component-driven architecture.",
      "Implemented advanced drag-and-drop workflows with React Flow, enabling users to visually model and manage cloud infrastructure.",
      "Managed complex client-side and server-state with Zustand and Tan Stack Query, ensuring performance, caching, and data consistency.",
      "Integrated frontend with backend services via REST APIs and implemented real-time updates using Socket.io.",
      "Built responsive, accessible UI components with Tailwind CSS ensuring cross-browser and cross-device compatibility.",
    ],
  },
  {
    role: "Software Developer",
    company: "Bluebottle Software Solution",
    period: "Nov 2023 - Mar 2025",
    description:
      "Developed and maintained cross-platform mobile applications using React Native for business and institutional use cases.",
    highlights: [
      "Built a Sales Team Management app with task planning, visit tracking, competitor analysis, and complaint management.",
      "Developed a student and staff monitoring system with real-time notifications and role-based access control.",
      "Integrated RESTful APIs for secure data synchronization between mobile apps and backend services.",
      "Implemented authentication flows, state management, and structured form handling for efficient data operations.",
      "Optimized app performance across Android devices and collaborated with backend teams for smooth production releases.",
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
    <div className="w-full max-w-5xl mx-auto py-20 relative" ref={containerRef}>
      {/* Removed radial gradient for cleaner look */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-32"
      >
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground mb-6">
          Career <span className="text-muted-foreground">Trajectory</span>
        </h2>
        <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
          A timeline of orchestrating complex architectures and delivering
          enterprise-grade solutions.
        </p>
      </motion.div>

      <div className="relative">
        {/* Central glowing background line */}
        <div className="absolute left-4 md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-border/50" />

        {/* Animated filling line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 md:left-1/2 md:-ml-[2px] top-0 w-[4px] bg-primary z-0 rounded-full"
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
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className={`relative flex flex-col md:flex-row items-center justify-between w-full group ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Orb */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-background border-[4px] border-primary transform -translate-x-[11px] md:-translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:border-foreground" />

                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-16 md:pl-0">
                  <div
                    className={`p-8 rounded-2xl bg-card border border-border transition-all duration-300 relative overflow-hidden group shadow-sm hover:shadow-md hover:-translate-y-1 ${
                      isEven ? "text-left md:text-right" : "text-left"
                    }`}
                  >

                    <div
                      className={`flex flex-col gap-2 mb-6 ${isEven ? "md:items-end" : "items-start"}`}
                    >
                      <span className="px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase rounded-md bg-secondary text-secondary-foreground border border-border">
                        {exp.period}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-muted-foreground font-bold uppercase tracking-widest text-sm mt-1">
                        <Briefcase size={16} />
                        {exp.company}
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-8 font-light text-lg">
                      {exp.description}
                    </p>

                    <div className="space-y-4">
                      {exp.highlights.map((highlight, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-4 ${isEven ? "md:flex-row-reverse" : ""}`}
                        >
                          <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-md bg-foreground/5 border border-border flex items-center justify-center">
                            <Terminal
                              size={12}
                              className="text-foreground"
                            />
                          </div>
                          <p className="text-sm text-foreground/80 font-medium">{highlight}</p>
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
