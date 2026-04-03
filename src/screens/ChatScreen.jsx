import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getMultiAIResponse } from '../services/multiAIService';
import { saveSession } from '../db/db';

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'ai',
    text: "I'm here for you. Whether you're feeling overwhelmed or just need to share, this is a safe space. How are you feeling right now?",
  },
];

export default function ChatScreen({ toggleDarkMode, isDark }) {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = location.state?.userName || localStorage.getItem('hugUserName') || 'Friend';
  
  // Persist username in case of naked reload
  useEffect(() => {
    if (userName) localStorage.setItem('hugUserName', userName);
  }, [userName]);

  // Load chat history from localStorage or use initial
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('hugChatHistory');
    if (saved) return JSON.parse(saved);
    return INITIAL_MESSAGES;
  });

  const [inputValue, setInputValue] = useState('');
  const [multiMode, setMultiMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [saveSnap, setSaveSnap] = useState(false); // feedback state for save button
  const [crisisMode, setCrisisMode] = useState(false); // soft pulse warning state
  const scrollRef = useRef(null);

  // Save a snapshot of the current session to Dexie without clearing it
  const handleSaveSnapshot = async () => {
    if (messages.length <= 1) return;
    await saveSession(messages, userName);
    setSaveSnap(true);
    setTimeout(() => setSaveSnap(false), 2000);
  };

  // Auto-save messages to localStorage on every change
  useEffect(() => {
    localStorage.setItem('hugChatHistory', JSON.stringify(messages));
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async () => {
    const text = inputValue.trim();
    if (!text || isTyping) return;

    // 1. Add User Message
    const userMsg = { id: Date.now(), role: 'user', text };
    const currentMessages = [...messages, userMsg];
    setMessages(currentMessages);
    setInputValue('');
    setIsTyping(true);

    // 2. Safety Check 
    const lower = text.toLowerCase();
    if (lower.includes('suicide') || lower.includes('self harm') || lower.includes('kill myself')) {
      setIsTyping(false);
      setCrisisMode(true);
      setTimeout(() => navigate('/crisis'), 2000);
      return;
    }

    // 3. Get AI Response
    try {
      const responseText = await getMultiAIResponse(currentMessages, text, userName, multiMode);
      setMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: responseText }]);
    } catch (error) {
       console.error(error);
       setMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: "I'm sorry, I'm having trouble processing right now. Let's take a deep breath together." }]);
    } finally {
      setIsTyping(false);
      // Ensure we lock scroll to bottom when AI finishes
      setTimeout(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }, 50);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className="min-h-[100dvh] flex flex-col bg-[var(--bg-main)]"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
        <div className="flex items-center gap-3 text-[var(--brand-blue)]">
          <span className="material-symbols-outlined text-2xl">filter_vintage</span>
          <h2 className="font-bold">Hug</h2>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Multi-AI Toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMultiMode(m => !m)}
            title={multiMode ? 'Multi-AI mode ON (Gemini + OpenAI blended)' : 'Single AI mode (Gemini only)'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              multiMode
                ? 'bg-purple-500 border-purple-400 text-white shadow-md shadow-purple-500/30'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-purple-400 hover:text-purple-400'
            }`}
          >
            <span className="material-symbols-outlined text-sm">{multiMode ? 'hub' : 'psychology'}</span>
            {multiMode ? 'Multi-AI' : 'Single AI'}
          </motion.button>
          
          {/* Save Snapshot */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSaveSnapshot}
            disabled={messages.length <= 1}
            title="Save this session to your journal"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              saveSnap
                ? 'bg-green-500 border-green-400 text-white'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-green-400 hover:text-green-500 disabled:opacity-30'
            }`}
          >
            <span className="material-symbols-outlined text-sm">{saveSnap ? 'check_circle' : 'bookmark_add'}</span>
            {saveSnap ? 'Saved ✓' : 'Save'}
          </motion.button>

          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/saved')}
            className="hidden sm:flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--brand-blue)] font-medium text-sm transition-colors"
          >
            <span className="material-symbols-outlined text-xl">history</span> Saved
          </motion.button>
          
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/crisis')}
            className={`flex items-center justify-center h-10 w-10 rounded-full border transition-all ${
              crisisMode ? 'ring-2 ring-red-500 animate-pulse border-red-500 text-red-500 bg-red-500/10' : 'border-red-500/20 text-red-500 hover:bg-red-500/10'
            }`}
            title="Urgent Help"
          >
            <span className="material-symbols-outlined text-xl">warning</span>
          </motion.button>

          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={toggleDarkMode} 
            className="flex items-center justify-center h-10 w-10 rounded-full border border-[var(--border-subtle)] text-[var(--brand-blue)] hover:bg-[var(--bg-accent)] transition-all"
          >
            <span className="material-symbols-outlined text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/exit')}
            className="bg-[var(--brand-blue)] text-white flex items-center gap-2 px-6 py-2 rounded-[24px] text-sm font-bold shadow-md hover:brightness-110 transition-all"
          >
            <span className="material-symbols-outlined text-lg">lock</span> SAFE EXIT
          </motion.button>
        </div>
      </header>

      {/* Messages */}
      <main ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden w-full scroll-smooth">
        <div className="px-4 py-8 flex flex-col gap-6 max-w-4xl mx-auto w-full">
          {messages.map((msg) =>
            msg.role === 'ai' ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className="flex flex-col gap-2 max-w-[85%] self-start">
                <div className="bg-[var(--message-ai-bg)] text-[var(--message-ai-text)] p-5 rounded-[24px] rounded-bl-[4px] shadow-sm border border-[var(--border-subtle)]">
                  <p className="text-[17px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className="flex flex-col gap-2 max-w-[85%] self-end">
                <div className="bg-[var(--message-user-bg)] text-[var(--text-primary)] p-5 rounded-[24px] rounded-br-[4px] shadow-sm border border-[var(--border-subtle)]">
                  <p className="text-[17px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </motion.div>
            )
          )}
          
          {isTyping && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-2 max-w-[85%] self-start">
              <div className="bg-[var(--message-ai-bg)] text-[var(--message-ai-text)] px-5 py-4 rounded-[24px] rounded-bl-[4px] opacity-80 flex flex-col gap-1.5 shadow-sm border border-[var(--border-subtle)]">
                 <span className="text-xs font-medium italic opacity-75">Hug is reflecting...</span>
                 <div className="flex gap-1.5 items-center h-2 mt-1">
                   <motion.div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} />
                   <motion.div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }} />
                   <motion.div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.6 }} />
                 </div>
              </div>
             </motion.div>
          )}
        </div>
      </main>

      {/* Input Footer */}
      <footer className="p-4 sm:p-6 bg-[var(--bg-main)] border-t border-[var(--border-subtle)] pb-[calc(max(env(safe-area-inset-bottom),16px)+64px)] sm:pb-6">
        <div className="max-w-4xl mx-auto bg-[var(--bg-accent)] rounded-full flex items-center px-4 sm:px-6 py-2 border border-[var(--border-subtle)] shadow-inner">
          <input
            type="text"
            placeholder="Type your thoughts..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping || crisisMode}
            className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none py-3 sm:py-4 text-base sm:text-lg text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 disabled:opacity-50"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            disabled={isTyping || crisisMode}
            className="bg-[var(--brand-blue)] text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md hover:brightness-110 transition-all ml-2 disabled:opacity-50"
          >
            <span className="material-symbols-outlined">arrow_upward</span>
          </motion.button>
        </div>
      </footer>
    </motion.div>
  );
}
