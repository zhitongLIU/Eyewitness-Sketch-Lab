
import React from 'react';
import { Difficulty } from '../../types';
import { SuspectFrame } from '../../components/ForensicUI';

interface GlanceProps {
  timeLeft: number;
  difficulty: Difficulty;
  imageUrl: string;
  distortion?: { id: string; label: string; class: string } | null;
  distortionStyles?: React.CSSProperties;
}

export const GlancePage: React.FC<GlanceProps> = ({ timeLeft, difficulty, imageUrl, distortion, distortionStyles = {} }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] animate-in zoom-in duration-300 px-4 py-8 relative">
    {difficulty === Difficulty.EXTREME && distortion && (
      <div className="absolute top-0 left-0 w-full animate-in slide-in-from-top duration-500">
        <div className="bg-purple-600/20 border-b border-purple-500/50 py-3 flex items-center justify-center gap-4">
          <i className="fas fa-triangle-exclamation text-purple-400 animate-pulse"></i>
          <span className="text-purple-300 font-mono text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
            Protocol Extreme Active: {distortion.label}
          </span>
          <i className="fas fa-triangle-exclamation text-purple-400 animate-pulse"></i>
        </div>
      </div>
    )}

    <div className="mb-6 text-center mt-12 md:mt-0">
      <div className="flex items-center justify-center gap-4 mb-2">
         <span className="text-blue-400 font-mono tracking-widest uppercase text-xs md:text-sm block">Visual Contact</span>
      </div>
      <div className="text-4xl md:text-6xl font-bold font-mono text-white">
        00:{timeLeft.toFixed(1).padStart(4, '0')}
      </div>
    </div>
    
    <SuspectFrame imageUrl={imageUrl} difficulty={difficulty} distortion={distortion} distortionStyles={distortionStyles} />
    
    <p className="mt-8 text-zinc-400 italic text-center max-w-xs md:max-w-md font-mono text-[10px] md:text-xs uppercase tracking-tighter opacity-70">
      Memorize facial architecture, hair, and gaze.
    </p>
  </div>
);
