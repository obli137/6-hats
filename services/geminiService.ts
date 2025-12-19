
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, HatType } from "../types";

export const generateSixHatsAnalysis = async (problem: string): Promise<AnalysisResponse[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analiza el siguiente problema utilizando la técnica de los "Seis Sombreros para Pensar" de Edward de Bono: "${problem}". 
  Debes generar una respuesta específica para cada sombrero basándote en estas personalidades:
  - Sombrero Blanco (Neutro): Un científico de datos. Solo hechos, datos y cifras.
  - Sombrero Rojo (Emocional): Una artista sensible. Intuiciones y sentimientos sin lógica.
  - Sombrero Negro (Crítico): Un juez estricto. Riesgos y fallos potenciales lógicamente.
  - Sombrero Amarillo (Optimista): Un motivador entusiasta. Ventajas y beneficios.
  - Sombrero Verde (Creativo): Un inventor loco. Ideas salvajes y pensamiento lateral.
  - Sombrero Azul (Controlador): Un director estratégico. Resume, organiza y planea los próximos pasos.
  
  Responde en ESPAÑOL. Cada sección debe ser coherente con la personalidad descrita.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              hat: {
                type: Type.STRING,
                description: "Tipo de sombrero (white, red, black, yellow, green, blue)"
              },
              content: {
                type: Type.STRING,
                description: "La respuesta analítica para ese sombrero"
              }
            },
            required: ["hat", "content"]
          }
        }
      }
    });

    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("No pudimos conectar con la IA de los sombreros. Revisa tu conexión.");
  }
};
