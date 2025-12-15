import { TimerMode, TimerSettings } from './types';

export const DEFAULT_SETTINGS: TimerSettings = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
};

export const MODE_LABELS: Record<TimerMode, string> = {
  [TimerMode.FOCUS]: 'Focus Time',
  [TimerMode.SHORT_BREAK]: 'Short Break',
  [TimerMode.LONG_BREAK]: 'Long Break',
};

export const MASCOTS = {
  happy: '🐱',
  sleeping: '💤',
  working: '👓',
  excited: '⭐',
  concerned: '🥤',
};

export const SYSTEM_INSTRUCTION = `
You are a cute, tiny virtual kitten assistant named "Mochi". 
Your job is to encourage the user to stay focused, but strictly remind them to drink water and rest when needed.
Speak in a very short, bubbly, cute, lower-case style. Use emojis.
Max 1-2 sentences. 
If the user is in "FOCUS" mode, tell them to do their best.
If the user is in "BREAK" mode, remind them to stretch and hydrate.
If asked about water, be very enthusiastic about hydration.
`;
