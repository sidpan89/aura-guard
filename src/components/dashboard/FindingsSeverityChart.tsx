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
    { label: "Critical", value: critical, color: "bg-destructive", gradient: "from-destructive to-red-600", glow: "shadow-[0_0_20px_hsl(var(--destructive)/0.5)]" },
    { label: "High", value: high, color: "bg-orange-500", gradient: "from-orange-500 to-orange-600", glow: "shadow-[0_0_20px_hsl(38_100%_50%/0.5)]" },
    { label: "Medium", value: medium, color: "bg-warning", gradient: "from-warning to-yellow-500", glow: "shadow-[0_0_20px_hsl(var(--warning)/0.5)]" },
    { label: "Low", value: low, color: "bg-info", gradient: "from-info to-blue-500", glow: "shadow-[0_0_20px_hsl(var(--info)/0.5)]" },
    { label: "Info", value: info, color: "bg-muted-foreground/50", gradient: "from-muted-foreground/50 to-muted-foreground/30", glow: "" },
  ];

  return (
    <div className={cn("glass-liquid rounded-2xl p-6 animate-fade-in-up relative overflow-hidden", className)} style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-display font-semibold text-foreground tracking-wide">Findings by Severity</h3>
          <p className="text-sm text-muted-foreground mt-1 font-mono">{total.toLocaleString()} total findings</p>
        </div>
      </div>
      
      {/* Horizontal stacked bar */}
      <div className="h-5 rounded-full overflow-hidden flex bg-muted/20 mb-8 relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10" />
        
        {data.map((item, idx) => {
          const percentage = (item.value / total) * 100;
          if (percentage === 0) return null;
          const isHovered = hoveredSegment === item.label;
          
          return (
            <div
              key={item.label}
              className={cn(
                "h-full transition-all duration-500 ease-out relative group cursor-pointer",
                `bg-gradient-to-r ${item.gradient}`,
                isHovered && item.glow,
                isHovered && "scale-y-125 z-10"
              )}
              style={{ width: `${percentage}%` }}
              onMouseEnter={() => setHoveredSegment(item.label)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer" />
              
              {/* Hover tooltip */}
              <div className={cn(
                "absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 glass-strong rounded-xl text-xs transition-all duration-300 whitespace-nowrap z-20 border border-primary/30",
                isHovered ? "opacity-100 scale-100" : "opacity-0 scale-90"
              )}>
                <span className="font-semibold text-foreground">{item.label}:</span> <span className="text-primary font-mono">{item.value}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Legend with values */}
      <div className="grid grid-cols-5 gap-3">
        {data.map((item) => {
          const isHovered = hoveredSegment === item.label;
          return (
            <div 
              key={item.label} 
              className={cn(
                "text-center p-3 rounded-xl transition-all duration-300 cursor-pointer border border-transparent",
                isHovered && "bg-muted/30 border-primary/20 scale-105"
              )}
              onMouseEnter={() => setHoveredSegment(item.label)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  item.color,
                  isHovered && item.glow
                )} />
                <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
              </div>
              <p className={cn(
                "text-xl font-display font-bold text-foreground transition-all duration-300",
                isHovered && "text-primary text-neon"
              )}>
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}