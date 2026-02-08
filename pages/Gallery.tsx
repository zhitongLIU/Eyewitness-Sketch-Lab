
import React, { useState, useEffect } from 'react';
import { Suspect } from '../types';
import { getProxiedUrl } from '../services/imageService';
import { Button } from '../components/Button';
import { playClick, playFailure } from '../utils/index';

interface GalleryProps {
  unlockedSuspects: Suspect[];
  onBack: () => void;
  onClear: () => void;
}

export const GalleryPage: React.FC<GalleryProps> = ({ unlockedSuspects, onBack, onClear }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const isEmpty = unlockedSuspects.length === 0;

  // Reset confirmation state if user waits too long
  useEffect(() => {
    if (isConfirming) {
      const timer = setTimeout(() => setIsConfirming(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isConfirming]);

  const handleWipeClick = () => {
    if (isEmpty) return;
    
    if (!isConfirming) {
      playClick();
      setIsConfirming(true);
    } else {
      onClear();
      setIsConfirming(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500 text-center">
      <div className="mb-8 md:mb-12 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 uppercase tracking-tighter text-white">Case archive</h2>
        <p className="text-zinc-500 text-sm md:text-base">Profiles of successfully reconstructed subjects.</p>
        
        <div className="mt-6">
          <button 
            onClick={handleWipeClick}
            disabled={isEmpty}
            className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 border rounded-lg transition-all flex items-center gap-2 mx-auto min-w-[180px] justify-center ${
              isEmpty 
                ? 'text-zinc-700 border-zinc-800 bg-transparent cursor-not-allowed opacity-40' 
                : isConfirming
                  ? 'text-white border-red-500 bg-red-600 animate-pulse'
                  : 'text-red-500 border-red-500/20 hover:text-red-400 hover:border-red-500/50 bg-red-500/5 shadow-lg shadow-red-900/5'
            }`}
          >
            <i className={`fas ${isConfirming ? 'fa-exclamation-triangle' : 'fa-biohazard'}`}></i>
            {isConfirming ? 'CONFIRM PURGE?' : 'Wipe All Records'}
          </button>
          {isConfirming && (
            <p className="text-[9px] text-red-500 mt-2 font-mono uppercase tracking-widest animate-pulse">
              System will reset in 3s if not confirmed
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
        {isEmpty ? (
          <div className="col-span-full py-16 md:py-20 text-zinc-600 italic border-2 border-dashed border-zinc-800 rounded-3xl text-sm px-4 flex flex-col items-center gap-4 bg-zinc-900/20">
            <i className="fas fa-folder-open text-4xl opacity-20"></i>
            Vault empty. Achieve {'>'}70% similarity in a case to log a profile here.
          </div>
        ) : (
          unlockedSuspects.map(s => {
            const suspectWithUrl = s as Suspect & { officialUrl?: string };
            return (
              <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-blue-500/50 transition-all shadow-xl">
                <div className="aspect-[4/5] relative">
                  <img src={getProxiedUrl(s.imageUrl)} alt={s.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-4 left-4 text-left">
                    <p className="text-[10px] text-blue-400 font-mono uppercase">Ref: {s.id.slice(0,8)}</p>
                    <h4 className="text-lg md:text-xl font-bold uppercase tracking-tighter">{s.name}</h4>
                  </div>
                </div>
                <div className="p-4 md:p-6 text-left">
                  <p className="text-[10px] text-zinc-500 mb-2 uppercase tracking-widest font-mono">Primary Offense</p>
                  <p className="text-xs md:text-sm text-zinc-300 line-clamp-2 mb-4 h-8 md:h-10 font-courier">{s.crime}</p>
                  {suspectWithUrl.officialUrl && (
                    <a href={suspectWithUrl.officialUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 font-bold uppercase tracking-widest">
                      Official Record <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="pt-8 border-t border-zinc-800">
        <Button variant="secondary" onClick={onBack} className="text-xs uppercase tracking-widest px-10">
          <i className="fas fa-chevron-left mr-2"></i> Return to Terminal
        </Button>
      </div>
    </div>
  );
};
