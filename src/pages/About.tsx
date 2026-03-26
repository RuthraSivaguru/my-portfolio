import { motion } from "framer-motion";
import { Database, Layout, Server, Settings, Smartphone } from "lucide-react";

export default function About() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  const skills = [
    {
      category: "Frontend Architecture",
      icon: <Layout className="w-8 h-8 text-primary mb-4" />,
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "Zustand",
        "Zod",
        "React Flow",
        "Tailwind CSS",
        "PostHog",
      ],
      colSpan: "md:col-span-2",
    },
    {
      category: "Mobile",
      icon: <Smartphone className="w-8 h-8 text-primary mb-4" />,
      items: ["React Native", "React Navigation", "Async Storage", "SQLite", "FingerPrint Auth"],
      colSpan: "md:col-span-1",
    },
    {
      category: "Backend Services",
      icon: <Server className="w-8 h-8 text-primary mb-4" />,
      items: ["Node.js", "Nest.js", "REST APIs", "Socket.io"],
      colSpan: "md:col-span-1",
    },
    {
      category: "Databases & Cache",
      icon: <Database className="w-8 h-8 text-primary mb-4" />,
      items: ["PostgreSQL", "MongoDB", "Redis", "BullMQ", "TypeORM", "DrizzleORM"],
      colSpan: "md:col-span-1",
    },
    {
      category: "DevOps & Tools",
      icon: <Settings className="w-8 h-8 text-primary mb-4" />,
      items: ["Docker", "Git", "GitHub", "Postman", "Python (Knowledge Only)"],
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pb-20 relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16 md:mb-24 mt-10"
      >
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-foreground">
          Professional <span className="text-muted-foreground">Summary</span>
        </h2>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl leading-relaxed font-light">
          Software Engineer focused on Frontend with{" "}
          <strong className="text-foreground font-medium">2+ years</strong> of experience building scalable web and mobile applications. Strong expertise in{" "}
          <strong className="text-foreground font-bold">React.js, Next.js, TypeScript</strong>, and modern frontend architecture using TanStack Query, Zustand, and Zod. Experienced in real-time systems with{" "}
          <strong className="text-foreground font-bold">
            Socket.io
          </strong>, drag-and-drop workflows with React Flow, and cross-platform mobile development with React Native. Passionate about delivering performant, maintainable, and user-centric digital experiences.
        </p>
      </motion.div>

      {/* Education Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full relative rounded-2xl mb-16 overflow-hidden group border border-border"
      >
        <div className="relative bg-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
          <div>
            <h3 className="text-muted-foreground text-sm font-bold uppercase tracking-[0.2em] mb-2">
              Academic Foundation
            </h3>
            <p className="text-xl md:text-2xl font-bold text-foreground">
              Bachelor of Electronics and Communication Engineering
            </p>
            <p className="text-sm text-muted-foreground mt-2 font-medium tracking-wide">
              Anna University – SSM Institute of Engineering and Technology, Dindigul
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-muted-foreground text-sm font-mono mb-2 uppercase tracking-widest">
              Graduated June 2023
            </p>
            <p className="text-4xl font-black text-foreground">
              8.31{" "}
              <span className="text-lg text-muted-foreground font-medium">/ 10</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Skills Bento Box */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.category}
            variants={item}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`relative rounded-2xl p-8 bg-card border border-border overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-md ${skill.colSpan}`}
          >
            <div className="relative z-10">
              {skill.icon}
              <h3 className="text-xl font-bold text-foreground mb-6 tracking-wide">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-md bg-secondary text-sm font-medium text-secondary-foreground border border-border cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
