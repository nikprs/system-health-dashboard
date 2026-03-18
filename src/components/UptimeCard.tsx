import { Clock } from 'lucide-react';
import type { SystemStats } from '../types';

interface UptimeCardProps {
  stats: SystemStats;
}

export const UptimeCard: React.FC<UptimeCardProps> = ({ stats }) => {
  const formatUptime = (seconds: number): string => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  return (
    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center space-x-3 mb-4">
        <Clock className="w-6 h-6 text-yellow-400" />
        <h3 className="text-lg font-semibold">Uptime</h3>
      </div>
      
      <div className="space-y-2">
        <div className="text-2xl font-bold">
          {formatUptime(stats.system.uptime)}
        </div>
        <div className="text-sm text-gray-400">
          System running continuously
        </div>
      </div>
    </div>
  );
};
