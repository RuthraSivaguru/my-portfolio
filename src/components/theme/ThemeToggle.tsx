import { Moon, Sun, Monitor } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { motion } from 'framer-motion';

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-secondary/80 hover:bg-secondary text-secondary-foreground transition-all duration-300 shadow-sm border border-border/50 overflow-hidden group"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{
          scale: theme === 'light' ? 1 : 0,
          opacity: theme === 'light' ? 1 : 0,
          rotate: theme === 'light' ? 0 : -90,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute"
      >
        <Sun className="w-5 h-5 text-amber-500" />
      </motion.div>

      <motion.div
        initial={false}
        animate={{
          scale: theme === 'dark' ? 1 : 0,
          opacity: theme === 'dark' ? 1 : 0,
          rotate: theme === 'dark' ? 0 : 90,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute"
      >
        <Moon className="w-5 h-5 text-indigo-400" />
      </motion.div>

      <motion.div
        initial={false}
        animate={{
          scale: theme === 'system' ? 1 : 0,
          opacity: theme === 'system' ? 1 : 0,
          rotate: theme === 'system' ? 0 : 45,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute"
      >
        <Monitor className="w-5 h-5 text-slate-500 dark:text-slate-400" />
      </motion.div>
      
      {/* Subtle hover glow effect */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-primary/10"></div>
    </button>
  );
}
