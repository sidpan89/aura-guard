import { cn } from "@/lib/utils";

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
  
  const data = [
    { label: "Critical", value: critical, color: "bg-destructive", dotClass: "status-dot-critical" },
    { label: "High", value: high, color: "bg-orange-500", dotClass: "bg-orange-500" },
    { label: "Medium", value: medium, color: "bg-warning", dotClass: "status-dot-warning" },
    { label: "Low", value: low, color: "bg-info", dotClass: "status-dot-info" },
    { label: "Info", value: info, color: "bg-muted-foreground/50", dotClass: "bg-muted-foreground/50" },
  ];

  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Findings by Severity</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{total.toLocaleString()} total findings</p>
        </div>
      </div>
      
      {/* Horizontal stacked bar */}
      <div className="h-4 rounded-full overflow-hidden flex bg-muted/30 mb-6">
        {data.map((item, idx) => {
          const percentage = (item.value / total) * 100;
          if (percentage === 0) return null;
          return (
            <div
              key={item.label}
              className={cn(
                item.color,
                "h-full transition-all duration-700 ease-out relative group"
              )}
              style={{ 
                width: `${percentage}%`,
                animationDelay: `${idx * 100}ms`
              }}
            >
              {/* Hover tooltip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-popover border border-border rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {item.label}: {item.value}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Legend with values */}
      <div className="grid grid-cols-5 gap-2">
        {data.map((item) => (
          <div key={item.label} className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <div className={cn("w-2 h-2 rounded-full", item.dotClass)} />
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
