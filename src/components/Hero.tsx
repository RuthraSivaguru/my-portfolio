import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import resume from "../assets/RuthraSivaguru_k.pdf";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10" />

      <div className="w-full pl-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          Available for new opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Hi, I am{" "}
          <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">
            Ruthra Sivaguru
          </span>
          .
          <br />
          Frontend-Focused
          <br />
          Full Stack Engineer.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          With over 3 years of experience building highly interactive, scalable,
          and accessible web applications. I bridge the gap between design and
          robust engineering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 font-medium transition-colors"
          >
            View Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <a
            href={resume}
            download="RuthraSivaguru_k.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background hover:bg-secondary px-6 py-3 font-medium transition-colors"
          >
            <Download className="mr-2 h-4 w-4" /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
