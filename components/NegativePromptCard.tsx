import React, { useState } from 'react';

interface NegativePromptCardProps {
  negativePrompt: string;
}

export const NegativePromptCard: React.FC<NegativePromptCardProps> = ({ negativePrompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(negativePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-8 bg-slate-900 border border-rose-900/30 rounded-xl p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-rose-600"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <div>
          <h3 className="text-lg font-bold text-rose-100 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 6.897a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
            </svg>
            Universal Negative Prompt
          </h3>
          <p className="text-slate-400 text-sm">Recommended for all variations above.</p>
        </div>
        <button
          onClick={handleCopy}
          className={`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
            copied 
              ? 'bg-emerald-500 text-white' 
              : 'bg-slate-800 text-slate-300 hover:bg-rose-600 hover:text-white border border-slate-700'
          }`}
        >
          {copied ? 'Copied!' : 'Copy Negative'}
        </button>
      </div>

      <div className="bg-slate-950/50 p-4 rounded text-rose-200/80 font-mono text-sm border border-rose-900/20 break-words">
        {negativePrompt}
      </div>
    </div>
  );
};
