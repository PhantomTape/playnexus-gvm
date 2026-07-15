export interface GVMResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  scanId?: string;
  vulnerabilities: GVMVulnerability[];
  hosts: GVMHost[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface GVMVulnerability {
  id: string;
  oid: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  description: string;
  host: string;
  port?: number;
  cve?: string;
  cvss?: number;
  solution?: string;
  timestamp: Date;
}

export interface GVMHost {
  ip: string;
  hostname?: string;
  os?: string;
  ports: GVMPort[];
  vulnerabilities: string[];
  timestamp: Date;
}

export interface GVMPort {
  port: number;
  protocol: string;
  service?: string;
  state: 'open' | 'closed' | 'filtered';
}

export interface GVMOptions {
  target: string;
  scanConfig?: string;
  portList?: string;
  scanner?: string;
  credentials?: string;
  schedule?: string;
  alert?: string;
  timeout?: number;
  verbose?: boolean;
}

