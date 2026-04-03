import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const TABS = [
  { label: 'Home', icon: 'home', path: '/' },
  { label: 'Chat', icon: 'chat_bubble', path: '/chat' },
  { label: 'Saved', icon: 'history', path: '/saved' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  if (['/exit', '/crisis', '/goodbye'].includes(location.pathname)) return null;

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-[var(--bg-main)]/80 backdrop-blur-xl border-t border-[var(--border-subtle)] px-6 py-3 flex items-center justify-around z-40 pb-[max(env(safe-area-inset-bottom),12px)]">
      {TABS.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <motion.button
            key={tab.path}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(tab.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-[var(--brand-blue)]' : 'text-[var(--text-secondary)] opacity-60'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-1' : ''}`}>
              {tab.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
}
