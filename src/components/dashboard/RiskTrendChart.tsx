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
  const chartHeight = 140;
  
  const getY = (value: number) => chartHeight - (value / maxValue) * chartHeight;
  
  const createPath = (key: keyof Omit<TrendDataPoint, "date">) => {
    const points = trendData.map((d, i) => {
      const x = (i / (trendData.length - 1)) * 100;
      const y = getY(d[key]);
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  };

  const createAreaPath = (key: keyof Omit<TrendDataPoint, "date">) => {
    const linePath = createPath(key);
    return `${linePath} L 100,${chartHeight} L 0,${chartHeight} Z`;
  };

  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "500ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Risk Trend</h3>
          <p className="text-sm text-muted-foreground mt-0.5">7-day findings trend</p>
        </div>
        
        <div className="flex items-center gap-4">
          {[
            { label: "Critical", color: "bg-destructive" },
            { label: "High", color: "bg-orange-500" },
            { label: "Medium", color: "bg-warning" },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={cn("w-2 h-2 rounded-full", color)} />
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="relative">
        <svg 
          viewBox={`0 0 100 ${chartHeight}`} 
          className="w-full h-[180px]"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={(y / 100) * chartHeight}
              x2="100"
              y2={(y / 100) * chartHeight}
              stroke="hsl(var(--border))"
              strokeWidth="0.3"
              strokeDasharray="2,2"
            />
          ))}
          
          {/* Area fills */}
          <path
            d={createAreaPath("medium")}
            fill="url(#mediumGradient)"
            className="opacity-30"
          />
          <path
            d={createAreaPath("high")}
            fill="url(#highGradient)"
            className="opacity-40"
          />
          <path
            d={createAreaPath("critical")}
            fill="url(#criticalGradient)"
            className="opacity-50"
          />
          
          {/* Lines */}
          <path
            d={createPath("medium")}
            fill="none"
            stroke="hsl(var(--warning))"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
          />
          <path
            d={createPath("high")}
            fill="none"
            stroke="hsl(38 92% 55%)"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200, animationDelay: "0.2s" }}
          />
          <path
            d={createPath("critical")}
            fill="none"
            stroke="hsl(var(--destructive))"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            style={{ strokeDasharray: 200, strokeDashoffset: 200, animationDelay: "0.4s" }}
          />
          
          {/* Data points */}
          {trendData.map((d, i) => (
            <g key={i}>
              <circle
                cx={(i / (trendData.length - 1)) * 100}
                cy={getY(d.critical)}
                r="1.5"
                fill="hsl(var(--destructive))"
                className="animate-scale-in"
                style={{ animationDelay: `${0.6 + i * 0.05}s` }}
              />
            </g>
          ))}
          
          {/* Gradients */}
          <defs>
            <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--destructive))" />
              <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="highGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(38 92% 55%)" />
              <stop offset="100%" stopColor="hsl(38 92% 55%)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mediumGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--warning))" />
              <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* X-axis labels */}
        <div className="flex justify-between mt-2 px-1">
          {trendData.map((d) => (
            <span key={d.date} className="text-xs text-muted-foreground">{d.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
