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
        <div className="text-center">
          <div className="text-white text-xl mb-4">Loading system stats...</div>
          <div className="text-gray-400 text-sm">Checking system dependencies...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-gray-800 rounded-lg p-6 border border-red-500">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">System Monitoring Error</h2>
              <p className="text-gray-400 text-sm">Component: {error.component}</p>
            </div>
          </div>
          
          <div className="bg-gray-900 rounded p-4 mb-4">
            <p className="text-red-400 font-mono text-sm">{error.error}</p>
          </div>
          
          {error.details && (
            <div className="bg-gray-900 rounded p-4 mb-4">
              <h3 className="text-gray-300 text-sm font-semibold mb-2">Details:</h3>
              <pre className="text-gray-400 text-xs overflow-auto">
                {JSON.stringify(error.details, null, 2)}
              </pre>
            </div>
          )}
          
          <div className="text-gray-400 text-sm">
            <p className="mb-2">Possible solutions:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Ensure the system monitoring server is running on localhost:5000</li>
              <li>Check if required system tools are installed (PowerShell, WMIC, df, etc.)</li>
              <li>Try running the server with administrator privileges</li>
              <li>Check the server console for detailed error messages</li>
            </ul>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-700">
            <p className="text-gray-500 text-xs">
              Error occurred: {new Date(error.timestamp).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">System Health Dashboard</h1>
          <div className="flex items-center space-x-4 text-gray-400">
            <p>Real-time monitoring of system resources</p>
            <span>•</span>
            <p className="text-sm">{stats.system.platform} ({stats.system.arch})</p>
            <span>•</span>
            <p className="text-sm">{stats.system.hostname}</p>
          </div>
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
          <p className="text-xs mt-1">CPU: {stats.cpu.model}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
