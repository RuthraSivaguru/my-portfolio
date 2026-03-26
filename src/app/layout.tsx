import { Link, Outlet, ScrollRestoration, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BackgroundGlow } from "@/components/ui/BackgroundGlow";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Layout() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Theme root class logic is handled in ThemeProvider in App.tsx now


  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground font-sans selection:bg-cyan-500/30 selection:text-cyan-100 transition-colors duration-300 relative overflow-x-hidden">
      <BackgroundGlow />

      {/* Theme Toggle Button (Top Right) */}
      <div className="fixed top-6 right-6 md:top-8 md:right-8 z-[100]">
        <ThemeToggle />
      </div>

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
          className={`flex items-center gap-6 md:gap-10 px-8 py-3 rounded-full border border-border/50 transition-all duration-500 shadow-xl ${
            scrolled
              ? "bg-black/60 dark:bg-black/60 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_rgba(0,0,0,0.5)] border-white/20 dark:border-white/20"
              : "bg-white/20 dark:bg-black/20 backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="relative text-[10px] md:text-sm font-bold tracking-[0.2em] text-foreground/50 hover:text-foreground transition-colors [&.active]:text-primary group uppercase"
            >
              {link.label}
              {location.pathname === link.href && (
                <motion.span
                  layoutId="navIndicator"
                  className="absolute -bottom-2 left-1/2 -translateX-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_currentColor]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>
      </motion.nav>

      {/* Page Content */}
      <main className="relative z-10 w-full min-h-screen pt-32 pb-20 px-4 md:px-12 max-w-[1400px] mx-auto flex flex-col items-center justify-center">
        <ScrollRestoration />
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full flex-grow flex flex-col"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
