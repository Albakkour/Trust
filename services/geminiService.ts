
import { GoogleGenAI } from "@google/genai";
import { Company } from "../types";

// Helper to check if API key is validly injected by Vite
export const isGeminiConfigured = (): boolean => {
  const key = process.env.API_KEY;
  if (!key || key === 'undefined' || key === '') {
    console.error("TRUST AUDIT: Gemini API Key is missing. Ensure VITE_GEMINI_API_KEY is set in .env during build.");
    return false;
  }
  return key.startsWith('AIza');
};

/**
 * Generates a trust analysis for a company using Gemini AI.
 */
export const generateTrustAnalysis = async (company: Company): Promise<string> => {
  if (!isGeminiConfigured()) {
    throw new Error("API_KEY_MISSING");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    // Explicitly using gemini-3-flash-preview for speed and efficiency
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: 'You are a professional financial auditor for the Swedish business market. Provide a high-level, objective 2-sentence trust summary. Focus on financial stability and reliability.',
        // Disabling thinking budget (setting to 0) to prevent empty responses 
        // that occur when the model reason but doesn't output final text.
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.4, // Lower temperature for more consistent, objective audits
      },
      contents: [{
        role: 'user',
        parts: [{
          text: `Evaluate this business profile for trust and reliability:
            Company: ${company.official.companyName}
            Org ID: ${company.official.organizationNumber}
            Description: ${company.official.businessDescription}
            Trust Level: ${company.trust.level} (Score: ${company.trust.trustScore}/100)
            
            Provide a concise, 2-sentence professional summary for a verification report.`
        }]
      }]
    });

    const text = response.text;
    
    if (!text) {
      // Log safety block information if candidates exist but text is missing
      if (response.candidates && response.candidates.length > 0) {
        const candidate = response.candidates[0];
        console.warn("Gemini Response blocked or empty. Finish Reason:", candidate.finishReason);
      }
      throw new Error("EMPTY_RESPONSE");
    }
    
    return text.trim();
  } catch (error: any) {
    console.error("Gemini Execution Error:", error);
    throw error;
  }
};
