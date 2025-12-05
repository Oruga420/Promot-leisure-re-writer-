import React, { useState, useCallback } from 'react';
import { generatePrompts } from './services/geminiService';
import { PromptResponse, AppState } from './types';
import { PromptCard } from './components/PromptCard';
import { NegativePromptCard } from './components/NegativePromptCard';

const SAMPLE_PROMPTS = [
  "Luffy and Nami in traditional Sumi-e ink style, relaxing on deck",
  "2B from Nier Automata, cyberpunk city, neon lights, wet skin",
  "Zelda and Link in a Renaissance oil painting, romantic atmosphere"
];

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [useProse, setUseProse] = useState(false);
  const [state, setState] = useState<AppState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null, result: null }));

    try {
      const data = await generatePrompts(input, useProse);
      setState({ isLoading: false, error: null, result: data });
    } catch (err: any) {
      setState({ 
        isLoading: false, 
        error: err.message || "Failed to generate prompts. Please check your API key or try a less restricted topic.", 
        result: null 
      });
    }
  }, [input, useProse]);

  const handleSampleClick = (sample: string) => {
    setInput(sample);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-rose-900 selection:text-white">
      {/* Hero Section */}
      <header className="pt-20 pb-12 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-600/10 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-400 to-rose-200 mb-4 animate-fade-in">
          VelvetPrompts
        </h1>
        <p className="text-rose-200/60 text-lg md:text-xl max-w-2xl mx-auto font-light">
          Generate high-fidelity, styled erotica and artistic prompts optimized for PonyXL & SDXL.
        </p>
      </header>

      {/* Input Section */}
      <main className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto mb-16">
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-fuchsia-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative bg-slate-900 rounded-xl p-2 flex flex-col md:flex-row gap-2 border border-slate-800 shadow-2xl">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your scene (e.g., 'Succubus in a library, cinematic lighting')"
                className="flex-1 bg-slate-950 text-white placeholder-slate-500 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/50 text-lg"
              />
              <button
                type="submit"
                disabled={state.isLoading || !input.trim()}
                className="bg-rose-600 hover:bg-rose-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-lg font-bold tracking-wide transition-all shadow-lg hover:shadow-rose-600/20 whitespace-nowrap"
              >
                {state.isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Dreaming...
                  </span>
                ) : (
                  "Generate"
                )}
              </button>
            </div>
            
            {/* Options Row */}
            <div className="flex justify-end mt-3 px-2">
              <label className="flex items-center gap-2 cursor-pointer group/option select-none">
                <div className="relative flex items-center">
                  <input
                    type="checkbox"
                    checked={useProse}
                    onChange={(e) => setUseProse(e.target.checked)}
                    className="peer sr-only"
                  />
                  <div className="w-10 h-6 bg-slate-800 border border-slate-700 rounded-full peer peer-checked:bg-rose-600 peer-checked:border-rose-500 transition-all after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full peer-checked:after:bg-white peer-checked:after:border-white"></div>
                </div>
                <span className={`text-sm font-medium transition-colors ${useProse ? 'text-rose-400' : 'text-slate-500 group-hover/option:text-slate-400'}`}>
                  Use Prose / Verse Mode
                </span>
              </label>
            </div>
          </form>

          {/* Sample Pills */}
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {SAMPLE_PROMPTS.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => handleSampleClick(sample)}
                className="text-xs md:text-sm text-slate-400 bg-slate-900/50 hover:bg-slate-800 hover:text-rose-300 px-4 py-2 rounded-full border border-slate-800 transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {state.error && (
          <div className="max-w-3xl mx-auto mb-12 p-6 bg-red-950/30 border border-red-900/50 rounded-xl text-center">
            <h3 className="text-red-400 font-bold text-lg mb-2">Generation Failed</h3>
            <p className="text-red-200/70">{state.error}</p>
          </div>
        )}

        {/* Loading Skeleton */}
        {state.isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-96 bg-slate-900 rounded-xl border border-slate-800"></div>
            ))}
          </div>
        )}

        {/* Results */}
        {state.result && !state.isLoading && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif text-white">Generated Variations</h2>
              <span className="text-slate-500 text-sm font-mono">
                {useProse ? 'Prose Mode' : 'Standard Tags'} • 8 Styles
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              {state.result.variations.map((variation, index) => (
                <PromptCard key={index} variation={variation} index={index} />
              ))}
            </div>

            <NegativePromptCard negativePrompt={state.result.negativePrompt} />
            
            <div className="mt-12 text-center text-slate-500 text-sm">
              <p>These prompts are optimized for Pony Diffusion V6 and SDXL models.</p>
              <p className="mt-1">Use respectfully. Generated content subject to AI safety guidelines.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;