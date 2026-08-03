import React from 'react';
import { Shield, LayoutDashboard, Sliders, CreditCard, GitPullRequest, Sparkles, Terminal } from 'lucide-react';

interface AppShellProps {
  currentTab: 'dashboard' | 'pr-detail' | 'governance' | 'org-billing';
  onTabChange: (tab: 'dashboard' | 'pr-detail' | 'governance' | 'org-billing') => void;
  onOpenDemo: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ currentTab, onTabChange, onOpenDemo, children }) => {
  return (
    <div className="min-h-screen bg-[#0F1419] text-[#E8EAED] flex flex-col selection:bg-[#2A3441]">
      {/* Navigation Topbar */}
      <header className="bg-[#161C23] border-b border-[#2A3441] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onTabChange('dashboard')}>
              <div className="w-8 h-8 rounded bg-[#1E252F] border border-[#58A6FF]/40 text-[#58A6FF] flex items-center justify-center font-mono font-bold shadow-sm">
                <Shield className="w-5 h-5 fill-[#58A6FF]/20" />
              </div>
              <div>
                <span className="font-mono text-base font-bold text-[#E8EAED] tracking-tight">VibeGuard</span>
                <span className="text-[10px] font-mono text-[#9BA1A6] block leading-none">AI Code Risk Gate</span>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
              <button
                onClick={() => onTabChange('dashboard')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${
                  currentTab === 'dashboard'
                    ? 'bg-[#1E252F] text-[#58A6FF] font-semibold border border-[#2A3441]'
                    : 'text-[#9BA1A6] hover:text-[#E8EAED] hover:bg-[#1E252F]/50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>

              <button
                onClick={() => onTabChange('governance')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${
                  currentTab === 'governance'
                    ? 'bg-[#1E252F] text-[#58A6FF] font-semibold border border-[#2A3441]'
                    : 'text-[#9BA1A6] hover:text-[#E8EAED] hover:bg-[#1E252F]/50'
                }`}
              >
                <Sliders className="w-4 h-4" />
                Governance Settings
              </button>

              <button
                onClick={() => onTabChange('org-billing')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${
                  currentTab === 'org-billing'
                    ? 'bg-[#1E252F] text-[#58A6FF] font-semibold border border-[#2A3441]'
                    : 'text-[#9BA1A6] hover:text-[#E8EAED] hover:bg-[#1E252F]/50'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Org & Billing
              </button>
            </nav>
          </div>

          {/* Right Status & Demo Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded bg-[#0F1419] border border-[#2A3441] font-mono text-[11px] text-[#9BA1A6]">
              <span className="w-2 h-2 rounded-full bg-[#3FB950]" />
              <span>Kafka Engine: OK</span>
            </div>

            <button
              onClick={onOpenDemo}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-[#58A6FF] hover:bg-[#4794EC] text-black font-mono font-semibold rounded text-xs transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Test PR Scan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#161C23] border-t border-[#2A3441] py-4 text-center font-mono text-xs text-[#636D77]">
        VibeGuard MVP • GitHub App & CI Risk Gate • Spring Boot 3 + Anthropic Claude API + React
      </footer>
    </div>
  );
};
