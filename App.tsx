import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TimerMode, TimerSettings, CompanionState } from './types';
import { DEFAULT_SETTINGS, MODE_LABELS } from './constants';
import { TimerDisplay } from './components/TimerDisplay';
import { WaterTracker } from './components/WaterTracker';
import { Companion } from './components/Companion';
import { SettingsModal } from './components/SettingsModal';
import { generateCompanionMessage } from './services/geminiService';
import { Play, Pause, RotateCcw, Settings, Coffee, Brain, Zap } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [mode, setMode] = useState<TimerMode>(TimerMode.FOCUS);
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_SETTINGS);
  const [timeLeft, setTimeLeft] = useState<number>(DEFAULT_SETTINGS.focusTime * 60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [waterCount, setWaterCount] = useState<number>(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const [companion, setCompanion] = useState<CompanionState>({
    emotion: 'happy',
    message: "Welcome! Let's have a productive day! 🌸",
    isLoading: false,
  });

  // Sound ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // --- Helpers ---
  const getDurationForMode = useCallback((m: TimerMode, currentSettings: TimerSettings) => {
    switch (m) {
      case TimerMode.FOCUS: return currentSettings.focusTime * 60;
      case TimerMode.SHORT_BREAK: return currentSettings.shortBreakTime * 60;
      case TimerMode.LONG_BREAK: return currentSettings.longBreakTime * 60;
    }
  }, []);

  const getColorClass = () => {
    switch (mode) {
      case TimerMode.FOCUS: return 'text-rose-400';
      case TimerMode.SHORT_BREAK: return 'text-teal-400';
      case TimerMode.LONG_BREAK: return 'text-indigo-400';
    }
  };

  const getBgClass = () => {
     switch (mode) {
      case TimerMode.FOCUS: return 'bg-rose-50';
      case TimerMode.SHORT_BREAK: return 'bg-teal-50';
      case TimerMode.LONG_BREAK: return 'bg-indigo-50';
    }
  };

  // --- Effects ---

  // Timer Logic
  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound
      if(audioRef.current) {
          // A simple beep using AudioContext would be better, but for simplicity we rely on visual
          // In a real browser env, we can't auto-play often.
      }
      
      // Auto-trigger companion on timer finish
      triggerCompanionMessage("Timer finished!");
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Handle Mode Change effects
  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(getDurationForMode(newMode, settings));
    
    // Trigger companion message for new mode
    triggerCompanionMessage(`Switched to ${newMode} mode`);
  };

  const triggerCompanionMessage = async (context?: string) => {
    setCompanion(prev => ({ ...prev, isLoading: true }));
    
    // Determine emotion
    let emotion: CompanionState['emotion'] = 'happy';
    if (mode === TimerMode.FOCUS) emotion = isActive ? 'working' : 'happy';
    if (mode !== TimerMode.FOCUS) emotion = 'sleeping';
    
    // Add randomness
    if (Math.random() > 0.7) emotion = 'excited';

    const message = await generateCompanionMessage(mode, context);
    
    setCompanion({
      emotion,
      message,
      isLoading: false
    });
  };

  // --- Handlers ---
  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(getDurationForMode(mode, settings));
  };

  const updateSettings = (newSettings: TimerSettings) => {
    setSettings(newSettings);
    // If we are currently stopped, update the time left immediately to reflect settings change
    if (!isActive) {
        setTimeLeft(getDurationForMode(mode, newSettings));
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return { mins, secs };
  };

  const { mins, secs } = formatTime(timeLeft);
  const totalTime = getDurationForMode(mode, settings);

  return (
    <div className={`min-h-screen w-full transition-colors duration-700 ease-in-out flex flex-col items-center py-8 px-4 ${getBgClass()}`}>
      
      {/* Header */}
      <header className="w-full max-w-xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-slate-700 tracking-tight flex items-center gap-2">
            <span className="text-4xl">🐱</span> CozyFocus
        </h1>
        <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all text-slate-400 hover:text-slate-600"
        >
            <Settings size={24} />
        </button>
      </header>

      {/* Main Content Grid */}
      <main className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Timer */}
        <div className="flex flex-col items-center space-y-8">
            
            {/* Mode Switcher */}
            <div className="bg-white/60 p-1.5 rounded-2xl flex w-full max-w-sm shadow-sm backdrop-blur-sm">
                <button 
                    onClick={() => switchMode(TimerMode.FOCUS)}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all flex justify-center items-center gap-2 ${mode === TimerMode.FOCUS ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Brain size={16} /> Focus
                </button>
                <button 
                    onClick={() => switchMode(TimerMode.SHORT_BREAK)}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all flex justify-center items-center gap-2 ${mode === TimerMode.SHORT_BREAK ? 'bg-white text-teal-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Coffee size={16} /> Short
                </button>
                <button 
                    onClick={() => switchMode(TimerMode.LONG_BREAK)}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all flex justify-center items-center gap-2 ${mode === TimerMode.LONG_BREAK ? 'bg-white text-indigo-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Zap size={16} /> Long
                </button>
            </div>

            {/* Timer Vis */}
            <div className="bg-white rounded-[3rem] p-8 shadow-xl shadow-slate-200/50 w-full max-w-sm flex flex-col items-center">
                <TimerDisplay 
                    minutes={mins} 
                    seconds={secs} 
                    totalTimeInSeconds={totalTime}
                    isActive={isActive}
                    colorClass={getColorClass()}
                />

                <div className="flex gap-4 mt-8 w-full">
                     <button 
                        onClick={toggleTimer}
                        className={`flex-1 py-4 rounded-2xl font-bold text-white shadow-lg transform transition-all active:scale-95 flex justify-center items-center gap-2 ${isActive ? 'bg-amber-400 hover:bg-amber-500 shadow-amber-200' : 'bg-slate-800 hover:bg-slate-700 shadow-slate-300'}`}
                    >
                        {isActive ? <><Pause fill="currentColor" /> Pause</> : <><Play fill="currentColor" /> Start</>}
                    </button>
                    <button 
                        onClick={resetTimer}
                        className="p-4 bg-slate-100 text-slate-400 hover:text-slate-600 rounded-2xl hover:bg-slate-200 transition-all"
                    >
                        <RotateCcw />
                    </button>
                </div>
            </div>
        </div>

        {/* Right Column: Wellness & Companion */}
        <div className="flex flex-col items-center space-y-6">
            
            {/* Water Tracker */}
            <WaterTracker 
                count={waterCount} 
                goal={8} 
                onIncrement={() => {
                    setWaterCount(c => Math.min(c + 1, 12));
                    triggerCompanionMessage("User just drank water");
                }}
                onDecrement={() => setWaterCount(c => Math.max(c - 1, 0))}
            />

            {/* Companion */}
            <Companion 
                state={companion}
                onPoke={() => triggerCompanionMessage("User poked you for attention")}
            />

        </div>
      </main>

      {/* Modals */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={updateSettings}
      />
      
      <footer className="mt-12 text-slate-400 text-sm font-semibold">
        Stay hydrated & keep focusing! ✨
      </footer>
    </div>
  );
};

export default App;
