import { useState, useEffect } from 'react';
import type { SystemStats, CPUDataPoint, SystemError } from '../types';

export const useSystemStats = () => {
  const [stats, setStats] = useState<SystemStats>({
    cpu: { usage: 0, cores: 0, model: 'Unknown' },
    ram: { used: 0, total: 0, percentage: 0 },
    storage: { used: 0, total: 0, percentage: 0 },
    system: { platform: 'unknown', arch: 'unknown', hostname: 'unknown', uptime: 0 },
    timestamp: Date.now()
  });
  const [cpuHistory, setCpuHistory] = useState<CPUDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<SystemError | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/stats');
        
        if (!response.ok) {
          if (response.status === 503) {
            const errorData: SystemError = await response.json();
            setError(errorData);
            return;
          }
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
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
        
        if (err instanceof Error && err.message.includes('Failed to fetch')) {
          setError({
            error: 'Unable to connect to system monitoring service. Please ensure the server is running on localhost:5000',
            component: 'network',
            timestamp: Date.now()
          });
        } else {
          setError({
            error: err instanceof Error ? err.message : 'Unknown error occurred',
            component: 'unknown',
            timestamp: Date.now()
          });
        }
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
