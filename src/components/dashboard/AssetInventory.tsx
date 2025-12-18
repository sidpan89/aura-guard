import { cn } from "@/lib/utils";
import { Cloud, Container, Database, Globe, Key, Server, Shield, Users } from "lucide-react";
import { useState } from "react";

interface Asset {
  type: string;
  count: number;
  icon: React.ReactNode;
  riskLevel: "critical" | "high" | "medium" | "low" | "none";
}

const assets: Asset[] = [
  { type: "Compute Instances", count: 234, icon: <Server className="w-4 h-4" />, riskLevel: "high" },
  { type: "Storage Buckets", count: 89, icon: <Database className="w-4 h-4" />, riskLevel: "critical" },
  { type: "Containers", count: 1247, icon: <Container className="w-4 h-4" />, riskLevel: "medium" },
  { type: "IAM Principals", count: 156, icon: <Users className="w-4 h-4" />, riskLevel: "high" },
  { type: "Secrets", count: 43, icon: <Key className="w-4 h-4" />, riskLevel: "low" },
  { type: "Load Balancers", count: 28, icon: <Globe className="w-4 h-4" />, riskLevel: "none" },
  { type: "Security Groups", count: 67, icon: <Shield className="w-4 h-4" />, riskLevel: "medium" },
  { type: "Cloud Functions", count: 89, icon: <Cloud className="w-4 h-4" />, riskLevel: "low" },
];

const riskColors = {
  critical: "border-l-destructive bg-destructive/5 hover:bg-destructive/10",
  high: "border-l-orange-500 bg-orange-500/5 hover:bg-orange-500/10",
  medium: "border-l-warning bg-warning/5 hover:bg-warning/10",
  low: "border-l-info bg-info/5 hover:bg-info/10",
  none: "border-l-muted bg-muted/5 hover:bg-muted/10",
};

const riskDots = {
  critical: "status-dot-critical",
  high: "bg-orange-500 shadow-[0_0_12px_hsl(38_100%_50%)]",
  medium: "status-dot-warning",
  low: "status-dot-info",
  none: "bg-muted-foreground/50",
};

export function AssetInventory({ className }: { className?: string }) {
  const totalAssets = assets.reduce((acc, a) => acc + a.count, 0);
  const [hoveredAsset, setHoveredAsset] = useState<string | null>(null);
  
  return (
    <div className={cn("glass-liquid rounded-2xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "300ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-foreground tracking-wide">Asset Inventory</h3>
          <p className="text-sm text-muted-foreground mt-1 font-mono">{totalAssets.toLocaleString()} monitored resources</p>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 transition-colors font-semibold tracking-wide uppercase">
          View All →
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {assets.map((asset, idx) => {
          const isHovered = hoveredAsset === asset.type;
          return (
            <div 
              key={asset.type}
              className={cn(
                "p-4 rounded-xl border-l-3 flex items-center gap-3 transition-all duration-300 cursor-pointer border border-transparent",
                riskColors[asset.riskLevel],
                isHovered && "scale-[1.03] border-primary/20"
              )}
              style={{ animationDelay: `${400 + idx * 50}ms` }}
              onMouseEnter={() => setHoveredAsset(asset.type)}
              onMouseLeave={() => setHoveredAsset(null)}
            >
              <div className={cn(
                "p-2.5 rounded-xl bg-background/60 border border-border/50 transition-all duration-300",
                isHovered && "glow-primary scale-110"
              )}>
                {asset.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{asset.type}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn(
                    "text-lg font-display font-bold text-foreground transition-all duration-300",
                    isHovered && "text-primary"
                  )}>{asset.count}</span>
                  <div className={cn("status-dot", riskDots[asset.riskLevel])} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}