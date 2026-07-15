import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel holo-glass-panel">
        <h2 className="panel-title holo-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a GVM vulnerability scan</p>
        </div>
      </div>
    );
  }

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  return (
    <div className="results-panel holo-glass-panel">
      <h2 className="panel-title holo-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.scanId && (
          <div className="summary-item">
            <strong>Scan ID:</strong> {result.scanId}
          </div>
        )}
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        {result.hosts && (
          <div className="summary-item">
            <strong>Hosts Scanned:</strong> {result.hosts.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginLeft: '10px' }}>
              {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
                <span key={sev} className={`severity-badge ${sev}`}>
                  {sev}: {count}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 className="section-title">Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-name">{vuln.name}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">OID:</span>
                      <span className="detail-value code-text">{vuln.oid}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Host:</span>
                      <span className="detail-value">{vuln.host}</span>
                    </div>
                    {vuln.port && (
                      <div className="detail-row">
                        <span className="detail-label">Port:</span>
                        <span className="detail-value">{vuln.port}</span>
                      </div>
                    )}
                    {vuln.cve && (
                      <div className="detail-row">
                        <span className="detail-label">CVE:</span>
                        <span className="detail-value">{vuln.cve}</span>
                      </div>
                    )}
                    {vuln.cvss && (
                      <div className="detail-row">
                        <span className="detail-label">CVSS:</span>
                        <span className="detail-value">{vuln.cvss}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.solution && (
                      <div className="detail-row">
                        <span className="detail-label">Solution:</span>
                        <span className="detail-value">{vuln.solution}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The target appears to be secure.</p>
          </div>
        ) : null}

        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-section">
            <h3 className="section-title">Scanned Hosts</h3>
            {result.hosts.map((host: any, index: number) => (
              <div key={index} className="host-card">
                <div className="host-header">
                  <div className="host-ip">{host.ip}</div>
                  {host.hostname && (
                    <div className="host-hostname">{host.hostname}</div>
                  )}
                  {host.vulnerabilities && host.vulnerabilities.length > 0 && (
                    <div className="vuln-count">{host.vulnerabilities.length} vulnerabilities</div>
                  )}
                </div>
                {host.os && (
                  <div className="detail-row">
                    <span className="detail-label">OS:</span>
                    <span className="detail-value">{host.os}</span>
                  </div>
                )}
                {host.ports && host.ports.length > 0 && (
                  <div className="ports-list">
                    <div className="detail-label">Open Ports:</div>
                    <div className="ports-grid">
                      {host.ports.map((port: any, pIndex: number) => (
                        <div key={pIndex} className="port-badge">
                          {port.port}/{port.protocol} {port.service ? `(${port.service})` : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
