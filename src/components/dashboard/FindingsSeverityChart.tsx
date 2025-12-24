import { cn } from "@/lib/utils";
import { useState } from "react";

interface FindingsSeverityChartProps {
  critical: number;
  high: number;
  medium: number;
  low: number;
  info: number;
  className?: string;
}

export function FindingsSeverityChart({ 
  critical, 
  high, 
  medium, 
  low, 
  info,
  className 
}: FindingsSeverityChartProps) {
  const total = critical + high + medium + low + info;
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  
  const data = [
    { label: "Critical", value: critical, color: "bg-destructive", percent: ((critical / total) * 100).toFixed(1) },
    { label: "High", value: high, color: "bg-orange-500", percent: ((high / total) * 100).toFixed(1) },
    { label: "Medium", value: medium, color: "bg-warning", percent: ((medium / total) * 100).toFixed(1) },
    { label: "Low", value: low, color: "bg-info", percent: ((low / total) * 100).toFixed(1) },
    { label: "Info", value: info, color: "bg-muted-foreground/40", percent: ((info / total) * 100).toFixed(1) },
  ];

  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "100ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-foreground">Findings by Severity</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{total.toLocaleString()} total findings</p>
        </div>
      </div>
      
      {/* Horizontal stacked bar */}
      <div className="h-3 rounded-full overflow-hidden flex bg-muted mb-6">
        {data.map((item) => {
          const percentage = (item.value / total) * 100;
          if (percentage === 0) return null;
          const isHovered = hoveredSegment === item.label;
          
          return (
            <div
              key={item.label}
              className={cn(
                "h-full transition-all duration-200 cursor-pointer",
                item.color,
                isHovered && "opacity-80"
              )}
              style={{ width: `${percentage}%` }}
              onMouseEnter={() => setHoveredSegment(item.label)}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="space-y-3">
        {data.map((item) => {
          const isHovered = hoveredSegment === item.label;
          return (
            <div 
              key={item.label} 
              className={cn(
                "flex items-center justify-between py-2 px-3 rounded-md transition-colors cursor-pointer -mx-3",
                isHovered && "bg-muted/50"
              )}
              onMouseEnter={() => setHoveredSegment(item.label)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-sm", item.color)} />
                <span className="text-sm text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground tabular-nums">{item.value}</span>
                <span className="text-sm text-muted-foreground tabular-nums w-12 text-right">{item.percent}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
