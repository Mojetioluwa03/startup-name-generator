
import { GoogleGenAI, Type } from "@google/genai";
import type { StartupName } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStartupNames = async (industry: string): Promise<StartupName[]> => {
  const prompt = `Generate 10 creative startup names and a short, catchy tagline for each, for the '${industry}' industry.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              description: "A list of 10 startup name suggestions.",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: {
                    type: Type.STRING,
                    description: "The creative name for the startup.",
                  },
                  tagline: {
                    type: Type.STRING,
                    description: "A short, catchy tagline for the startup.",
                  },
                },
                required: ["name", "tagline"],
              },
            },
          },
          required: ["suggestions"],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    if (result && Array.isArray(result.suggestions)) {
        // Ensure we only return up to 10 names
        return result.suggestions.slice(0, 10);
    } else {
        throw new Error("Invalid response format from Gemini API.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not generate startup names.");
  }
};
