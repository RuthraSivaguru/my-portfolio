import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import profile from "@/assets/profile.jpg";

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full mt-10 relative">
      {/* Background removed for clean enterprise look */}

      {/* Floating Card Container */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full max-w-7xl rounded-3xl p-8 md:p-12 lg:p-16 border border-border bg-card flex flex-col items-center group z-10"
      >

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 text-center lg:text-left">
            {/* Left Column: Text & CTA */}
            <div className="flex-1 flex flex-col items-center lg:items-start order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs uppercase tracking-[0.2em] font-bold mb-8 lg:mb-10">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                System Online - Available for Hire
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.85] text-foreground mb-6 lg:mb-8">
                Ruthra
                <br />
                <span className="text-primary pb-2">
                  Sivaguru K
                </span>
              </h1>

              <p className="text-base md:text-xl text-muted-foreground font-light max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10 lg:mb-12">
                Software Engineer focused on Frontend with{" "}
                <strong className="text-foreground font-medium">
                  2+ years of experience
                </strong>{" "}
                building scalable, maintainable, and user-centric web and mobile
                applications.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 w-full sm:w-auto">
                <a
                  href="/resume.pdf"
                  download="Ruthra_Sivaguru_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl bg-foreground text-background font-bold uppercase tracking-[0.1em] text-sm hover:opacity-90 transition-all w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Download Resume
                    <Download
                      size={18}
                      className="group-hover:animate-bounce"
                    />
                  </span>
                </a>

                <a
                  href="/projects"
                  className="group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl border border-border bg-card text-foreground font-bold uppercase tracking-[0.1em] text-sm hover:bg-secondary transition-all w-full sm:w-auto"
                >
                  Projects Overview
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-all"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
                type: "spring",
                stiffness: 100,
              }}
                className="flex-shrink-0 relative order-1 lg:order-2 mb-8 lg:mb-0"
            >
              <div className="relative w-[280px] h-[350px] md:w-[320px] md:h-[400px] lg:w-[400px] lg:h-[500px] rounded-3xl border border-border bg-muted p-2 overflow-hidden group/image shadow-sm">
                <img
                  src={profile}
                  alt="Ruthra Sivaguru"
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground opacity-70"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-muted-foreground rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}
