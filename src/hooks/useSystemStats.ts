import { useState, useEffect } from 'react';
import type { SystemStats, CPUDataPoint } from '../types';

export const useSystemStats = () => {
  const [stats, setStats] = useState<SystemStats>({
    cpu: { usage: 0, cores: 0 },
    ram: { used: 0, total: 0, percentage: 0 },
    storage: { used: 0, total: 0, percentage: 0 },
    uptime: 0,
    timestamp: Date.now()
  });
  const [cpuHistory, setCpuHistory] = useState<CPUDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/stats');
        
        if (!response.ok) {
          throw new Error('Failed to fetch system stats');
        }
        
        const data = await response.json();
        setStats(data);
        
        setCpuHistory(prev => {
          const newPoint: CPUDataPoint = {
            time: new Date().toISOString(),
            value: data.cpu.usage
          };
          
          const updated = [...prev, newPoint];
          return updated.slice(-30);
        });
        
        setError(null);
      } catch (err) {
        console.error('Failed to fetch system stats:', err);
        setError('Unable to connect to system monitoring service');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 2000);

    return () => clearInterval(interval);
  }, []);

  const cpuTrend = cpuHistory.length >= 2 
    ? cpuHistory[cpuHistory.length - 1].value - cpuHistory[cpuHistory.length - 2].value
    : undefined;

  return {
    stats,
    cpuHistory,
    cpuTrend,
    loading,
    error
  };
};
