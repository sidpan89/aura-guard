import { cn } from "@/lib/utils";
import { ChevronRight, Cloud, Server, Shield, Terminal } from "lucide-react";

interface CloudProvider {
  name: string;
  icon: React.ReactNode;
  accounts: number;
  score: number;
  findings: { critical: number; high: number };
  color: string;
}

const providers: CloudProvider[] = [
  { 
    name: "Amazon Web Services", 
    icon: <Cloud className="w-5 h-5" />, 
    accounts: 3, 
    score: 72,
    findings: { critical: 8, high: 24 },
    color: "from-orange-500/20 to-orange-600/5"
  },
  { 
    name: "Google Cloud Platform", 
    icon: <Server className="w-5 h-5" />, 
    accounts: 2, 
    score: 84,
    findings: { critical: 2, high: 12 },
    color: "from-blue-500/20 to-blue-600/5"
  },
  { 
    name: "Microsoft Azure", 
    icon: <Shield className="w-5 h-5" />, 
    accounts: 2, 
    score: 68,
    findings: { critical: 5, high: 18 },
    color: "from-cyan-500/20 to-cyan-600/5"
  },
  { 
    name: "Kubernetes", 
    icon: <Terminal className="w-5 h-5" />, 
    accounts: 5, 
    score: 76,
    findings: { critical: 3, high: 9 },
    color: "from-purple-500/20 to-purple-600/5"
  },
];

export function CloudProviders({ className }: { className?: string }) {
  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "600ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Cloud Providers</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Connected environments</p>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
          Add Provider →
        </button>
      </div>
      
      <div className="space-y-3">
        {providers.map((provider, idx) => (
          <div 
            key={provider.name}
            className={cn(
              "p-4 rounded-xl bg-gradient-to-r border border-border/50 group cursor-pointer",
              "hover:border-primary/30 transition-all duration-300",
              provider.color
            )}
            style={{ animationDelay: `${700 + idx * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-background/80 text-foreground">
                {provider.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground truncate">{provider.name}</p>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
                
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs text-muted-foreground">
                    {provider.accounts} account{provider.accounts > 1 ? "s" : ""}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-muted/50 overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          provider.score >= 80 ? "bg-success" :
                          provider.score >= 60 ? "bg-warning" : "bg-destructive"
                        )}
                        style={{ width: `${provider.score}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">{provider.score}%</span>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-auto">
                    {provider.findings.critical > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive font-medium">
                        {provider.findings.critical} critical
                      </span>
                    )}
                    {provider.findings.high > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 font-medium">
                        {provider.findings.high} high
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
