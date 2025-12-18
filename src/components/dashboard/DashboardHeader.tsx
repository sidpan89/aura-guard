import { cn } from "@/lib/utils";
import { Bell, ChevronDown, Moon, Sun, User } from "lucide-react";
import { useState } from "react";

export function DashboardHeader({ className }: { className?: string }) {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <header className={cn("h-16 glass-strong border-b border-border/50 flex items-center justify-between px-6", className)}>
      <div>
        <h2 className="text-xl font-semibold text-foreground">Security Overview</h2>
        <p className="text-sm text-muted-foreground">Last scan: 5 minutes ago • Next scan in 25 minutes</p>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Time range selector */}
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border/50 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors">
          Last 7 days
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
        
        {/* Theme toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2.5 rounded-lg bg-muted/30 border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        {/* Notifications */}
        <button className="relative p-2.5 rounded-lg bg-muted/30 border border-border/50 text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive animate-pulse" />
        </button>
        
        {/* User menu */}
        <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <User className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-medium text-foreground">Alex Chen</p>
            <p className="text-xs text-muted-foreground">Security Admin</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
