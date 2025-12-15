import React from 'react';
import { CompanionState } from '../types';
import { MASCOTS } from '../constants';
import { Sparkles, MessageCircle } from 'lucide-react';

interface CompanionProps {
  state: CompanionState;
  onPoke: () => void;
}

export const Companion: React.FC<CompanionProps> = ({ state, onPoke }) => {
  const mascotIcon = MASCOTS[state.emotion] || MASCOTS.happy;

  return (
    <div className="flex flex-col items-center w-full max-w-sm mt-4">
      {/* Speech Bubble */}
      <div className="relative mb-4 w-full animate-fade-in-up">
        <div className="bg-white rounded-2xl rounded-bl-none p-5 shadow-lg border-2 border-slate-100 text-slate-600 text-center relative z-10 min-h-[80px] flex items-center justify-center">
            {state.isLoading ? (
                <div className="flex gap-1">
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce delay-75"></span>
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce delay-150"></span>
                </div>
            ) : (
                <p className="font-semibold text-lg leading-relaxed">
                   "{state.message}"
                </p>
            )}
        </div>
        {/* Triangle tail for bubble */}
        <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b-2 border-r-2 border-slate-100 transform rotate-45 z-0"></div>
      </div>

      {/* Mascot Avatar */}
      <button 
        onClick={onPoke}
        className="group relative transition-transform hover:scale-105 active:scale-95 focus:outline-none"
      >
        <div className="text-8xl filter drop-shadow-xl select-none cursor-pointer transform group-hover:-translate-y-2 transition-all duration-300">
            {mascotIcon}
        </div>
        
        {/* Decoration */}
        <div className="absolute -top-2 -right-4 bg-yellow-300 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
           <Sparkles size={12} />
           Poke me!
        </div>
        
        {/* Shadow */}
        <div className="w-16 h-4 bg-black/10 rounded-[100%] absolute bottom-2 left-1/2 transform -translate-x-1/2 blur-sm group-hover:scale-75 transition-all"></div>
      </button>

      <button
        onClick={onPoke}
        className="mt-6 flex items-center gap-2 text-slate-400 text-sm font-semibold hover:text-pink-500 transition-colors"
      >
        <MessageCircle size={16} />
        Ask Mochi for motivation
      </button>
    </div>
  );
};
