import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Shield, TrendingDown } from "lucide-react";

interface QuickStat {
  label: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
}

const quickStats: QuickStat[] = [
  { 
    label: "Total Findings", 
    value: "1,247", 
    change: "-12%", 
    changeType: "positive",
    icon: <AlertTriangle className="w-4 h-4" />
  },
  { 
    label: "Critical Issues", 
    value: "18", 
    change: "-5", 
    changeType: "positive",
    icon: <Shield className="w-4 h-4" />
  },
  { 
    label: "Resolved Today", 
    value: "34", 
    change: "+8", 
    changeType: "positive",
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  { 
    label: "Mean Time to Fix", 
    value: "4.2h", 
    change: "-23%", 
    changeType: "positive",
    icon: <TrendingDown className="w-4 h-4" />
  },
];

export function QuickStats({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-6 p-4 card-elevated rounded-lg", className)}>
      {quickStats.map((stat, idx) => (
        <div 
          key={stat.label}
          className={cn(
            "flex items-center gap-3 animate-fade-in",
            idx > 0 && "pl-6 border-l border-border"
          )}
          style={{ animationDelay: `${idx * 50}ms` }}
        >
          <div className="p-2 rounded-md bg-muted/50 text-muted-foreground">
            {stat.icon}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-foreground tabular-nums">{stat.value}</span>
              {stat.change && (
                <span className={cn(
                  "text-xs font-medium",
                  stat.changeType === "positive" ? "text-success" :
                  stat.changeType === "negative" ? "text-destructive" :
                  "text-muted-foreground"
                )}>
                  {stat.change}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
