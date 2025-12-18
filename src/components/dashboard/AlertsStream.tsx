import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock, ExternalLink, XCircle, Zap } from "lucide-react";
import { useState } from "react";

interface Alert {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  source: string;
  timestamp: string;
  status: "new" | "investigating" | "resolved";
}

const mockAlerts: Alert[] = [
  { id: "1", title: "Exposed S3 bucket detected with public ACL", severity: "critical", source: "AWS", timestamp: "2 min ago", status: "new" },
  { id: "2", title: "Root account login without MFA", severity: "critical", source: "AWS", timestamp: "5 min ago", status: "investigating" },
  { id: "3", title: "Privileged container running in production", severity: "high", source: "K8s", timestamp: "12 min ago", status: "new" },
  { id: "4", title: "IAM user with admin access inactive 90+ days", severity: "high", source: "AWS", timestamp: "18 min ago", status: "new" },
  { id: "5", title: "Unencrypted RDS instance in production", severity: "medium", source: "AWS", timestamp: "34 min ago", status: "resolved" },
  { id: "6", title: "Security group allows 0.0.0.0/0 on port 22", severity: "high", source: "AWS", timestamp: "45 min ago", status: "investigating" },
];

const severityConfig = {
  critical: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/40", glow: "shadow-[inset_0_0_30px_hsl(var(--destructive)/0.2)]" },
  high: { icon: AlertTriangle, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/40", glow: "shadow-[inset_0_0_30px_hsl(38_100%_50%/0.2)]" },
  medium: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/40", glow: "shadow-[inset_0_0_30px_hsl(var(--warning)/0.2)]" },
  low: { icon: CheckCircle, color: "text-info", bg: "bg-info/10", border: "border-info/40", glow: "shadow-[inset_0_0_30px_hsl(var(--info)/0.2)]" },
};

const statusConfig = {
  new: { label: "New", color: "text-destructive", dot: "status-dot-critical" },
  investigating: { label: "Investigating", color: "text-warning", dot: "status-dot-warning" },
  resolved: { label: "Resolved", color: "text-success", dot: "status-dot-success" },
};

export function AlertsStream({ className }: { className?: string }) {
  const [filter, setFilter] = useState<"all" | "critical" | "high">("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  const filteredAlerts = filter === "all" 
    ? mockAlerts 
    : mockAlerts.filter(a => a.severity === filter);

  return (
    <div className={cn("glass-liquid rounded-2xl p-6 animate-fade-in-up relative overflow-hidden", className)} style={{ animationDelay: "400ms" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Zap className="w-5 h-5 text-primary" />
            <div className="absolute inset-0 blur-md bg-primary/50 animate-glow-pulse" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground tracking-wide">Live Alerts</h3>
            <p className="text-sm text-muted-foreground mt-0.5 font-mono">Real-time security events</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 p-1.5 glass rounded-xl">
          {(["all", "critical", "high"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide",
                filter === f 
                  ? "bg-primary/20 text-primary border border-primary/30 glow-primary" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      
      {/* Alerts list */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {filteredAlerts.map((alert, idx) => {
          const { icon: Icon, color, bg, border, glow } = severityConfig[alert.severity];
          const status = statusConfig[alert.status];
          const isHovered = hoveredId === alert.id;
          
          return (
            <div 
              key={alert.id}
              className={cn(
                "p-4 rounded-xl border transition-all duration-300 cursor-pointer group relative overflow-hidden",
                bg, border, glow,
                isHovered && "scale-[1.02] border-primary/50"
              )}
              style={{ animationDelay: `${500 + idx * 80}ms` }}
              onMouseEnter={() => setHoveredId(alert.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Hover gradient */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 transition-opacity duration-300",
                isHovered && "opacity-100"
              )} />
              
              <div className="flex items-start gap-4 relative z-10">
                <div className={cn(
                  "p-2.5 rounded-xl bg-background/60 border border-border/50 transition-all duration-300",
                  color,
                  isHovered && "glow-neon scale-110"
                )}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn(
                      "text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider",
                      bg, color, "border", border
                    )}>
                      {alert.severity}
                    </span>
                    <span className="text-xs text-muted-foreground px-2.5 py-1 rounded-lg bg-muted/50 border border-border/50 font-mono">
                      {alert.source}
                    </span>
                  </div>
                  
                  <p className="text-sm font-medium text-foreground mt-3 line-clamp-2 leading-relaxed">
                    {alert.title}
                  </p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <div className={cn("status-dot", status.dot)} />
                      <span className={cn("text-xs font-semibold", status.color)}>{status.label}</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-mono">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </span>
                      <ExternalLink className={cn(
                        "w-4 h-4 text-muted-foreground transition-all duration-300",
                        isHovered ? "opacity-100 text-primary" : "opacity-0"
                      )} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}