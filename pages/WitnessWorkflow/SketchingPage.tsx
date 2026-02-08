
import React from 'react';
import { Button } from '../../components/Button';
import { ProcessingOverlay } from '../../components/ForensicUI';

interface SketchingProps {
  description: string;
  sketchUrl: string | null;
  onEdit: () => void;
  onMatch: () => void;
  isProcessing: boolean;
}

export const SketchingPage: React.FC<SketchingProps> = ({ description, sketchUrl, onEdit, onMatch, isProcessing }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-5xl mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500">
    <ProcessingOverlay isVisible={isProcessing} message="Conducting Biometric Audit" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">
      <div className="flex flex-col gap-6 order-2 md:order-1">
        <div className="p-6 md:p-8 bg-zinc-900 border border-zinc-800 rounded-2xl md:rounded-3xl h-full flex flex-col">
          <h3 className="text-zinc-500 uppercase tracking-widest text-[10px] md:text-xs font-bold mb-4">Official Testimony</h3>
          <p className="text-zinc-300 font-courier text-base md:text-lg leading-relaxed italic flex-1">"{description}"</p>
        </div>
      </div>
      <div className="flex flex-col gap-6 order-1 md:order-2">
        <div className="aspect-square bg-zinc-950 rounded-lg shadow-inner flex items-center justify-center relative overflow-hidden group border-4 border-zinc-800 max-w-[320px] md:max-w-none mx-auto w-full">
          <div className="absolute inset-0 noise-bg opacity-20"></div>
          {sketchUrl ? (
            <img src={sketchUrl} alt="Forensic Sketch" className="w-full h-full object-cover grayscale" />
          ) : (
            <div className="flex flex-col items-center gap-6 p-8 text-center relative w-full h-full justify-center">
              <div className="absolute inset-0 scanline-anim opacity-20 pointer-events-none"></div>
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-zinc-700 flex items-center justify-center animate-spin-slow">
                 <i className="fas fa-palette text-3xl text-zinc-800"></i>
              </div>
              <div className="space-y-2">
                <span className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.3em] block">Initializing Renderer</span>
                <div className="w-32 h-1 bg-zinc-800 rounded-full mx-auto overflow-hidden">
                   <div className="h-full bg-blue-500 w-1/2 animate-[progress_1s_infinite]"></div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
          <Button variant="secondary" className="flex-1 text-sm" onClick={onEdit} disabled={isProcessing}>
            <i className="fas fa-undo mr-2"></i> Edit
          </Button>
          <Button variant="primary" className="flex-1 text-sm" onClick={onMatch} isLoading={isProcessing}>
            Match Bio-Data
          </Button>
        </div>
      </div>
    </div>
  </div>
);
