import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Screens & Components
import LandingScreen          from './screens/LandingScreen';
import NameSelectionScreen    from './screens/NameSelectionScreen';
import ChatScreen             from './screens/ChatScreen';
import ReflectionsScreen      from './screens/ReflectionsScreen';
import SavedReflectionsScreen from './screens/SavedReflectionsScreen';
import CrisisSupportScreen    from './screens/CrisisSupportScreen';
import ExitScreen             from './screens/ExitScreen';
import SeeYouSoonScreen       from './screens/SeeYouSoonScreen';
import BottomNav              from './components/BottomNav';
import { AnimatePresence }    from 'framer-motion';
import { useLocation }        from 'react-router-dom';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen text-[var(--text-primary)] transition-colors duration-300 relative overflow-x-hidden`}>
      <BrowserRouter>
        <AppContent darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <BottomNav />
      </BrowserRouter>
    </div>
  );
}

function AppContent({ darkMode, toggleDarkMode }) {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"            element={<LandingScreen toggleDarkMode={toggleDarkMode} isDark={darkMode} />} />
        <Route path="/welcome"     element={<NameSelectionScreen />} />
        <Route path="/chat"        element={<ChatScreen toggleDarkMode={toggleDarkMode} isDark={darkMode} />} />
        <Route path="/history"     element={<ReflectionsScreen />} />
        <Route path="/saved"       element={<SavedReflectionsScreen />} />
        <Route path="/crisis"      element={<CrisisSupportScreen />} />
        <Route path="/exit"        element={<ExitScreen />} />
        <Route path="/goodbye"     element={<SeeYouSoonScreen />} />
      </Routes>
    </AnimatePresence>
  );
}


export default App;
