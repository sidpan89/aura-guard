import { cn } from "@/lib/utils";
import { LucideIcon, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { useState } from "react";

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
  const [isHovered, setIsHovered] = useState(false);
  
  const getTrendIcon = () => {
    if (!change) return <Minus className="w-3 h-3" />;
    return change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
  };

  const getTrendColor = () => {
    if (!change) return "text-muted-foreground";
    return change > 0 ? "text-destructive" : "text-success";
  };

  return (
    <div 
      className={cn(
        "metric-card group animate-fade-in-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden rounded-tr-2xl">
        <div 
          className={cn(
            "absolute top-0 right-0 w-40 h-40 transform rotate-45 translate-x-20 -translate-y-20 transition-all duration-500",
            isHovered ? "bg-gradient-to-br from-primary/20 to-secondary/10" : "bg-gradient-to-br from-primary/5 to-transparent"
          )}
        />
      </div>
      
      {/* Animated line accent */}
      <div className={cn(
        "absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-500 rounded-b-2xl",
        isHovered ? "w-full opacity-100" : "w-0 opacity-0"
      )} />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase">{title}</p>
          <p className={cn(
            "stat-value text-foreground transition-all duration-300",
            isHovered && "text-neon"
          )}
          style={isHovered ? { textShadow: '0 0 20px hsl(var(--primary) / 0.5)' } : {}}
          >
            {value}
          </p>
          
          {change !== undefined && (
            <div className={cn("flex items-center gap-2 text-xs", getTrendColor())}>
              <div className={cn(
                "p-1 rounded-md transition-all duration-300",
                change > 0 ? "bg-destructive/10" : "bg-success/10"
              )}>
                {getTrendIcon()}
              </div>
              <span className="font-semibold">{Math.abs(change)}%</span>
              <span className="text-muted-foreground">{changeLabel}</span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "p-4 rounded-2xl transition-all duration-500 relative overflow-hidden",
          "bg-gradient-to-br from-primary/15 to-secondary/10 border border-primary/20",
          isHovered && "glow-neon scale-110"
        )}>
          {/* Icon background animation */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0"
          )} />
          <Icon className={cn("w-6 h-6 relative z-10 transition-all duration-300", iconColor)} />
        </div>
      </div>
    </div>
  );
}