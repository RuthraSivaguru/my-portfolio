import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function Home() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Rotate the card exactly like a 3D tilt effect on mouse move
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to center [-0.5, 0.5]
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full mt-10">
      {/* 3D Tilt Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-5xl rounded-[2rem] p-8 md:p-16 bg-white/[0.02] border border-white/[0.05] backdrop-blur-md shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col items-center text-center cursor-crosshair group z-10"
      >
        {/* Inner Glowing Highlight */}
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ transform: "translateZ(50px)" }} // Pops out in 3D
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs uppercase tracking-widest font-bold mb-8 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            System Online - Available for Hire
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] mb-6">
            Ruthra
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              Sivaguru
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">
            Frontend-focused{" "}
            <strong className="text-white font-medium">
              Full Stack Engineer
            </strong>{" "}
            crafting immersive, scalable, and high-performance digital
            architectures.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            style={{ transform: "translateZ(80px)" }}
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-cyan-500 text-black font-black uppercase tracking-widest text-sm overflow-hidden hover:scale-105 transition-transform hover-glow"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              Download Resume
              <Download size={18} className="group-hover:animate-bounce" />
            </a>

            <a
              href="/projects"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors hover-glow"
            >
              Initialize Projects
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating abstract decorative elements (not affected by 3D tilt) */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-32 h-32 border border-white/5 rounded-full pointer-events-none mix-blend-overlay"
      />
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-48 h-48 border border-cyan-500/10 rounded-full pointer-events-none mix-blend-overlay"
      />
    </div>
  );
}
