import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, User, Code2, FolderKanban, Briefcase, Mail } from 'lucide-react';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import HomeScreen from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import './styles/global.css';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Exp', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const VALID_IDS = navItems.map((n) => n.id);

function App() {
  const [activeSection, setActiveSectionState] = useState('home');
  const [loading, setLoading] = useState(true);
  const contentRef = useRef(null);
  const isPopRef = useRef(false);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Init history state on first load
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    const initial = VALID_IDS.includes(hash) ? hash : 'home';

    // Ensure current entry has a state so back button works predictably
    window.history.replaceState({ section: initial }, '', `#${initial}`);
    setActiveSectionState(initial);

    const onPopState = (e) => {
      isPopRef.current = true;
      const target =
        (e.state && e.state.section) ||
        window.location.hash.replace('#', '') ||
        'home';
      setActiveSectionState(VALID_IDS.includes(target) ? target : 'home');
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Reset scroll to top when section changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  // Navigation helper that pushes history
  const setActiveSection = (id) => {
    if (!VALID_IDS.includes(id)) return;
    if (id === activeSection) return;

    isPopRef.current = false;
    window.history.pushState({ section: id }, '', `#${id}`);
    setActiveSectionState(id);
  };

  const sections = {
    home: <HomeScreen setActiveSection={setActiveSection} />,
    about: <About />,
    skills: <Skills />,
    projects: <Projects />,
    experience: <Experience />,
    contact: <Contact />,
  };

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-logo">AT</div>
        <div className="loader-bar"><span /></div>
        <p>Loading Portfolio...</p>
      </div>
    );
  }

  return (
    <div className="desktop-app">
      <div className="app-window">
        <TitleBar />
        <div className="app-body">
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />

          <main className="content-area" ref={contentRef}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="section-wrapper"
              >
                {sections[activeSection]}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <nav className="mobile-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                className={`mobile-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobilePill"
                    className="mobile-active-bg"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon size={18} className="mobile-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default App;
