
import { GoogleGenAI } from "@google/genai";
import { Company } from "../types";

// Helper to check if API key is validly injected by Vite
export const isGeminiConfigured = (): boolean => {
  const key = process.env.API_KEY;
  // Log to console if key is missing to help the developer debug their build process
  if (!key || key === 'undefined' || key === '') {
    console.error("TRUST AUDIT: Gemini API Key is missing. Ensure VITE_GEMINI_API_KEY is set in .env during build.");
    return false;
  }
  return key.startsWith('AIza');
};

/**
 * Generates a trust analysis for a company using Gemini AI.
 * Uses systemInstruction for better persona control as per @google/genai docs.
 */
export const generateTrustAnalysis = async (company: Company): Promise<string> => {
  if (!isGeminiConfigured()) {
    throw new Error("API_KEY_MISSING");
  }

  try {
    // Re-initialize for every call to ensure we use the latest injected key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: 'You are a senior financial auditor for the Swedish market. Your task is to provide a concise, 2-sentence trust summary for a business profile. Use professional, objective language.',
      },
      contents: `Analyze this company:
        Name: ${company.official.companyName}
        Org Number: ${company.official.organizationNumber}
        Business: ${company.official.businessDescription}
        Trust Score: ${company.trust.trustScore}/100
        Certification: ${company.trust.level}
        
        Provide a summary focusing on their market stability and partnership reliability.`
    });

    const text = response.text;
    if (!text) throw new Error("EMPTY_RESPONSE");
    
    return text;
  } catch (error: any) {
    console.error("Gemini Execution Error:", error);
    throw error;
  }
};
