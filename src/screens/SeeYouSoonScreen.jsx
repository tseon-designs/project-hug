import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePageTransition from '../hooks/usePageTransition';

export default function SeeYouSoonScreen() {
  const navigate = useNavigate();
  const { variants, transition } = usePageTransition();

  return (
    <motion.div 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="relative flex h-screen w-full flex-col overflow-hidden bg-[var(--bg-main)] text-[var(--brand-blue)]"
    >
      <header className="flex items-center justify-between px-8 py-6 md:px-20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-blue)] text-[var(--message-ai-text)]">
            <span className="material-symbols-outlined text-2xl">favorite</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight">Hug</h2>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="relative mb-12 flex h-48 w-48 items-center justify-center">
          <div className="absolute inset-0 rounded-full scale-150" 
               style={{ background: 'radial-gradient(circle at center, var(--border-subtle) 0%, transparent 70%)' }}>
          </div>
          <div className="relative h-32 w-32 rounded-full bg-[var(--bg-card)] flex items-center justify-center backdrop-blur-sm shadow-sm border border-[var(--bg-card-border)]">
            <div className="h-16 w-16 rounded-full bg-[var(--bg-accent)] flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-[var(--brand-blue)] opacity-50">spa</span>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Take care of yourself.
        </h1>
        <p className="text-[var(--text-secondary)] text-lg md:text-xl font-medium max-w-md leading-relaxed mb-10">
          We’re always here whenever you need to talk again.
        </p>

        <div className="flex w-full max-w-xs flex-col gap-4">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-[var(--brand-blue)] text-[var(--message-ai-text)] text-lg font-bold tracking-wide hover:brightness-110 transition-all shadow-lg"
          >
            Return to Home
          </motion.button>
        </div>
      </main>

      <footer className="pb-10 pt-4 text-center">
        <p className="text-[var(--text-secondary)] text-sm font-medium tracking-wide">
          Your session has been securely cleared.
        </p>
      </footer>
    </motion.div>
  );
}
