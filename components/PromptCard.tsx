import React, { useState } from 'react';
import { PromptVariation } from '../types';

interface PromptCardProps {
  variation: PromptVariation;
  index: number;
}

export const PromptCard: React.FC<PromptCardProps> = ({ variation, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(variation.tags);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-850 border border-slate-700 rounded-xl p-6 hover:border-rose-600 transition-colors duration-300 shadow-lg flex flex-col h-full group">
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-1 block">
            Option {index + 1}
          </span>
          <h3 className="text-xl font-serif font-bold text-white group-hover:text-rose-400 transition-colors">
            {variation.title}
          </h3>
        </div>
        <button
          onClick={handleCopy}
          className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            copied 
              ? 'bg-emerald-500 text-white' 
              : 'bg-slate-700 text-slate-300 hover:bg-rose-600 hover:text-white'
          }`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p className="text-slate-400 text-sm mb-4 italic border-l-2 border-slate-600 pl-3">
        {variation.description}
      </p>

      <div className="bg-slate-950 p-4 rounded-lg font-mono text-sm text-slate-300 overflow-y-auto max-h-48 border border-slate-800 relative grow">
        <div className="absolute top-2 right-2 text-[10px] text-slate-600 select-none">PROMPT</div>
        {variation.tags}
      </div>
    </div>
  );
};
