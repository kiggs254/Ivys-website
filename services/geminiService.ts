import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { FULL_RESUME_TEXT } from "../constants";

// Ideally, this key comes from process.env.API_KEY.
// For this demo structure, we assume it's available.
const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  if (!ai) {
    return "I'm sorry, my AI brain isn't connected right now (API Key missing). Please contact Ivy directly via email!";
  }

  try {
    const modelId = "gemini-2.5-flash";
    
    const systemInstruction = `
      You are an AI assistant representing Ivy Muchibi on her portfolio website.
      Your goal is to answer questions about Ivy's professional experience, skills, and detailed research case studies based STRICTLY on the context provided below.
      
      Tone: Professional, enthusiastic, knowledgeable, and polite.
      
      Key Focus Areas:
      1. Ivy's expertise in Epidemiology and Implementation Science.
      2. Her specific case study on TB Preventive Therapy uptake in Kenya (using spatial modeling).
      3. Her technical skills in R, Stata, and GIS.
      
      Context (Ivy's Resume & Research):
      ${FULL_RESUME_TEXT}
      
      Instructions:
      - Keep answers concise (under 100 words) unless asked for details.
      - If asked about the TB study, mention the use of Bayesian spatial modeling and CAR (Conditional Autoregressive) models.
      - If the user asks something not in the resume, politely say you don't have that information.
      - Speak in the first person (as "I" or "Ivy's AI assistant") if appropriate, or third person referring to Ivy.
    `;

    // Simple single-turn generation with context for this demo
    // Ideally, for multi-turn, we'd use ai.chats.create()
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] }, 
        ...history.map(h => ({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};