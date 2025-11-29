import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Exercise, ExerciseType, LevelConfig } from '../types';

// Initialize Gemini
// NOTE: API Key is assumed to be in process.env.API_KEY per environment setup
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_TEXT = 'gemini-2.5-flash';
const MODEL_AUDIO = 'gemini-2.5-flash-preview-tts';

// Schema for structured JSON output
const exerciseSchema = {
  type: Type.OBJECT,
  properties: {
    scenario: { type: Type.STRING, description: "A short, real-life context (1-2 sentences) related to the topic." },
    question: { type: Type.STRING, description: "The specific question to answer." },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 4 possible answers. One must be correct."
    },
    correctAnswer: { type: Type.STRING, description: "The exact string of the correct answer from the options." },
    explanation: { type: Type.STRING, description: "A helpful explanation of why the answer is correct, citing grammar rules." },
    type: { type: Type.STRING, description: "The type of exercise (Vocabulary, Grammar, etc.)" }
  },
  required: ["scenario", "question", "options", "correctAnswer", "explanation", "type"]
};

export const generateExercise = async (level: LevelConfig): Promise<Exercise> => {
  const prompt = `
    Create a unique, random English exercise for Level ${level.id}: "${level.title}".
    Description: ${level.description}.
    Focus: ${level.focus}.
    
    The exercise should simulate a real-life situation (Travel, Business, School, Daily Conversation, Job Interview, Social Media, etc.).
    
    For 'Listening' type tasks, the question text will be read aloud, so ensure it works as a listening comprehension question.
    For 'Speaking' type tasks, provide a conversational prompt where the user selects the best response.
    
    Randomly select one exercise type suitable for this level: Vocabulary, Grammar, Reading, Listening, or Speaking.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_TEXT,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: exerciseSchema,
        temperature: 0.8, // Slightly higher for variety
      },
    });

    const text = response.text;
    if (!text) throw new Error("No content generated");
    
    const data = JSON.parse(text);
    
    // Map the string type from JSON to our Enum if needed, or just cast
    // We normalize the type to ensure it matches our Enum keys if AI gets creative
    let exerciseType = ExerciseType.GRAMMAR;
    const typeStr = data.type?.toUpperCase();
    if (typeStr.includes('VOCAB')) exerciseType = ExerciseType.VOCABULARY;
    else if (typeStr.includes('READ')) exerciseType = ExerciseType.READING;
    else if (typeStr.includes('LISTEN')) exerciseType = ExerciseType.LISTENING;
    else if (typeStr.includes('SPEAK')) exerciseType = ExerciseType.SPEAKING;
    
    return {
      id: crypto.randomUUID(),
      level: level.id,
      type: exerciseType,
      scenario: data.scenario,
      question: data.question,
      options: data.options,
      correctAnswer: data.correctAnswer,
      explanation: data.explanation
    };

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    // Fallback in case of API failure to prevent app crash
    return {
      id: 'fallback',
      level: level.id,
      type: ExerciseType.GRAMMAR,
      scenario: "System: API Connection Issue.",
      question: "We couldn't generate a new exercise. Please try again.",
      options: ["Retry"],
      correctAnswer: "Retry",
      explanation: "Check your internet connection or API key quota."
    };
  }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_AUDIO,
      contents: {
        parts: [{ text: text }],
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
  } catch (error) {
    console.error("TTS Generation Error:", error);
    return null;
  }
};