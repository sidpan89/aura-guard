import { cn } from "@/lib/utils";
import { LucideIcon, TrendingDown, TrendingUp, Minus } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  className?: string;
  delay?: number;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  changeLabel = "vs last week",
  icon: Icon, 
  iconColor = "text-primary",
  className,
  delay = 0
}: MetricCardProps) {
  const getTrendIcon = () => {
    if (change === undefined || change === 0) return <Minus className="w-3 h-3" />;
    return change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
  };

  const getTrendColor = () => {
    if (change === undefined || change === 0) return "text-muted-foreground bg-muted";
    // For security metrics: negative change (fewer issues) is good
    return change > 0 ? "text-destructive bg-destructive/10" : "text-success bg-success/10";
  };

  const getAccessibleTrendText = () => {
    if (change === undefined || change === 0) return "No change";
    const direction = change > 0 ? "Increased" : "Decreased";
    // Assuming negative change is good (improvement) for security findings
    const sentiment = change > 0 ? "Regression" : "Improvement";
    return `${direction} by ${Math.abs(change)}% (${sentiment})`;
  };

  return (
    <div 
      className={cn("metric-card animate-fade-in", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("p-2 rounded-lg bg-muted/50", iconColor)}>
          <Icon className="w-4 h-4" />
        </div>
        {change !== undefined && (
          <div className={cn("flex items-center gap-1 text-xs font-medium px-2 py-1 rounded", getTrendColor())}>
            {getTrendIcon()}
            <span aria-hidden="true">{Math.abs(change)}%</span>
            <span className="sr-only">{getAccessibleTrendText()}</span>
          </div>
        )}
      </div>
      
      <div>
        <p className="stat-value text-foreground mb-1">{value}</p>
        <p className="text-sm text-muted-foreground">{title}</p>
      </div>
    </div>
  );
}
