import Dexie from 'dexie';

export const db = new Dexie('HugDB');

db.version(1).stores({
  sessions: '++id, date, userName, transcript, mood', // Primary key and indexed props
  settings: 'id, theme, onboardingStatus'           // id='local' for singleton
});

// ─── MOOD DETECTION ─────────────────────────────────────────────────────────
// Scans user messages for keyword signals and returns a mood label.
export function detectMood(messages) {
  const userText = messages
    .filter(m => m.role === 'user')
    .map(m => m.text.toLowerCase())
    .join(' ');

  if (/\b(suicid|self.harm|kill myself|hopeless|can't go on|end it)\b/.test(userText)) {
    return 'Crisis';
  }
  if (/\b(happy|grateful|better|good|great|hopeful|excited|joyful|thank)\b/.test(userText)) {
    return 'Happy';
  }
  if (/\b(anxious|anxiety|worry|scared|afraid|stressed|panic|overwhelm)\b/.test(userText)) {
    return 'Anxious';
  }
  if (/\b(sad|cry|depressed|lonely|alone|miss|grief|lost|empty|numb)\b/.test(userText)) {
    return 'Sad';
  }
  if (/\b(angry|anger|mad|furious|frustrated|rage|hate)\b/.test(userText)) {
    return 'Angry';
  }
  return 'Neutral';
}

// ─── SAVE SESSION HELPER ─────────────────────────────────────────────────────
// Call this from any screen to persist the current chat to Dexie.
export async function saveSession(messages, userName) {
  if (!messages || messages.length <= 1) return null; // nothing to save
  const mood = detectMood(messages);
  const id = await db.sessions.add({
    date: new Date().toISOString(),
    userName: userName || 'Friend',
    transcript: messages,
    mood,
  });
  return id;
}
