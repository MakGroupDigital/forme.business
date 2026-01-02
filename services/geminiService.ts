
import { GoogleGenAI, Type } from "@google/genai";
import { AIEvaluation } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeInterview = async (transcript: string): Promise<AIEvaluation> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following interview transcript and provide a psychotechnical profile in JSON format: "${transcript}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          softSkills: {
            type: Type.OBJECT,
            properties: {
              communication: { type: Type.NUMBER },
              adaptability: { type: Type.NUMBER },
              teamwork: { type: Type.NUMBER },
              problemSolving: { type: Type.NUMBER },
              motivation: { type: Type.NUMBER },
            },
            required: ["communication", "adaptability", "teamwork", "problemSolving", "motivation"]
          },
          semanticAnalysis: { type: Type.STRING },
          profileMatch: { type: Type.STRING },
          confidenceScore: { type: Type.NUMBER },
        },
        required: ["softSkills", "semanticAnalysis", "profileMatch", "confidenceScore"]
      }
    }
  });

  return JSON.parse(response.text) as AIEvaluation;
};

export const getAIInterviewQuestion = async (context: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Tu es un recruteur expert. Sur la base du contexte suivant: "${context}", pose une question intelligente et ouverte pour évaluer les soft-skills de l'apprenant.`,
    config: {
      systemInstruction: "Réponds uniquement par la question, de manière concise et professionnelle."
    }
  });
  return response.text || "Parlez-moi de votre plus grande motivation.";
};
