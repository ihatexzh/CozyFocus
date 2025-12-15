import React from 'react';

interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  totalTimeInSeconds: number;
  isActive: boolean;
  colorClass: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  minutes,
  seconds,
  totalTimeInSeconds,
  isActive,
  colorClass,
}) => {
  const timeLeftInSeconds = minutes * 60 + seconds;
  const percentage = (timeLeftInSeconds / totalTimeInSeconds) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      {/* SVG Circle for Progress */}
      <svg className="transform -rotate-90 w-72 h-72">
        <circle
          cx="144"
          cy="144"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-slate-200 opacity-30"
        />
        <circle
          cx="144"
          cy="144"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={`${colorClass} transition-all duration-1000 ease-in-out`}
        />
      </svg>
      
      {/* Time Text */}
      <div className="absolute flex flex-col items-center">
        <span className={`text-6xl font-black text-slate-700 tabular-nums tracking-tight ${isActive ? 'animate-pulse' : ''}`}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
        <span className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-sm">
          {isActive ? 'Running' : 'Paused'}
        </span>
      </div>
    </div>
  );
};
