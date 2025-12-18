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
  const [isHovered, setIsHovered] = useState(false);
  
  const sizes = {
    sm: { width: 100, stroke: 6, fontSize: "text-xl" },
    md: { width: 140, stroke: 8, fontSize: "text-3xl" },
    lg: { width: 220, stroke: 12, fontSize: "text-5xl" },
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
      const duration = 2000;
      const steps = 80;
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
    }, 500);
    
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div 
      className={cn("flex flex-col items-center gap-6", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative" style={{ width, height: width }}>
        {/* Animated background orbs */}
        <div className="absolute inset-0 rounded-full">
          <div 
            className={cn(
              "absolute inset-4 rounded-full animate-morph transition-all duration-500",
              isHovered ? "opacity-40" : "opacity-25"
            )}
            style={{ 
              background: `radial-gradient(circle, ${getScoreColor(animatedScore)}40 0%, transparent 70%)`,
              filter: 'blur(20px)'
            }}
          />
        </div>
        
        {/* Outer glow ring */}
        <div 
          className={cn(
            "absolute inset-0 rounded-full transition-all duration-700",
            isHovered && "animate-glow-pulse"
          )}
          style={{ 
            background: `conic-gradient(from 0deg, transparent, ${getScoreColor(animatedScore)}30, transparent)`,
            animation: 'rotate-slow 8s linear infinite'
          }}
        />
        
        {/* SVG Ring */}
        <svg 
          className="score-ring transform -rotate-90 relative z-10" 
          width={width} 
          height={width}
        >
          {/* Outer decorative ring */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius + 8}
            fill="none"
            stroke="url(#outerRingGradient)"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="opacity-40"
          />
          
          {/* Track */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={stroke}
            className="opacity-20"
          />
          
          {/* Animated glow behind progress */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke={getScoreColor(animatedScore)}
            strokeWidth={stroke + 8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out opacity-30"
            style={{ filter: 'blur(8px)' }}
          />
          
          {/* Progress */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
          
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor={getScoreColor(animatedScore)} />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
            <linearGradient id="outerRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <span 
            className={cn("font-display font-bold tracking-tight text-neon", fontSize)} 
            style={{ 
              color: getScoreColor(animatedScore),
              textShadow: `0 0 30px ${getScoreColor(animatedScore)}80, 0 0 60px ${getScoreColor(animatedScore)}40`
            }}
          >
            {animatedScore}
          </span>
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] mt-2 font-medium">
            Grade {getScoreGrade(animatedScore)}
          </span>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground tracking-wide">{label}</p>
        <p className="text-xs text-muted-foreground mt-1 font-mono">Based on 847 checks</p>
      </div>
    </div>
  );
}