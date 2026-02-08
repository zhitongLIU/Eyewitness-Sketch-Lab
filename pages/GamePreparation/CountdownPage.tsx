
import React from 'react';
import { Difficulty } from '../../types';

interface CountdownProps {
  count: number;
  difficulty: Difficulty;
}

export const CountdownPage: React.FC<CountdownProps> = ({ count }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
    <div className="mb-8">
      <h2 className="text-blue-400 font-mono tracking-[0.3em] uppercase text-xs md:text-sm mb-8 md:mb-12 animate-pulse">
        Biometric Feed Incoming
      </h2>
      <div key={count} className="text-8xl md:text-[12rem] font-black font-mono text-white leading-none animate-in zoom-in fade-in duration-300">
        {count}
      </div>
    </div>
    <div className="mt-8 md:mt-12 text-zinc-600 font-mono text-[10px] md:text-xs uppercase tracking-widest flex flex-col items-center gap-2">
      <span>Focus on distinguishing marks.</span>
    </div>
  </div>
);
