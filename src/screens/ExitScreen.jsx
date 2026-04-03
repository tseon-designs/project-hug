import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { saveSession } from '../db/db';
import usePageTransition from '../hooks/usePageTransition';

export default function ExitScreen() {
  const navigate = useNavigate();
  const { variants, transition } = usePageTransition();

  const handleDownload = () => {
    const saved = localStorage.getItem('hugChatHistory');
    if (!saved) return;
    
    const messages = JSON.parse(saved);
    const textBlob = messages
        .filter(m => m.id !== 1) // filter out initial
        .map(m => `[${m.role.toUpperCase()}]: ${m.text}`)
        .join('\n\n');

    const blob = new Blob([textBlob], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hug-session-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExitAndClear = async () => {
    const saved = localStorage.getItem('hugChatHistory');
    const userName = localStorage.getItem('hugUserName') || 'Friend';
    
    if (saved) {
        const messages = JSON.parse(saved);
        if (messages.length > 1) {
            await saveSession(messages, userName);
        }
    }

    // Wipe local cache
    localStorage.removeItem('hugChatHistory');
    
    navigate('/goodbye');
  };

  return (
    <motion.div 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[var(--bg-accent)]/90 backdrop-blur-sm text-[var(--text-primary)]"
    >
      <motion.div 
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col max-w-[440px] w-full bg-[var(--bg-main)] rounded-[24px] shadow-2xl overflow-hidden border border-[var(--bg-card-border)]"
      >
        <div className="w-full pt-12 flex items-center justify-center">
          <div className="w-16 h-16 bg-[var(--border-subtle)] rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-[var(--brand-blue)] text-4xl">logout</span>
          </div>
        </div>

        <div className="flex w-full grow flex-col items-center justify-center gap-8 p-10 pt-6 text-center">
          <div className="space-y-3">
            <h2 className="text-[var(--brand-blue)] text-2xl font-bold leading-tight tracking-tight">
                Leaving for now?
            </h2>
            <p className="text-[var(--text-secondary)] text-base font-medium leading-relaxed">
                Your session will be cleared for your privacy. You can always come back when you're ready.
            </p>
          </div>

          <div className="flex flex-col w-full gap-6">
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload} 
              className="flex items-center justify-center gap-2 text-[var(--brand-blue)] hover:brightness-150 transition-colors text-sm font-semibold group cursor-pointer"
            >
                <span className="material-symbols-outlined text-xl">download</span>
                <span className="underline underline-offset-4 decoration-[var(--border-subtle)] group-hover:decoration-[var(--brand-blue)]">Download session transcript</span>
            </motion.button>

            <div className="flex flex-col gap-3">
              <motion.button 
                whileTap={{ scale: 0.98 }}
                onClick={handleExitAndClear}
                className="flex items-center justify-center rounded-2xl h-14 px-8 bg-[var(--brand-blue)] text-[var(--message-ai-text)] text-base font-semibold transition-all hover:brightness-110 shadow-lg cursor-pointer"
              >
                  Exit & Clear
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/chat')}
                className="flex items-center justify-center rounded-2xl h-14 px-8 bg-transparent border-2 border-[var(--brand-blue)] text-[var(--brand-blue)] text-base font-semibold transition-all hover:bg-[var(--border-subtle)] cursor-pointer"
              >
                  Stay here
              </motion.button>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 text-[var(--brand-blue)]/60 justify-center">
            <span className="material-symbols-outlined text-base">lock</span>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Privacy Protected Session</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
