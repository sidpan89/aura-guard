import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SecurityScore } from "@/components/dashboard/SecurityScore";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { FindingsSeverityChart } from "@/components/dashboard/FindingsSeverityChart";
import { AssetInventory } from "@/components/dashboard/AssetInventory";
import { AlertsStream } from "@/components/dashboard/AlertsStream";
import { RiskTrendChart } from "@/components/dashboard/RiskTrendChart";
import { CloudProviders } from "@/components/dashboard/CloudProviders";
import { RecentScans } from "@/components/dashboard/RecentScans";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { 
  AlertTriangle, 
  Bug, 
  Key, 
  Shield,
  FileWarning,
  Network
} from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        
        <main className="flex-1 p-6 overflow-y-auto bg-muted/20">
          {/* Quick Stats Bar */}
          <div className="mb-6">
            <QuickStats />
          </div>
          
          {/* Main grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left column */}
            <div className="col-span-12 xl:col-span-8 space-y-6">
              {/* Security Score + Metrics row */}
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-5">
                  <SecurityScore score={73} />
                </div>
                <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">
                  <MetricCard
                    title="Critical Findings"
                    value={18}
                    change={-22}
                    icon={AlertTriangle}
                    iconColor="text-destructive"
                    delay={50}
                  />
                  <MetricCard
                    title="Vulnerabilities"
                    value={234}
                    change={5}
                    icon={Bug}
                    iconColor="text-orange-400"
                    delay={100}
                  />
                  <MetricCard
                    title="IAM Risks"
                    value={42}
                    change={-8}
                    icon={Key}
                    iconColor="text-warning"
                    delay={150}
                  />
                  <MetricCard
                    title="Policy Violations"
                    value={89}
                    change={-15}
                    icon={Shield}
                    iconColor="text-info"
                    delay={200}
                  />
                </div>
              </div>
              
              {/* Charts row */}
              <div className="grid grid-cols-2 gap-6">
                <FindingsSeverityChart 
                  critical={18}
                  high={89}
                  medium={234}
                  low={456}
                  info={450}
                />
                <RiskTrendChart />
              </div>
              
              {/* Recent Scans */}
              <RecentScans />
            </div>
            
            {/* Right column */}
            <div className="col-span-12 xl:col-span-4 space-y-6">
              <AlertsStream />
              <CloudProviders />
              <AssetInventory />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
