import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface SecurityScoreProps {
  score: number;
  previousScore?: number;
  label?: string;
  className?: string;
}

export function SecurityScore({ score, previousScore = 68, label = "Security Score", className }: SecurityScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const radius = 70;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return { stroke: "hsl(var(--success))", text: "text-success", bg: "bg-success" };
    if (s >= 60) return { stroke: "hsl(var(--warning))", text: "text-warning", bg: "bg-warning" };
    return { stroke: "hsl(var(--destructive))", text: "text-destructive", bg: "bg-destructive" };
  };

  const getScoreGrade = (s: number) => {
    if (s >= 90) return { grade: "A", label: "Excellent" };
    if (s >= 80) return { grade: "B", label: "Good" };
    if (s >= 70) return { grade: "C", label: "Fair" };
    if (s >= 60) return { grade: "D", label: "Needs Work" };
    return { grade: "F", label: "Critical" };
  };

  const change = score - previousScore;
  const { stroke, text, bg } = getScoreColor(animatedScore);
  const { grade, label: gradeLabel } = getScoreGrade(score);

  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 1000;
      const steps = 60;
      const increment = score / steps;
      let current = 0;
      
      const interval = setInterval(() => {
        current += increment;
        if (current >= score) {
          setAnimatedScore(score);
          clearInterval(interval);
        } else {
          setAnimatedScore(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(interval);
    }, 200);
    
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className={cn("card-elevated p-6", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
        <div className={cn(
          "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded",
          change > 0 ? "bg-success/10 text-success" : change < 0 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
        )}>
          {change > 0 ? <TrendingUp className="w-3 h-3" /> : change < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
          {change > 0 ? "+" : ""}{change}%
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        {/* Score ring */}
        <div className="relative">
          <svg width="160" height="160" className="score-ring transform -rotate-90">
            {/* Track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="10"
            />
            {/* Progress */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={stroke}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn("stat-value-lg", text)}>
              {animatedScore}
            </span>
            <span className="text-xs text-muted-foreground mt-1">out of 100</span>
          </div>
        </div>
        
        {/* Score details */}
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={cn("text-2xl font-bold", text)}>{grade}</span>
              <span className="text-sm text-muted-foreground">{gradeLabel}</span>
            </div>
            <p className="text-xs text-muted-foreground">Based on 847 security checks</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Critical Issues</span>
              <span className="font-medium text-destructive">18</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">High Issues</span>
              <span className="font-medium text-orange-400">89</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Passed Checks</span>
              <span className="font-medium text-success">612</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
