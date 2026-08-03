import React, { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { DashboardView } from './views/DashboardView';
import { PrDetailView } from './views/PrDetailView';
import { GovernanceView } from './views/GovernanceView';
import { OrgBillingView } from './views/OrgBillingView';
import { DemoSimulatorModal } from './components/DemoSimulatorModal';
import { fetchDashboardData, fetchGovernanceSettings, fetchOrgUsage, fetchPullRequestDetail } from './services/api';
import { DashboardData, GovernanceSettings, OrgUsage, RiskReport } from './types';
import { Loader2 } from 'lucide-react';

export function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'pr-detail' | 'governance' | 'org-billing'>('dashboard');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [selectedPrId, setSelectedPrId] = useState<number | null>(null);
  const [selectedPrDetail, setSelectedPrDetail] = useState<RiskReport | null>(null);
  const [governanceSettings, setGovernanceSettings] = useState<GovernanceSettings[]>([]);
  const [orgUsage, setOrgUsage] = useState<OrgUsage | null>(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [dash, gov, org] = await Promise.all([
        fetchDashboardData(),
        fetchGovernanceSettings(),
        fetchOrgUsage(),
      ]);
      setDashboardData(dash);
      setGovernanceSettings(gov);
      setOrgUsage(org);
    } catch (e) {
      console.error('Error loading VibeGuard data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleSelectPr = async (prId: number) => {
    setSelectedPrId(prId);
    setIsLoading(true);
    try {
      const pr = await fetchPullRequestDetail(prId);
      setSelectedPrDetail(pr);
      setCurrentTab('pr-detail');
    } catch (e) {
      console.error('Error fetching PR detail:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleScanComplete = (newReport: RiskReport) => {
    setSelectedPrDetail(newReport);
    setSelectedPrId(newReport.prId);
    loadAllData();
    setCurrentTab('pr-detail');
  };

  return (
    <AppShell
      currentTab={currentTab}
      onTabChange={(tab) => {
        setCurrentTab(tab);
      }}
      onOpenDemo={() => setIsDemoOpen(true)}
    >
      {isLoading && !dashboardData ? (
        <div className="py-24 flex flex-col items-center justify-center space-y-3 font-mono">
          <Loader2 className="w-8 h-8 text-[#58A6FF] animate-spin" />
          <span className="text-xs text-[#9BA1A6]">Connecting to VibeGuard Engine...</span>
        </div>
      ) : (
        <>
          {currentTab === 'dashboard' && dashboardData && (
            <DashboardView
              data={dashboardData}
              onSelectPr={handleSelectPr}
              onOpenDemo={() => setIsDemoOpen(true)}
            />
          )}

          {currentTab === 'pr-detail' && selectedPrDetail && (
            <PrDetailView
              report={selectedPrDetail}
              onBack={() => setCurrentTab('dashboard')}
            />
          )}

          {currentTab === 'governance' && (
            <GovernanceView
              settingsList={governanceSettings}
              onUpdate={loadAllData}
            />
          )}

          {currentTab === 'org-billing' && orgUsage && (
            <OrgBillingView orgData={orgUsage} />
          )}
        </>
      )}

      <DemoSimulatorModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onScanComplete={handleScanComplete}
      />
    </AppShell>
  );
}

export default App;
