import { cn } from "@/lib/utils";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface CloudProvider {
  name: string;
  accounts: number;
  score: number;
  findings: { critical: number; high: number; medium: number };
  logo: string;
}

const providers: CloudProvider[] = [
  { name: "Amazon Web Services", accounts: 12, score: 68, findings: { critical: 8, high: 34, medium: 89 }, logo: "AWS" },
  { name: "Microsoft Azure", accounts: 5, score: 82, findings: { critical: 2, high: 12, medium: 45 }, logo: "Azure" },
  { name: "Google Cloud Platform", accounts: 3, score: 75, findings: { critical: 4, high: 18, medium: 67 }, logo: "GCP" },
  { name: "Kubernetes", accounts: 8, score: 71, findings: { critical: 4, high: 25, medium: 33 }, logo: "K8s" },
];

const getScoreColor = (score: number) => score >= 80 ? "text-success" : score >= 60 ? "text-warning" : "text-destructive";
const getScoreIcon = (score: number) => score >= 80 ? <CheckCircle className="w-4 h-4 text-success" /> : score >= 60 ? <AlertTriangle className="w-4 h-4 text-warning" /> : <XCircle className="w-4 h-4 text-destructive" />;
const getProviderBg = (logo: string) => ({ AWS: "provider-aws", Azure: "provider-azure", GCP: "provider-gcp", K8s: "provider-k8s" }[logo] || "bg-muted text-muted-foreground");

export function CloudProviders({ className }: { className?: string }) {
  return (
    <div className={cn("card-elevated p-6 animate-fade-in", className)} style={{ animationDelay: "300ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-foreground">Cloud Providers</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{providers.reduce((acc, p) => acc + p.accounts, 0)} connected accounts</p>
        </div>
        <button className="text-xs text-primary hover:underline">Manage</button>
      </div>
      
      <div className="space-y-1">
        {providers.map((provider) => (
          <div key={provider.name} className="flex items-center gap-3 p-3 rounded-md table-row-hover cursor-pointer -mx-3">
            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold", getProviderBg(provider.logo))}>{provider.logo}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{provider.name}</p>
              <p className="text-xs text-muted-foreground">{provider.accounts} accounts</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="text-destructive font-medium">{provider.findings.critical}C</span>
                <span className="text-orange-400 font-medium">{provider.findings.high}H</span>
              </div>
              <div className="flex items-center gap-1.5 pl-3 border-l border-border">
                {getScoreIcon(provider.score)}
                <span className={cn("text-sm font-medium tabular-nums", getScoreColor(provider.score))}>{provider.score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}