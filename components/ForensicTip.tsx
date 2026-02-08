import React, { useState, useEffect } from 'react';

const FORENSIC_TIPS = [
  "Focus on the 'T-Zone': Eye spacing and nose structure are most unique.",
  "Look for facial asymmetry. One side of the jaw may be more pronounced.",
  "Describe hair texture and hairline shape (e.g., widow's peak, receded).",
  "Identify skin markers: Moles, scars, or distinct wrinkling patterns.",
  "Note the ear shape and attachment: Are they lobed or attached?",
  "Chin structure: Is it cleft, pointed, or square?"
];

export const ForensicTip: React.FC = () => {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % FORENSIC_TIPS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg animate-in slide-in-from-bottom-2 duration-1000">
      <div className="bg-blue-500/5 border border-blue-500/10 p-2.5 rounded-xl flex items-center gap-2.5 transition-all hover:bg-blue-500/10 min-h-[50px]">
         <div className="w-7 h-7 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 self-center">
           <i className="fas fa-lightbulb text-blue-400 text-xs animate-pulse"></i>
         </div>
         <div className="text-left flex flex-col justify-center flex-1">
           <span className="text-[8px] font-black text-blue-500/80 uppercase tracking-[0.2em] block">Forensic Tip</span>
           <p className="text-[10px] text-zinc-400 font-mono italic leading-tight">"{FORENSIC_TIPS[tipIndex]}"</p>
         </div>
      </div>
    </div>
  );
};