import { useEffect, useState } from 'react';

export function Footer() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <footer className="h-8 border-t border-border-dark bg-background-dark flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4 font-mono text-[10px]">
        <span className="text-slate-500 uppercase tracking-tighter">System Status:</span>
        <span className="text-primary font-bold">OPTIMIZED</span>
        <span className="text-slate-700">|</span>
        <span className="text-slate-500">LATENCY: 12ms</span>
      </div>
      <div className="flex items-center gap-4 font-mono text-[10px]">
        <div className="flex gap-2">
          <span className="text-slate-600 uppercase">Buffer usage:</span>
          <div className="w-20 h-2 bg-border-dark mt-1 overflow-hidden border border-white/5">
            <div className="h-full bg-primary/40 w-[84%]" />
          </div>
        </div>
        <span className="text-white">IST: {formatTime(currentTime)}</span>
      </div>
    </footer>
  );
}
