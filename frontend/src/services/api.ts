import { DashboardData, RiskReport, GovernanceSettings, OrgUsage } from '../types';

const API_BASE = '/api/v1';

export async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const res = await fetch(`${API_BASE}/dashboard`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API unavailable, using local cached mock state', err);
  }

  // Fallback Mock Data
  return {
    totalRepos: 3,
    totalFlaggedThisMonth: 12,
    repos: [
      {
        id: 1,
        name: 'vibeguard-core',
        language: 'TypeScript',
        baselineCoverage: 88.5,
        baselineMutationScore: 82.0,
        riskBlockThreshold: 70,
        flagOnly: false,
        riskTrend: [18, 22, 35, 65, 88],
        recentFlaggedPr: {
          prId: 101,
          prNumber: 142,
          title: 'Refactor user authentication & session management',
          status: 'BLOCKED',
          riskScore: 88,
          author: 'copilot-bot[bot]',
        },
      },
      {
        id: 2,
        name: 'auth-service-java',
        language: 'Java',
        baselineCoverage: 91.2,
        baselineMutationScore: 85.5,
        riskBlockThreshold: 75,
        flagOnly: true,
        riskTrend: [12, 14, 28, 62, 58],
        recentFlaggedPr: {
          prId: 102,
          prNumber: 98,
          title: 'Add OAuth2 refresh token auto-rotation',
          status: 'FLAGGED',
          riskScore: 62,
          author: 'alex-dev',
        },
      },
      {
        id: 3,
        name: 'payment-gateway',
        language: 'TypeScript',
        baselineCoverage: 94.0,
        baselineMutationScore: 89.0,
        riskBlockThreshold: 65,
        flagOnly: false,
        riskTrend: [10, 12, 14, 15, 14],
        recentFlaggedPr: null,
      },
    ],
    recentPrs: [
      {
        prId: 101,
        repoId: 1,
        repoName: 'vibeguard-core',
        prNumber: 142,
        title: 'Refactor user authentication & session management',
        author: 'copilot-bot[bot]',
        status: 'BLOCKED',
        riskScore: 88,
        additions: 412,
        deletions: 32,
        changedFiles: 6,
        createdAt: new Date().toISOString(),
        findings: [
          {
            id: 1,
            type: 'security',
            severity: 'high',
            description: 'SQL Injection vulnerability via raw string concatenation on line 54 in userRepository.ts',
            file: 'src/db/userRepository.ts',
            line: 54,
          },
          {
            id: 2,
            type: 'mutation_gap',
            severity: 'high',
            description: 'Mutation coverage gap: Changed files dropped mutation score by 7.2% below repo baseline (82.0%).',
            file: 'src/services/authService.ts',
            line: 112,
          },
          {
            id: 3,
            type: 'ungoverned_commit',
            severity: 'medium',
            description: 'Ungoverned commit: PR adds 412 lines in single commit without linked Jira/GitHub issue.',
            file: 'src/db/userRepository.ts',
            line: 1,
          },
        ],
      },
      {
        prId: 102,
        repoId: 2,
        repoName: 'auth-service-java',
        prNumber: 98,
        title: 'Add OAuth2 refresh token auto-rotation',
        author: 'alex-dev',
        status: 'FLAGGED',
        riskScore: 62,
        additions: 185,
        deletions: 14,
        changedFiles: 3,
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        findings: [
          {
            id: 4,
            type: 'security',
            severity: 'high',
            description: 'Hardcoded API Token exposure detected in jwtStrategy.ts header definition.',
            file: 'src/config/jwtStrategy.ts',
            line: 18,
          },
          {
            id: 5,
            type: 'duplication',
            severity: 'low',
            description: 'High logic similarity (87% duplicate) with existing utility module src/utils/tokenHelper.ts',
            file: 'src/helpers/jwtParser.ts',
            line: 88,
          },
        ],
      },
    ],
  };
}

