
import React, { useState, useEffect } from 'react';
import { Difficulty } from '../types';
import { Button } from '../components/Button';
import { ForensicTip } from '../components/ForensicTip';
import { DISTORTION_FILTERS } from '../constants';

// Sub-components
import { CustomSelect } from '../components/CustomSelect';
import { DifficultySelector } from './Lobby/DifficultySelector';
import { DataSourceToggle } from './Lobby/DataSourceToggle';

// TutorialModal component to explain the forensic process
const TutorialModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
    <div className="max-w-xl w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative animate-in zoom-in duration-300">
      <h3 className="text-2xl font-bold mb-6 uppercase tracking-tighter text-white">How to use the Lab</h3>
      <div className="space-y-6 text-left mb-8">
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 font-bold text-blue-400">1</div>
          <p className="text-zinc-300 text-sm">Memorize the suspect's face during the brief glance period.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 font-bold text-blue-400">2</div>
          <p className="text-zinc-300 text-sm">Describe the suspect's features in detail (or use voice interrogation).</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 font-bold text-blue-400">3</div>
          <p className="text-zinc-300 text-sm">Review the generated forensic sketch and match it against the FBI database.</p>
        </div>
      </div>
      <Button onClick={onClose} className="w-full">Understood</Button>
    </div>
  </div>
);

interface LobbyPageProps {
  onStart: (diff: Difficulty, filterId?: string) => void;
  onOpenVault: () => void;
  vaultCount: number;
  dataSource: 'realtime' | 'cache';
  setDataSource: (source: 'realtime' | 'cache') => void;
}

// Fixed global declaration of window.aistudio to match the expected AIStudio interface type.
// This resolves the conflict where 'aistudio' was declared with an anonymous type mismatching the global definition.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    aistudio?: AIStudio;
  }
}

export const LobbyPage: React.FC<LobbyPageProps> = ({ 
  onStart, 
  onOpenVault, 
  vaultCount, 
  dataSource, 
  setDataSource 
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [showTutorial, setShowTutorial] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        try {
          const selected = await window.aistudio.hasSelectedApiKey();
          setHasApiKey(selected);
        } catch (e) {
          console.debug("API key check failed", e);
        }
      }
    };
    checkKey();
    
    // Check again every few seconds in case they select it elsewhere
    const interval = setInterval(checkKey, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenKeySelector = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // Assume success after triggering as per instructions to mitigate race conditions
      setHasApiKey(true);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-120px)] text-center px-4 pt-2 pb-4 animate-in fade-in duration-700 relative">
      
      {/* Top Navigation */}
      <div className="w-full max-w-4xl flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 relative z-10">
        <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-center">
          <Button onClick={onOpenVault} variant="secondary" className="px-3 py-2 md:py-1.5 border border-zinc-800 bg-zinc-900/60 backdrop-blur-md rounded-lg text-[8px] uppercase tracking-[0.2em] font-black group transition-all hover:border-blue-500/50 min-h-[40px]">
            <i className="fas fa-archive mr-1.5 text-zinc-500 group-hover:text-blue-400"></i> 
            <span className="truncate">Case archive ({vaultCount})</span>
          </Button>
          
          <Button 
            onClick={handleOpenKeySelector} 
            variant="secondary" 
            className={`px-3 py-2 md:py-1.5 border ${hasApiKey ? 'border-green-500/50 bg-green-500/5' : 'border-zinc-800 bg-zinc-900/60'} backdrop-blur-md rounded-lg text-[8px] uppercase tracking-[0.2em] font-black group transition-all min-h-[40px]`}
          >
            <i className={`fas fa-key mr-1.5 ${hasApiKey ? 'text-green-400' : 'text-zinc-500'} group-hover:text-blue-400`}></i> 
            <span>{hasApiKey ? 'Paid Key in used' : 'Use a paid API Key'}</span>
          </Button>

          <Button onClick={() => setShowTutorial(true)} variant="ghost" className="px-3 py-2 md:py-1.5 border border-zinc-800 bg-zinc-900/60 backdrop-blur-md rounded-lg text-[8px] uppercase tracking-[0.2em] font-black transition-all hover:border-zinc-500 min-h-[40px]">
            Help
          </Button>
        </div>

        <div className="w-full sm:w-auto flex justify-center">
          <DataSourceToggle dataSource={dataSource} setDataSource={setDataSource} />
        </div>
      </div>

      <div className="flex flex-col items-center w-full max-w-2xl py-4">
        {/* Logo */}
        <div className="mb-6 relative group">
          <div className="absolute inset-0 bg-blue-500/10 blur-[60px] rounded-full scale-150 group-hover:scale-175 transition-transform duration-1000"></div>
          <i className="fas fa-user-secret text-7xl text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.4)] relative z-10 transition-transform hover:scale-110"></i>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-black mb-2 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent uppercase tracking-tighter leading-none">
          Eyewitness Sketch Lab
        </h1>
        
        {/* Description Box */}
        <div className="relative w-full max-w-xl mb-6">
          <div className="bg-zinc-900/30 backdrop-blur-md border border-white/5 rounded-2xl p-4 md:p-6 shadow-xl">
            <p className="text-zinc-300 text-[11px] md:text-xs font-medium leading-relaxed mb-3">
              Our AI forensic artist powered by Gemini will generate a sketch from your memory, then another AI analysis compare it against the original to validate your observation accuracy.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
              <span className="text-blue-500/60 text-[8px] uppercase tracking-[0.4em] font-black font-mono">
                Target 70%+ accuracy to unlock the case in your archive
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-blue-500/20 to-transparent"></div>
            </div>
            {!hasApiKey && (
              <div className="mt-4 p-2 bg-blue-900/10 border border-blue-500/20 rounded-lg">
                <p className="text-[9px] text-blue-400 font-bold uppercase tracking-widest">
                  Note: A paid API key from a <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-300">GCP project</a> is required for high-fidelity rendering.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Console Block */}
        <div className="w-full max-w-md bg-zinc-900/60 backdrop-blur-2xl border border-zinc-800/80 rounded-[2rem] p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.01] to-transparent pointer-events-none rounded-[2rem]"></div>
          
          <div className="flex flex-col gap-4 relative z-10">
            <div className="space-y-4 text-left">
              <DifficultySelector 
                selectedDifficulty={selectedDifficulty} 
                onSelect={setSelectedDifficulty} 
              />

              <div>
                <label className="text-[8px] text-zinc-500 font-black uppercase tracking-[0.2em] mb-2 block px-1">Forensic Distortion</label>
                <CustomSelect 
                  value={selectedFilter}
                  onChange={setSelectedFilter}
                  options={DISTORTION_FILTERS}
                />
              </div>
            </div>

            <div className="pt-2">
              <Button 
                onClick={() => onStart(selectedDifficulty, selectedFilter)}
                className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-[0.3em] text-[9px] shadow-[0_12px_30px_rgba(37,99,235,0.3)] transition-all hover:scale-[1.01] active:scale-[0.98] group/start"
              >
                <span>Start</span>
                <i className="fas fa-bolt-lightning ml-2.5 text-blue-300 group-hover/start:translate-x-1 transition-transform"></i>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-6 flex justify-center">
        <ForensicTip />
      </div>

      {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}
    </div>
  );
};
