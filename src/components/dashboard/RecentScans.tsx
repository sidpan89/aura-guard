import { cn } from "@/lib/utils";
import { CheckCircle, Clock, FileWarning, Play, XCircle } from "lucide-react";

interface Scan {
  id: string;
  tool: string;
  status: "running" | "completed" | "failed" | "queued";
  startTime: string;
  duration?: string;
  findings?: { critical: number; high: number };
}

const recentScans: Scan[] = [
  { id: "1", tool: "Prowler", status: "completed", startTime: "10 min ago", duration: "4m 32s", findings: { critical: 3, high: 12 } },
  { id: "2", tool: "Trivy", status: "running", startTime: "2 min ago" },
  { id: "3", tool: "Checkov", status: "completed", startTime: "1 hour ago", duration: "1m 15s", findings: { critical: 0, high: 5 } },
  { id: "4", tool: "PMapper", status: "queued", startTime: "Scheduled" },
  { id: "5", tool: "CloudMapper", status: "failed", startTime: "2 hours ago" },
];

const statusConfig = {
  running: { icon: Play, color: "text-primary", bg: "bg-primary/10", label: "Running" },
  completed: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", label: "Completed" },
  failed: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Failed" },
  queued: { icon: Clock, color: "text-muted-foreground", bg: "bg-muted/50", label: "Queued" },
};

export function RecentScans({ className }: { className?: string }) {
  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "700ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Recent Scans</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Scanner activity and results</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
          <Play className="w-4 h-4" />
          Run All
        </button>
      </div>
      
      <div className="space-y-3">
        {recentScans.map((scan, idx) => {
          const { icon: Icon, color, bg, label } = statusConfig[scan.status];
          
          return (
            <div 
              key={scan.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer group"
              style={{ animationDelay: `${800 + idx * 50}ms` }}
            >
              <div className={cn("p-2 rounded-lg", bg)}>
                <FileWarning className={cn("w-4 h-4", color)} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground">{scan.tool}</p>
                <p className="text-xs text-muted-foreground">{scan.startTime}</p>
              </div>
              
              <div className="flex items-center gap-3">
                {scan.findings && (
                  <div className="flex items-center gap-2">
                    {scan.findings.critical > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive">
                        {scan.findings.critical}C
                      </span>
                    )}
                    {scan.findings.high > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400">
                        {scan.findings.high}H
                      </span>
                    )}
                  </div>
                )}
                
                {scan.duration && (
                  <span className="text-xs text-muted-foreground font-mono">{scan.duration}</span>
                )}
                
                <div className={cn("flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium", bg, color)}>
                  <Icon className="w-3 h-3" />
                  {label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
