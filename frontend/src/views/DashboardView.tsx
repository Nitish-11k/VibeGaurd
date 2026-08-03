import React from 'react';
import { DashboardData, RepoSummary, RiskReport } from '../types';
import { RiskScoreBadge } from '../components/RiskScoreBadge';
import { StatusBadge } from '../components/SeverityBadge';
import { ShieldAlert, GitPullRequest, Layers, ArrowUpRight, Plus, Activity } from 'lucide-react';

interface DashboardViewProps {
  data: DashboardData;
  onSelectPr: (prId: number) => void;
  onOpenDemo: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ data, onSelectPr, onOpenDemo }) => {
  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#9BA1A6]">Monitored Repos</span>
            <div className="text-3xl font-bold font-mono text-[#E8EAED] mt-1">{data.totalRepos}</div>
            <p className="text-xs text-[#9BA1A6] mt-1">TypeScript & Java AST coverage</p>
          </div>
          <div className="p-3 bg-[#1E252F] rounded-md text-[#58A6FF]">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#9BA1A6]">Flagged / Blocked PRs</span>
            <div className="text-3xl font-bold font-mono text-[#F85149] mt-1">{data.totalFlaggedThisMonth}</div>
            <p className="text-xs text-[#9BA1A6] mt-1">Prevented unsafe merges this month</p>
          </div>
          <div className="p-3 bg-[#F85149]/10 rounded-md text-[#F85149]">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#9BA1A6]">CI Gate Status</span>
            <div className="text-lg font-bold font-mono text-[#3FB950] mt-1 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3FB950] animate-pulse" />
              Active & Guarded
            </div>
            <p className="text-xs text-[#9BA1A6] mt-1">GitHub Webhook listener connected</p>
          </div>
          <button
            onClick={onOpenDemo}
            className="px-3 py-1.5 bg-[#58A6FF]/10 hover:bg-[#58A6FF]/20 text-[#58A6FF] border border-[#58A6FF]/30 rounded text-xs font-mono font-medium transition-colors"
          >
            Test Live PR Scan
          </button>
        </div>
      </div>

      {/* Connected Repositories */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#E8EAED] tracking-wide uppercase font-mono flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#58A6FF]" />
            Connected Repositories & Risk Trends
          </h2>
          <span className="text-xs font-mono text-[#9BA1A6]">{data.repos.length} Repositories</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.repos.map((repo) => (
            <div key={repo.id} className="bg-[#1E252F] border border-[#2A3441] rounded-md p-4 flex flex-col justify-between hover:border-[#3A4657] transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-semibold text-[#E8EAED]">{repo.name}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#0F1419] border border-[#2A3441] text-[#9BA1A6]">
                    {repo.language}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono my-3 bg-[#0F1419] p-2.5 rounded border border-[#2A3441]/50">
                  <div>
                    <span className="text-[#9BA1A6] block text-[10px]">COVERAGE</span>
                    <span className="text-[#E8EAED] font-semibold">{repo.baselineCoverage}%</span>
                  </div>
                  <div>
                    <span className="text-[#9BA1A6] block text-[10px]">MUTATION SCORE</span>
                    <span className="text-[#E8EAED] font-semibold">{repo.baselineMutationScore}%</span>
                  </div>
                </div>

                {/* Risk Trend Sparkline visualization */}
                <div className="my-3">
                  <div className="flex justify-between text-[10px] font-mono text-[#9BA1A6] mb-1">
                    <span>RISK TREND (PAST PRs)</span>
                    <span>MAX: {Math.max(...repo.riskTrend)}</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-8 pt-1">
                    {repo.riskTrend.map((val, idx) => (
                      <div
                        key={idx}
                        className={`w-full rounded-t transition-all ${
                          val >= 70 ? 'bg-[#F85149]' : val >= 40 ? 'bg-[#D29922]' : 'bg-[#3FB950]'
                        }`}
                        style={{ height: `${Math.max(15, val)}%` }}
                        title={`PR #${idx + 101} Risk: ${val}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {repo.recentFlaggedPr ? (
                <div
                  onClick={() => onSelectPr(repo.recentFlaggedPr!.prId)}
                  className="mt-3 pt-3 border-t border-[#2A3441] flex items-center justify-between cursor-pointer group"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#9BA1A6] uppercase block">Latest Flagged PR</span>
                    <span className="text-xs font-mono text-[#E8EAED] group-hover:text-[#58A6FF] transition-colors truncate max-w-[180px] block">
                      #{repo.recentFlaggedPr.prNumber} {repo.recentFlaggedPr.title}
                    </span>
                  </div>
                  <StatusBadge status={repo.recentFlaggedPr.status} />
                </div>
              ) : (
                <div className="mt-3 pt-3 border-t border-[#2A3441] text-[11px] text-[#9BA1A6] italic font-mono">
                  No risk patterns flagged on recent PRs.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Flagged Pull Requests Table */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg overflow-hidden">
        <div className="p-5 border-b border-[#2A3441] flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#E8EAED] uppercase font-mono tracking-wide flex items-center gap-2">
            <GitPullRequest className="w-4 h-4 text-[#58A6FF]" />
            Flagged & Monitored Pull Requests
          </h2>
          <span className="text-xs font-mono text-[#9BA1A6]">Showing recent PR scans</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2A3441] bg-[#1E252F] text-[11px] font-mono text-[#9BA1A6] uppercase tracking-wider">
                <th className="py-3 px-4">Pull Request</th>
                <th className="py-3 px-4">Repository</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4">Diff Delta</th>
                <th className="py-3 px-4">Risk Score</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A3441] text-sm">
              {data.recentPrs.map((pr) => (
                <tr
                  key={pr.prId}
                  onClick={() => onSelectPr(pr.prId)}
                  className="hover:bg-[#1E252F] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-mono text-sm font-medium text-[#E8EAED]">
                      #{pr.prNumber} {pr.title}
                    </div>
                    <div className="text-xs text-[#9BA1A6] font-mono">
                      {pr.findings.length} risk finding(s) detected
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#9BA1A6]">{pr.repoName}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#E8EAED]">{pr.author}</td>
                  <td className="py-3.5 px-4 font-mono text-xs">
                    <span className="text-[#3FB950]">+{pr.additions}</span>{' '}
                    <span className="text-[#F85149]">-{pr.deletions}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <RiskScoreBadge score={pr.riskScore} size="sm" showLabel={false} />
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={pr.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-[#58A6FF] flex items-center justify-end gap-1">
                    Inspect Report
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
