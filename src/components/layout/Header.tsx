import { MaterialIcon, StatusDot } from '../common';

export function Header() {
  return (
    <header className="h-12 border-b border-border-dark bg-background-dark px-4 flex items-center justify-between shrink-0 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <MaterialIcon name="terminal" className="text-primary text-xl" />
          <h1 className="font-mono font-bold text-sm tracking-[0.2em] uppercase text-white">
            India Incident Index - 3i
          </h1>
        </div>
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
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center font-mono text-[10px] gap-4 px-3 py-1 bg-white/5 border border-white/10">
          <span className="text-primary">SCRAPE_RATE: 1,204/MIN</span>
          <span className="text-slate-500">|</span>
          <span className="text-emergency-amber">THREAT_LEVEL: ELEVATED</span>
        </div>
        <div className="h-6 w-6 border border-border-dark bg-slate-800">
          <img
            alt="User"
            className="w-full h-full grayscale opacity-70"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5T8Y2g7FTsGpZxtc-IPFDqR9-Uoq5PvPf-8ugfaAuwHcXDY1FstQ8bFHPYuXed722AAjSIdLBit9djpkOjHAzaRFQZzKsy12LGYaLhd-q1MPK4YvyuRquR0Yj6ByT1d5Ljc-OKL-MyJQGg4DZPoi-GjTKlllo7k_VjEC1CUb-iZ9sL6FlRNXmltsKnagavFsdQcNPhQtpHsYBtnOgIAzp7v0QMkU3BbQgY7Ni5xSpaNMV0svxMfav6Cu5qcy6cEDGggTCObFDS8k"
          />
        </div>
      </div>
    </header>
  );
}
