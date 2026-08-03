import React, { useState } from 'react';
import { RiskReport, Finding } from '../types';
import { RiskScoreBadge } from '../components/RiskScoreBadge';
import { StatusBadge, SeverityBadge } from '../components/SeverityBadge';
import { ArrowLeft, ShieldAlert, GitCommit, Copy, Cpu, FileCode2, ExternalLink, Terminal, Code2, ChevronDown, ChevronUp } from 'lucide-react';

interface PrDetailViewProps {
  report: RiskReport;
  onBack: () => void;
}

export const PrDetailView: React.FC<PrDetailViewProps> = ({ report, onBack }) => {
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [showLogs, setShowLogs] = useState<boolean>(true);

  // Group findings by type
  const groupedFindings = {
    security: report.findings.filter((f) => f.type === 'security'),
    mutation_gap: report.findings.filter((f) => f.type === 'mutation_gap'),
    ungoverned_commit: report.findings.filter((f) => f.type === 'ungoverned_commit'),
    duplication: report.findings.filter((f) => f.type === 'duplication'),
  };

  const getBorderColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'border-l-[#F85149]';
      case 'medium':
        return 'border-l-[#D29922]';
      case 'low':
        return 'border-l-[#3FB950]';
      default:
        return 'border-l-[#58A6FF]';
    }
  };

  const handleJumpToLine = (lineNumber: number) => {
    setHighlightedLine(lineNumber);
    const element = document.getElementById(`diff-line-${lineNumber}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const openGithubLink = (file: string, line: number) => {
    const url = `https://github.com/expressjs/express/blob/main/${file}#L${line}`;
    window.open(url, '_blank');
  };

  const renderFindingGroup = (title: string, icon: React.ReactNode, findings: Finding[]) => {
    if (findings.length === 0) return null;

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase text-[#9BA1A6] tracking-wider pt-2 border-t border-[#2A3441]/50">
          {icon}
          <span>{title} ({findings.length})</span>
        </div>

        <div className="space-y-2.5">
          {findings.map((f, idx) => (
            <div
              key={idx}
              className={`bg-[#1E252F] border border-[#2A3441] border-l-4 ${getBorderColor(f.severity)} rounded-r-md p-4 space-y-2`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={f.severity} />
                  <span className="font-mono text-xs font-semibold text-[#58A6FF] bg-[#0F1419] px-2 py-0.5 rounded border border-[#2A3441]">
                    {f.file}:{f.line}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#9BA1A6] uppercase">{f.type}</span>
              </div>

              <p className="text-sm font-sans text-[#E8EAED] leading-relaxed font-normal">
                {f.description}
              </p>

              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#9BA1A6]">
                <button
                  onClick={() => handleJumpToLine(f.line)}
                  className="hover:text-[#58A6FF] flex items-center gap-1 transition-colors text-[#58A6FF]"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  Jump to Diff Line {f.line}
                </button>

                <button
                  onClick={() => openGithubLink(f.file, f.line)}
                  className="hover:text-[#58A6FF] flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open GitHub Line Reference
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const sampleDiffLines = (report.diffContent || 
`diff --git a/src/db/userRepository.ts b/src/db/userRepository.ts
--- a/src/db/userRepository.ts
+++ b/src/db/userRepository.ts
@@ -40,15 +40,25 @@ export class UserRepository {
   async findUserByEmail(email: string) {
+    // High Security Risk: Unsafe string concatenation
+    const query = "SELECT * FROM users WHERE email = '" + email + "'";
+    return await db.raw(query);
   }
+  async updateSessionToken(userId: string) {
+    const secret = "sk_live_99283719284719283719283";
+    return await auth.verify(secret);
+  }`
  ).split('\n');

  return (
    <div className="space-y-6">
      {/* Navigation & Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-mono text-[#9BA1A6] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <span className="text-xs font-mono text-[#9BA1A6]">PR ID: {report.prId}</span>
      </div>

      {/* PR Header & Score Visual Anchor */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-[#58A6FF]">{report.repoName}</span>
            <span className="text-[#9BA1A6] font-mono">•</span>
            <span className="font-mono text-sm text-[#9BA1A6]">#{report.prNumber}</span>
            <StatusBadge status={report.status} />
          </div>
          <h1 className="text-xl font-bold font-sans text-[#E8EAED]">{report.title}</h1>
          <div className="flex items-center gap-4 text-xs font-mono text-[#9BA1A6] pt-1">
            <span>Author: <strong className="text-[#E8EAED]">{report.author}</strong></span>
            <span>Delta: <strong className="text-[#3FB950]">+{report.additions}</strong> / <strong className="text-[#F85149]">-{report.deletions}</strong></span>
            <span>Files: <strong className="text-[#E8EAED]">{report.changedFiles}</strong></span>
          </div>
        </div>

        {/* Visual Anchor: Large Radial Risk Score Metric */}
        <div className="bg-[#0F1419] border border-[#2A3441] rounded-lg p-4 flex items-center gap-5 shrink-0">
          <RiskScoreBadge score={report.riskScore} size="lg" showLabel={true} />
        </div>
      </div>

      {/* Pipeline Logs Terminal */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg overflow-hidden">
        <div
          onClick={() => setShowLogs(!showLogs)}
          className="p-4 bg-[#1E252F] border-b border-[#2A3441] flex items-center justify-between cursor-pointer select-none"
        >
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E8EAED] uppercase tracking-wider">
            <Terminal className="w-4 h-4 text-[#58A6FF]" />
            <span>Backend Pipeline Execution Logs Stream</span>
          </div>
          {showLogs ? <ChevronUp className="w-4 h-4 text-[#9BA1A6]" /> : <ChevronDown className="w-4 h-4 text-[#9BA1A6]" />}
        </div>

        {showLogs && (
          <div className="p-4 bg-[#0F1419] font-mono text-xs text-[#9BA1A6] space-y-1 max-h-48 overflow-y-auto border-t border-[#2A3441]/50">
            {(report.pipelineLogs || [
              `[13:09:40] INFO: GitHub Webhook received for PR #${report.prNumber} on repo: ${report.repoName}`,
              `[13:09:41] INFO: Consumer 1 (Deterministic Check) running on ${report.changedFiles} changed files...`,
              `[13:09:41] WARN: Deterministic check flagged [mutation_gap] in src/services/auth.ts:42`,
              `[13:09:42] INFO: Consumer 2 (Claude AI Pass) analyzing diff for OWASP Top 10 vulnerabilities...`,
              `[13:09:42] CRITICAL: OWASP Vulnerability [HIGH] detected in src/db/userRepository.ts:54 - SQL Injection string concat`,
              `[13:09:43] ACTION: Calculated Risk Score: ${report.riskScore}/100. Status updated to ${report.status}.`,
            ]).map((logLine, lIdx) => (
              <div
                key={lIdx}
                className={
                  logLine.includes('CRITICAL')
                    ? 'text-[#F85149] font-semibold'
                    : logLine.includes('WARN')
                    ? 'text-[#D29922]'
                    : logLine.includes('ACTION')
                    ? 'text-[#58A6FF] font-semibold'
                    : 'text-[#9BA1A6]'
                }
              >
                {logLine}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Code Diff Viewer Section */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#2A3441]">
          <h2 className="text-sm font-semibold text-[#E8EAED] uppercase font-mono tracking-wide flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#58A6FF]" />
            Scanned Code Diff Snippet Preview
          </h2>
          <span className="text-xs font-mono text-[#9BA1A6]">
            Showing changed lines & risk annotations
          </span>
        </div>

        <div className="bg-[#0F1419] border border-[#2A3441] rounded-md font-mono text-xs overflow-x-auto p-4 space-y-1">
          {sampleDiffLines.map((line, idx) => {
            const lineNum = idx + 1;
            const isHighlighted = highlightedLine === lineNum || line.includes('SELECT') || line.includes('secret');
            const isAddition = line.startsWith('+');
            const isDeletion = line.startsWith('-');
            const isHeader = line.startsWith('diff') || line.startsWith('@@') || line.startsWith('---') || line.startsWith('+++');

            return (
              <div
                key={idx}
                id={`diff-line-${lineNum}`}
                className={`flex items-center gap-3 px-2 py-0.5 rounded ${
                  isHighlighted
                    ? 'bg-[#F85149]/20 border border-[#F85149]/50 text-[#E8EAED]'
                    : isAddition
                    ? 'bg-[#3FB950]/10 text-[#3FB950]'
                    : isDeletion
                    ? 'bg-[#F85149]/10 text-[#F85149]'
                    : isHeader
                    ? 'text-[#58A6FF] font-semibold'
                    : 'text-[#9BA1A6]'
                }`}
              >
                <span className="w-8 text-right select-none text-[#636D77] shrink-0">{lineNum}</span>
                <span className="whitespace-pre-wrap flex-1">{line}</span>
                {isHighlighted && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-[#F85149]/30 text-[#F85149] shrink-0">
                    Risk Line
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Findings Breakdown */}
      <div className="bg-[#161C23] border border-[#2A3441] rounded-lg p-6 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#2A3441]">
          <h2 className="text-sm font-semibold text-[#E8EAED] uppercase font-mono tracking-wide">
            Categorized AI Risk Findings ({report.findings.length})
          </h2>
        </div>

        {report.findings.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#3FB950]/10 text-[#3FB950] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-mono text-sm font-semibold text-[#E8EAED]">No AI Risk Patterns Detected</h3>
            <p className="text-xs font-mono text-[#9BA1A6]">
              Deterministic mutation tests passed and Claude security pass found no OWASP Top 10 vulnerabilities.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {renderFindingGroup('OWASP Top 10 Security Patterns (Claude Pass)', <ShieldAlert className="w-4 h-4 text-[#F85149]" />, groupedFindings.security)}
            {renderFindingGroup('Mutation Testing Gaps', <Cpu className="w-4 h-4 text-[#D29922]" />, groupedFindings.mutation_gap)}
            {renderFindingGroup('Ungoverned Bulk Commits', <GitCommit className="w-4 h-4 text-[#58A6FF]" />, groupedFindings.ungoverned_commit)}
            {renderFindingGroup('Logic Duplication & Similarity', <Copy className="w-4 h-4 text-[#9BA1A6]" />, groupedFindings.duplication)}
          </div>
        )}
      </div>
    </div>
  );
};
