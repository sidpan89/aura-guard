import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface SecurityScoreProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function SecurityScore({ score, label = "Security Score", size = "lg", className }: SecurityScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const sizes = {
    sm: { width: 100, stroke: 6, fontSize: "text-xl" },
    md: { width: 140, stroke: 8, fontSize: "text-3xl" },
    lg: { width: 200, stroke: 10, fontSize: "text-5xl" },
  };
  
  const { width, stroke, fontSize } = sizes[size];
  const radius = (width - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return "hsl(var(--success))";
    if (s >= 60) return "hsl(var(--warning))";
    if (s >= 40) return "hsl(var(--info))";
    return "hsl(var(--destructive))";
  };

  const getScoreGrade = (s: number) => {
    if (s >= 90) return "A";
    if (s >= 80) return "B";
    if (s >= 70) return "C";
    if (s >= 60) return "D";
    return "F";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 1500;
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
    }, 300);
    
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative" style={{ width, height: width }}>
        {/* Background glow */}
        <div 
          className="absolute inset-0 rounded-full blur-2xl opacity-30 animate-glow-pulse"
          style={{ backgroundColor: getScoreColor(animatedScore) }}
        />
        
        {/* SVG Ring */}
        <svg 
          className="score-ring transform -rotate-90" 
          width={width} 
          height={width}
        >
          {/* Track */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={stroke}
            className="opacity-30"
          />
          
          {/* Progress */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke={getScoreColor(animatedScore)}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
          
          {/* Gradient overlay for depth */}
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold tracking-tight", fontSize)} style={{ color: getScoreColor(animatedScore) }}>
            {animatedScore}
          </span>
          <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
            Grade {getScoreGrade(animatedScore)}
          </span>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">Based on 847 checks</p>
      </div>
    </div>
  );
}
