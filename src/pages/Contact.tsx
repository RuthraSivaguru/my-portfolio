import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full max-w-5xl mx-auto py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Column - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
            Let's <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Connect.
            </span>
          </h2>
          <p className="text-xl text-gray-400 font-light mb-12 max-w-md leading-relaxed">
            I'm currently optimizing algorithms and pushing pixels. Available
            for new opportunities starting immediately.
          </p>

          <div className="space-y-8">
            <a
              href="mailto:ruthrasivaguru5@gmail.com"
              className="group flex items-center gap-6 hover-glow w-fit"
            >
              <div className="w-16 h-16 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-400 transition-all duration-500">
                <Mail className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mb-1">
                  Email Protocol
                </p>
                <p className="text-xl text-white font-light group-hover:text-cyan-400 transition-colors">
                  ruthrasivaguru5@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:6374351239"
              className="group flex items-center gap-6 hover-glow w-fit"
            >
              <div className="w-16 h-16 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center group-hover:bg-purple-500 group-hover:border-purple-400 transition-all duration-500">
                <Phone className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mb-1">
                  Voice Comm
                </p>
                <p className="text-xl text-white font-light group-hover:text-purple-400 transition-colors">
                  +91 6374351239
                </p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right Column - Minimalist Form */}
        <motion.div
          initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/[0.02] border border-white/5 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-2xl relative"
        >
          {/* Subtle form backdrop glowing */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-[2rem] pointer-events-none" />

          <form
            className="relative z-10 flex flex-col gap-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative group">
              <input
                type="text"
                id="name"
                className="w-full bg-transparent border-0 border-b-2 border-white/20 text-white text-xl py-4 focus:ring-0 focus:outline-none focus:border-cyan-400 transition-colors peer"
                placeholder=" "
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-4 text-gray-500 text-lg peer-focus:-top-6 peer-focus:text-cyan-400 peer-focus:text-sm transition-all duration-300 pointer-events-none uppercase tracking-widest font-bold"
              >
                Identify Yourself (Name)
              </label>
            </div>

            <div className="relative group">
              <input
                type="email"
                id="email"
                className="w-full bg-transparent border-0 border-b-2 border-white/20 text-white text-xl py-4 focus:ring-0 focus:outline-none focus:border-cyan-400 transition-colors peer"
                placeholder=" "
              />
              <label
                htmlFor="email"
                className="absolute left-0 top-4 text-gray-500 text-lg peer-focus:-top-6 peer-focus:text-cyan-400 peer-focus:text-sm transition-all duration-300 pointer-events-none uppercase tracking-widest font-bold"
              >
                Return Vector (Email)
              </label>
            </div>

            <div className="relative group">
              <textarea
                id="message"
                rows={4}
                className="w-full bg-transparent border-0 border-b-2 border-white/20 text-white text-xl py-4 focus:ring-0 focus:outline-none focus:border-cyan-400 transition-colors peer resize-none"
                placeholder=" "
              />
              <label
                htmlFor="message"
                className="absolute left-0 top-4 text-gray-500 text-lg peer-focus:-top-6 peer-focus:text-cyan-400 peer-focus:text-sm transition-all duration-300 pointer-events-none uppercase tracking-widest font-bold"
              >
                Transmission Data (Message)
              </label>
            </div>

            <button className="group mt-4 relative w-full overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black hover-glow">
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-black px-8 py-5 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-3xl transition-colors group-hover:bg-black/50">
                Initiate Transfer{" "}
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
