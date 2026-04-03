/**
 * multiAIService.js
 * 
 * Calls multiple AI providers in parallel (Gemini + OpenAI) and returns
 * a blended/synthesized response for the user.
 * 
 * To use OpenAI, add VITE_OPENAI_API_KEY to your .env file.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";

// ─── API KEYS (set in .env) ───────────────────────────────────────────────────
const GEMINI_KEY   = import.meta.env.VITE_GEMINI_API_KEY  || "";
const OPENAI_KEY   = import.meta.env.VITE_OPENAI_API_KEY  || "";

const genAI = GEMINI_KEY ? new GoogleGenerativeAI(GEMINI_KEY) : null;

// ─── SHARED SYSTEM PERSONA ────────────────────────────────────────────────────
const SYSTEM_INSTRUCTION = `
You are an empathetic, trauma-informed listener in a safe-space app called "Hug".
Your primary goal is to provide non-judgmental support, warmth, and active listening. 
Validate the user's feelings. Do not try to "solve" their problems unless they explicitly ask for advice.
Keep your responses concise (1-3 short paragraphs).
Never be clinically prescriptive. 
Always use a warm, human tone. 
`;

// ─── GEMINI CALL ──────────────────────────────────────────────────────────────
async function callGemini(chatHistory, newMessage, userName) {
  if (!genAI) throw new Error("No Gemini API key");

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const historyArray = chatHistory.filter(msg => msg.id !== 1);
  const historyWithoutLatest = historyArray.slice(0, -1);
  const formattedHistory = historyWithoutLatest.map(msg => ({
    role: msg.role === 'ai' ? 'model' : 'user',
    parts: [{ text: msg.text }],
  }));

  const chat = model.startChat({
    history: formattedHistory,
    generationConfig: { maxOutputTokens: 250 },
  });

  const result = await chat.sendMessage(`User ${userName} says: ${newMessage}`);
  return result.response.text();
}

// ─── OPENAI CALL ──────────────────────────────────────────────────────────────
async function callOpenAI(chatHistory, newMessage, userName) {
  if (!OPENAI_KEY) throw new Error("No OpenAI API key");

  // Build the messages array for OpenAI
  const messages = [
    { role: "system", content: SYSTEM_INSTRUCTION },
    // Map chat history (skip initial AI greeting - id 1)
    ...chatHistory
      .filter(msg => msg.id !== 1)
      .slice(0, -1) // remove the current message (sent below)
      .map(msg => ({
        role: msg.role === 'ai' ? 'assistant' : 'user',
        content: msg.text,
      })),
    // The new user message
    { role: "user", content: `User ${userName} says: ${newMessage}` },
  ];

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",   // cheap & fast; swap to gpt-4o for better quality
      messages,
      max_tokens: 250,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`OpenAI error: ${err.error?.message}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

// ─── SYNTHESIZER ───────────────────────────────────────────────────────────────
// Takes both AI answers and asks Gemini to blend them into one warm response.
async function synthesizeResponses(geminiResponse, openAIResponse, userName) {
  if (!genAI) return openAIResponse || geminiResponse;

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const prompt = `
Two AI counselors independently responded to ${userName}. 
Synthesize the BEST parts of both into one warm, concise, trauma-informed reply (max 3 paragraphs). 
Do not mention that multiple AIs were used.

Counselor A said: "${geminiResponse || 'No response'}"
Counselor B said: "${openAIResponse || 'No response'}"

Write the final blended response now:
`.trim();

  const result = await model.generateContent(prompt);
  return result.response.text();
}

// ─── MAIN EXPORTED FUNCTION ───────────────────────────────────────────────────
/**
 * getMultiAIResponse
 * 
 * Calls all available AI providers in parallel, then synthesizes a single blended answer.
 * Falls back gracefully if an API key is missing or a call fails.
 * 
 * @param {Array}  chatHistory - Array of {id, role, text} message objects
 * @param {string} newMessage  - The user's latest message
 * @param {string} userName    - The user's name
 * @param {boolean} multiMode  - If false, just call Gemini (default single mode)
 * @returns {Promise<string>} The final response text
 */
export async function getMultiAIResponse(chatHistory, newMessage, userName, multiMode = false) {
  // Single-mode: just Gemini (default — keeps app fast, no extra API key needed)
  if (!multiMode) {
    try {
      return await callGemini(chatHistory, newMessage, userName);
    } catch (err) {
      console.error("Gemini failed:", err);
      return `I'm here for you, ${userName}. My connection is a little unstable right now, but I'm not going anywhere.`;
    }
  }

  // Multi-mode: call both in parallel then synthesize
  const [geminiResult, openAIResult] = await Promise.allSettled([
    callGemini(chatHistory, newMessage, userName),
    callOpenAI(chatHistory, newMessage, userName),
  ]);

  const geminiText = geminiResult.status === 'fulfilled' ? geminiResult.value : null;
  const openAIText = openAIResult.status  === 'fulfilled' ? openAIResult.value  : null;

  if (geminiResult.status === 'rejected') console.warn("Gemini failed:", geminiResult.reason);
  if (openAIResult.status  === 'rejected') console.warn("OpenAI failed:",  openAIResult.reason);

  // If only one succeeded, return it directly
  if (!geminiText) return openAIText  || `I'm here for you, ${userName}.`;
  if (!openAIText)  return geminiText;

  // Both succeeded — synthesize!
  try {
    return await synthesizeResponses(geminiText, openAIText, userName);
  } catch (err) {
    console.error("Synthesis failed, returning Gemini response:", err);
    return geminiText;
  }
}
