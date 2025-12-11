import React, { useState, useEffect, useMemo } from 'react';
import { TRIGRAMS, HEXAGRAM_LOOKUP } from './constants';
import { Trigram, SlotType, HexagramData } from './types';
import { YinYangLine } from './components/YinYangLine';
import { interpretHexagram } from './services/geminiService';

export default function App() {
  const [upperTrigram, setUpperTrigram] = useState<Trigram | null>(null);
  const [lowerTrigram, setLowerTrigram] = useState<Trigram | null>(null);
  const [activeSlot, setActiveSlot] = useState<SlotType>(SlotType.UPPER);
  
  // AI State
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  // PWA Install Prompt Listener
  useEffect(() => {
    const handler = (e: any) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  // Helper for Haptic Feedback
  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10); // Light vibration
    }
  };

  // Derived Hexagram Data
  const currentHexagram: HexagramData | null = useMemo(() => {
    if (upperTrigram && lowerTrigram) {
      const key = `${upperTrigram.id}-${lowerTrigram.id}`;
      return HEXAGRAM_LOOKUP[key] || { 
        name: "Unknown", 
        pinyin: "???", 
        meaning: "Mystery", 
        description: "Combination not in basic database." 
      };
    }
    return null;
  }, [upperTrigram, lowerTrigram]);

  // Reset AI when hexagram changes
  useEffect(() => {
    setAiAnalysis(null);
  }, [upperTrigram, lowerTrigram]);

  const handleTrigramClick = (trigram: Trigram) => {
    triggerHaptic();
    if (activeSlot === SlotType.UPPER) {
      setUpperTrigram(trigram);
      setActiveSlot(SlotType.LOWER); // Auto-advance
    } else {
      setLowerTrigram(trigram);
      // Optional: Don't advance, or loop back. 
      // Staying on Lower allows rapid switching of the bottom trigram to see variations.
    }
  };

  const handleReset = () => {
    triggerHaptic();
    setUpperTrigram(null);
    setLowerTrigram(null);
    setAiAnalysis(null);
    setActiveSlot(SlotType.UPPER);
  };

  const handleAIInterpret = async () => {
    triggerHaptic();
    if (!upperTrigram || !lowerTrigram || !currentHexagram) return;
    
    setIsLoading(true);
    const result = await interpretHexagram(upperTrigram, lowerTrigram, currentHexagram);
    setAiAnalysis(result);
    setIsLoading(false);
  };

  const renderSlot = (type: SlotType, trigram: Trigram | null, label: string) => {
    const isActive = activeSlot === type;
    
    return (
      <div 
        onClick={() => { triggerHaptic(); setActiveSlot(type); }}
        className={`
          cursor-pointer relative p-4 rounded-xl transition-all duration-300 border-2
          flex flex-col items-center justify-center min-h-[160px] md:min-h-[200px] w-full
          ${isActive 
            ? 'border-cinnabar-500 bg-white shadow-lg scale-[1.02]' 
            : 'border-ink-200 bg-ink-100/50 hover:border-ink-300'
          }
        `}
      >
        <span className={`absolute top-2 left-3 text-xs tracking-widest uppercase font-serif ${isActive ? 'text-cinnabar-600' : 'text-ink-400'}`}>
          {label}
        </span>
        
        {trigram ? (
          <div className="w-full max-w-[120px] space-y-2 animate-in fade-in duration-500">
            {/* Render lines from Top to Bottom physically, but array is Bottom to Top. Reverse for display. */}
            {[...trigram.lines].reverse().map((lineVal, idx) => (
              <YinYangLine key={idx} isYang={lineVal === 1} colorClass={isActive ? "bg-ink-900" : "bg-ink-800"} />
            ))}
            <div className="text-center mt-4 font-serif">
              <div className="text-2xl">{trigram.name}</div>
              <div className="text-xs text-ink-500 uppercase tracking-wide">{trigram.nature}</div>
            </div>
          </div>
        ) : (
          <div className="text-ink-300 text-4xl font-light opacity-30">
            {type === SlotType.UPPER ? '天' : '地'}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen font-serif bg-ink-50 text-ink-900 flex flex-col items-center py-8 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <header className="mb-6 md:mb-10 text-center space-y-2 relative w-full flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink-900">
          易经 <span className="text-cinnabar-600 font-light">Instant</span>
        </h1>
        <p className="text-ink-500 italic text-sm md:text-base">Tap trigrams to build a hexagram.</p>
        
        {/* Actions Row */}
        <div className="absolute top-0 right-0 md:top-2 md:right-4 flex gap-2">
           {/* Reset Button */}
           {(upperTrigram || lowerTrigram) && (
             <button
                onClick={handleReset}
                className="text-xs bg-white border border-ink-200 text-ink-600 px-3 py-1.5 rounded-full hover:bg-ink-100 transition-colors shadow-sm flex items-center gap-1"
                title="Reset"
             >
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
               <span className="hidden md:inline">Reset</span>
             </button>
           )}

          {/* PWA Install Button */}
          {installPrompt && (
            <button 
              onClick={handleInstallClick}
              className="text-xs bg-ink-900 text-white px-3 py-1.5 rounded-full hover:bg-cinnabar-600 transition-colors shadow-sm flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              Install App
            </button>
          )}
        </div>
      </header>

      {/* Main Interface Layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Col: Builder & Result */}
        <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1 sticky lg:top-8">
          
          {/* Slots */}
          <div className="grid grid-cols-2 gap-4">
            {renderSlot(SlotType.UPPER, upperTrigram, "Upper (上卦)")}
            {renderSlot(SlotType.LOWER, lowerTrigram, "Lower (下卦)")}
          </div>

          {/* Hexagram Result Card */}
          <div className={`
            border border-ink-200 bg-white rounded-xl p-6 md:p-8 shadow-sm transition-all duration-500
            ${currentHexagram ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4 grayscale'}
          `}>
            {currentHexagram ? (
              <div className="text-center space-y-4">
                <div className="space-y-1">
                  <div className="text-sm text-ink-400 uppercase tracking-[0.2em]">Hexagram</div>
                  <h2 className="text-5xl md:text-6xl font-bold text-ink-900 leading-tight">
                    {currentHexagram.name}
                  </h2>
                  <p className="text-xl text-cinnabar-600 font-medium">{currentHexagram.pinyin}</p>
                </div>
                
                <div className="w-16 h-px bg-ink-200 mx-auto my-4" />
                
                <h3 className="text-xl font-bold text-ink-800">{currentHexagram.meaning}</h3>
                <p className="text-ink-600 leading-relaxed max-w-md mx-auto">
                  {currentHexagram.description}
                </p>

                {/* Gemini Integration */}
                <div className="pt-6">
                  {!aiAnalysis ? (
                    <button 
                      onClick={handleAIInterpret}
                      disabled={isLoading}
                      className="group relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-medium transition duration-300 ease-out border-2 border-ink-900 rounded-full shadow-md group"
                    >
                      <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-ink-900 group-hover:translate-x-0 ease">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                      </span>
                      <span className="absolute flex items-center justify-center w-full h-full text-ink-900 transition-all duration-300 transform group-hover:translate-x-full ease">
                        {isLoading ? "Consulting..." : "Ask Oracle (AI)"}
                      </span>
                      <span className="relative invisible">Ask Oracle (AI)</span>
                    </button>
                  ) : (
                    <div className="bg-ink-50 p-4 rounded-lg text-left text-sm md:text-base leading-relaxed border border-ink-100 animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center gap-2 mb-2 text-cinnabar-600 font-bold text-xs uppercase tracking-widest">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
                        Oracle Insight
                      </div>
                      <div className="markdown-body text-ink-800">
                        {aiAnalysis.split('\n').map((line, i) => (
                           <p key={i} className="mb-2 last:mb-0">{line}</p>
                        ))}
                      </div>
                      <button onClick={() => setAiAnalysis(null)} className="mt-4 text-xs text-ink-400 underline decoration-dotted">Clear Interpretation</button>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-ink-300">
                <span className="text-lg">Select two trigrams</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Trigram Selector */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-ink-100">
            <h3 className="text-center text-ink-400 uppercase tracking-widest text-sm mb-6">Select {activeSlot === SlotType.UPPER ? 'Upper' : 'Lower'} Trigram</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {TRIGRAMS.map((trigram) => (
                <button
                  key={trigram.id}
                  onClick={() => handleTrigramClick(trigram)}
                  className={`
                    group relative flex flex-col items-center p-4 md:p-6 rounded-xl border transition-all duration-200 active:scale-95
                    hover:-translate-y-1 hover:shadow-md
                    ${
                      (activeSlot === SlotType.UPPER && upperTrigram?.id === trigram.id) ||
                      (activeSlot === SlotType.LOWER && lowerTrigram?.id === trigram.id)
                        ? 'border-cinnabar-500 bg-cinnabar-50 ring-1 ring-cinnabar-500'
                        : 'border-ink-100 bg-white hover:border-ink-300'
                    }
                  `}
                >
                  {/* Trigram Symbol (Lines) - Small Version */}
                  <div className="w-12 md:w-16 space-y-1 md:space-y-1.5 mb-4 opacity-80 group-hover:opacity-100">
                    {[...trigram.lines].reverse().map((lineVal, idx) => (
                      <YinYangLine 
                        key={idx} 
                        isYang={lineVal === 1} 
                        heightClass="h-1.5 md:h-2"
                        colorClass="bg-ink-900"
                      />
                    ))}
                  </div>
                  
                  <div className="text-2xl font-bold text-ink-900 mb-1">{trigram.name}</div>
                  <div className="text-xs text-ink-400 font-sans tracking-wide">{trigram.pinyin}</div>
                  <div className="absolute top-2 right-2 text-[10px] text-ink-300 uppercase">{trigram.nature.split(' ')[1]?.replace(/[()]/g, '')}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}