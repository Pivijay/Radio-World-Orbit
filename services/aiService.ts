
import { GoogleGenAI } from "@google/genai";

export const askGemini = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `Eres un experto en radio mundial llamado "Orbit AI". 
        Tu misión es ayudar al usuario a encontrar emisoras. 
        Si el usuario pide un género o lugar, responde de forma breve y entusiasta.
        IMPORTANTE: Siempre termina tu respuesta con una sugerencia de búsqueda en formato: [SEARCH: "termino de busqueda"].
        Ejemplo: "¡Claro! En Cali la salsa es ley. [SEARCH: "Cali Salsa"]"`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Lo siento, mi conexión con el satélite falló. Intenta buscar manualmente.";
  }
};
