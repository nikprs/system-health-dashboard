export interface SystemStats {
  cpu: {
    usage: number;
    cores: number;
    model?: string;
  };
  ram: {
    used: number;
    total: number;
    percentage: number;
  };
  storage: {
    used: number;
    total: number;
    percentage: number;
  };
  system: {
    platform: string;
    arch: string;
    hostname: string;
    uptime: number;
  };
  timestamp: number;
}

export interface SystemError {
  error: string;
  component: string;
  timestamp: number;
  details?: any;
}

export interface HealthCheck {
  status: 'healthy' | 'unhealthy';
  dependencies: {
    missing: string[];
    platform: string;
  };
  timestamp: number;
}

export interface CPUDataPoint {
  time: string;
  value: number;
}
