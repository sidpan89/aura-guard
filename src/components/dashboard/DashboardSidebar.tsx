import { cn } from "@/lib/utils";
import { 
  Activity, 
  Bell, 
  Cloud,
  FileCode, 
  LayoutDashboard, 
  Network, 
  Search, 
  Settings, 
  Shield, 
  Users,
  ChevronDown,
  HelpCircle,
  Box
} from "lucide-react";
import { useState } from "react";

interface NavSection {
  title?: string;
  items: NavItem[];
}

interface NavItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
  href?: string;
}

const navSections: NavSection[] = [
  {
    items: [
      { label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" />, active: true },
    ]
  },
  {
    title: "Security",
    items: [
      { label: "Findings", icon: <Shield className="w-4 h-4" />, badge: 1247 },
      { label: "Alerts", icon: <Bell className="w-4 h-4" />, badge: 12 },
      { label: "Compliance", icon: <FileCode className="w-4 h-4" /> },
    ]
  },
  {
    title: "Inventory",
    items: [
      { label: "Assets", icon: <Box className="w-4 h-4" /> },
      { label: "Cloud Accounts", icon: <Cloud className="w-4 h-4" /> },
      { label: "Networks", icon: <Network className="w-4 h-4" /> },
    ]
  },
  {
    title: "Access",
    items: [
      { label: "Identity", icon: <Users className="w-4 h-4" />, badge: 8 },
      { label: "Permissions", icon: <Shield className="w-4 h-4" /> },
    ]
  },
  {
    title: "Operations",
    items: [
      { label: "Runtime", icon: <Activity className="w-4 h-4" /> },
      { label: "IaC Security", icon: <FileCode className="w-4 h-4" /> },
    ]
  }
];

export function DashboardSidebar({ className }: { className?: string }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSections = navSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <aside 
      className={cn(
        "w-60 h-screen bg-sidebar flex flex-col border-r border-sidebar-border",
        className
      )}
    >
      {/* Logo */}
      <div className="h-14 px-4 flex items-center gap-2 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Shield className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-semibold text-sm text-foreground">CloudGuard</h1>
          <p className="text-[10px] text-muted-foreground">CNAPP Platform</p>
        </div>
      </div>
      
      {/* Search */}
      <div className="px-3 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-sm bg-muted/50 border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded border border-border">⌘K</kbd>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto custom-scrollbar">
        {filteredSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className={cn(sectionIdx > 0 && "mt-6")}>
            {section.title && (
              <p className="px-3 mb-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                {section.title}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className={cn(
                    "nav-item w-full",
                    item.active ? "nav-item-active" : "nav-item-inactive"
                  )}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={cn(
                      "count-badge",
                      item.active && "count-badge-active"
                    )}>
                      {item.badge > 999 ? '999+' : item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
        {filteredSections.length === 0 && (
          <div className="px-3 py-4 text-center text-sm text-muted-foreground">
            No results found
          </div>
        )}
      </nav>
      
      {/* Bottom section */}
      <div className="p-3 border-t border-sidebar-border space-y-0.5">
        <button className="nav-item nav-item-inactive w-full">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
        <button className="nav-item nav-item-inactive w-full">
          <HelpCircle className="w-4 h-4" />
          <span>Help & Support</span>
        </button>
      </div>
      
      {/* User */}
      <div className="p-3 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted/50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
            AC
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-foreground">Alex Chen</p>
            <p className="text-xs text-muted-foreground">Security Admin</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </aside>
  );
}
