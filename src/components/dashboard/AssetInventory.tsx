import { cn } from "@/lib/utils";
import { Cloud, Container, Database, Globe, Key, Server, Shield, Users } from "lucide-react";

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
  critical: "border-l-destructive bg-destructive/5",
  high: "border-l-orange-500 bg-orange-500/5",
  medium: "border-l-warning bg-warning/5",
  low: "border-l-info bg-info/5",
  none: "border-l-muted bg-muted/5",
};

const riskDots = {
  critical: "status-dot-critical",
  high: "bg-orange-500 shadow-[0_0_8px_theme(colors.orange.500)]",
  medium: "status-dot-warning",
  low: "status-dot-info",
  none: "bg-muted-foreground/50",
};

export function AssetInventory({ className }: { className?: string }) {
  const totalAssets = assets.reduce((acc, a) => acc + a.count, 0);
  
  return (
    <div className={cn("glass rounded-xl p-6 animate-fade-in-up", className)} style={{ animationDelay: "300ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Asset Inventory</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{totalAssets.toLocaleString()} monitored resources</p>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
          View All →
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {assets.map((asset, idx) => (
          <div 
            key={asset.type}
            className={cn(
              "p-3 rounded-lg border-l-2 flex items-center gap-3 transition-all duration-200 hover:scale-[1.02] cursor-pointer",
              riskColors[asset.riskLevel]
            )}
            style={{ animationDelay: `${400 + idx * 50}ms` }}
          >
            <div className="p-2 rounded-lg bg-background/50">
              {asset.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{asset.type}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg font-semibold text-foreground">{asset.count}</span>
                <div className={cn("status-dot", riskDots[asset.riskLevel])} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
