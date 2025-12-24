import { cn } from "@/lib/utils";
import { CheckCircle, Clock, Loader2, PlayCircle, AlertCircle } from "lucide-react";

interface Scan {
  id: string;
  tool: string;
  status: "running" | "completed" | "failed" | "queued";
  startTime: string;
  duration?: string;
  findings: { critical: number; high: number };
}

const recentScans: Scan[] = [
  { id: "1", tool: "Prowler", status: "completed", startTime: "10 min ago", duration: "4m 23s", findings: { critical: 2, high: 8 } },
  { id: "2", tool: "Trivy", status: "running", startTime: "2 min ago", findings: { critical: 0, high: 0 } },
  { id: "3", tool: "Checkov", status: "completed", startTime: "1 hour ago", duration: "2m 15s", findings: { critical: 0, high: 3 } },
  { id: "4", tool: "CloudMapper", status: "queued", startTime: "Scheduled", findings: { critical: 0, high: 0 } },
  { id: "5", tool: "PMapper", status: "completed", startTime: "2 hours ago", duration: "8m 45s", findings: { critical: 1, high: 5 } },
];

const statusConfig = {
  running: { icon: Loader2, color: "text-primary", bg: "bg-primary/10", label: "Running", animate: true },
  completed: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", label: "Completed", animate: false },
  failed: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Failed", animate: false },
  queued: { icon: Clock, color: "text-muted-foreground", bg: "bg-muted", label: "Queued", animate: false },
};

export function RecentScans({ className }: { className?: string }) {
  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "350ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-foreground">Recent Scans</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Security tool execution history</p>
        </div>
        <button className="flex items-center gap-2 text-xs font-medium text-primary hover:underline">
          <PlayCircle className="w-3.5 h-3.5" />Run All
        </button>
      </div>
      
      <div className="grid grid-cols-12 gap-4 px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border">
        <div className="col-span-3">Tool</div><div className="col-span-2">Status</div><div className="col-span-2">Started</div><div className="col-span-2">Duration</div><div className="col-span-3 text-right">Findings</div>
      </div>
      
      <div className="divide-y divide-border">
        {recentScans.map((scan) => {
          const { icon: Icon, color, bg, label, animate } = statusConfig[scan.status];
          return (
            <div key={scan.id} className="grid grid-cols-12 gap-4 px-3 py-3 items-center table-row-hover cursor-pointer">
              <div className="col-span-3"><span className="text-sm font-medium text-foreground">{scan.tool}</span></div>
              <div className="col-span-2"><div className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium", bg, color)}><Icon className={cn("w-3 h-3", animate && "animate-spin")} />{label}</div></div>
              <div className="col-span-2"><span className="text-sm text-muted-foreground">{scan.startTime}</span></div>
              <div className="col-span-2"><span className="text-sm text-muted-foreground tabular-nums">{scan.duration || "—"}</span></div>
              <div className="col-span-3 text-right">{scan.status === "completed" ? <div className="flex items-center justify-end gap-3 text-xs"><span className="text-destructive font-medium">{scan.findings.critical} critical</span><span className="text-orange-400 font-medium">{scan.findings.high} high</span></div> : <span className="text-sm text-muted-foreground">—</span>}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}