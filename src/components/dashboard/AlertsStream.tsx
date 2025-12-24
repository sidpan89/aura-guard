import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock, XCircle } from "lucide-react";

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
  { id: "5", title: "Security group allows 0.0.0.0/0 on port 22", severity: "high", source: "AWS", timestamp: "45 min ago", status: "investigating" },
];

const severityConfig = {
  critical: { icon: XCircle, color: "text-destructive", badge: "severity-critical" },
  high: { icon: AlertTriangle, color: "text-orange-400", badge: "severity-high" },
  medium: { icon: AlertTriangle, color: "text-warning", badge: "severity-medium" },
  low: { icon: CheckCircle, color: "text-info", badge: "severity-low" },
};

const statusConfig = {
  new: { label: "New", dot: "status-dot-critical" },
  investigating: { label: "In Progress", dot: "status-dot-warning" },
  resolved: { label: "Resolved", dot: "status-dot-success" },
};

export function AlertsStream({ className }: { className?: string }) {
  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-foreground">Recent Alerts</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Real-time security events</p>
        </div>
        <button className="text-xs text-primary hover:underline">View all</button>
      </div>
      
      <div className="space-y-1">
        {mockAlerts.map((alert) => {
          const { icon: Icon, color, badge } = severityConfig[alert.severity];
          const status = statusConfig[alert.status];
          
          return (
            <div 
              key={alert.id}
              className="flex items-start gap-3 p-3 rounded-md table-row-hover cursor-pointer -mx-3"
            >
              <div className={cn("mt-0.5", color)}>
                <Icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded uppercase", badge)}>
                    {alert.severity}
                  </span>
                  <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                    {alert.source}
                  </span>
                </div>
                
                <p className="text-sm text-foreground line-clamp-1 mb-1.5">
                  {alert.title}
                </p>
                
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <div className={cn("status-dot", status.dot)} />
                    <span>{status.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{alert.timestamp}</span>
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
