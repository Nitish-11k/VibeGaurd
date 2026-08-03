import React, { useState } from 'react';
import { X, Play, ShieldAlert, CheckCircle2, Loader2, Sparkles, FolderSearch, Github, Code2 } from 'lucide-react';
import { simulatePrScan, scanRepoTarget } from '../services/api';
import { RiskReport } from '../types';

interface DemoSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: (report: RiskReport) => void;
}

export const DemoSimulatorModal: React.FC<DemoSimulatorModalProps> = ({ isOpen, onClose, onScanComplete }) => {
  const [scanMode, setScanMode] = useState<'target' | 'diff'>('target');
  
  // Target Mode state
  const [targetType, setTargetType] = useState<'github' | 'folder'>('github');
  const [targetInput, setTargetInput] = useState('https://github.com/my-team/vibe-coded-app');

  // Diff Mode state
  const [repoName, setRepoName] = useState('vibeguard-core');
  const [title, setTitle] = useState('Add AI-generated database migration & user handler');
  const [additions, setAdditions] = useState(380);
  const [diffContent, setDiffContent] = useState(
`diff --git a/src/controllers/userController.ts b/src/controllers/userController.ts
+ // AI-generated handler
+ export async function getUserDetails(req: Request, res: Response) {
+   const userId = req.query.id;
+   // High Security Risk: Direct SQL string concatenation
+   const query = "SELECT * FROM users WHERE id = '" + userId + "'";
+   const user = await db.raw(query);
+   const secretToken = "sk_live_99283719284719283719283"; // Hardcoded secret
+   res.json({ user, token: secretToken });
+ }`
  );

  const [step, setStep] = useState<'idle' | 'deterministic' | 'llm' | 'complete'>('idle');
  const [report, setReport] = useState<RiskReport | null>(null);

  if (!isOpen) return null;

  const handleRunScan = async () => {
    setStep('deterministic');
    
    setTimeout(async () => {
      setStep('llm');
      
      setTimeout(async () => {
        let result: RiskReport;
        if (scanMode === 'target') {
          result = await scanRepoTarget(targetInput, targetType);
        } else {
          result = await simulatePrScan(repoName, title, additions, diffContent);
        }
        setReport(result);
        setStep('complete');
        onScanComplete(result);
      }, 1200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-[#161C23] border border-[#2A3441] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2A3441] bg-[#1E252F]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#58A6FF]" />
            <h3 className="font-semibold text-[#E8EAED]">Audit Vibe-Coded AI Risk (Repo / Folder / Diff)</h3>
          </div>
          <button onClick={onClose} className="text-[#9BA1A6] hover:text-white p-1 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scan Mode Tabs */}
        {step === 'idle' && (
          <div className="flex border-b border-[#2A3441] bg-[#0F1419] font-mono text-xs">
            <button
              onClick={() => setScanMode('target')}
              className={`flex-1 py-3 px-4 font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                scanMode === 'target'
                  ? 'border-[#58A6FF] text-[#58A6FF] bg-[#161C23]'
                  : 'border-transparent text-[#9BA1A6] hover:text-[#E8EAED]'
              }`}
            >
              <FolderSearch className="w-4 h-4" />
              Scan GitHub Repo or Folder Path
            </button>

            <button
              onClick={() => setScanMode('diff')}
              className={`flex-1 py-3 px-4 font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                scanMode === 'diff'
                  ? 'border-[#58A6FF] text-[#58A6FF] bg-[#161C23]'
                  : 'border-transparent text-[#9BA1A6] hover:text-[#E8EAED]'
              }`}
            >
              <Code2 className="w-4 h-4" />
              Paste Code Snippet / Diff
            </button>
          </div>
        )}

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {step === 'idle' && scanMode === 'target' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#9BA1A6] mb-2">TARGET TYPE</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTargetType('github');
                      setTargetInput('https://github.com/my-team/vibe-coded-app');
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded border font-mono text-xs font-semibold transition-colors ${
                      targetType === 'github'
                        ? 'bg-[#58A6FF]/15 text-[#58A6FF] border-[#58A6FF]/40'
                        : 'bg-[#0F1419] text-[#9BA1A6] border-[#2A3441]'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    GitHub Repo URL
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTargetType('folder');
                      setTargetInput('C:\\Users\\dell\\Downloads\\VibeCode-M');
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded border font-mono text-xs font-semibold transition-colors ${
                      targetType === 'folder'
                        ? 'bg-[#58A6FF]/15 text-[#58A6FF] border-[#58A6FF]/40'
                        : 'bg-[#0F1419] text-[#9BA1A6] border-[#2A3441]'
                    }`}
                  >
                    <FolderSearch className="w-4 h-4" />
                    Local Project Folder
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9BA1A6] mb-1">
                  {targetType === 'github' ? 'ENTER GITHUB REPOSITORY URL' : 'ENTER ABSOLUTE FOLDER PATH'}
                </label>
                <input
                  type="text"
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  placeholder={targetType === 'github' ? 'https://github.com/org/repo' : 'C:\\path\\to\\project'}
                  className="w-full bg-[#0F1419] border border-[#2A3441] rounded px-3 py-2.5 text-sm font-mono text-[#E8EAED] focus:border-[#58A6FF]"
                />
                <p className="text-[11px] font-mono text-[#9BA1A6] mt-1.5">
                  VibeGuard will analyze commits, changed files, and code structures for AI-generated vulnerability patterns.
                </p>
              </div>
            </div>
          )}

          {step === 'idle' && scanMode === 'diff' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#9BA1A6] mb-1">TARGET REPOSITORY</label>
                  <select
                    value={repoName}
                    onChange={(e) => setRepoName(e.target.value)}
                    className="w-full bg-[#0F1419] border border-[#2A3441] rounded px-3 py-2 text-sm text-[#E8EAED] font-mono"
                  >
                    <option value="vibeguard-core">vibeguard-core (TypeScript)</option>
                    <option value="auth-service-java">auth-service-java (Java)</option>
                    <option value="payment-gateway">payment-gateway (TypeScript)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9BA1A6] mb-1">LINES ADDED IN PR</label>
                  <input
                    type="number"
                    value={additions}
                    onChange={(e) => setAdditions(Number(e.target.value))}
                    className="w-full bg-[#0F1419] border border-[#2A3441] rounded px-3 py-2 text-sm text-[#E8EAED] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9BA1A6] mb-1">PULL REQUEST TITLE</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0F1419] border border-[#2A3441] rounded px-3 py-2 text-sm text-[#E8EAED] font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9BA1A6] mb-1">CODE DIFF TO SCAN</label>
                <textarea
                  rows={6}
                  value={diffContent}
                  onChange={(e) => setDiffContent(e.target.value)}
                  className="w-full bg-[#0F1419] border border-[#2A3441] rounded p-3 text-xs font-mono text-[#E8EAED] focus:border-[#58A6FF]"
                />
              </div>
            </div>
          )}

          {step !== 'idle' && (
            <div className="py-6 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded bg-[#0F1419] border border-[#2A3441]">
                {step === 'deterministic' ? (
                  <Loader2 className="w-5 h-5 text-[#58A6FF] animate-spin" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-[#3FB950]" />
                )}
                <div>
                  <p className="text-sm font-mono font-medium text-[#E8EAED]">Consumer 1: Deterministic Scan</p>
                  <p className="text-xs text-[#9BA1A6]">Mutation gap delta, ungoverned additions (&gt;300 lines), logic similarity</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded bg-[#0F1419] border border-[#2A3441]">
                {step === 'llm' ? (
                  <Loader2 className="w-5 h-5 text-[#58A6FF] animate-spin" />
                ) : step === 'complete' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3FB950]" />
                ) : (
                  <div className="w-5 h-5 rounded-full border border-[#2A3441]" />
                )}
                <div>
                  <p className="text-sm font-mono font-medium text-[#E8EAED]">Consumer 2: Anthropic Claude Security Pass</p>
                  <p className="text-xs text-[#9BA1A6]">OWASP Top 10 analysis for AI-generated code vulnerabilities</p>
                </div>
              </div>

              {step === 'complete' && report && (
                <div className="mt-4 p-4 rounded bg-[#1E252F] border border-[#2A3441]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#9BA1A6]">AUDIT COMPLETE</span>
                    <span className={`text-sm font-mono font-bold ${report.riskScore >= 70 ? 'text-[#F85149]' : 'text-[#D29922]'}`}>
                      Risk Score: {report.riskScore} / 100 ({report.status})
                    </span>
                  </div>
                  <p className="text-xs text-[#9BA1A6]">Found {report.findings.length} risk pattern(s). Inspect report details.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#2A3441] bg-[#1E252F]">
          {step === 'idle' ? (
            <>
              <button onClick={onClose} className="px-4 py-2 text-sm text-[#9BA1A6] hover:text-white font-medium">
                Cancel
              </button>
              <button
                onClick={handleRunScan}
                className="flex items-center gap-2 px-4 py-2 bg-[#58A6FF] hover:bg-[#4794EC] text-black font-semibold rounded text-sm transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                {scanMode === 'target' ? 'Scan Repository / Folder' : 'Run VibeGuard Gate'}
              </button>
            </>
          ) : step === 'complete' ? (
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#58A6FF] text-black font-semibold rounded text-sm font-mono"
            >
              View Findings in Dashboard
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
