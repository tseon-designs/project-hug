import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiveQuery } from 'dexie-react-hooks';
import usePageTransition from '../hooks/usePageTransition';
import { db } from '../db/db';

const MOOD_META = {
  Crisis:  { icon: '🌧️', color: 'text-red-400',    label: 'Crisis'  },
  Happy:   { icon: '☀️', color: 'text-yellow-400', label: 'Happy'   },
  Sad:     { icon: '🌊', color: 'text-blue-400',   label: 'Sad'     },
  Anxious: { icon: '⚡', color: 'text-orange-400', label: 'Anxious' },
  Angry:   { icon: '🔥', color: 'text-rose-500',   label: 'Angry'   },
  Neutral: { icon: '🌙', color: 'text-indigo-400', label: 'Neutral' },
};

const getMoodMeta = (mood) => MOOD_META[mood] || MOOD_META.Neutral;

export default function SavedReflectionsScreen() {
  const navigate = useNavigate();
  const [filterMood, setFilterMood]       = useState('All');
  const [selectedSession, setSelectedSession] = useState(null);
  const { variants, transition } = usePageTransition();

  // Fetch from Dexie, sorting latest first
  const allSessions = useLiveQuery(() => db.sessions.reverse().toArray()) || [];
  const sessions = filterMood === 'All'
    ? allSessions
    : allSessions.filter(s => s.mood === filterMood);

  const moodCounts = ['Crisis','Happy','Sad','Anxious','Angry','Neutral'].reduce((acc, m) => {
    acc[m] = allSessions.filter(s => s.mood === m).length;
    return acc;
  }, {});

  return (
    <motion.div 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="relative flex min-h-screen w-full flex-col bg-[var(--bg-main)] text-[var(--text-primary)] pb-24 sm:pb-0"
    >
      <header className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/80 backdrop-blur-xl px-8 md:px-12 py-6 sticky top-0 z-50">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3 text-[var(--brand-blue)]">
            <div className="flex h-9 w-9 items-center justify-center">
              <span className="material-symbols-outlined text-3xl font-bold">favorite</span>
            </div>
            <h2 className="text-2xl font-black tracking-tight cursor-pointer" onClick={() => navigate('/')}>Hug</h2>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <a className="text-[var(--brand-blue)] text-sm font-bold border-b-2 border-[var(--brand-blue)] pb-1" href="#reflections">Reflections</a>
            <button onClick={() => navigate('/welcome')} className="text-[var(--text-secondary)] text-sm font-semibold hover:text-[var(--brand-blue)] transition-colors">New Session</button>
            <a className="text-[var(--text-secondary)] text-sm font-semibold hover:text-[var(--brand-blue)] transition-colors" href="#">Well-being</a>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/chat')} 
            className="flex items-center justify-center rounded-full h-11 w-11 bg-[var(--border-subtle)] text-[var(--brand-blue)] hover:brightness-95 transition-colors"
          >
            <span className="material-symbols-outlined">chat_bubble</span>
          </motion.button>
          <div className="bg-[var(--brand-blue)] text-[var(--message-ai-text)] aspect-square rounded-full h-11 w-11 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined">person</span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 justify-center py-16 px-6 md:px-12 lg:px-40">
        <div className="flex flex-col max-w-[1000px] w-full gap-12">
          <div className="flex flex-wrap justify-between items-end gap-8 px-4">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2.5 text-[var(--brand-blue)]/80">
                <span className="material-symbols-outlined text-sm">enhanced_encryption</span>
                <span className="text-[10px] font-black uppercase tracking-[0.25em]">End-to-End Encrypted Journal</span>
              </div>
              <h1 className="text-[var(--brand-blue)] text-4xl md:text-6xl font-black leading-tight tracking-tight">Saved Reflections</h1>
              <p className="text-[var(--text-secondary)] text-xl max-w-xl leading-relaxed">Welcome back to your safe space. Revisit your past sessions to observe your emotional growth.</p>
            </div>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/welcome')}
              className="flex items-center justify-center rounded-full h-16 px-10 bg-[var(--brand-blue)] text-[var(--message-ai-text)] font-black text-lg hover:brightness-110 transition-all shadow-xl"
            >
              <span className="material-symbols-outlined mr-2">add</span>
              Start Session
            </motion.button>
          </div>

          {/* Mood filter tabs */}
          <div className="px-4">
            <div className="flex flex-wrap border-b border-[var(--border-subtle)] gap-2">
              {[{ key: 'All', icon: '🌀' }, ...Object.entries(MOOD_META).map(([k, v]) => ({ key: k, icon: v.icon }))]
                .filter(tab => tab.key === 'All' || moodCounts[tab.key] > 0)
                .map(tab => (
                  <motion.button
                    key={tab.key}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilterMood(tab.key)}
                    className={`flex items-center gap-1.5 pb-3 px-3 text-sm font-bold border-b-4 transition-all ${
                      filterMood === tab.key
                        ? 'border-[var(--brand-blue)] text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="uppercase tracking-widest text-[10px]">{tab.key}</span>
                    {tab.key === 'All' && (
                      <span className="bg-[var(--brand-blue)] text-[var(--message-ai-text)] text-[11px] px-2 py-0.5 rounded-full font-black ml-1">{allSessions.length}</span>
                    )}
                  </motion.button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 p-4">
            {sessions.length === 0 ? (
                <div className="text-center py-20 bg-[var(--bg-card)] rounded-[24px] border border-[var(--bg-card-border)]">
                    <span className="material-symbols-outlined text-6xl text-[var(--text-secondary)]/30 mb-4">history</span>
                    <h3 className="text-xl text-[var(--brand-blue)] font-bold mb-2">No Sessions Yet</h3>
                    <p className="text-[var(--text-secondary)]">Your completed sessions will be securely saved here.</p>
                </div>
            ) : (
                sessions.map((session) => {
                  const meta = getMoodMeta(session.mood);
                  return (
                    <div key={session.id} className="flex flex-col md:flex-row items-stretch overflow-hidden bg-[var(--bg-card)] rounded-[24px] shadow-sm border border-[var(--bg-card-border)] hover:shadow-md transition-all group">
                        <div className="w-full md:w-48 h-40 md:h-auto bg-[var(--bg-accent)] flex flex-col items-center justify-center gap-2 relative">
                            <span className="text-6xl">{meta.icon}</span>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${meta.color}`}>{meta.label}</span>
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-7">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="text-[var(--text-secondary)] text-[11px] font-black uppercase tracking-[0.2em] mb-1">
                                        {new Date(session.date).toLocaleString([], { dateStyle: 'long', timeStyle: 'short' })}
                                    </p>
                                    <h3 className="text-[var(--brand-blue)] text-2xl font-black leading-tight">Session with {session.userName}</h3>
                                </div>
                                <motion.button 
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => db.sessions.delete(session.id)}
                                  className="p-2 rounded-full bg-[var(--bg-accent)] text-[var(--brand-blue)] hover:bg-red-500 hover:text-white transition-all outline-none"
                                  title="Delete Session"
                                >
                                    <span className="material-symbols-outlined text-lg">delete</span>
                                </motion.button>
                            </div>
                            
                            <p className="text-[var(--text-secondary)] text-base leading-relaxed line-clamp-2 mb-6 italic">
                            "{session.transcript.find(m => m.role === 'user')?.text || 'No user input recorded.'}"
                            </p>
                            
                            <div className="flex items-center justify-between mt-auto">
                                <span className="px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] text-[11px] font-bold uppercase tracking-widest">{session.transcript.length} Messages</span>
                                <motion.button
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => setSelectedSession(session)}
                                  className="flex items-center gap-2 text-[var(--brand-blue)] font-black text-xs uppercase tracking-[0.2em] hover:opacity-70 transition-opacity outline-none"
                                >
                                  Read Transcript <span className="material-symbols-outlined text-lg">description</span>
                                </motion.button>
                            </div>
                        </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>
      </main>

      <footer className="py-12 mt-auto text-center border-t border-[var(--border-subtle)] bg-[var(--bg-accent)]/30">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 text-[var(--brand-blue)] bg-[var(--border-subtle)] px-6 py-2 rounded-full">
            <span className="material-symbols-outlined text-sm">verified_user</span>
            <p className="text-[11px] font-black uppercase tracking-[0.2em]">Encrypted Data Sovereignty</p>
          </div>
          <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-[0.4em] font-medium opacity-60">© 2026 Hug. Your mind is a private garden.</p>
        </div>
      </footer>

      {/* ─── Transcript Viewer Modal ─── */}
      <AnimatePresence>
        {selectedSession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedSession(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0,  opacity: 1 }}
              exit={{ y: 60,  opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className="flex flex-col w-full max-w-2xl max-h-[85vh] bg-[var(--bg-main)] rounded-[28px] shadow-2xl border border-[var(--bg-card-border)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-8 py-5 border-b border-[var(--border-subtle)] flex-shrink-0">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--text-secondary)] mb-0.5">
                    {new Date(selectedSession.date).toLocaleString([], { dateStyle: 'long', timeStyle: 'short' })}
                  </p>
                  <h3 className="text-[var(--brand-blue)] text-xl font-black">
                    {getMoodMeta(selectedSession.mood).icon} Session with {selectedSession.userName}
                  </h3>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedSession(null)}
                  className="p-2 rounded-full hover:bg-[var(--bg-accent)] text-[var(--text-secondary)] transition-colors outline-none"
                >
                  <span className="material-symbols-outlined">close</span>
                </motion.button>
              </div>

              {/* Transcript messages */}
              <div className="flex flex-col gap-4 overflow-y-auto p-6 sm:p-8">
                {selectedSession.transcript.map((msg) =>
                  msg.role === 'ai' ? (
                    <div key={msg.id} className="flex flex-col max-w-[85%] self-start">
                      <div className="bg-[var(--message-ai-bg)] text-[var(--message-ai-text)] p-4 rounded-[20px] rounded-bl-[4px] text-sm leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex flex-col max-w-[85%] self-end">
                      <div className="bg-[var(--message-user-bg)] text-[var(--text-primary)] p-4 rounded-[20px] rounded-br-[4px] border border-[var(--border-subtle)] text-sm leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
