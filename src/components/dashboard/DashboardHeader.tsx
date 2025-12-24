import { cn } from "@/lib/utils";
import { Bell, ChevronDown, RefreshCw, Download, Filter } from "lucide-react";

export function DashboardHeader({ className }: { className?: string }) {
  return (
    <header className={cn("h-14 bg-card border-b border-border flex items-center justify-between px-6", className)}>
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Security Overview</h2>
        </div>
        <div className="h-5 w-px bg-border" />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Last updated:</span>
          <span className="text-foreground">5 min ago</span>
          <button
            className="p-1 hover:bg-muted rounded transition-colors"
            aria-label="Refresh data"
            title="Refresh data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Time range */}
        <button
          className="flex items-center gap-2 h-9 px-3 text-sm border border-border rounded-md hover:bg-muted/50 transition-colors"
          aria-label="Select time range"
        >
          <span>Last 7 days</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
        
        {/* Filter */}
        <button
          className="flex items-center gap-2 h-9 px-3 text-sm border border-border rounded-md hover:bg-muted/50 transition-colors"
          aria-label="Filter results"
        >
          <Filter className="w-4 h-4" />
          <span>Filters</span>
        </button>
        
        {/* Export */}
        <button
          className="flex items-center gap-2 h-9 px-3 text-sm border border-border rounded-md hover:bg-muted/50 transition-colors"
          aria-label="Export report"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
        
        <div className="h-5 w-px bg-border mx-1" />
        
        {/* Notifications */}
        <button
          className="relative p-2 hover:bg-muted rounded-md transition-colors"
          aria-label="View notifications"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
        </button>
      </div>
    </header>
  );
}
