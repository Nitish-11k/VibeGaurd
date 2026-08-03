import React from 'react';
import { SeverityLevel, PrStatus } from '../types';

export const SeverityBadge: React.FC<{ severity: SeverityLevel }> = ({ severity }) => {
  const styles = {
    high: 'bg-[#F85149]/15 text-[#F85149] border-[#F85149]/30',
    medium: 'bg-[#D29922]/15 text-[#D29922] border-[#D29922]/30',
    low: 'bg-[#3FB950]/15 text-[#3FB950] border-[#3FB950]/30',
  }[severity];

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium border uppercase tracking-wide ${styles}`}>
      {severity}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: PrStatus }> = ({ status }) => {
  const config = {
    BLOCKED: { bg: 'bg-[#F85149]/15 text-[#F85149] border-[#F85149]/40', label: 'Blocked' },
    FLAGGED: { bg: 'bg-[#D29922]/15 text-[#D29922] border-[#D29922]/40', label: 'Flagged' },
    PASSED: { bg: 'bg-[#3FB950]/15 text-[#3FB950] border-[#3FB950]/40', label: 'Passed' },
  }[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-mono font-semibold uppercase tracking-wider border ${config.bg}`}>
      {config.label}
    </span>
  );
};
