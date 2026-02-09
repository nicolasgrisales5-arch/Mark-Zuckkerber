
import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchAllQuestions = async (): Promise<Question[]> => {
  const prompt = `Genera exactamente 30 preguntas de opción múltiple únicas y desafiantes sobre Inteligencia Artificial en ESPAÑOL.
    Distribución:
    - 7 preguntas: Principiante (Historia, conceptos básicos como '¿Qué es la IA?').
    - 8 preguntas: Intermedio (Tipos de aprendizaje automático, supervisado vs. no supervisado, redes neuronales básicas).
    - 8 preguntas: Avanzado (Transformers, matemáticas de retropropagación, arquitecturas CNN/RNN, GANs).
    - 7 preguntas: Experto (Modelos SOTA, RLHF, profundidad del mecanismo de atención, investigación en ética/seguridad de IA).

    La salida DEBE ser un array JSON de 30 objetos. Cada objeto debe incluir el nivel de dificultad asignado (usando exactamente: 'Principiante', 'Intermedio', 'Avanzado' o 'Experto').
    Toda la respuesta, texto, opciones y explicaciones DEBEN estar en español.`;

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
              text: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: Object.values(Difficulty) }
            },
            required: ["text", "options", "correctAnswer", "explanation", "difficulty"],
          },
        },
      },
    });

    const data = JSON.parse(response.text);
    return data.map((q: any, idx: number) => ({
      ...q,
      id: `q-${idx}-${Date.now()}`
    }));
  } catch (error) {
    console.error("Error fetching AI questions:", error);
    // Fallback simple en español
    return Array(30).fill(null).map((_, i) => ({
      id: `fallback-${i}`,
      text: `Pregunta de Respaldo ${i + 1}: ¿Qué es un concepto básico en IA?`,
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      correctAnswer: 0,
      explanation: "Este es un marcador de posición debido a un error de conexión.",
      difficulty: i < 8 ? Difficulty.BEGINNER : Difficulty.ADVANCED
    }));
  }
};
