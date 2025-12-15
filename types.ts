export enum TimerMode {
  FOCUS = 'FOCUS',
  SHORT_BREAK = 'SHORT_BREAK',
  LONG_BREAK = 'LONG_BREAK',
}

export interface TimerSettings {
  focusTime: number; // in minutes
  shortBreakTime: number; // in minutes
  longBreakTime: number; // in minutes
}

export interface CompanionState {
  emotion: 'happy' | 'sleeping' | 'working' | 'excited' | 'concerned';
  message: string;
  isLoading: boolean;
}

export type ThemeColor = 'rose' | 'sky' | 'teal' | 'amber';
