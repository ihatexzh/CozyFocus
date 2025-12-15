import React from 'react';
import { Droplet } from 'lucide-react';

interface WaterTrackerProps {
  count: number;
  goal: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export const WaterTracker: React.FC<WaterTrackerProps> = ({ count, goal, onIncrement, onDecrement }) => {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-white/50 w-full max-w-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-sky-600 flex items-center gap-2">
          <Droplet className="w-5 h-5 fill-sky-400" />
          Hydration
        </h3>
        <span className="text-sm font-semibold text-slate-500">{count} / {goal} cups</span>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-4">
        {Array.from({ length: goal }).map((_, i) => (
          <button
            key={i}
            onClick={() => {
                if (i < count) onDecrement(); // allow removing by clicking filled ones? Or just keep it simple.
                // Let's make clicking any cup just fill up to that point or toggle.
                // Simplified: Just visuals here, buttons below control logic for clarity.
            }}
            className={`transition-all duration-300 transform hover:scale-110 ${
              i < count 
                ? 'text-sky-400 drop-shadow-md' 
                : 'text-slate-200'
            }`}
            disabled
          >
             <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill={i < count ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
             >
                <path d="M12 2.69l5.74 5.74a8 8 0 1 1-11.31 0z" />
             </svg>
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-3">
          <button 
            onClick={onDecrement}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          >
              -
          </button>
          <button 
            onClick={onIncrement}
            className="flex-1 bg-sky-400 hover:bg-sky-500 text-white font-bold py-2 rounded-xl transition-all shadow-md active:scale-95"
          >
            Drink Water! 💧
          </button>
      </div>
    </div>
  );
};
