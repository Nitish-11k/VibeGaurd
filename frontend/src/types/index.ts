export type FindingType = 'mutation_gap' | 'ungoverned_commit' | 'duplication' | 'security';
export type SeverityLevel = 'high' | 'medium' | 'low';
export type PrStatus = 'PASSED' | 'FLAGGED' | 'BLOCKED';

export interface Finding {
  id?: number;
  type: FindingType;
  severity: SeverityLevel;
  description: string;
  file: string;
  line: number;
}

export interface RiskReport {
  prId: number;
  repoId: number;
  repoName: string;
  prNumber: number;
  title: string;
  author: string;
  status: PrStatus;
  riskScore: number;
  mutationScore?: number;
  coverageBaseline?: number;
  findings: Finding[];
  additions: number;
  deletions: number;
  changedFiles: number;
  createdAt: string;
  diffContent?: string;
  pipelineLogs?: string[];
}

export interface RepoSummary {
  id: number;
  name: string;
  language: 'Java' | 'TypeScript';
  baselineCoverage: number;
  baselineMutationScore: number;
  riskBlockThreshold: number;
  flagOnly: boolean;
  riskTrend: number[];
  recentFlaggedPr: {
    prId: number;
    prNumber: number;
    title: string;
    status: PrStatus;
    riskScore: number;
    author: string;
  } | null;
}

export interface GovernanceSettings {
  repoId: number;
  repoName: string;
  riskBlockThreshold: number;
  flagOnly: boolean;
  language: 'Java' | 'TypeScript';
  slackWebhookUrl?: string;
}

export interface OrgUsage {
  orgId: number;
  orgName: string;
  planTier: string;
  activeSeats: number;
  maxSeats: number;
  prScansThisMonth: number;
  monthlyScanQuota: number;
  highRiskPrsBlocked: number;
}

export interface DashboardData {
  repos: RepoSummary[];
  recentPrs: RiskReport[];
  totalRepos: number;
  totalFlaggedThisMonth: number;
}
