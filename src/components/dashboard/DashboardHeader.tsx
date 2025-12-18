import { cn } from "@/lib/utils";
import { Bell, ChevronDown, Moon, Sun, User, Radio } from "lucide-react";
import { useState } from "react";

export function DashboardHeader({ className }: { className?: string }) {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <header className={cn("h-20 glass-strong border-b border-primary/10 flex items-center justify-between px-8 relative overflow-hidden", className)}>
      {/* Animated scan line */}
      <div className="absolute inset-0 scan-line opacity-50" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-display font-bold text-foreground tracking-wide">Security Overview</h2>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/30">
            <Radio className="w-3 h-3 text-success animate-pulse" />
            <span className="text-xs font-semibold text-success uppercase tracking-wide">Live</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-1 font-mono">
          Last scan: <span className="text-primary">5 minutes ago</span> • Next scan in <span className="text-secondary">25 minutes</span>
        </p>
      </div>
      
      <div className="flex items-center gap-4 relative z-10">
        {/* Time range selector */}
        <button className="flex items-center gap-3 px-5 py-3 rounded-xl glass-liquid border border-primary/20 text-sm font-semibold text-foreground hover:border-primary/40 transition-all duration-300 group">
          <span className="text-primary">Last 7 days</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-y-0.5 transition-all duration-300" />
        </button>
        
        {/* Theme toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-xl glass-liquid border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300 hover:glow-primary group"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          ) : (
            <Moon className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
          )}
        </button>
        
        {/* Notifications */}
        <button className="relative p-3 rounded-xl glass-liquid border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300 group">
          <Bell className="w-5 h-5 group-hover:animate-cyber-glitch" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full status-dot-critical" />
        </button>
        
        {/* User menu */}
        <button className="flex items-center gap-4 px-4 py-2.5 rounded-xl glass-liquid border border-primary/20 hover:border-primary/40 transition-all duration-300 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <User className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-success border-2 border-background status-dot-success" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-semibold text-foreground">Alex Chen</p>
            <p className="text-xs text-muted-foreground font-mono">Security Admin</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-y-0.5 transition-all duration-300" />
        </button>
      </div>
    </header>
  );
}