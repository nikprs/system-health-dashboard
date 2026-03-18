import express from 'express';
import cors from 'cors';
import os from 'os';
import { execSync } from 'child_process';

const app = express();
const PORT = 5000;

app.use(cors());

class SystemMonitorError extends Error {
  constructor(message, component) {
    super(message);
    this.name = 'SystemMonitorError';
    this.component = component;
  }
}

function checkSystemDependencies() {
  const platform = process.platform;
  const dependencies = [];
  
  if (platform === 'win32') {
    try {
      execSync('powershell -Command "Get-Command Get-PSDrive"', { stdio: 'ignore' });
    } catch (error) {
      dependencies.push('PowerShell with Get-PSDrive cmdlet');
    }
    
    try {
      execSync('wmic logicaldisk get size', { stdio: 'ignore' });
    } catch (error) {
      dependencies.push('WMIC (Windows Management Instrumentation)');
    }
  } else if (platform === 'linux' || platform === 'darwin') {
    try {
      execSync('df -h', { stdio: 'ignore' });
    } catch (error) {
      dependencies.push('df command');
    }
    
    if (platform === 'linux') {
      try {
        execSync('cat /proc/stat', { stdio: 'ignore' });
      } catch (error) {
        dependencies.push('/proc/stat filesystem');
      }
    }
  }
  
  return dependencies;
}

function getCpuUsage() {
  const platform = process.platform;
  
  try {
    if (platform === 'win32') {
      // Windows: Use WMIC for CPU usage (more reliable)
      const result = execSync('wmic cpu get loadpercentage /value', { 
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe']
      });
      
      const lines = result.split('\n');
      for (const line of lines) {
        if (line.includes('LoadPercentage')) {
          const match = line.match(/(\d+)/);
          if (match) {
            return parseFloat(match[1]);
          }
        }
      }
      
      throw new SystemMonitorError('Could not retrieve CPU usage from WMIC', 'cpu');
      
    } else if (platform === 'linux') {
      // Linux: Read from /proc/stat
      const statData = execSync('cat /proc/stat', { encoding: 'utf8' });
      const firstLine = statData.split('\n')[0];
      
      if (firstLine.startsWith('cpu ')) {
        const times = firstLine.split(/\s+/).slice(1).map(Number);
        const idle = times[3];
        const total = times.reduce((a, b) => a + b, 0);
        const usage = ((total - idle) / total) * 100;
        return usage;
      }
      
      throw new SystemMonitorError('Could not parse /proc/stat for CPU usage', 'cpu');
      
    } else if (platform === 'darwin') {
      // macOS: Use iostat
      const result = execSync('iostat -c 1 -w 1 | tail -1', { encoding: 'utf8' });
      const parts = result.trim().split(/\s+/);
      
      if (parts.length >= 4) {
        const idle = parseFloat(parts[parts.length - 1]);
        const usage = 100 - idle;
        return usage;
      }
      
      throw new SystemMonitorError('Could not parse iostat output for CPU usage', 'cpu');
    }
    
    throw new SystemMonitorError(`Unsupported platform: ${platform}`, 'cpu');
    
  } catch (error) {
    if (error instanceof SystemMonitorError) {
      throw error;
    }
    throw new SystemMonitorError(`Failed to get CPU usage: ${error.message}`, 'cpu');
  }
}

function getDiskUsage() {
  const platform = process.platform;
  
  try {
    if (platform === 'win32') {
      // Windows: Use WMIC for disk info (more reliable than PowerShell)
      const wmicResult = execSync('wmic logicaldisk get size,freespace', { encoding: 'utf8' });
      const lines = wmicResult.split('\n').filter(line => line.trim());
      
      let totalSize = 0;
      let totalFree = 0;
      
      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].trim().split(/\s+/);
        if (parts.length >= 2) {
          const free = parseInt(parts[0]);
          const size = parseInt(parts[1]);
          
          if (!isNaN(free) && !isNaN(size) && size > 0) {
            totalFree += free;
            totalSize += size;
          }
        }
      }
      
      if (totalSize > 0) {
        return { used: totalSize - totalFree, total: totalSize };
      }
      
      throw new SystemMonitorError('Could not retrieve disk information from WMIC', 'storage');
      
    } else if (platform === 'linux' || platform === 'darwin') {
      // Linux/Mac: Use df command
      const result = execSync('df -B1', { encoding: 'utf8' });
      const lines = result.split('\n');
      
      let totalSize = 0;
      let totalUsed = 0;
      
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line && !line.startsWith('/dev/loop') && !line.startsWith('tmpfs')) {
          const parts = line.split(/\s+/);
          if (parts.length >= 4) {
            const size = parseInt(parts[1]);
            const used = parseInt(parts[2]);
            
            if (!isNaN(size) && !isNaN(used) && size > 0) {
              totalSize += size;
              totalUsed += used;
            }
          }
        }
      }
      
      if (totalSize > 0) {
        return { used: totalUsed, total: totalSize };
      }
      
      throw new SystemMonitorError('Could not parse df output for disk usage', 'storage');
    }
    
    throw new SystemMonitorError(`Unsupported platform: ${platform}`, 'storage');
    
  } catch (error) {
    if (error instanceof SystemMonitorError) {
      throw error;
    }
    throw new SystemMonitorError(`Failed to get disk usage: ${error.message}`, 'storage');
  }
}

