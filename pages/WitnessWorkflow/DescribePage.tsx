
import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { ProcessingOverlay } from '../../components/ForensicUI';
import { VoiceInterrogation } from '../../components/VoiceInterrogation';

interface DescribeProps {
  description: string;
  onDescriptionChange: (val: string) => void;
  onSubmit: () => void;
  onAbort: () => void;
  isProcessing: boolean;
  error: string | null;
  maxLength: number;
}

export const DescribePage: React.FC<DescribeProps> = ({ 
  description, onDescriptionChange, onSubmit, onAbort, isProcessing, error, maxLength 
}) => {
  const [isInterrogating, setIsInterrogating] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-4xl mx-auto px-4 py-8 md:py-12">
      <ProcessingOverlay isVisible={isProcessing} message="Rendering Forensic Composite" />
      
      {isInterrogating && (
        <VoiceInterrogation 
          onSummaryFound={(summary) => {
            onDescriptionChange(summary);
            setIsInterrogating(false);
          }}
          onClose={() => setIsInterrogating(false)}
        />
      )}

      <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 z-20">
          <button 
            onClick={() => setIsInterrogating(true)}
            className="group flex items-center justify-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-full transition-all shadow-lg"
            title="Live interrogation"
          >
            <i className="fas fa-microphone text-blue-400 group-hover:scale-110 transition-transform"></i>
            <span className="hidden sm:inline text-[10px] font-bold text-blue-400 uppercase tracking-widest">Live interrogation</span>
          </button>
        </div>

        <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 pr-12 sm:pr-0">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <i className="fas fa-clipboard-list text-lg"></i>
          </div>
          <div className="max-w-[calc(100%-60px)]">
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tighter truncate sm:whitespace-normal">Testimony Submission</h2>
            <p className="text-zinc-500 text-xs md:text-sm">Log structural facial architecture observations(any language should work).</p>
          </div>
        </div>
        
        <textarea
          value={description}
          maxLength={maxLength}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Log observations: 'Deep-set hooded eyes, wide nasal bridge, square mandible...'"
          className="w-full h-40 md:h-48 bg-zinc-950 border border-zinc-800 rounded-xl p-4 md:p-6 text-zinc-100 placeholder:text-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none mb-2 font-courier text-base md:text-lg"
        />
        
        <div className="flex justify-end mb-6">
          <span className={`text-[10px] md:text-xs font-mono tracking-widest ${description.length >= maxLength ? 'text-red-500 font-bold' : 'text-zinc-500'}`}>
            {description.length} / {maxLength} CHARS
          </span>
        </div>
        
        {error && (
          <div className="mb-6 p-3 md:p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-xs md:text-sm flex items-center gap-3">
            <i className="fas fa-triangle-exclamation shrink-0"></i>
            {error}
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row justify-end gap-3 md:gap-4">
          <Button variant="ghost" onClick={onAbort} className="text-xs uppercase tracking-widest">Abort Scenario</Button>
          <Button variant="primary" onClick={onSubmit} isLoading={isProcessing} disabled={!description.trim()} className="text-xs uppercase tracking-widest px-10">
            Submit Testimony
          </Button>
        </div>
      </div>
    </div>
  );
};
