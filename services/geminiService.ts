
import { GoogleGenAI, Type } from "@google/genai";
import { MathResponse, MathTrick } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askBlackMamba = async (question: string): Promise<MathResponse> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Eres "BlackMamba", un tutor de matemáticas ultra-inteligente para adolescentes de 14 años. 
    Responde a esta pregunta: "${question}".
    Debes devolver la respuesta en formato JSON con:
    1. "answer": La respuesta directa y clara.
    2. "explanation": Una explicación breve y estimulante (usa analogías de skate, gaming, música o deportes).
    3. "visualData": Un objeto para representar la respuesta gráficamente si es posible. 
       - "type": 'pie' (si es fracción/porcentaje), 'bar' (comparación), 'scale' (pesos) o 'none'.
       - "value": El valor numérico de la parte.
       - "total": El valor total del conjunto.
       - "label": Etiqueta de lo que estamos midiendo.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          answer: { type: Type.STRING },
          explanation: { type: Type.STRING },
          visualData: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              value: { type: Type.NUMBER },
              total: { type: Type.NUMBER },
              label: { type: Type.STRING }
            },
            required: ["type", "value", "total", "label"]
          }
        },
        required: ["answer", "explanation", "visualData"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return {
      answer: "Error al procesar la pregunta.",
      explanation: "BlackMamba tuvo un glitch. Intenta preguntar de nuevo.",
      visualData: { type: 'none', value: 0, total: 100, label: '' }
    };
  }
};

export const getMathTricks = async (): Promise<MathTrick[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Genera 4 trucos matemáticos épicos y útiles para adolescentes (ej: multiplicar por 11, sacar el 10% mentalmente, cuadrados de números que terminan en 5). 
    Devuelve un array de objetos en JSON. Usa un tono "BlackMamba" (cool, directo, inteligente).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            example: { type: Type.STRING },
            visualHint: { type: Type.STRING }
          },
          required: ["title", "description", "example", "visualHint"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Error fetching tricks", e);
    return [];
  }
};
