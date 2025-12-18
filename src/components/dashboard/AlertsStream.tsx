import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock, ExternalLink, XCircle } from "lucide-react";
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
  critical: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/30" },
  high: { icon: AlertTriangle, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30" },
  medium: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/30" },
  low: { icon: CheckCircle, color: "text-info", bg: "bg-info/10", border: "border-info/30" },
};

const statusConfig = {
  new: { label: "New", color: "text-destructive", dot: "status-dot-critical" },
  investigating: { label: "Investigating", color: "text-warning", dot: "status-dot-warning" },
  resolved: { label: "Resolved", color: "text-success", dot: "status-dot-success" },
};

export function AlertsStream({ className }: { className?: string }) {
  const [filter, setFilter] = useState<"all" | "critical" | "high">("all");
  
  const filteredAlerts = filter === "all" 
    ? mockAlerts 
    : mockAlerts.filter(a => a.severity === filter);

  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "400ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground">Live Alerts</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time security events</p>
        </div>
        
        <div className="flex items-center gap-1 p-1 bg-muted/30 rounded-lg">
          {(["all", "critical", "high"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                filter === f 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {filteredAlerts.map((alert, idx) => {
          const { icon: Icon, color, bg, border } = severityConfig[alert.severity];
          const status = statusConfig[alert.status];
          
          return (
            <div 
              key={alert.id}
              className={cn(
                "p-4 rounded-lg border transition-all duration-200 hover:scale-[1.01] cursor-pointer group",
                bg, border
              )}
              style={{ animationDelay: `${500 + idx * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg bg-background/50", color)}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full uppercase", bg, color)}>
                      {alert.severity}
                    </span>
                    <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted/50">
                      {alert.source}
                    </span>
                  </div>
                  
                  <p className="text-sm font-medium text-foreground mt-2 line-clamp-2">
                    {alert.title}
                  </p>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <div className={cn("status-dot", status.dot)} />
                      <span className={cn("text-xs", status.color)}>{status.label}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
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
