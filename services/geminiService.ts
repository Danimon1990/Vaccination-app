import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VACCINE_SYSTEM_INSTRUCTION } from "../constants";
import { VaccineDetail, TimelineItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const vaccineSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "The common name and abbreviation of the vaccine" },
    prevents: { type: Type.STRING, description: "Specific diseases the vaccine prevents" },
    ingredients: { type: Type.STRING, description: "Key components and ingredients (adjuvants, preservatives, stabilizers)" },
    schedule: { type: Type.STRING, description: "Recommended ages for administration according to US CDC" },
    sideEffects: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of common side effects from most common to rare"
    },
    exposure: { type: Type.STRING, description: "How babies/children are typically exposed to these diseases" },
    effectiveness: { type: Type.STRING, description: "Statistical effectiveness percentages" },
  },
  required: ["name", "prevents", "ingredients", "schedule", "sideEffects", "exposure", "effectiveness"],
};

const timelineSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      age: { type: Type.STRING, description: "Age (e.g., 'Birth', '2 Months')" },
      vaccines: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of vaccine abbreviations given at this age"
      },
      description: { type: Type.STRING, description: "Brief note about this visit" }
    },
    required: ["age", "vaccines", "description"]
  }
};

export const fetchVaccineDetails = async (vaccineName: string): Promise<VaccineDetail> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide detailed, factual information for the ${vaccineName} vaccine for US children.`,
      config: {
        systemInstruction: VACCINE_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: vaccineSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned");
    return JSON.parse(text) as VaccineDetail;
  } catch (error) {
    console.error("Error fetching vaccine details:", error);
    throw error;
  }
};

export const fetchVaccineSchedule = async (): Promise<TimelineItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a standard US CDC childhood vaccination schedule timeline from Birth to 6 Years.",
      config: {
        systemInstruction: VACCINE_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: timelineSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned");
    return JSON.parse(text) as TimelineItem[];
  } catch (error) {
    console.error("Error fetching timeline:", error);
    throw error;
  }
};

export const fetchGeneralInfo = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a comprehensive, well-structured guide about: ${topic}. Use Markdown formatting with clear headers (#, ##), bullet points, and bold text for emphasis. Keep it factual and easy to read.`,
      config: {
        systemInstruction: VACCINE_SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "Content unavailable.";
  } catch (error) {
    console.error("Error fetching general info:", error);
    return "Unable to load information at this time. Please check your connection or API key.";
  }
};

export const fetchChatResponse = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
    try {
        const chat = ai.chats.create({
            model: "gemini-2.5-flash",
            config: { systemInstruction: VACCINE_SYSTEM_INSTRUCTION },
            history: history
        });
        
        const result = await chat.sendMessage({ message });
        return result.text;
    } catch (error) {
        console.error("Chat error", error);
        return "I'm sorry, I'm having trouble connecting right now.";
    }
}
