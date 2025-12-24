import { cn } from "@/lib/utils";
import { Server, Database, Container, Globe, Lock, HardDrive } from "lucide-react";

interface AssetType {
  name: string;
  count: number;
  icon: React.ReactNode;
  riskCount: number;
}

const assetTypes: AssetType[] = [
  { name: "Compute Instances", count: 234, icon: <Server className="w-4 h-4" />, riskCount: 12 },
  { name: "Databases", count: 45, icon: <Database className="w-4 h-4" />, riskCount: 8 },
  { name: "Containers", count: 567, icon: <Container className="w-4 h-4" />, riskCount: 23 },
  { name: "Load Balancers", count: 28, icon: <Globe className="w-4 h-4" />, riskCount: 3 },
  { name: "IAM Roles", count: 189, icon: <Lock className="w-4 h-4" />, riskCount: 42 },
  { name: "Storage Buckets", count: 67, icon: <HardDrive className="w-4 h-4" />, riskCount: 15 },
];

export function AssetInventory({ className }: { className?: string }) {
  const totalAssets = assetTypes.reduce((acc, t) => acc + t.count, 0);
  const totalRisks = assetTypes.reduce((acc, t) => acc + t.riskCount, 0);

  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "250ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-foreground">Asset Inventory</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{totalAssets.toLocaleString()} total assets</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-medium text-destructive">{totalRisks}</span>
          <p className="text-xs text-muted-foreground">at risk</p>
        </div>
      </div>
      
      <div className="space-y-1">
        {assetTypes.map((asset) => (
          <div key={asset.name} className="flex items-center gap-3 p-3 rounded-md table-row-hover cursor-pointer -mx-3">
            <div className="p-2 rounded-md bg-muted/50 text-muted-foreground">{asset.icon}</div>
            <div className="flex-1 min-w-0"><p className="text-sm text-foreground">{asset.name}</p></div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground tabular-nums">{asset.count}</p>
              {asset.riskCount > 0 && <p className="text-xs text-destructive">{asset.riskCount} issues</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}