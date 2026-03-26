import { motion } from "framer-motion";
import { useThemeStore } from "@/store/themeStore";

export function BackgroundGlow() {
  const { theme } = useThemeStore();
  
  // Decide actual theme rendering when "system" is active, or we just rely on JS evaluation or CSS vars
  // To avoid JS hydration mismatch, let's just use CSS variables for glow!
  const isLight = theme === "light";
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none">
      {/* Deep purple/pink aurora orb 1 */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full opacity-50"
        style={{ background: isLight ? "radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(255,255,255,0) 70%)" : "radial-gradient(circle, rgba(192,38,211,0.15) 0%, rgba(0,0,0,0) 70%)" }}
      />

      {/* Cyan aurora orb 2 */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[40%] text-right -right-[20%] w-[50%] h-[70%] rounded-full opacity-50"
        style={{ background: isLight ? "radial-gradient(circle, rgba(14,165,233,0.1) 0%, rgba(255,255,255,0) 70%)" : "radial-gradient(circle, rgba(8,145,178,0.15) 0%, rgba(0,0,0,0) 70%)" }}
      />

      {/* Deep blue bottom orb */}
      <motion.div
        animate={{
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[30%] left-[20%] w-[60%] h-[50%] rounded-full opacity-50"
        style={{ background: isLight ? "radial-gradient(circle, rgba(99,102,241,0.1) 0%, rgba(255,255,255,0) 70%)" : "radial-gradient(circle, rgba(30,58,138,0.2) 0%, rgba(0,0,0,0) 70%)" }}
      />

      {/* Subtle overlay for texturing without heavy mix-blend */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
    </div>
  );
}
