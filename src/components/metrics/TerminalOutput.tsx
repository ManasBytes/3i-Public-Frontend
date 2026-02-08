import { useEffect, useState } from 'react';

type ConnectionStatus = 'stable' | 'unstable' | 'offline';

export function TerminalOutput() {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('stable');
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  useEffect(() => {
    const checkConnection = () => {
      if (!navigator.onLine) {
        setConnectionStatus('offline');
        return;
      }

      // Check connection quality using Network Information API if available
      const connection = (navigator as Navigator & { connection?: { effectiveType?: string; downlink?: number } }).connection;
      if (connection) {
        const effectiveType = connection.effectiveType;
        if (effectiveType === '4g' || (connection.downlink && connection.downlink > 1.5)) {
          setConnectionStatus('stable');
        } else {
          setConnectionStatus('unstable');
        }
      } else {
        setConnectionStatus('stable');
      }
    };

    checkConnection();
    const interval = setInterval(() => {
      checkConnection();
      setLastUpdated('Just now');
    }, 5000);

    window.addEventListener('online', checkConnection);
    window.addEventListener('offline', checkConnection);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', checkConnection);
      window.removeEventListener('offline', checkConnection);
    };
  }, []);

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'stable':
        return 'text-primary';
      case 'unstable':
        return 'text-emergency-amber';
      case 'offline':
        return 'text-emergency-red';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'stable':
        return 'CONNECTION STABLE';
      case 'unstable':
        return 'CONNECTION UNSTABLE';
      case 'offline':
        return 'CONNECTION OFFLINE';
    }
  };

  const getDotColor = () => {
    switch (connectionStatus) {
      case 'stable':
        return 'bg-primary';
      case 'unstable':
        return 'bg-emergency-amber';
      case 'offline':
        return 'bg-emergency-red';
    }
  };

  return (
    <div className="h-32 bg-black border-t border-border-dark p-3 font-mono text-[10px] flex flex-col justify-between shrink-0">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${getDotColor()} ${connectionStatus === 'stable' ? '' : 'animate-pulse'}`} />
          <span className={`uppercase font-bold ${getStatusColor()}`}>{getStatusText()}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Last Sync:</span>
          <span className="text-slate-400">{lastUpdated}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Data Stream:</span>
          <span className={connectionStatus === 'stable' ? 'text-primary' : 'text-emergency-amber'}>
            {connectionStatus === 'offline' ? 'PAUSED' : 'ACTIVE'}
          </span>
        </div>
      </div>
      <div className="text-[8px] text-slate-600 uppercase border-t border-border-dark pt-2">
        Session: Active • Encryption: AES-256
      </div>
    </div>
  );
}
