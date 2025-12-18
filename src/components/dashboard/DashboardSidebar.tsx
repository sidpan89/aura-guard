import { cn } from "@/lib/utils";
import { 
  Activity, 
  Bell, 
  Command, 
  FileCode, 
  LayoutDashboard, 
  Network, 
  Search, 
  Settings, 
  Shield, 
  Users,
  ChevronLeft,
  Sparkles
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

  return (
    <aside 
      className={cn(
        "h-screen glass-strong flex flex-col transition-all duration-300 border-r border-border/50",
        collapsed ? "w-20" : "w-64",
        className
      )}
    >
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-border/50">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
          <Shield className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="font-bold text-foreground text-lg tracking-tight">CloudGuard</h1>
            <p className="text-xs text-muted-foreground">CNAPP Platform</p>
          </div>
        )}
      </div>
      
      {/* Search */}
      {!collapsed && (
        <div className="p-4 animate-fade-in">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-muted/30 border border-border/50 text-muted-foreground text-sm">
            <Search className="w-4 h-4" />
            <span>Search...</span>
            <kbd className="ml-auto text-xs bg-background/50 px-1.5 py-0.5 rounded">⌘K</kbd>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
              item.active 
                ? "bg-primary/10 text-primary border border-primary/20" 
                : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
            )}
          >
            {item.icon}
            {!collapsed && (
              <>
                <span className="font-medium text-sm">{item.label}</span>
                {item.badge && (
                  <span className={cn(
                    "ml-auto text-xs px-2 py-0.5 rounded-full font-medium",
                    item.active ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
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
          <div className="p-4 rounded-xl border-gradient bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Assistant</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Get instant remediation suggestions powered by AI
            </p>
            <button className="w-full py-2 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors">
              Ask AI
            </button>
          </div>
        </div>
      )}
      
      {/* Bottom actions */}
      <div className="p-3 border-t border-border/50 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-all">
          <Bell className="w-5 h-5" />
          {!collapsed && (
            <>
              <span className="font-medium text-sm">Notifications</span>
              <span className="ml-auto w-2 h-2 rounded-full bg-destructive animate-pulse" />
            </>
          )}
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-all">
          <Settings className="w-5 h-5" />
          {!collapsed && <span className="font-medium text-sm">Settings</span>}
        </button>
      </div>
      
      {/* Collapse toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
      </button>
    </aside>
  );
}
