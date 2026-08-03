import React, { useState } from 'react';
import { GovernanceSettings } from '../types';
import { updateGovernanceSettings } from '../services/api';
import { Sliders, Shield, Bell, Check, Save } from 'lucide-react';

interface GovernanceViewProps {
  settingsList: GovernanceSettings[];
  onUpdate: () => void;
}

export const GovernanceView: React.FC<GovernanceViewProps> = ({ settingsList, onUpdate }) => {
  const [settings, setSettings] = useState<GovernanceSettings[]>(settingsList);
  const [savedRepoId, setSavedRepoId] = useState<number | null>(null);

  const handleToggleFlagOnly = (repoId: number) => {
    setSettings((prev) =>
      prev.map((s) => (s.repoId === repoId ? { ...s, flagOnly: !s.flagOnly } : s))
    );
  };

  const handleLanguageChange = (repoId: number, language: 'Java' | 'TypeScript') => {
    setSettings((prev) =>
      prev.map((s) => (s.repoId === repoId ? { ...s, language } : s))
    );
  };

  const handleThresholdChange = (repoId: number, val: number) => {
    setSettings((prev) =>
      prev.map((s) => (s.repoId === repoId ? { ...s, riskBlockThreshold: val } : s))
    );
  };

  const handleSlackUrlChange = (repoId: number, url: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.repoId === repoId ? { ...s, slackWebhookUrl: url } : s))
    );
  };

  const handleSaveRepo = async (repo: GovernanceSettings) => {
    await updateGovernanceSettings(repo.repoId, repo);
    setSavedRepoId(repo.repoId);
    setTimeout(() => setSavedRepoId(null), 2000);
    onUpdate();
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold font-sans text-[#E8EAED] flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#58A6FF]" />
            Team Governance & Gate Settings
          </h1>
          <p className="text-xs font-mono text-[#9BA1A6] mt-1">
            Configure risk block thresholds, target language AST mutation engine, and alert routing per repository.
          </p>
        </div>
      </div>

      {/* Repo Settings Grid */}
      <div className="space-y-4">
        {settings.map((s) => (
          <div key={s.repoId} className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#2A3441] pb-4">
              <div>
                <span className="font-mono text-base font-bold text-[#E8EAED]">{s.repoName}</span>
                <span className="text-xs font-mono text-[#9BA1A6] block mt-0.5">Repo ID: {s.repoId}</span>
              </div>
              <button
                onClick={() => handleSaveRepo(s)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-[#58A6FF] hover:bg-[#4794EC] text-black font-mono font-semibold rounded text-xs transition-colors"
              >
                {savedRepoId === s.repoId ? (
                  <>
                    <Check className="w-4 h-4" />
                    Saved
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Governance Rule
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Threshold & Enforcement */}
              <div className="space-y-4 bg-[#1E252F] p-4 rounded-md border border-[#2A3441]">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E8EAED] uppercase">
                  <Shield className="w-4 h-4 text-[#58A6FF]" />
                  Merge Enforcement Policy
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <label className="text-[#E8EAED]">Block merge on high risk threshold</label>
                    <span className="font-bold text-[#F85149]">{s.riskBlockThreshold} / 100</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="95"
                    value={s.riskBlockThreshold}
                    onChange={(e) => handleThresholdChange(s.repoId, Number(e.target.value))}
                    className="w-full accent-[#58A6FF] bg-[#0F1419]"
                  />
                  <p className="text-[11px] font-mono text-[#9BA1A6]">
                    PRs exceeding score {s.riskBlockThreshold} will produce a status of <strong className="text-[#F85149]">Blocked</strong> on GitHub.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-[#2A3441]">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#E8EAED] block">Flag-only mode (No Hard Block)</span>
                    <span className="text-[10px] font-mono text-[#9BA1A6]">Post findings as PR comments without blocking GitHub check status</span>
                  </div>
                  <button
                    onClick={() => handleToggleFlagOnly(s.repoId)}
                    className={`px-3 py-1 rounded font-mono text-xs font-semibold border transition-colors ${
                      s.flagOnly
                        ? 'bg-[#D29922]/20 text-[#D29922] border-[#D29922]/40'
                        : 'bg-[#0F1419] text-[#9BA1A6] border-[#2A3441]'
                    }`}
                  >
                    {s.flagOnly ? 'Flag Only Enabled' : 'Hard Block Active'}
                  </button>
                </div>
              </div>

              {/* Language & Notification Routing */}
              <div className="space-y-4 bg-[#1E252F] p-4 rounded-md border border-[#2A3441]">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E8EAED] uppercase">
                  <Bell className="w-4 h-4 text-[#58A6FF]" />
                  Engine & Notification Routing
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9BA1A6] mb-1.5">MUTATION ENGINE LANGUAGE</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleLanguageChange(s.repoId, 'TypeScript')}
                      className={`flex-1 py-1.5 text-xs font-mono rounded border transition-colors ${
                        s.language === 'TypeScript'
                          ? 'bg-[#58A6FF]/20 text-[#58A6FF] border-[#58A6FF]/40 font-semibold'
                          : 'bg-[#0F1419] text-[#9BA1A6] border-[#2A3441]'
                      }`}
                    >
                      TypeScript (Stryker)
                    </button>
                    <button
                      onClick={() => handleLanguageChange(s.repoId, 'Java')}
                      className={`flex-1 py-1.5 text-xs font-mono rounded border transition-colors ${
                        s.language === 'Java'
                          ? 'bg-[#58A6FF]/20 text-[#58A6FF] border-[#58A6FF]/40 font-semibold'
                          : 'bg-[#0F1419] text-[#9BA1A6] border-[#2A3441]'
                      }`}
                    >
                      Java (PIT)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9BA1A6] mb-1.5">SLACK WEBHOOK ALERT ROUTING</label>
                  <input
                    type="text"
                    placeholder="https://hooks.slack.com/services/..."
                    value={s.slackWebhookUrl || ''}
                    onChange={(e) => handleSlackUrlChange(s.repoId, e.target.value)}
                    className="w-full bg-[#0F1419] border border-[#2A3441] rounded px-3 py-1.5 text-xs font-mono text-[#E8EAED] focus:border-[#58A6FF]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
