import { HardDrive } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import type { SystemStats } from '../types';

interface StorageCardProps {
  stats: SystemStats;
}

export const StorageCard: React.FC<StorageCardProps> = ({ stats }) => {
  const formatBytes = (bytes: number): string => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(1)} GB`;
  };

  const data = [
    { name: 'Used', value: stats.storage.used, color: '#8b5cf6' },
    { name: 'Free', value: stats.storage.total - stats.storage.used, color: '#374151' }
  ];

  return (
    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center space-x-3 mb-4">
        <HardDrive className="w-6 h-6 text-purple-400" />
        <h3 className="text-lg font-semibold">Storage</h3>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="text-2xl font-bold">
            {stats.storage.percentage.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-400">
            {formatBytes(stats.storage.used)} / {formatBytes(stats.storage.total)}
          </div>
        </div>
        
        <div style={{ width: 96, height: 96, minWidth: 96, minHeight: 96 }}>
          <ResponsiveContainer width={96} height={96} aspect={undefined}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={40}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Used Space</span>
          <span className="font-medium">{formatBytes(stats.storage.used)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Free Space</span>
          <span className="font-medium">
            {formatBytes(stats.storage.total - stats.storage.used)}
          </span>
        </div>
      </div>
    </div>
  );
};
