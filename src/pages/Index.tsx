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
    <div className="flex min-h-screen w-full mesh-gradient noise-overlay">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Quick Stats Bar */}
          <div className="mb-8">
            <QuickStats />
          </div>
          
          {/* Top section - Score and Key Metrics */}
          <div className="grid grid-cols-12 gap-6 mb-6">
            {/* Security Score */}
            <div className="col-span-12 lg:col-span-3">
              <div className="glass rounded-xl p-6 h-full flex items-center justify-center animate-fade-in-up">
                <SecurityScore score={73} />
              </div>
            </div>
            
            {/* Key Metrics Grid */}
            <div className="col-span-12 lg:col-span-9 grid grid-cols-2 md:grid-cols-3 gap-4">
              <MetricCard
                title="Critical Findings"
                value={18}
                change={-22}
                icon={AlertTriangle}
                iconColor="text-destructive"
                delay={100}
              />
              <MetricCard
                title="Vulnerabilities"
                value={234}
                change={5}
                icon={Bug}
                iconColor="text-orange-400"
                delay={150}
              />
              <MetricCard
                title="IAM Risks"
                value={42}
                change={-8}
                icon={Key}
                iconColor="text-warning"
                delay={200}
              />
              <MetricCard
                title="Policy Violations"
                value={89}
                change={-15}
                icon={Shield}
                iconColor="text-secondary"
                delay={250}
              />
              <MetricCard
                title="IaC Issues"
                value={156}
                change={12}
                icon={FileWarning}
                iconColor="text-info"
                delay={300}
              />
              <MetricCard
                title="Network Exposures"
                value={23}
                change={-30}
                icon={Network}
                iconColor="text-primary"
                delay={350}
              />
            </div>
          </div>
          
          {/* Middle section - Charts and Findings */}
          <div className="grid grid-cols-12 gap-6 mb-6">
            <div className="col-span-12 lg:col-span-5">
              <FindingsSeverityChart 
                critical={18}
                high={89}
                medium={234}
                low={456}
                info={450}
              />
            </div>
            <div className="col-span-12 lg:col-span-7">
              <RiskTrendChart />
            </div>
          </div>
          
          {/* Bottom section - Alerts, Assets, Providers */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4">
              <AlertsStream />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <AssetInventory />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <CloudProviders />
            </div>
          </div>
          
          {/* Recent Scans */}
          <div className="mt-6">
            <RecentScans />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
