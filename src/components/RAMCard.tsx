import { Cpu } from 'lucide-react';
import type { SystemStats } from '../types';

interface RAMCardProps {
  stats: SystemStats;
}

export const RAMCard: React.FC<RAMCardProps> = ({ stats }) => {
  const formatBytes = (bytes: number): string => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(1)} GB`;
  };

  return (
    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center space-x-3 mb-4">
        <Cpu className="w-6 h-6 text-green-400" />
        <h3 className="text-lg font-semibold">RAM</h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Usage</span>
          <span className="text-sm font-medium">
            {formatBytes(stats.ram.used)} / {formatBytes(stats.ram.total)}
          </span>
        </div>
        
        <div className="relative">
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${stats.ram.percentage}%` }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-white drop-shadow-lg">
              {stats.ram.percentage.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-gray-400">Used:</span>
            <span className="ml-2 font-medium">{formatBytes(stats.ram.used)}</span>
          </div>
          <div>
            <span className="text-gray-400">Free:</span>
            <span className="ml-2 font-medium">
              {formatBytes(stats.ram.total - stats.ram.used)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
