import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { CPUDataPoint } from '../types';

interface CPUChartProps {
  data: CPUDataPoint[];
}

export const CPUChart: React.FC<CPUChartProps> = ({ data }) => {
  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
      <h3 className="text-lg font-semibold mb-4">CPU Usage (Last 30 seconds)</h3>
      
      <ResponsiveContainer width={800} height={200} aspect={undefined}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickFormatter={formatTime}
          />
          <YAxis 
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.8)', 
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px'
            }}
            labelStyle={{ color: '#f3f4f6' }}
            itemStyle={{ color: '#60a5fa' }}
            formatter={(value) => [`${Number(value).toFixed(1)}%`, 'CPU']}
            labelFormatter={(label) => `Time: ${formatTime(label)}`}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            fillOpacity={1} 
            fill="url(#colorCpu)"
            strokeWidth={2}
            animationDuration={300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
