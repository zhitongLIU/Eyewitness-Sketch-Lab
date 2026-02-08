
import React from 'react';

interface DataSourceToggleProps {
  dataSource: 'realtime' | 'cache';
  setDataSource: (source: 'realtime' | 'cache') => void;
}

export const DataSourceToggle: React.FC<DataSourceToggleProps> = ({ dataSource, setDataSource }) => {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-lg p-0.5 flex gap-0.5 shadow-2xl">
      <button 
        onClick={() => setDataSource('realtime')}
        className={`px-3 py-1 rounded-md text-[8px] font-black transition-all flex items-center gap-1.5 tracking-widest ${
          dataSource === 'realtime' 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <i className="fas fa-satellite-dish text-[9px]"></i>
        <span>REAL-TIME FEED</span>
      </button>
      <button 
        onClick={() => setDataSource('cache')}
        className={`px-3 py-1 rounded-md text-[8px] font-black transition-all flex items-center gap-1.5 tracking-widest ${
          dataSource === 'cache' 
            ? 'bg-zinc-800 text-white shadow-lg' 
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <i className="fas fa-database text-[9px]"></i>
        <span>Cached pool</span>
      </button>
    </div>
  );
};
