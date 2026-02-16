
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFoodRecommendation = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User asks: "${userPrompt}". 
      Based on our menu: ${JSON.stringify(MENU_ITEMS.map(m => ({ name: m.name, cat: m.category, desc: m.description })))}.
      Recommend 1-2 dishes and explain why. Keep it friendly and concise. Mention it's "Ghar Ka Khana" style.`,
      config: {
        systemInstruction: "You are a friendly food assistant for 'Ghar Ka Khana – by AI Studio'. You help users pick authentic Indian food."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having a bit of trouble finding recommendations. But I always suggest our Paneer Butter Masala!";
  }
};

export const getSmartCombos = (currentCartItems: string[]) => {
  // Simple heuristic for smart cart suggestions
  if (currentCartItems.some(id => id.includes('si'))) {
    return MENU_ITEMS.find(i => i.id === 'si-3'); // Suggest Filter Coffee with South Indian
  }
  if (currentCartItems.some(id => id.includes('p-1'))) {
    return MENU_ITEMS.find(i => i.id === 'p-3'); // Suggest Lassi with Chole Bhature
  }
  return null;
};
