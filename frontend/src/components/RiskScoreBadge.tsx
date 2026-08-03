import React from 'react';

interface RiskScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const RiskScoreBadge: React.FC<RiskScoreBadgeProps> = ({ score, size = 'md', showLabel = true }) => {
  // Severity color determination based strictly on risk score metric
  let color = '#3FB950'; // Low risk - green
  let statusText = 'Low Risk';
  let strokeBg = 'rgba(63, 185, 80, 0.15)';

  if (score >= 70) {
    color = '#F85149'; // High risk - red
    statusText = 'High Risk';
    strokeBg = 'rgba(248, 81, 73, 0.15)';
  } else if (score >= 40) {
    color = '#D29922'; // Medium risk - amber
    statusText = 'Medium Risk';
    strokeBg = 'rgba(210, 153, 34, 0.15)';
  }

  const dimensions = {
    sm: { radius: 18, stroke: 3.5, font: 'text-sm font-mono font-bold', sizePx: 44 },
    md: { radius: 24, stroke: 4.5, font: 'text-lg font-mono font-bold', sizePx: 60 },
    lg: { radius: 36, stroke: 6, font: 'text-3xl font-mono font-bold', sizePx: 88 },
  }[size];

  const circumference = 2 * Math.PI * dimensions.radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-3">
      <div className="relative inline-flex items-center justify-center" style={{ width: dimensions.sizePx, height: dimensions.sizePx }}>
        <svg className="transform -rotate-90" width={dimensions.sizePx} height={dimensions.sizePx}>
          <circle
            cx={dimensions.sizePx / 2}
            cy={dimensions.sizePx / 2}
            r={dimensions.radius}
            stroke={strokeBg}
            strokeWidth={dimensions.stroke}
            fill="transparent"
          />
          <circle
            cx={dimensions.sizePx / 2}
            cy={dimensions.sizePx / 2}
            r={dimensions.radius}
            stroke={color}
            strokeWidth={dimensions.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <span className={`absolute ${dimensions.font}`} style={{ color }}>
          {score}
        </span>
      </div>
      {showLabel && (
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#9BA1A6]">Risk Score</span>
          <span className="text-xs font-mono font-medium" style={{ color }}>
            {statusText}
          </span>
        </div>
      )}
    </div>
  );
};
