import React from 'react';
import { OrgUsage } from '../types';
import { CreditCard, Users, ShieldCheck, Cpu, HardDrive } from 'lucide-react';

interface OrgBillingViewProps {
  orgData: OrgUsage;
}

export const OrgBillingView: React.FC<OrgBillingViewProps> = ({ orgData }) => {
  const quotaPercent = Math.min(100, Math.round((orgData.prScansThisMonth / orgData.monthlyScanQuota) * 100));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold font-sans text-[#E8EAED]">{orgData.orgName}</h1>
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-[#58A6FF]/15 text-[#58A6FF] border border-[#58A6FF]/30">
              {orgData.planTier}
            </span>
          </div>
          <p className="text-xs font-mono text-[#9BA1A6] mt-1">
            GitHub App Installation ID: gh-inst-99218 • Active Subscription
          </p>
        </div>

        <button className="px-4 py-2 bg-[#1E252F] hover:bg-[#26303D] border border-[#2A3441] text-xs font-mono font-medium text-[#E8EAED] rounded transition-colors flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-[#58A6FF]" />
          Manage Billing Details
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Seat Usage */}
        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#9BA1A6]">
            <span className="uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#58A6FF]" />
              Engineer Seats
            </span>
            <span>{orgData.activeSeats} / {orgData.maxSeats} Active</span>
          </div>

          <div className="text-2xl font-bold font-mono text-[#E8EAED]">
            {orgData.activeSeats} <span className="text-xs text-[#9BA1A6] font-normal">seats assigned</span>
          </div>

          <div className="w-full bg-[#0F1419] h-2 rounded-full overflow-hidden border border-[#2A3441]">
            <div
              className="bg-[#58A6FF] h-full rounded-full"
              style={{ width: `${(orgData.activeSeats / orgData.maxSeats) * 100}%` }}
            />
          </div>
        </div>

        {/* Monthly PR Scans */}
        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#9BA1A6]">
            <span className="uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#58A6FF]" />
              PR Scans This Month
            </span>
            <span>{quotaPercent}% Quota</span>
          </div>

          <div className="text-2xl font-bold font-mono text-[#E8EAED]">
            {orgData.prScansThisMonth} <span className="text-xs text-[#9BA1A6] font-normal">/ {orgData.monthlyScanQuota} limit</span>
          </div>

          <div className="w-full bg-[#0F1419] h-2 rounded-full overflow-hidden border border-[#2A3441]">
            <div
              className="bg-[#3FB950] h-full rounded-full"
              style={{ width: `${quotaPercent}%` }}
            />
          </div>
        </div>

        {/* Prevented Merges */}
        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#9BA1A6]">
            <span className="uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#F85149]" />
              Risks Blocked
            </span>
            <span className="text-[#F85149]">High Severity</span>
          </div>

          <div className="text-2xl font-bold font-mono text-[#F85149]">
            {orgData.highRiskPrsBlocked} <span className="text-xs text-[#9BA1A6] font-normal">un-analyzed PRs stopped</span>
          </div>

          <p className="text-[11px] font-mono text-[#9BA1A6]">
            Prevented OWASP Top 10 vulnerabilities & mutation coverage drops before merge.
          </p>
        </div>
      </div>

      {/* Plan Features Table */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold font-mono text-[#E8EAED] uppercase tracking-wide">
          Included Enterprise Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-[#1E252F] p-3.5 rounded border border-[#2A3441] flex items-center justify-between">
            <span className="text-[#E8EAED]">Anthropic Claude 3.5 Sonnet Security Pass</span>
            <span className="text-[#3FB950] font-semibold">Included</span>
          </div>
          <div className="bg-[#1E252F] p-3.5 rounded border border-[#2A3441] flex items-center justify-between">
            <span className="text-[#E8EAED]">Stryker / PIT Mutation Coverage Engine</span>
            <span className="text-[#3FB950] font-semibold">Included</span>
          </div>
          <div className="bg-[#1E252F] p-3.5 rounded border border-[#2A3441] flex items-center justify-between">
            <span className="text-[#E8EAED]">GitHub App & Status Check Integration</span>
            <span className="text-[#3FB950] font-semibold">Unlimited</span>
          </div>
          <div className="bg-[#1E252F] p-3.5 rounded border border-[#2A3441] flex items-center justify-between">
            <span className="text-[#E8EAED]">Kafka Event Pipeline & Redis Metric Cache</span>
            <span className="text-[#3FB950] font-semibold">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
