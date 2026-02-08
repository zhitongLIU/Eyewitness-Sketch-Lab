
import React, { useState, useEffect, useRef } from 'react';
import { LiveInterrogationService } from '../services/liveInterrogationService';
import { Button } from './Button';
import { GoogleGenAI } from '@google/genai';

interface VoiceInterrogationProps {
  onSummaryFound: (summary: string) => void;
  onClose: () => void;
}

export const VoiceInterrogation: React.FC<VoiceInterrogationProps> = ({ onSummaryFound, onClose }) => {
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [extractedSummary, setExtractedSummary] = useState<string | null>(null);
  
  const serviceRef = useRef<LiveInterrogationService | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const service = new LiveInterrogationService({
      onTranscriptionUpdate: (text, isUser) => {
        if (isClosingRef.current) return;
        
        setMessages(prev => {
          const last = prev[prev.length - 1];
          if (last && last.isUser === isUser) {
            return [...prev.slice(0, -1), { text: last.text + text, isUser }];
          } else {
            return [...prev, { text, isUser }];
          }
        });

        if (!isUser) {
          // Look for summary in the accumulating text
          setMessages(current => {
            const lastMsg = current[current.length - 1];
            if (!lastMsg || lastMsg.isUser) return current;
            
            const summaryMatch = lastMsg.text.match(/SUMMARY:([\s\S]*)/i);
            if (summaryMatch) {
              const summary = summaryMatch[1]?.trim();
              if (summary && summary.length > 10) {
                setExtractedSummary(summary);
              }
            }
            return current;
          });
        }
      },
      onAudioStart: () => setIsActive(true),
      onAudioStop: () => setIsActive(false),
      onAgentStateChange: (speaking) => setIsAgentSpeaking(speaking),
      onClose: () => {
        if (!isClosingRef.current) onClose();
      },
      onError: (err) => {
        if (extractedSummary || isSummarizing) return;
        console.error("Interrogation error:", err);
        setError('Signal lost. Use manual submission if possible.');
      },
    });

    serviceRef.current = service;
    service.start().catch(err => {
      setError('Biometric link failed. Please check microphone permissions.');
    });

    return () => {
      isClosingRef.current = true;
      if (serviceRef.current) serviceRef.current.stop();
    };
  }, [onClose]);

  const generateManualSummary = async () => {
    if (messages.length === 0) return null;
    
    setIsSummarizing(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    const transcript = messages
      .map(m => `${m.isUser ? 'WITNESS' : 'AGENT'}: ${m.text}`)
      .join('\n');

    const prompt = `Analyze the following forensic interrogation transcript and provide a concise, clinical summary of the suspect's physical appearance described by the witness. Focus only on visual descriptors. 
    
    TRANSCRIPT:
    ${transcript}
    
    Provide only the summary, no intro or outro.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts: [{ text: prompt }] }
      });
      return response.text?.trim() || null;
    } catch (err) {
      console.error("Manual summarization failed:", err);
      return messages.filter(m => m.isUser).map(m => m.text).join(' ');
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleFinalize = async () => {
    isClosingRef.current = true;
    if (serviceRef.current) serviceRef.current.stop();

    if (extractedSummary) {
      onSummaryFound(extractedSummary);
    } else {
      const manualSummary = await generateManualSummary();
      if (manualSummary) {
        onSummaryFound(manualSummary);
      } else {
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-zinc-900 border border-blue-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-in zoom-in duration-300">
        
        {/* Header with improved status */}
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-blue-500/5">
          <div className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${
              isSummarizing ? 'bg-orange-500 animate-pulse' : isAgentSpeaking ? 'bg-purple-500 animate-pulse' : isActive ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-zinc-700'
            }`}></div>
            <div className="flex flex-col">
              <h2 className="text-sm md:text-lg font-bold uppercase tracking-widest text-blue-400 font-mono">Live interrogation</h2>
              <span className={`text-[9px] font-black uppercase tracking-tighter transition-all duration-300 ${
                isSummarizing ? 'text-orange-400' : isAgentSpeaking ? 'text-purple-400' : isActive ? 'text-green-500' : 'text-zinc-500'
              }`}>
                {isSummarizing ? 'GENERATING TESTIMONY SUMMARY...' : isAgentSpeaking ? 'AGENT RESPONDING...' : isActive ? 'AGENT LISTENING...' : 'CONNECTING...'}
              </span>
            </div>
          </div>
          <button onClick={() => { isClosingRef.current = true; serviceRef.current?.stop(); onClose(); }} className="text-zinc-500 hover:text-white p-2" disabled={isSummarizing}>
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Chat Log */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 font-mono text-sm bg-black/40 scrollbar-hide">
          {messages.length === 0 && !error && !isSummarizing && (
            <div className="text-zinc-600 italic text-center py-20 flex flex-col items-center gap-6 animate-pulse h-full justify-center overflow-hidden">
              <i className="fas fa-satellite-dish text-4xl mb-2"></i>
              <p className="uppercase tracking-[0.3em] text-[10px]">Please start speaking...</p>
            </div>
          )}
          
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.isUser ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-lg border ${
                m.isUser 
                  ? 'bg-blue-600 border-blue-500 text-white' 
                  : 'bg-zinc-800 border-zinc-700 text-zinc-200'
              }`}>
                <span className="text-[10px] block mb-1 opacity-50 uppercase font-black tracking-widest">
                  {m.isUser ? 'WITNESS' : 'AGENT'}
                </span>
                <p className="leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
          <div ref={transcriptEndRef} />
        </div>

        {/* Footer controls */}
        <div className="p-6 border-t border-zinc-800 bg-zinc-900/80 flex flex-col items-center gap-5">
          <div className="text-center h-8 flex items-center justify-center">
             {isSummarizing ? (
               <p className="text-[10px] text-orange-400 font-black uppercase tracking-[0.2em] animate-pulse">
                 Processing Transcript Archives
               </p>
             ) : isActive && !isAgentSpeaking ? (
               <p className="text-[10px] text-green-400 font-black uppercase tracking-[0.2em] animate-pulse">
                 Microphone Active - Speak Now
               </p>
             ) : isAgentSpeaking ? (
               <p className="text-[10px] text-purple-400 font-black uppercase tracking-[0.2em]">
                 Agent Vocalizing - Stand By
               </p>
             ) : null}
          </div>

          <Button 
            variant={extractedSummary ? "primary" : "secondary"} 
            onClick={handleFinalize} 
            isLoading={isSummarizing}
            disabled={isSummarizing}
            className={`w-full sm:w-auto px-12 py-4 uppercase tracking-[0.2em] text-xs font-black transition-all ${
              extractedSummary ? 'bg-blue-600 ring-2 ring-blue-500 shadow-xl shadow-blue-900/40 animate-bounce' : 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700'
            }`}
          >
            {extractedSummary ? "Summary Captured - Finalize" : "Summarize & Terminate"}
          </Button>
        </div>
      </div>
    </div>
  );
};
