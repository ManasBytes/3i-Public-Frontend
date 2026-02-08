import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { StatusDot } from '../common';

interface HeaderProps {
  children?: ReactNode;
}

export function Header({ children }: HeaderProps) {
  return (
    <header className="h-12 border-b border-border-dark bg-background-dark px-4 flex items-center justify-between shrink-0 z-50">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <img src="/3i.svg" alt="3i Logo" className="h-6 w-6" />
          <h1 className="font-mono font-bold text-sm tracking-[0.2em] uppercase text-white">
            India Incident Index - 3i
          </h1>
        </Link>
        {children || (
          <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono text-slate-500 uppercase border-l border-border-dark pl-6">
            <span className="flex items-center gap-1">
              <StatusDot color="primary" animate />
              Uplink: Active
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <StatusDot color="slate" />
              Buffer: 84%
            </span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] text-slate-300 flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-emergency-red fill-emergency-red" /> by Manas
        </span>
      </div>
    </header>
  );
}
