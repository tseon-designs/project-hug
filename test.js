import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCgwZeQAkplGXv7Vhycyrh9LyYpNr-yEYU"; 
const genAI = new GoogleGenerativeAI(API_KEY);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash", 
        systemInstruction: 'You are a friendly bot' 
    });
    
    const chat = model.startChat({
      history: [],
      generationConfig: { maxOutputTokens: 250 },
    });

    console.log("Sending MSG...");
    const result = await chat.sendMessage(`User Test says: Hello`);
    const response = await result.response;
    console.log("SUCCESS:", response.text());
  } catch (err) {
    console.error("FAIL:", err.message || err);
  }
}

run();
