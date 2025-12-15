import React, { useState } from 'react';
import { TimerSettings } from '../types';
import { X, Clock } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  onSave: (newSettings: TimerSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const [localSettings, setLocalSettings] = useState<TimerSettings>(settings);

  if (!isOpen) return null;

  const handleChange = (key: keyof TimerSettings, value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0) {
      setLocalSettings(prev => ({ ...prev, [key]: numValue }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-700 flex items-center gap-2">
            <Clock className="text-pink-400" />
            Timer Settings
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Focus Time (min)</label>
            <input
              type="number"
              value={localSettings.focusTime}
              onChange={(e) => handleChange('focusTime', e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:outline-none focus:border-pink-300 focus:ring-2 focus:ring-pink-100 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Short Break (min)</label>
            <input
              type="number"
              value={localSettings.shortBreakTime}
              onChange={(e) => handleChange('shortBreakTime', e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-100 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Long Break (min)</label>
            <input
              type="number"
              value={localSettings.longBreakTime}
              onChange={(e) => handleChange('longBreakTime', e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onSave(localSettings); onClose(); }}
            className="flex-1 py-3 bg-pink-400 hover:bg-pink-500 text-white font-bold rounded-xl shadow-lg shadow-pink-200 transition-all active:scale-95"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
