
import React, { useState, useEffect } from 'react';
import { Difficulty } from '../types';

interface AgentLogViewProps {
  logs: Array<{ message: string; status: 'pending' | 'success' | 'error' }>;
}

export const AgentLogView: React.FC<AgentLogViewProps> = ({ logs }) => (
  <div className="bg-black/50 p-4 md:p-6 rounded-xl border border-zinc-800 w-full max-w-lg text-left font-mono text-[10px] md:text-xs mb-6 min-h-[140px] md:min-h-[160px]">
    {logs.map((log, i) => (
      <div key={i} className="mb-2 flex items-start gap-3 animate-in slide-in-from-left-2">
        <span className="mt-0.5 shrink-0">
          {log.status === 'success' ? (
            <i className="fas fa-check-circle text-green-500"></i>
          ) : log.status === 'error' ? (
            <i className="fas fa-times-circle text-red-500"></i>
          ) : (
            <i className="fas fa-spinner fa-spin text-blue-400 opacity-50"></i>
          )}
        </span>
        <span className={`${log.status === 'success' ? 'text-zinc-100' : log.status === 'error' ? 'text-red-400 font-bold' : 'text-blue-400 opacity-80'}`}>
          {log.message}
        </span>
      </div>
    ))}
    <div className="animate-pulse text-blue-400 pl-6">_</div>
  </div>
);

interface ProcessingOverlayProps {
  isVisible: boolean;
  message: string;
}

export const ProcessingOverlay: React.FC<ProcessingOverlayProps> = ({ isVisible, message }) => {
  const [subMessage, setSubMessage] = useState('Initializing...');
  const subMessages = [
    'Accessing Biometric Archives...',
    'Analyzing Facial Geometry...',
    'Synthesizing Composite Layers...',
    'Running Neural Match Filter...',
    'Verifying Digital Signatures...',
    'Rendering Forensic Output...'
  ];

  useEffect(() => {
    if (!isVisible) return;
    let i = 0;
    const interval = setInterval(() => {
      setSubMessage(subMessages[i % subMessages.length]);
      i++;
    }, 1500);
    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="max-w-md w-full text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin"></div>
          <div className="absolute inset-4 flex items-center justify-center">
            <i className="fas fa-fingerprint text-3xl text-blue-400 animate-pulse"></i>
          </div>
        </div>
        
        <h3 className="text-xl md:text-2xl font-bold mb-2 uppercase tracking-tighter text-white">
          {message}
        </h3>
        
        <div className="flex items-center justify-center gap-3 text-blue-400 font-mono text-[10px] uppercase tracking-widest opacity-80">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
          {subMessage}
        </div>

        <div className="mt-8 grid grid-cols-4 gap-2">
           {[...Array(12)].map((_, i) => (
             <div key={i} className="h-1 bg-zinc-800 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-blue-600 animate-[loading-bar_1.5s_infinite]" 
                 style={{ animationDelay: `${i * 0.1}s` }}
               ></div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

interface SuspectFrameProps {
  imageUrl: string;
  difficulty: Difficulty;
  distortion: any;
  distortionStyles: React.CSSProperties;
}

export const SuspectFrame: React.FC<SuspectFrameProps> = ({ imageUrl, difficulty, distortion, distortionStyles }) => (
  <div className="relative group p-3 md:p-4 bg-zinc-800 rounded-lg shadow-2xl max-w-xs md:max-w-lg w-full">
    <div className="absolute inset-0 bg-blue-500/5 blur-xl opacity-100 transition-opacity"></div>
    <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden rounded shadow-inner flex items-center justify-center">
      <div 
        className={`relative w-full h-full overflow-hidden transition-all duration-500 ${difficulty === Difficulty.EXTREME && distortion ? distortion.class : ''}`}
        style={distortionStyles}
      >
        <img src={imageUrl} alt="Suspect" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 border-4 md:border-8 border-black/20 pointer-events-none"></div>
      <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-red-600 text-white px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-xs font-bold uppercase tracking-widest rounded-sm shadow-lg z-10">
        EYES ONLY
      </div>
    </div>
  </div>
);