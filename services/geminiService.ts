import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateAIResponse = async (
  prompt: string, 
  contextData: string
): Promise<string> => {
  const client = getClient();
  if (!client) return "API Key configuration error. Please check settings.";

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an intelligent assistant for the "Puhui Farmer CRM" system. 
        Your role is to help staff manage farmer data, analyze acquisition trends, and answer questions based on the provided CRM data context.
        
        Current System Context:
        ${contextData}
        
        Answer concisely and professionally in Chinese (Simplified). Use formatting like bullet points for lists.`,
      }
    });

    return response.text || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while processing your request.";
  }
};