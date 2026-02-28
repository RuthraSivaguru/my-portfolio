import { Link, useLocation } from "@tanstack/react-router";
import {
  Briefcase,
  Code2,
  FileJson,
  Mail,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";
import { cn } from "../utils/cn";

const sidebarLinks = [
  { href: "/", label: "_overview.md", icon: <Terminal size={18} /> },
  { href: "/about", label: "skills.ts", icon: <Code2 size={18} /> },
  {
    href: "/experience",
    label: "experience.json",
    icon: <FileJson size={18} />,
  },
  {
    href: "/projects",
    label: "projects.config",
    icon: <Briefcase size={18} />,
  },
  { href: "/contact", label: "contact.env", icon: <Mail size={18} /> },
];

export default function Sidebar() {
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();

  return (
    <aside className="w-64 h-full bg-card border-r border-border flex flex-col pt-4 pb-4 select-none">
      <div className="px-6 mb-8 mt-2">
        <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <span>PORTFOLIO</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1 max-w-[200px] truncate">
          workspace/ruthra_sivaguru
        </p>
      </div>

      <div className="flex-1 px-3 space-y-1">
        <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Explorer
        </p>
        {sidebarLinks.map((link) => {
          const isActive = location.pathname === link.href;
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
              )}
            >
              <span
                className={isActive ? "text-primary" : "text-muted-foreground"}
              >
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="px-6 mt-auto">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </aside>
  );
}
