import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCgwZeQAkplGXv7Vhycyrh9LyYpNr-yEYU";
const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_INSTRUCTION = `
You are an empathetic, trauma-informed listener...
`;

async function testAI() {
  const chatHistory = [
    { id: 1, role: 'ai', text: "I'm here for you." },
    { id: 100, role: 'user', text: "Hello there" },
    { id: 101, role: 'ai', text: "Hi, I hear you." },
    { id: 102, role: 'user', text: "I am sad today." }
  ];
  
  const newMessage = "I am sad today.";
  const userName = "Friend";

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", systemInstruction: SYSTEM_INSTRUCTION });

  const historyArray = chatHistory.filter(msg => msg.id !== 1);
  const historyWithoutLatest = historyArray.slice(0, -1);
  
  const formattedHistory = historyWithoutLatest.map(msg => ({
    role: msg.role === 'ai' ? 'model' : 'user',
    parts: [{ text: msg.text }]
  }));

  try {
    const chat = model.startChat({
        history: formattedHistory,
        generationConfig: { maxOutputTokens: 250 },
    });

    console.log("Sending message...");
    const result = await chat.sendMessage(`User ${userName} says: ${newMessage}`);
    const response = await result.response;
    console.log("AI Response:", response.text());
  } catch (error) {
    console.error("AI Service Error:", error);
  }
}

testAI();
