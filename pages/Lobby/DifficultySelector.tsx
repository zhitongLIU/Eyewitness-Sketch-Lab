
import React from 'react';
import { Difficulty } from '../../types';
import { GLANCE_TIMES } from '../../constants';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty;
  onSelect: (difficulty: Difficulty) => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ selectedDifficulty, onSelect }) => {
  const difficulties = [
    { id: Difficulty.EASY, label: 'EASY', time: GLANCE_TIMES[Difficulty.EASY], color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { id: Difficulty.MEDIUM, label: 'MEDIUM', time: GLANCE_TIMES[Difficulty.MEDIUM], color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    { id: Difficulty.HARD, label: 'HARD', time: GLANCE_TIMES[Difficulty.HARD], color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
    { id: Difficulty.EXTREME, label: 'EXTREME', time: GLANCE_TIMES[Difficulty.EXTREME], color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  ];

  const currentDiff = difficulties.find(d => d.id === selectedDifficulty)!;

  return (
    <div>
      <div className="flex justify-between items-center mb-2 px-1">
        <label className="text-[8px] text-zinc-500 font-black uppercase tracking-[0.2em]">Timer</label>
        <span className={`text-[8px] font-black uppercase tracking-widest ${currentDiff.color}`}>{currentDiff.label}</span>
      </div>
      <div className="grid grid-cols-4 gap-1 bg-black/50 p-1 rounded-xl border border-white/5">
        {difficulties.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelect(d.id)}
            className={`relative py-2 rounded-lg transition-all duration-300 flex flex-col items-center justify-center gap-0.5 ${
              selectedDifficulty === d.id 
                ? `${d.bg} ${d.border} border-2 shadow-lg scale-105 z-10` 
                : 'hover:bg-white/5 opacity-40 hover:opacity-100'
            }`}
          >
            <span className={`text-sm font-mono font-black ${selectedDifficulty === d.id ? 'text-white' : 'text-zinc-600'}`}>
              {d.time}s
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