function getSystemStats() {
  const errors = [];
  let stats = {};
  
  // Check system dependencies first
  const missingDeps = checkSystemDependencies();
  if (missingDeps.length > 0) {
    throw new SystemMonitorError(
      `Missing system dependencies: ${missingDeps.join(', ')}. Please install these tools to monitor system performance.`,
      'system'
    );
  }
  
  // CPU Information
  try {
    const cpuUsage = getCpuUsage();
    const cpus = os.cpus();
    stats.cpu = {
      usage: parseFloat(cpuUsage.toFixed(1)),
      cores: cpus.length,
      model: cpus[0]?.model || 'Unknown'
    };
  } catch (error) {
    errors.push({ component: 'cpu', error: error.message });
  }
  
  // Memory Information (always available via os module)
  try {
    const totalMemory = os.totalmem();
    const freeMemory = os.freemem();
    const usedMemory = totalMemory - freeMemory;
    
    stats.ram = {
      used: usedMemory,
      total: totalMemory,
      percentage: parseFloat(((usedMemory / totalMemory) * 100).toFixed(1))
    };
  } catch (error) {
    errors.push({ component: 'ram', error: error.message });
  }
  
  // Storage Information
  try {
    const diskUsage = getDiskUsage();
    stats.storage = {
      used: diskUsage.used,
      total: diskUsage.total,
      percentage: parseFloat(((diskUsage.used / diskUsage.total) * 100).toFixed(1))
    };
  } catch (error) {
    errors.push({ component: 'storage', error: error.message });
  }
  
  // System Information
  stats.system = {
    platform: process.platform,
    arch: os.arch(),
    hostname: os.hostname(),
    uptime: os.uptime(),
    timestamp: Date.now()
  };
  
  // If we have any errors, throw a comprehensive error
  if (errors.length > 0) {
    const errorSummary = errors.map(e => `${e.component}: ${e.error}`).join('; ');
    throw new SystemMonitorError(
      `System monitoring errors: ${errorSummary}`,
      'multiple',
      errors
    );
  }
  
  return stats;
}

app.get('/stats', (req, res) => {
  try {
    const stats = getSystemStats();
    res.json(stats);
  } catch (error) {
    console.error('System monitoring error:', error);
    
    if (error instanceof SystemMonitorError) {
      res.status(503).json({
        error: error.message,
        component: error.component,
        timestamp: Date.now(),
        details: error.details || null
      });
    } else {
      res.status(500).json({
        error: 'Unexpected error occurred while monitoring system',
        timestamp: Date.now()
      });
    }
  }
});

app.get('/health', (req, res) => {
  const missingDeps = checkSystemDependencies();
  const isHealthy = missingDeps.length === 0;
  
  res.json({
    status: isHealthy ? 'healthy' : 'unhealthy',
    dependencies: {
      missing: missingDeps,
      platform: process.platform
    },
    timestamp: Date.now()
  });
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'System Health API Server',
    version: '2.0.0',
    endpoints: ['/stats', '/health'],
    platform: process.platform
  });
});

app.listen(PORT, () => {
  console.log(`System Health Monitor Server running at http://localhost:${PORT}`);
  console.log(`Platform: ${process.platform} (${os.arch()})`);
  
  const missingDeps = checkSystemDependencies();
  if (missingDeps.length > 0) {
    console.warn('Warning: Missing system dependencies:', missingDeps.join(', '));
  } else {
    console.log('All system dependencies are available.');
  }
});
