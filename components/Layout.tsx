import React, { useState, useEffect } from 'react';
import { setMuted, playClick } from '../utils/index';

interface LayoutProps {
  children: React.ReactNode;
  onHome: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onHome }) => {
  const [muted, setLocalMuted] = useState(false);

  const toggleMute = () => {
    const newMuted = !muted;
    setLocalMuted(newMuted);
    setMuted(newMuted);
    if (!newMuted) playClick();
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-blue-500/30">
      <div className="noise-bg absolute inset-0 z-0"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      <header className="p-3 md:p-4 flex justify-between items-center relative z-10 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => { onHome(); playClick(); }}>
          <div className="w-6 h-6 md:w-7 md:h-7 bg-zinc-100 rounded flex items-center justify-center shrink-0 group-hover:bg-blue-500 transition-colors">
            <i className="fas fa-fingerprint text-zinc-900 group-hover:text-white text-sm"></i>
          </div>
          <span className="font-bold tracking-tighter text-sm md:text-base truncate max-w-[150px] sm:max-w-none sm:inline">
            Eyewitness Sketch Lab
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleMute}
            className="text-zinc-500 hover:text-white transition-colors w-7 h-7 flex items-center justify-center rounded-full hover:bg-zinc-800"
            title={muted ? "Unmute" : "Mute"}
          >
            <i className={`fas ${muted ? 'fa-volume-mute' : 'fa-volume-up'} text-sm`}></i>
          </button>
        </div>
      </header>

      <main className="relative z-10 pb-12">
        {children}
      </main>

      <footer className="fixed bottom-0 left-0 w-full p-2 md:p-3 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-20">
        <div className="max-w-6xl mx-auto flex justify-between items-center opacity-40">
          <div className="text-[7px] md:text-[9px] font-mono text-zinc-500 space-x-2 md:space-x-4 uppercase">
            <span>Gemini 3 Pro & Federal Archives</span>
          </div>
          <div className="flex gap-1.5 items-center">
            <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[7px] md:text-[9px] font-mono text-zinc-500 uppercase">Online</span>
          </div>
        </div>
      </footer>
    </div>
  );
};