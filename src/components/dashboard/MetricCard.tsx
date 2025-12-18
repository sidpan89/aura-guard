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
    if (!change) return <Minus className="w-3 h-3" />;
    return change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
  };

  const getTrendColor = () => {
    if (!change) return "text-muted-foreground";
    // For security metrics, lower is better for most things
    return change > 0 ? "text-destructive" : "text-success";
  };

  return (
    <div 
      className={cn(
        "metric-card group animate-fade-in-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent transform rotate-45 translate-x-16 -translate-y-16" />
      </div>
      
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="stat-value text-foreground">{value}</p>
          
          {change !== undefined && (
            <div className={cn("flex items-center gap-1.5 text-xs", getTrendColor())}>
              {getTrendIcon()}
              <span className="font-medium">{Math.abs(change)}%</span>
              <span className="text-muted-foreground">{changeLabel}</span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/5 border border-primary/10",
          "group-hover:from-primary/20 group-hover:to-secondary/10 transition-all duration-300"
        )}>
          <Icon className={cn("w-5 h-5", iconColor)} />
        </div>
      </div>
    </div>
  );
}
