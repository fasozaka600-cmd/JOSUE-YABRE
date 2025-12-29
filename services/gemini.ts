
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDescription = async (details: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Tu es un expert immobilier au Burkina Faso. Rédige une annonce courte (2-3 phrases) et très attractive pour : ${details.type} à ${details.neighborhood} (${details.location}). Prix : ${details.price} FCFA. Mentionne : ${details.bedrooms} chambres. Style professionnel et chaleureux.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
