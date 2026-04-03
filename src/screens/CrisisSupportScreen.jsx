import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePageTransition from '../hooks/usePageTransition';

export default function CrisisSupportScreen() {
  const navigate = useNavigate();
  const { variants, transition } = usePageTransition();

  return (
    <motion.div 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="relative flex min-h-screen w-full flex-col bg-[var(--bg-main)] text-[var(--text-primary)]"
    >
      <header className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/80 backdrop-blur-xl px-8 py-5 sticky top-0 z-50">
        <div className="flex items-center gap-3 text-red-500">
          <span className="material-symbols-outlined text-3xl font-bold">warning</span>
          <h2 className="text-xl font-black tracking-tight uppercase">Urgent Support</h2>
        </div>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/chat')}
          className="flex items-center justify-center rounded-full h-10 px-5 border-2 border-[var(--border-subtle)] text-[var(--text-secondary)] font-bold text-sm tracking-wide hover:bg-[var(--border-subtle)] hover:text-[var(--text-primary)] transition-all"
        >
          Return to Chat
        </motion.button>
      </header>

      <main className="flex flex-1 justify-center py-10 px-6 md:px-12">
        <div className="flex flex-col max-w-[800px] w-full gap-8">
          
          <div className="bg-red-500/10 border-2 border-red-500/20 rounded-[24px] p-8 md:p-12 text-center">
            <h1 className="text-red-500 text-3xl md:text-5xl font-black leading-tight tracking-tight mb-4">You are not alone.</h1>
            <p className="text-[var(--text-secondary)] text-lg md:text-xl font-medium leading-relaxed max-w-xl mx-auto mb-8">
              We detected that you might be in distress. If you are experiencing a crisis, please reach out to professionals who can help right now.
            </p>
            <motion.a 
              whileTap={{ scale: 0.95 }}
              href="tel:988"
              className="inline-flex items-center justify-center rounded-full h-16 px-10 bg-red-500 text-white font-black text-lg hover:bg-red-600 transition-all shadow-xl"
            >
              <span className="material-symbols-outlined mr-3 text-2xl">call</span>
              Talk to a Human Listener Now (988)
            </motion.a>
            <p className="text-[var(--text-secondary)] text-sm mt-4">Free, confidential, 24/7 support.</p>
          </div>

          <div className="bg-[var(--bg-card)] border border-[var(--bg-card-border)] rounded-[24px] p-6 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-3 text-[var(--brand-blue)] px-2">
              <span className="material-symbols-outlined text-2xl">location_on</span>
              <h2 className="text-xl font-bold">Find Local Support</h2>
            </div>
            
            {/* Interactive Map Block */}
            <div className="w-full h-[300px] md:h-[400px] bg-[var(--bg-accent)] rounded-2xl overflow-hidden relative border border-[var(--border-subtle)]">
              <iframe
                title="Mental Health Centers Near Me"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=mental+health+near+me&output=embed"
              ></iframe>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[var(--text-secondary)] pt-4">
            <span className="material-symbols-outlined text-sm">privacy_tip</span>
            <p className="text-xs font-medium uppercase tracking-widest">Your location is not saved by Hug.</p>
          </div>
        </div>
      </main>
    </motion.div>
  );
}
