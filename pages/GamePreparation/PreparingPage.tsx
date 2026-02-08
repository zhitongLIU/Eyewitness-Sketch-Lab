
import React from 'react';
import { AgentLogView } from '../../components/ForensicUI';

interface PreparingProps {
  logs: any[];
  error: string | null;
}

export const PreparingPage: React.FC<PreparingProps> = ({ logs, error }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-in fade-in px-4">
    <div className="mb-8">
      <div className="w-16 h-16 md:w-24 md:h-24 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-6 mx-auto"></div>
      <h2 className="text-xl md:text-2xl font-bold mb-4 uppercase tracking-widest font-mono">Agent Synchronizing...</h2>
      <AgentLogView logs={logs} />
    </div>
    <div className="max-w-[200px] md:max-w-xs w-full bg-zinc-900 h-1 rounded-full overflow-hidden mb-4">
      <div className="bg-blue-500 h-full animate-[progress_2s_ease-in-out_infinite]"></div>
    </div>
    {error && (
      <div className="p-3 md:p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-400 text-xs md:text-sm max-w-md animate-in zoom-in font-bold">
        <i className="fas fa-exclamation-triangle mr-2"></i> {error}
      </div>
    )}
  </div>
);
