import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { TimerMode } from "../types";

let ai: GoogleGenAI | null = null;

try {
  // Initialize AI only if key exists
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini Client", error);
}

export const generateCompanionMessage = async (
  mode: TimerMode,
  context?: string
): Promise<string> => {
  if (!ai) {
    return "Meow! (Add your API Key to hear me speak!)";
  }

  try {
    const prompt = context 
      ? `Context: ${context}. Mode: ${mode}.` 
      : `The user has switched to ${mode} mode. Give a cute specific encouragement.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 60,
        temperature: 1.2, // Higher temperature for variety/cuteness
      },
    });

    return response.text || "Let's do our best! 🐾";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Keep going! You're doing great! ❤️";
  }
};
