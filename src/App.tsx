import { CPUCard } from './components/CPUCard';
import { RAMCard } from './components/RAMCard';
import { StorageCard } from './components/StorageCard';
import { UptimeCard } from './components/UptimeCard';
import { CPUChart } from './components/CPUChart';
import { useSystemStats } from './hooks/useSystemStats';

function App() {
  const { stats, cpuHistory, cpuTrend, loading, error } = useSystemStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading system stats...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-red-400 text-xl">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">System Health Dashboard</h1>
          <p className="text-gray-400">Real-time monitoring of system resources</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <CPUCard stats={stats} trend={cpuTrend} />
          <RAMCard stats={stats} />
          <StorageCard stats={stats} />
          <UptimeCard stats={stats} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <CPUChart data={cpuHistory} />
        </div>

        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>Last updated: {new Date(stats.timestamp).toLocaleString()}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
