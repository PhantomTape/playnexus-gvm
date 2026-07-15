import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.1');
  const [scanConfig, setScanConfig] = useState('');
  const [portList, setPortList] = useState('');
  const [scanner, setScanner] = useState('');
  const [credentials, setCredentials] = useState('');
  const [schedule, setSchedule] = useState('');
  const [alert, setAlert] = useState('');
  const [timeout, setTimeout] = useState(3600);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        scanConfig: scanConfig || undefined,
        portList: portList || undefined,
        scanner: scanner || undefined,
        credentials: credentials || undefined,
        schedule: schedule || undefined,
        alert: alert || undefined,
        timeout: timeout > 0 ? timeout : undefined,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel holo-glass-panel">
      <h2 className="panel-title holo-text">GVM Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="192.168.1.1 or hostname" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Config (optional)</label>
          <input 
            type="text" 
            value={scanConfig} 
            onChange={(e) => setScanConfig(e.target.value)} 
            placeholder="Full and fast" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Port List (optional)</label>
          <input 
            type="text" 
            value={portList} 
            onChange={(e) => setPortList(e.target.value)} 
            placeholder="All IANA assigned TCP" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Scanner (optional)</label>
          <input 
            type="text" 
            value={scanner} 
            onChange={(e) => setScanner(e.target.value)} 
            placeholder="OpenVAS Scanner" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Credentials (optional)</label>
          <input 
            type="text" 
            value={credentials} 
            onChange={(e) => setCredentials(e.target.value)} 
            placeholder="SSH credentials ID" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Schedule (optional)</label>
          <input 
            type="text" 
            value={schedule} 
            onChange={(e) => setSchedule(e.target.value)} 
            placeholder="Schedule ID" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Alert (optional)</label>
          <input 
            type="text" 
            value={alert} 
            onChange={(e) => setAlert(e.target.value)} 
            placeholder="Alert ID" 
            className="holo-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input 
            type="range" 
            min="60" 
            max="86400" 
            step="60" 
            value={timeout} 
            onChange={(e) => setTimeout(parseInt(e.target.value))} 
            className="holo-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="holo-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start GVM Scan'}
        </button>
      </form>
    </div>
  );
};
