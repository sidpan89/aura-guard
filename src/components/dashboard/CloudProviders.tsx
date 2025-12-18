import { cn } from "@/lib/utils";
import { ChevronRight, Cloud, Server, Shield, Terminal } from "lucide-react";
import { useState } from "react";

interface CloudProvider {
  name: string;
  icon: React.ReactNode;
  accounts: number;
  score: number;
  findings: { critical: number; high: number };
  color: string;
}

const providers: CloudProvider[] = [
  { name: "Amazon Web Services", icon: <Cloud className="w-5 h-5" />, accounts: 3, score: 72, findings: { critical: 8, high: 24 }, color: "from-orange-500/20 to-orange-600/5" },
  { name: "Google Cloud Platform", icon: <Server className="w-5 h-5" />, accounts: 2, score: 84, findings: { critical: 2, high: 12 }, color: "from-blue-500/20 to-blue-600/5" },
  { name: "Microsoft Azure", icon: <Shield className="w-5 h-5" />, accounts: 2, score: 68, findings: { critical: 5, high: 18 }, color: "from-cyan-500/20 to-cyan-600/5" },
  { name: "Kubernetes", icon: <Terminal className="w-5 h-5" />, accounts: 5, score: 76, findings: { critical: 3, high: 9 }, color: "from-purple-500/20 to-purple-600/5" },
];

export function CloudProviders({ className }: { className?: string }) {
  const [hoveredProvider, setHoveredProvider] = useState<string | null>(null);
  
  return (
    <div className={cn("glass-liquid rounded-2xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "600ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-foreground tracking-wide">Cloud Providers</h3>
          <p className="text-sm text-muted-foreground mt-1 font-mono">Connected environments</p>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 transition-colors font-semibold tracking-wide uppercase">
          Add Provider →
        </button>
      </div>
      
      <div className="space-y-3">
        {providers.map((provider, idx) => {
          const isHovered = hoveredProvider === provider.name;
          return (
            <div 
              key={provider.name}
              className={cn(
                "p-4 rounded-xl bg-gradient-to-r border border-primary/10 group cursor-pointer transition-all duration-300",
                provider.color,
                isHovered && "border-primary/40 scale-[1.02]"
              )}
              onMouseEnter={() => setHoveredProvider(provider.name)}
              onMouseLeave={() => setHoveredProvider(null)}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-3 rounded-xl bg-background/80 text-foreground border border-border/50 transition-all duration-300",
                  isHovered && "glow-primary"
                )}>
                  {provider.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground truncate">{provider.name}</p>
                    <ChevronRight className={cn(
                      "w-4 h-4 text-muted-foreground transition-all duration-300",
                      isHovered && "text-primary translate-x-1"
                    )} />
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-muted-foreground font-mono">{provider.accounts} accounts</span>
                    
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 rounded-full bg-muted/30 overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-700",
                            provider.score >= 80 ? "bg-gradient-to-r from-success to-emerald-400" :
                            provider.score >= 60 ? "bg-gradient-to-r from-warning to-yellow-400" : "bg-gradient-to-r from-destructive to-red-400"
                          )}
                          style={{ width: `${provider.score}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold font-mono text-foreground">{provider.score}%</span>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-auto">
                      {provider.findings.critical > 0 && (
                        <span className="text-xs px-2.5 py-1 rounded-lg bg-destructive/15 text-destructive font-bold border border-destructive/30">
                          {provider.findings.critical} critical
                        </span>
                      )}
                      {provider.findings.high > 0 && (
                        <span className="text-xs px-2.5 py-1 rounded-lg bg-orange-500/15 text-orange-400 font-bold border border-orange-500/30">
                          {provider.findings.high} high
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}