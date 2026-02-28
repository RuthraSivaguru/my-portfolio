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

  const item: any = {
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
      icon: <Layout className="w-8 h-8 text-cyan-400 mb-4" />,
      items: [
        "React.js",
        "Next.js",
        "Tan Stack Query",
        "Zustand",
        "Tailwind CSS",
        "Framer Motion",
      ],
      colSpan: "md:col-span-2",
      bgClass:
        "bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/30",
    },
    {
      category: "Mobile",
      icon: <Smartphone className="w-8 h-8 text-purple-400 mb-4" />,
      items: ["React Native", "React Navigation", "Async Storage"],
      colSpan: "md:col-span-1",
      bgClass:
        "bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/30",
    },
    {
      category: "Backend Services",
      icon: <Server className="w-8 h-8 text-green-400 mb-4" />,
      items: ["Node.js", "Nest.js", "REST APIs", "Socket.io"],
      colSpan: "md:col-span-1",
      bgClass:
        "bg-gradient-to-br from-green-500/10 to-transparent border-green-500/30",
    },
    {
      category: "Database & Cache",
      icon: <Database className="w-8 h-8 text-yellow-400 mb-4" />,
      items: ["PostgreSQL", "MongoDB", "Redis", "BullMQ"],
      colSpan: "md:col-span-1",
      bgClass:
        "bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/30",
    },
    {
      category: "DevOps & Tools",
      icon: <Settings className="w-8 h-8 text-orange-400 mb-4" />,
      items: ["Docker", "GitHub Actions", "Git", "Zod"],
      colSpan: "md:col-span-1",
      bgClass:
        "bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/30",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16 md:mb-24 mt-10"
      >
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
          Core <span className="text-cyan-400">Directives</span>
        </h2>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed font-light">
          My journey in software engineer With{" "}
          <strong className="text-white">2.3 years</strong>, of experience in
          full-stack development, I build production-ready web and mobile
          applications using React, React Native, NestJS, and PostgreSQL. From
          designing{" "}
          <strong className="text-cyan-400">pixel-perfect interfaces</strong>{" "}
          From designing pixel-perfect, accessible UIs to{" "}
          <strong className="text-purple-400">
            implementing scalable backend
          </strong>{" "}
          APIs with role-based access control and AI integrations, I engineer
          systems that are both visually refined and architecturally sound.
        </p>
      </motion.div>

      {/* Education Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full relative rounded-2xl p-[1px] mb-16 overflow-hidden group"
      >
        {/* Animated glowing border effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative bg-black/80 backdrop-blur-xl p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">
              Academic Foundation
            </h3>
            <p className="text-lg md:text-xl font-medium text-white">
              B.E. Electronics & Communication Engineering
            </p>
            <p className="text-sm text-cyan-400 mt-1">
              Anna University, SSM Institute of Engineering
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-gray-500 text-sm font-mono mb-1">
              Graduated June 2023
            </p>
            <p className="text-3xl font-black text-white">
              8.31{" "}
              <span className="text-lg text-gray-500 font-medium">/ 10</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Skills Bento Box */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.category}
            variants={item}
            whileHover={{ scale: 1.02 }}
            className={`relative rounded-3xl p-8 border backdrop-blur-sm shadow-2xl overflow-hidden group hover-glow ${skill.colSpan} ${skill.bgClass}`}
          >
            {/* Neon glow effect on hover */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />

            <div className="relative z-10">
              {skill.icon}
              <h3 className="text-xl font-bold text-white mb-6 tracking-wide">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-black/50 border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-md hover:text-white hover:border-white/30 transition-colors"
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
