import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BackgroundGlow } from "../components/BackgroundGlow";
import CustomCursor from "../components/CustomCursor";
import { useThemeStore } from "../store/useThemeStore";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Layout() {
  const { theme } = useThemeStore();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Force dark mode logic for Cyberpunk theme
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add("dark");
  }, [theme]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-black text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-100 cursor-none">
      <CustomCursor />
      <BackgroundGlow />

      {/* Floating Glass Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center py-6 transition-all duration-500 ${
          scrolled ? "py-4" : "py-8"
        }`}
      >
        <div
          className={`flex items-center gap-6 md:gap-10 px-8 py-3 rounded-full border border-white/10 transition-all duration-500 shadow-2xl ${
            scrolled
              ? "bg-black/60 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] border-white/20"
              : "bg-black/20 backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="relative text-[10px] md:text-sm font-bold tracking-[0.2em] text-white/50 hover:text-white transition-colors [&.active]:text-cyan-400 group uppercase"
            >
              {link.label}
              {location.pathname === link.href && (
                <motion.span
                  layoutId="navIndicator"
                  className="absolute -bottom-2 left-1/2 -translateX-1/2 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>
      </motion.nav>

      {/* Page Content with AnimatePresence */}
      <main className="relative z-10 min-h-screen pt-32 pb-20 px-4 md:px-12 max-w-[1400px] mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease: "anticipate" }}
            className="w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
