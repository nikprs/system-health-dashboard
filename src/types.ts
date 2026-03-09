export interface SystemStats {
  cpu: {
    usage: number;
    cores: number;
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
  uptime: number;
  timestamp: number;
}

export interface CPUDataPoint {
  time: string;
  value: number;
}
