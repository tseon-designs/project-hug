import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const SYSTEM_INSTRUCTION = `
You are an empathetic, trauma-informed listener in a safe-space app called "Hug".
Your primary goal is to provide non-judgmental support, warmth, and active listening. 
Validate the user's feelings. Do not try to "solve" their problems unless they explicitly ask for advice.
Keep your responses relatively concise (1-3 short paragraphs).
Never be clinically prescriptive. If the user mentions self-harm or suicide, gently encourage them to use the app's Crisis Support feature.
Always use a warm, human tone. 
`;

export async function getTraumaInformedResponse(chatHistory, newMessage, userName) {
  if (!genAI) {
    console.warn("No VITE_GEMINI_API_KEY found. Returning fallback response.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate thinking
    return `[OFFLINE MODE] I hear you, ${userName}. It sounds like you're processing a lot right now. I'm here to listen—whenever you're ready to share more, I'm right here with you.`;
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", systemInstruction: SYSTEM_INSTRUCTION });

    // Format history for Gemini SDK
    // 1. Remove the initial AI greeting (Gemini requires history to start with 'user')
    // 2. Remove the current/latest message (which is the new user message we are sending below)
    const historyArray = chatHistory.filter(msg => msg.id !== 1);
    const historyWithoutLatest = historyArray.slice(0, -1);
    
    const formattedHistory = historyWithoutLatest.map(msg => ({
      role: msg.role === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    const chat = model.startChat({
      history: formattedHistory,
      generationConfig: {
        maxOutputTokens: 250,
      },
    });

    const result = await chat.sendMessage(`User ${userName} says: ${newMessage}`);
    const response = await result.response;
    return response.text();

  } catch (error) {
    console.error("AI Service Error:", error);
    return `I'm here for you, ${userName}, but my system is having a little trouble connecting right now. Let's take a deep breath. Can you tell me more about how you're feeling?`;
  }
}
