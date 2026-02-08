
import React, { useState, useRef, useEffect } from 'react';

interface CustomSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: { id: string; label: string; icon?: string }[];
}

export const CustomSelect: React.FC<CustomSelectProps> = ({ value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const allOptions = [
    { id: 'none', label: 'Clear Feed', icon: 'fa-video' },
    { id: 'random', label: 'Random', icon: 'fa-shuffle' },
    ...options.map(o => ({ ...o, icon: o.icon || 'fa-microchip' }))
  ];

  const selectedOption = allOptions.find(o => o.id === value) || allOptions[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-black/80 border-2 ${isOpen ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'border-zinc-800'} text-zinc-100 text-[11px] font-black py-3.5 px-5 rounded-xl flex items-center justify-between transition-all hover:border-zinc-700 group relative overflow-hidden`}
      >
        <div className="flex items-center gap-3 relative z-10">
          <i className={`fas ${selectedOption.icon} ${isOpen ? 'text-blue-400' : 'text-zinc-500'} transition-colors`}></i>
          <span className="uppercase tracking-[0.2em]">{selectedOption.label}</span>
        </div>
        <i className={`fas fa-chevron-down text-[9px] transition-transform duration-500 relative z-10 ${isOpen ? 'rotate-180 text-blue-400' : 'text-zinc-600'}`}></i>
        
        {isOpen && <div className="absolute inset-0 scanline-anim opacity-10 pointer-events-none"></div>}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-[#0c0c0e] border-2 border-zinc-800 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.9)] z-[200] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-300">
          <div className="max-h-[320px] overflow-y-auto py-2 custom-scrollbar">
            {allOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onChange(opt.id);
                  setIsOpen(false);
                }}
                className={`w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.15em] flex items-center gap-4 transition-all relative group ${
                  value === opt.id 
                    ? 'bg-blue-600/20 text-blue-400' 
                    : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-200'
                }`}
              >
                {value === opt.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>}
                <i className={`fas ${opt.icon} w-4 text-center text-xs ${value === opt.id ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'}`}></i>
                {opt.label}
              </button>
            ))}
          </div>
          <div className="bg-black/60 border-t border-zinc-800/50 px-5 py-2.5 flex justify-between items-center">
            <span className="text-[7px] text-zinc-600 font-black uppercase tracking-[0.3em]">Neural Filter Selection</span>
            <i className="fas fa-fingerprint text-[10px] text-zinc-800"></i>
          </div>
        </div>
      )}
    </div>
  );
};
