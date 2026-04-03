import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePageTransition from '../hooks/usePageTransition';

export default function NameSelectionScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const { variants, transition } = usePageTransition();

  const handleContinue = () => {
    if (name.trim()) {
      navigate('/chat', { state: { userName: name.trim() } });
    }
  };

  return (
    <motion.div 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center px-8 text-[var(--text-primary)]"
    >
      <div className="max-w-md w-full text-center">
        <span className="material-symbols-outlined text-5xl text-[var(--brand-blue)] mb-8 block">fingerprint</span>
        <h2 className="text-[var(--brand-blue)] text-4xl font-black mb-4">Who are you today?</h2>
        <p className="text-[var(--text-secondary)] text-lg mb-10">
          Choose a name or a pseudonym. You are in a safe harbor; no real names required.
        </p>

        <div className="bg-[var(--bg-card)] border border-[var(--bg-card-border)] p-2 rounded-[24px] shadow-sm mb-8 relative">
          <input
            type="text"
            placeholder="Enter a name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
            className="w-full bg-transparent border-none focus:ring-0 focus:outline-none px-6 py-4 text-xl text-center text-[var(--brand-blue)] placeholder-[var(--brand-blue)]/40"
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleContinue}
          disabled={!name.trim()}
          className="w-full bg-[var(--brand-blue)] text-[var(--message-ai-text)] py-5 rounded-[24px] text-xl font-bold shadow-xl hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue to Safe Space
        </motion.button>
      </div>
    </motion.div>
  );
}
