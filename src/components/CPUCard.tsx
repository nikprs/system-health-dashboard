import { Cpu, TrendingUp, TrendingDown } from 'lucide-react';
import type { SystemStats } from '../types';

interface CPUCardProps {
  stats: SystemStats;
  trend?: number;
}

export const CPUCard: React.FC<CPUCardProps> = ({ stats, trend }) => {
  const getTrendIcon = () => {
    if (trend === undefined) return null;
    if (trend > 0) return <TrendingUp style={{ width: '1rem', height: '1rem', color: 'rgb(248 113 113)' }} />;
    if (trend < 0) return <TrendingDown style={{ width: '1rem', height: '1rem', color: 'rgb(52 211 153)' }} />;
    return null;
  };

  const getTrendColor = () => {
    if (trend === undefined) return 'rgb(156 163 175)';
    if (trend > 0) return 'rgb(248 113 113)';
    if (trend < 0) return 'rgb(52 211 153)';
    return 'rgb(156 163 175)';
  };

  return (
    <div className="glass-card p-6 hover:bg-white/20 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Cpu style={{ width: '1.5rem', height: '1.5rem', color: 'rgb(96 165 250)' }} />
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>CPU</h3>
        </div>
        <div className="flex items-center space-x-2">
          {getTrendIcon()}
          <span style={{ fontSize: '0.875rem', color: getTrendColor() }}>
            {trend !== undefined && `${Math.abs(trend).toFixed(1)}%`}
          </span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div>
          <div style={{ fontSize: '1.875rem', fontWeight: 700 }}>
            {stats.cpu.usage.toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.875rem', color: 'rgb(156 163 175)', marginTop: '0.25rem' }}>
            {stats.cpu.cores} cores
          </div>
        </div>
        
        <div className="w-16 h-16 relative">
          <svg className="transform -rotate-90 w-16 h-16">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-gray-700"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${(stats.cpu.usage / 100) * 176} 176`}
              className="text-blue-400 transition-all duration-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium">{stats.cpu.usage.toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
