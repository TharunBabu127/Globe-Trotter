
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const travelAiService = {
  async getCityRecommendations(query: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 5 cities to visit for someone interested in: ${query}. Return JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              city: { type: Type.STRING },
              country: { type: Type.STRING },
              reason: { type: Type.STRING },
              estimatedDailyCost: { type: Type.NUMBER },
              bestMonth: { type: Type.STRING }
            },
            required: ['city', 'country', 'reason', 'estimatedDailyCost']
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  async getActivitySuggestions(city: string, durationDays: number) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a list of must-do activities for ${durationDays} days in ${city}. Focus on variety.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              type: { type: Type.STRING },
              cost: { type: Type.NUMBER },
              description: { type: Type.STRING },
              duration: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  async estimateBudget(stops: any[]) {
     const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Estimate a total budget breakdown for the following stops: ${JSON.stringify(stops)}. Provide values for Transport, Accommodation, Food, and Activities.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            transport: { type: Type.NUMBER },
            accommodation: { type: Type.NUMBER },
            food: { type: Type.NUMBER },
            activities: { type: Type.NUMBER },
            total: { type: Type.NUMBER },
            currency: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  }
};