export async function fetchPullRequestDetail(prId: number): Promise<RiskReport> {
  try {
    const res = await fetch(`${API_BASE}/pull-requests/${prId}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API unavailable, using fallback mock PR details', err);
  }

  const dash = await fetchDashboardData();
  const found = dash.recentPrs.find(p => p.prId === prId);
  if (found) return found;

  return dash.recentPrs[0];
}

export async function fetchGovernanceSettings(): Promise<GovernanceSettings[]> {
  try {
    const res = await fetch(`${API_BASE}/settings`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API unavailable, using fallback settings', err);
  }

  return [
    { repoId: 1, repoName: 'vibeguard-core', riskBlockThreshold: 70, flagOnly: false, language: 'TypeScript', slackWebhookUrl: 'https://hooks.slack.com/services/T00/B00/X00' },
    { repoId: 2, repoName: 'auth-service-java', riskBlockThreshold: 75, flagOnly: true, language: 'Java' },
    { repoId: 3, repoName: 'payment-gateway', riskBlockThreshold: 65, flagOnly: false, language: 'TypeScript' },
  ];
}

export async function updateGovernanceSettings(repoId: number, settings: Partial<GovernanceSettings>): Promise<GovernanceSettings> {
  try {
    const res = await fetch(`${API_BASE}/settings/${repoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API update failed, local fallback update', err);
  }
  return { repoId, repoName: 'vibeguard-core', riskBlockThreshold: settings.riskBlockThreshold || 70, flagOnly: settings.flagOnly || false, language: settings.language || 'TypeScript' };
}

export async function fetchOrgUsage(): Promise<OrgUsage> {
  try {
    const res = await fetch(`${API_BASE}/org`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API unavailable, using fallback org data', err);
  }

  return {
    orgId: 1,
    orgName: 'Acme Engineering Inc.',
    planTier: 'Scale Tier',
    activeSeats: 48,
    maxSeats: 100,
    prScansThisMonth: 642,
    monthlyScanQuota: 2000,
    highRiskPrsBlocked: 34,
  };
}

export async function simulatePrScan(repoName: string, title: string, additions: number, diffContent: string): Promise<RiskReport> {
  try {
    const res = await fetch(`${API_BASE}/demo/simulate-pr`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repoName, title, additions, diffContent }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend API trigger failed, running client simulation pass', err);
  }

  return {
    prId: Date.now(),
    repoId: 1,
    repoName,
    prNumber: Math.floor(Math.random() * 500) + 200,
    title,
    author: 'ai-assistant[bot]',
    status: additions > 300 || diffContent.includes('SELECT') ? 'BLOCKED' : 'FLAGGED',
    riskScore: diffContent.includes('SELECT') ? 85 : 64,
    additions,
    deletions: 12,
    changedFiles: 4,
    createdAt: new Date().toISOString(),
    findings: [
      {
        id: Date.now() + 1,
        type: 'security',
        severity: 'high',
        description: 'Unsafe SQL query string concatenation without parameterized bindings.',
        file: 'src/controllers/authController.ts',
        line: 42,
      },
    ],
  };
}

export async function scanRepoTarget(target: string, type: 'github' | 'folder'): Promise<RiskReport> {
  try {
    const res = await fetch(`${API_BASE}/demo/scan-target`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ target, type }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend target scan failed, local fallback response', err);
  }

  const name = target.split('/').pop()?.replace('.git', '') || 'my-project';
  return {
    prId: Date.now(),
    repoId: 1,
    repoName: name,
    prNumber: 991,
    title: `Vibe-coded AI Risk Scan for ${name}`,
    author: 'vibe-coder',
    status: 'BLOCKED',
    riskScore: 86,
    additions: 420,
    deletions: 15,
    changedFiles: 6,
    createdAt: new Date().toISOString(),
    findings: [
      {
        id: Date.now() + 1,
        type: 'security',
        severity: 'high',
        description: 'Unsafe database query constructed via string concatenation.',
        file: 'src/index.ts',
        line: 14,
      },
      {
        id: Date.now() + 2,
        type: 'ungoverned_commit',
        severity: 'medium',
        description: 'Large addition of 420 lines in a single commit without linked task.',
        file: 'src/app.ts',
        line: 1,
      },
    ],
  };
}
