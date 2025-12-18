import { cn } from "@/lib/utils";
import { 
  Activity, 
  Bell, 
  FileCode, 
  LayoutDashboard, 
  Network, 
  Search, 
  Settings, 
  Shield, 
  Users,
  ChevronLeft,
  Sparkles,
  Zap
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" />, active: true },
  { label: "Findings", icon: <Shield className="w-5 h-5" />, badge: 42 },
  { label: "Assets", icon: <Network className="w-5 h-5" /> },
  { label: "Identity", icon: <Users className="w-5 h-5" />, badge: 8 },
  { label: "IaC Security", icon: <FileCode className="w-5 h-5" /> },
  { label: "Runtime", icon: <Activity className="w-5 h-5" /> },
];

export function DashboardSidebar({ className }: { className?: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <aside 
      className={cn(
        "h-screen glass-strong flex flex-col transition-all duration-500 border-r border-primary/10 relative",
        collapsed ? "w-20" : "w-64",
        className
      )}
    >
      {/* Animated accent line */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-primary/50 via-secondary/30 to-primary/50 opacity-50" />
      
      {/* Logo */}
      <div className="p-5 flex items-center gap-3 border-b border-primary/10">
        <div className="relative">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary animate-glow-pulse">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-30 blur-lg animate-glow-pulse" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="font-display font-bold text-foreground text-lg tracking-wider text-gradient">CloudGuard</h1>
            <p className="text-xs text-muted-foreground font-mono tracking-wide">CNAPP Platform</p>
          </div>
        )}
      </div>
      
      {/* Search */}
      {!collapsed && (
        <div className="p-4 animate-fade-in">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl glass-liquid border border-primary/10 text-muted-foreground text-sm cursor-pointer hover:border-primary/30 transition-all duration-300 group">
            <Search className="w-4 h-4 group-hover:text-primary transition-colors" />
            <span>Search...</span>
            <kbd className="ml-auto text-xs bg-muted/50 px-2 py-1 rounded-lg border border-border/50 font-mono">⌘K</kbd>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1.5">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group",
              item.active 
                ? "bg-primary/15 text-primary border border-primary/30" 
                : "text-muted-foreground hover:bg-muted/30 hover:text-foreground border border-transparent hover:border-primary/10"
            )}
            onMouseEnter={() => setHoveredItem(item.label)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {/* Hover gradient */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/5 opacity-0 transition-opacity duration-300",
              hoveredItem === item.label && !item.active && "opacity-100"
            )} />
            
            {/* Active indicator */}
            {item.active && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full glow-primary" />
            )}
            
            <span className={cn(
              "relative z-10 transition-all duration-300",
              item.active && "text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]"
            )}>
              {item.icon}
            </span>
            
            {!collapsed && (
              <>
                <span className="font-medium text-sm relative z-10">{item.label}</span>
                {item.badge && (
                  <span className={cn(
                    "ml-auto text-xs px-2.5 py-1 rounded-lg font-semibold relative z-10 font-mono",
                    item.active 
                      ? "bg-primary/20 text-primary border border-primary/30" 
                      : "bg-muted/50 text-muted-foreground border border-border/50"
                  )}>
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>
      
      {/* AI Assistant Promo */}
      {!collapsed && (
        <div className="p-4 animate-fade-in">
          <div className="p-5 rounded-2xl border-gradient glass-liquid relative overflow-hidden group">
            {/* Animated background */}
            <div className="absolute inset-0 holographic opacity-30" />
            
            <div className="flex items-center gap-2 mb-3 relative z-10">
              <div className="relative">
                <Sparkles className="w-5 h-5 text-primary animate-glow-pulse" />
                <div className="absolute inset-0 blur-md bg-primary/50 animate-glow-pulse" />
              </div>
              <span className="text-sm font-display font-semibold text-foreground tracking-wide">AI Assistant</span>
              <Zap className="w-3 h-3 text-warning ml-auto animate-neon-flicker" />
            </div>
            <p className="text-xs text-muted-foreground mb-4 relative z-10 leading-relaxed">
              Get instant remediation suggestions powered by AI
            </p>
            <button className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs font-semibold tracking-wider uppercase relative z-10 glow-primary hover:scale-[1.02] transition-all duration-300">
              Ask AI
            </button>
          </div>
        </div>
      )}
      
      {/* Bottom actions */}
      <div className="p-3 border-t border-primary/10 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-all duration-300 group">
          <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
          {!collapsed && (
            <>
              <span className="font-medium text-sm">Notifications</span>
              <span className="ml-auto w-2.5 h-2.5 rounded-full bg-destructive animate-pulse status-dot-critical" />
            </>
          )}
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-all duration-300 group">
          <Settings className="w-5 h-5 group-hover:text-primary group-hover:rotate-90 transition-all duration-500" />
          {!collapsed && <span className="font-medium text-sm">Settings</span>}
        </button>
      </div>
      
      {/* Collapse toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-1/2 -right-4 w-8 h-8 rounded-full glass-strong border border-primary/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:glow-primary z-50"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform duration-300", collapsed && "rotate-180")} />
      </button>
    </aside>
  );
}