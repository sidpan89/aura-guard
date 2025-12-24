import { cn } from "@/lib/utils";

interface TrendDataPoint {
  date: string;
  critical: number;
  high: number;
  medium: number;
}

const trendData: TrendDataPoint[] = [
  { date: "Mon", critical: 12, high: 24, medium: 45 },
  { date: "Tue", critical: 15, high: 28, medium: 42 },
  { date: "Wed", critical: 8, high: 22, medium: 48 },
  { date: "Thu", critical: 10, high: 19, medium: 51 },
  { date: "Fri", critical: 6, high: 15, medium: 38 },
  { date: "Sat", critical: 4, high: 12, medium: 32 },
  { date: "Sun", critical: 7, high: 18, medium: 35 },
];

export function RiskTrendChart({ className }: { className?: string }) {
  const maxValue = Math.max(...trendData.flatMap(d => [d.critical, d.high, d.medium]));
  const chartHeight = 120;
  const chartWidth = 100;
  
  const getY = (value: number) => chartHeight - (value / maxValue) * chartHeight;
  
  const createPath = (key: keyof Omit<TrendDataPoint, "date">) => {
    const points = trendData.map((d, i) => {
      const x = (i / (trendData.length - 1)) * chartWidth;
      const y = getY(d[key]);
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  };

  const createAreaPath = (key: keyof Omit<TrendDataPoint, "date">) => {
    const linePath = createPath(key);
    return `${linePath} L ${chartWidth},${chartHeight} L 0,${chartHeight} Z`;
  };

  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "150ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-foreground">Risk Trend</h3>
          <p className="text-xs text-muted-foreground mt-0.5">7-day findings trend</p>
        </div>
        
        <div className="flex items-center gap-4">
          {[
            { label: "Critical", color: "bg-destructive" },
            { label: "High", color: "bg-orange-500" },
            { label: "Medium", color: "bg-warning" },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", color)} />
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="relative">
        <svg 
          viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
          className="w-full h-[160px]"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={(y / 100) * chartHeight}
              x2={chartWidth}
              y2={(y / 100) * chartHeight}
              stroke="hsl(var(--border))"
              strokeWidth="0.5"
            />
          ))}
          
          {/* Area fills */}
          <path
            d={createAreaPath("medium")}
            fill="hsl(var(--warning))"
            className="opacity-10"
          />
          <path
            d={createAreaPath("high")}
            fill="hsl(38 92% 55%)"
            className="opacity-15"
          />
          <path
            d={createAreaPath("critical")}
            fill="hsl(var(--destructive))"
            className="opacity-20"
          />
          
          {/* Lines */}
          <path
            d={createPath("medium")}
            fill="none"
            stroke="hsl(var(--warning))"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          <path
            d={createPath("high")}
            fill="none"
            stroke="hsl(38 92% 55%)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200, animationDelay: "0.15s" }}
          />
          <path
            d={createPath("critical")}
            fill="none"
            stroke="hsl(var(--destructive))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200, animationDelay: "0.3s" }}
          />
          
          {/* Data points */}
          {trendData.map((d, i) => (
            <circle
              key={i}
              cx={(i / (trendData.length - 1)) * chartWidth}
              cy={getY(d.critical)}
              r="3"
              fill="hsl(var(--destructive))"
              className="animate-scale-in"
              style={{ animationDelay: `${0.5 + i * 0.05}s` }}
            />
          ))}
        </svg>
        
        {/* X-axis labels */}
        <div className="flex justify-between mt-3">
          {trendData.map((d) => (
            <span key={d.date} className="text-xs text-muted-foreground">{d.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
