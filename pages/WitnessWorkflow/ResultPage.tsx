import React from 'react';
import { EvaluationResult, Suspect } from '../../types';
import { Button } from '../../components/Button';

interface ResultProps {
  evaluation: EvaluationResult;
  suspect: Suspect & { officialUrl: string };
  sketchUrl: string;
  hasClaimed: boolean;
  onClaim: () => void;
  onFinish: () => void;
  onRestart: () => void;
  proxiedUrl: string;
}

export const ResultPage: React.FC<ResultProps> = ({ 
  evaluation, suspect, sketchUrl, hasClaimed, onClaim, onFinish, onRestart, proxiedUrl 
}) => {
  const isSuccess = evaluation.score >= 70;
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 70) return 'text-blue-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getReliabilityLabel = (score: number) => {
    if (score >= 90) return 'Exceptional Recall';
    if (score >= 75) return 'Professional Grade';
    if (score >= 50) return 'Functional Memory';
    return 'Weak Retention';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 animate-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-6 md:mb-10">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Biometric Comparison</h2>
        <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-[0.4em] font-mono mt-2">Audit Protocol FCT-1 / Performance Analytics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 mb-8">
        
        {/* Left Column: Visual Evidence (8 units) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Status Banner */}
          {isSuccess ? (
            <div className="p-4 md:p-6 bg-green-900/10 border border-green-500/30 rounded-2xl flex items-center gap-6 animate-in fade-in">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center shrink-0">
                <i className="fas fa-check-double text-2xl text-green-500"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-400 uppercase tracking-widest">Biometric Capture Successful</h3>
                <p className="text-zinc-500 text-xs italic mt-1">Case file automatically logged in Evidence Vault.</p>
              </div>
            </div>
          ) : (
            <div className="p-4 md:p-6 bg-red-900/10 border border-red-500/20 rounded-2xl flex items-center gap-6">
               <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center shrink-0">
                 <i className="fas fa-triangle-exclamation text-2xl text-red-500/50"></i>
               </div>
               <div>
                 <h3 className="text-lg font-bold text-red-400 uppercase tracking-widest">Insufficient Match</h3>
                 <p className="text-zinc-500 text-xs italic mt-1">Biometric similarity threshold not met for archiving.</p>
               </div>
            </div>
          )}

          {/* Side-by-Side Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-center text-[10px] font-bold uppercase text-zinc-500 tracking-widest font-mono border-b border-zinc-800 pb-2">Official FBI Record</span>
              <div className="aspect-[4/5] bg-zinc-900 rounded-2xl overflow-hidden border-4 border-zinc-800 shadow-2xl">
                <img src={proxiedUrl} alt="Original" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-center text-[10px] font-bold uppercase text-zinc-500 tracking-widest font-mono border-b border-zinc-800 pb-2">Your Forensic Sketch</span>
              <div className="aspect-[4/5] bg-white rounded-2xl overflow-hidden border-4 border-zinc-200 shadow-2xl relative">
                <div className="absolute inset-0 noise-bg opacity-10"></div>
                <img src={sketchUrl} alt="Sketch" className="w-full h-full object-cover grayscale" />
              </div>
            </div>
          </div>

          {/* Traits Detail Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-green-500/40"></div>
              <h5 className="text-green-400 font-bold mb-4 flex items-center gap-2 text-xs uppercase tracking-widest">
                 <i className="fas fa-check-circle"></i> Correct Observations
              </h5>
              <ul className="space-y-2">
                {evaluation.similarities.map((item, i) => (
                  <li key={i} className="text-zinc-300 text-xs md:text-sm flex gap-2">
                    <span className="text-green-500 opacity-50 font-bold">#</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500/40"></div>
              <h5 className="text-red-400 font-bold mb-4 flex items-center gap-2 text-xs uppercase tracking-widest">
                 <i className="fas fa-magnifying-glass"></i> Missed Details
              </h5>
              <ul className="space-y-2">
                {evaluation.differences.map((item, i) => (
                  <li key={i} className="text-zinc-300 text-xs md:text-sm flex gap-2">
                    <span className="text-red-500 opacity-50 font-bold">!</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Analytics & Stats (4 units) */}
        <div className="lg:col-span-4 space-y-6">
           
           {/* FBI Wanted Card */}
           <div className="bg-blue-600/5 border border-blue-500/20 p-6 rounded-2xl shadow-xl hover:border-blue-500/40 transition-colors group">
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] block mb-3 font-mono">External Verification</span>
              <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-4 group-hover:text-blue-400 transition-colors">FBI Wanted Profile</h4>
              <p className="text-zinc-400 text-xs leading-relaxed mb-6 font-mono">Verify biometric source data and official case status directly from the federal directory.</p>
              <a 
                href={suspect.officialUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl flex items-center justify-center gap-3 transition-all text-white shadow-lg shadow-blue-900/40 font-bold uppercase tracking-widest text-xs"
              >
                <i className="fas fa-id-badge"></i>
                <span>Open Official Poster</span>
                <i className="fas fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
           </div>

           {/* Stats Cards */}
           <div className="grid grid-cols-1 gap-6">
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-500"></div>
                <span className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest mb-4 font-mono">Morphological Score</span>
                <div className={`text-6xl md:text-7xl font-black mb-2 ${getScoreColor(evaluation.score)}`}>
                  {evaluation.score}%
                </div>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed italic border-t border-zinc-800/50 pt-4 mt-2">"{evaluation.feedback}"</p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex flex-col shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-purple-500"></div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest font-mono">Reliability Index</span>
                  <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">{getReliabilityLabel(evaluation.reliabilityScore)}</span>
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className={`text-4xl md:text-5xl font-black ${getScoreColor(evaluation.reliabilityScore)}`}>
                    {evaluation.reliabilityScore}%
                  </div>
                  <div className="flex-1 bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-500 transition-all duration-1000" 
                      style={{ width: `${evaluation.reliabilityScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="p-3 bg-black/40 rounded-xl border border-zinc-800 text-left">
                  <span className="text-[9px] font-black text-purple-500 uppercase tracking-widest block mb-1">Detailed Reasoning</span>
                  <p className="text-xs text-zinc-300 font-mono italic leading-relaxed line-clamp-3">
                    {evaluation.reliabilityReason || "Analyzing observational data..."}
                  </p>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Full Width Training Insights Section - Scaled Down */}
      <div className="bg-zinc-950 p-6 md:p-8 rounded-3xl border border-zinc-800 shadow-2xl text-left border-l-[10px] border-l-green-600 animate-in slide-in-from-bottom-4 duration-1000">
        <h4 className="text-green-500 font-black mb-6 flex items-center gap-4 text-lg md:text-xl uppercase tracking-[0.2em]">
          <i className="fas fa-graduation-cap text-2xl"></i> Training Insights & Debrief
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 md:gap-y-6">
          {evaluation.instructorTips.map((tip, i) => (
            <li key={i} className="text-zinc-300 text-sm md:text-base leading-relaxed flex gap-4 group">
              <span className="text-green-500 font-black text-2xl md:text-3xl opacity-30 group-hover:opacity-100 transition-opacity shrink-0">{i+1}</span>
              <span className="pt-1">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Global Actions */}
      <div className="flex flex-col sm:flex-row justify-center gap-6 md:gap-8 mt-16 pt-10 border-t border-zinc-800">
        <Button variant="secondary" onClick={onFinish} className="text-xs md:text-sm uppercase tracking-[0.2em] px-16 py-5 font-bold">Exit Terminal</Button>
        <Button variant="primary" onClick={onRestart} className="text-xs md:text-sm uppercase tracking-[0.2em] px-16 py-5 font-bold">Next Suspsect</Button>
      </div>
    </div>
  );
};
