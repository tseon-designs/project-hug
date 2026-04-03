import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePageTransition from '../hooks/usePageTransition';

export default function LandingScreen({ toggleDarkMode, isDark }) {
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
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between px-8 py-8 md:px-24">
          <div className="flex items-center gap-3">
            <div className="text-[var(--brand-blue)] flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">filter_vintage</span>
            </div>
            <h2 className="text-[var(--brand-blue)] text-2xl font-bold tracking-tight">Hug</h2>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-12 items-center">
            <nav className="flex items-center gap-10">
              <a className="text-[var(--text-secondary)] text-base font-semibold hover:opacity-80 transition-opacity" href="#how-it-works">How It Works</a>
              <a className="text-[var(--text-secondary)] text-base font-semibold hover:opacity-80 transition-opacity" href="#">Privacy</a>
            </nav>
            <div className="flex items-center gap-4">
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={toggleDarkMode} 
                className="flex items-center justify-center h-12 w-12 rounded-full border-2 border-[var(--border-subtle)] text-[var(--brand-blue)] hover:bg-[var(--bg-accent)] transition-all"
                title="Toggle Dark Mode"
              >
                <span className="material-symbols-outlined text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/welcome')}
                className="bg-[var(--brand-blue)] text-white min-w-[140px] h-12 px-6 rounded-[24px] text-sm font-bold shadow-sm hover:brightness-110 transition-all"
              >
                <span>Start Talking</span>
              </motion.button>
            </div>
          </div>
          <div className="md:hidden text-[var(--brand-blue)] flex items-center gap-4">
            <button onClick={toggleDarkMode}>
              <span className="material-symbols-outlined text-2xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <span className="material-symbols-outlined text-3xl">menu</span>
          </div>
        </header>

        <main className="flex-1">
          <div className="px-8 md:px-24 py-20 md:py-32 flex flex-col items-center text-center">
            <div className="relative mb-16">
              <div className="absolute inset-0 -z-10 flex items-center justify-center scale-125">
                <div className="w-72 h-72 md:w-[450px] md:h-[450px] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-gradient-to-br from-[var(--brand-blue)]/20 to-[var(--bg-card)]/30 blur-3xl opacity-60"></div>
              </div>
              <div className="relative z-10 w-56 h-56 md:w-72 md:h-72 flex items-center justify-center bg-[var(--bg-card)] backdrop-blur-md rounded-[60%_40%_30%_70%/60%_30%_70%_40%] border border-[var(--bg-card-border)] shadow-2xl overflow-hidden">
                <span className="material-symbols-outlined text-7xl text-[var(--brand-blue)] opacity-30 absolute">favorite</span>
              </div>
            </div>
            <h1 className="text-[var(--brand-blue)] text-6xl md:text-8xl font-black leading-tight tracking-tight mb-6">
              Hug
            </h1>
            <p className="text-[var(--text-secondary)] text-xl md:text-3xl font-medium mb-12 max-w-2xl leading-relaxed">
              Speak freely. Be heard. No masks.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg justify-center">
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/welcome')}
                className="bg-[var(--brand-blue)] text-white rounded-[24px] flex-1 min-w-[180px] h-16 px-8 text-lg font-bold shadow-lg hover:brightness-110 transition-all"
              >
                <span>Start Talking</span>
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-[var(--brand-blue)] text-[var(--brand-blue)] rounded-[24px] flex-1 min-w-[180px] h-16 px-8 text-lg font-bold hover:bg-[var(--border-subtle)] transition-all"
              >
                <span>How It Works</span>
              </motion.button>
            </div>
          </div>

          <section className="px-8 md:px-24 py-32" id="how-it-works">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col gap-6 mb-20 text-center">
                <h2 className="text-[var(--brand-blue)] text-4xl md:text-5xl font-black tracking-tight">
                  How It Works
                </h2>
                <p className="text-[var(--text-secondary)] text-xl max-w-xl mx-auto">Three simple steps to anonymous, compassionate emotional support.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="flex flex-col items-center text-center p-10 rounded-[24px] bg-[var(--bg-card)] border border-[var(--bg-card-border)] shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 rounded-full bg-[var(--brand-blue)]/10 flex items-center justify-center text-[var(--brand-blue)] mb-8">
                    <span className="material-symbols-outlined text-4xl">fingerprint</span>
                  </div>
                  <h3 className="text-[var(--brand-blue)] text-2xl font-bold mb-4">Pick a name</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-lg">Stay completely anonymous with a pseudonym of your choice.</p>
                </div>
                <div className="flex flex-col items-center text-center p-10 rounded-[24px] bg-[var(--bg-card)] border border-[var(--bg-card-border)] shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 rounded-full bg-[var(--brand-blue)]/10 flex items-center justify-center text-[var(--brand-blue)] mb-8">
                    <span className="material-symbols-outlined text-4xl">chat_bubble</span>
                  </div>
                  <h3 className="text-[var(--brand-blue)] text-2xl font-bold mb-4">Share thoughts</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-lg">Express your feelings in a safe, non-judgmental space.</p>
                </div>
                <div className="flex flex-col items-center text-center p-10 rounded-[24px] bg-[var(--bg-card)] border border-[var(--bg-card-border)] shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 rounded-full bg-[var(--brand-blue)]/10 flex items-center justify-center text-[var(--brand-blue)] mb-8">
                    <span className="material-symbols-outlined text-4xl">sentiment_satisfied</span>
                  </div>
                  <h3 className="text-[var(--brand-blue)] text-2xl font-bold mb-4">Get compassion</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-lg">Receive warm, AI-powered empathetic responses instantly.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="px-8 md:px-24 py-32 text-center bg-[var(--bg-accent)]/50">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-[var(--brand-blue)] text-5xl font-black mb-8">Ready to be heard?</h2>
              <p className="text-[var(--text-secondary)] text-xl mb-12 leading-relaxed">Your journey to mental well-being starts here. We're always here to listen, day or night.</p>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/welcome')}
                className="bg-[var(--brand-blue)] text-white rounded-[24px] inline-flex items-center justify-center min-w-[240px] h-16 px-12 text-xl font-bold shadow-xl hover:brightness-110 transition-all"
              >
                <span>Start Talking Now</span>
              </motion.button>
            </div>
          </section>
        </main>

        <footer className="flex flex-col gap-10 px-8 md:px-24 py-16 text-center">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            <a className="text-[var(--text-secondary)] text-sm font-semibold hover:text-[var(--brand-blue)] transition-colors" href="#">Privacy Policy</a>
            <a className="text-[var(--text-secondary)] text-sm font-semibold hover:text-[var(--brand-blue)] transition-colors" href="#">Terms of Service</a>
            <a className="text-[var(--text-secondary)] text-sm font-semibold hover:text-[var(--brand-blue)] transition-colors" href="#">Contact Us</a>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-[var(--text-secondary)]/60 text-sm font-medium">© 2026 Hug. Anonymous & Encrypted.</p>
            <div className="flex items-center justify-center gap-2 text-[var(--text-secondary)]/40">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-black">Secure Environment</span>
            </div>
          </div>
        </footer>
      </div>
    </motion.div>
  );
}
