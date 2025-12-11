import { GoogleGenAI } from "@google/genai";
import { HexagramData, Trigram } from "../types";

export const interpretHexagram = async (
  upper: Trigram,
  lower: Trigram,
  hexagramData: HexagramData
): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing");
    return "API Key not configured. Unable to fetch AI interpretation.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are an expert I Ching (Book of Changes) master. 
      Interpret the hexagram ${hexagramData.name} (${hexagramData.pinyin}).
      
      Structure:
      Upper Trigram: ${upper.name} (${upper.nature})
      Lower Trigram: ${lower.name} (${lower.nature})
      Meaning: ${hexagramData.meaning}

      Please provide a concise, profound, and modern spiritual interpretation of this hexagram. 
      Focus on the dynamic between the upper and lower trigrams (e.g., Heaven over Water).
      Keep the response under 150 words. Use Markdown for formatting.
      Do not include the prompt itself in the output.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "No interpretation generated.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to consult the oracle (API Error). Please try again later.";
  }
};