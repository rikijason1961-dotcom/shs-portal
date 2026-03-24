import { GoogleGenAI } from "@google/genai";

export const GeminiService = {
  askAssistant: async (query: string, contextData: any): Promise<string> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `
        You are the AI Assistant for the Usha Martin University ERP system. 
        Your goal is to help students, faculty, and admins with their queries using the provided context data.
        Be professional, concise, and helpful. 
        
        Current User Context: ${JSON.stringify(contextData)}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          systemInstruction: systemInstruction,
        },
      });

      return response.text || "I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I encountered an error while processing your request.";
    }
  }
};