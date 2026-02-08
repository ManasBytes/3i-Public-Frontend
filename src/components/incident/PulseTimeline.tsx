import type { TimelinePhase } from '../../types';
import { MaterialIcon } from '../common';

interface PulseTimelineProps {
  phases: TimelinePhase[];
}

const sourceColorMap = {
  reuters: { text: 'text-source-reuters', bg: 'bg-source-reuters', border: 'neon-border-reuters' },
  bbc: { text: 'text-source-bbc', bg: 'bg-source-bbc', border: 'neon-border-bbc' },
  toi: { text: 'text-source-toi', bg: 'bg-source-toi', border: 'neon-border-toi' },
  aljazeera: { text: 'text-source-aljazeera', bg: 'bg-source-aljazeera', border: 'neon-border-aljazeera' },
  primary: { text: 'text-primary', bg: 'bg-primary', border: 'border-l-4 border-primary' },
  blue: { text: 'text-terminal-blue', bg: 'bg-terminal-blue', border: 'border-l-3 border-terminal-blue' },
};

export function PulseTimeline({ phases }: PulseTimelineProps) {
  return (
    <section className="flex-1 flex flex-col bg-background-dark min-w-0 relative h-full overflow-hidden">
      <div className="scanline" />
      <div className="p-3 border-b border-border-dark flex items-center justify-between bg-panel-dark/50 backdrop-blur-md shrink-0 z-20">
        <h2 className="font-mono text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          The Pulse Timeline
        </h2>
        <div className="flex gap-4 items-center">
          <div className="font-mono text-[9px] flex gap-3 text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-source-reuters" /> REUTERS
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-source-bbc" /> BBC
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-source-toi" /> TOI
            </span>
          </div>
          <span className="text-slate-700">|</span>
          <button className="bg-border-dark px-3 py-1 text-[10px] font-mono text-slate-400 hover:text-white uppercase flex items-center gap-1">
            <MaterialIcon name="settings" className="text-xs" /> View Settings
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hidden-scrollbar p-8 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px timeline-line -translate-x-1/2" />
        <div className="space-y-12 relative">
          {phases.map((phase, phaseIndex) => (
            <div key={phase.id}>
              {/* Phase Header */}
              <div className="flex justify-center mb-8">
                <span className="bg-border-dark text-slate-500 font-mono text-[9px] px-4 py-1 border border-white/5 uppercase tracking-[0.3em]">
                  {phase.phase}
                </span>
              </div>

              {/* Phase Events */}
              {phase.events.map((event, eventIndex) => {
                const isLeft = (phaseIndex + eventIndex) % 2 === 0;
                const colorStyle = sourceColorMap[event.sourceColor] || sourceColorMap.reuters;

                return (
                  <div
                    key={event.id}
                    className={`flex items-center w-full mb-8 ${isLeft ? 'justify-end' : 'justify-start'}`}
                  >
                    {isLeft ? (
                      <>
                        <div
                          className={`w-[45%] ${event.isOfficial ? 'border-l-4 border-primary bg-primary/5' : colorStyle.border + ' bg-white/5'} border border-white/10 p-4 relative`}
                        >
                          <div
                            className={`absolute -right-[27px] top-1/2 -translate-y-1/2 w-3 h-3 ${event.isOfficial ? 'bg-primary animate-ping' : colorStyle.bg} rounded-full border-4 border-background-dark z-10`}
                          />
                          <div className="flex justify-between items-center mb-2">
                            <span className={`font-mono text-[10px] font-bold uppercase ${colorStyle.text}`}>
                              {event.source} // {event.timestamp}
                            </span>
                            <span className="font-mono text-[9px] text-slate-600">
                              CONF_LVL: {event.confidence}%
                            </span>
                          </div>
                          <p className={`text-sm leading-snug ${event.isOfficial ? 'text-white font-bold' : 'text-slate-300'}`}>
                            {event.description}
                          </p>
                        </div>
                        <div className="w-[10%]" />
                        <div className="w-[45%]" />
                      </>
                    ) : (
                      <>
                        <div className="w-[45%]" />
                        <div className="w-[10%]" />
                        <div
                          className={`w-[45%] ${event.isOfficial ? 'border-l-4 border-primary bg-primary/5' : colorStyle.border + ' bg-white/5'} border border-white/10 p-4 relative`}
                        >
                          <div
                            className={`absolute -left-[27px] top-1/2 -translate-y-1/2 w-3 h-3 ${event.isOfficial ? 'bg-primary animate-ping' : colorStyle.bg} rounded-full border-4 border-background-dark z-10`}
                          />
                          <div className="flex justify-between items-center mb-2">
                            <span className={`font-mono text-[10px] font-bold uppercase ${colorStyle.text}`}>
                              {event.source} // {event.timestamp}
                            </span>
                            <span className="font-mono text-[9px] text-slate-600">
                              CONF_LVL: {event.confidence}%
                            </span>
                          </div>
                          <p className={`text-sm leading-snug ${event.isOfficial ? 'text-white font-bold' : 'text-slate-300'}`}>
                            {event.description}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Scanning indicator */}
          <div className="flex justify-center pb-12">
            <span className="text-[10px] font-mono text-slate-700 animate-pulse">
              --- SCANNING FOR INCOMING PACKETS ---
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
