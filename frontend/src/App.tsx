import React, { useEffect, useState } from 'react';
import { useApp, AppProvider } from './store/store';
import { translations, languages } from './store/translations';
import Home from './pages/Home';
import About from './pages/About';
import Research from './pages/Research';
import Publications from './pages/Publications';
import Teaching from './pages/Teaching';
import Awards from './pages/Awards';
import CV from './pages/CV';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { Sprout, Languages, ShieldCheck, Cpu, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MainAppContent: React.FC = () => {
  const { activeTab, setActiveTab, language, setLanguage, profileName, profileRole } = useApp();
  const t = translations[language];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Update Page Metadata dynamically for SEO on tab change
  useEffect(() => {
    const formatTitle = (tab: string) => {
      const base = `${profileName} | Associate Professor of Medical Biotechnology`;
      switch (tab) {
        case 'home': return `${base} - Translational Cardiovascular Biology Lab`;
        case 'about': return `About | ${base}`;
        case 'research': return `Research Areas & Cardiovascular Biomarkers | ${base}`;
        case 'publications': return `Recent Publications & Bibliography | ${base}`;
        case 'teaching': return `Medical Biotechnology Teaching Portfolio | ${base}`;
        case 'awards': return `Awards & Recognitions | ${base}`;
        case 'cv': return `Academic CV & Profile | ${base}`;
        case 'contact': return `Contact & Collaboration Proposals | ${base}`;
        case 'admin': return `CMS Admin Registry | ${base}`;
        default: return base;
      }
    };
    
    document.title = formatTitle(activeTab);

    // Dynamic Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', `Academic portfolio of Dr. Surya Ramachandran, Associate Professor of Medical Biotechnology at Gujarat Biotechnology University. Focuses on cardiovascular disease biology, biomarker discovery, diabetes-linked vascular risk, and translational precision medicine.`);
  }, [activeTab, profileName]);

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'research': return <Research />;
      case 'publications': return <Publications />;
      case 'teaching': return <Teaching />;
      case 'awards': return <Awards />;
      case 'cv': return <CV />;
      case 'contact': return <Contact />;
      case 'admin': return <Admin />;
      default: return <Home />;
    }
  };

  const menuItems = [
    { id: 'home', label: t.nav_home },
    { id: 'about', label: t.nav_about },
    { id: 'research', label: t.nav_research },
    { id: 'publications', label: t.nav_publications },
    { id: 'teaching', label: t.nav_teaching },
    { id: 'awards', label: t.nav_awards },
    { id: 'cv', label: t.nav_cv },
    { id: 'contact', label: t.nav_contact },
    { id: 'admin', label: t.nav_admin },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between relative bg-[#F8FAF9] text-[#1E293B]">
      {/* Light mesh background */}
      <div className="absolute inset-0 grid-mesh-light opacity-80 pointer-events-none z-0" />

      {/* Main Header / Navigation bar */}
      <header className="sticky top-0 z-40 w-full bg-[#061C33] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo brand */}
          <div 
            onClick={() => {
              setActiveTab('home');
              setIsMobileMenuOpen(false);
            }} 
            className="flex items-center gap-2.5 cursor-pointer z-10 hover:opacity-95"
            role="banner"
          >
            <div className="w-10 h-10 rounded-xl bg-[#5C9B27] flex items-center justify-center shadow-[0_0_15px_rgba(92,155,39,0.4)]">
              <Sprout className="text-white" size={22} />
            </div>
            <div className="text-left">
              <span className="font-space font-extrabold text-white text-lg tracking-wider block">{profileName}</span>
              <span className="text-[9px] text-[#A3E635] font-mono tracking-widest uppercase block -mt-1">{profileRole} (Medical Biotechnology)</span>
            </div>
          </div>

          {/* Navigation Items (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 z-10" aria-label="Primary Navigation">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-2 text-xs font-space font-semibold tracking-wide transition-all border-b-2 hover:text-[#A3E635] ${
                  activeTab === item.id
                    ? 'border-[#A3E635] text-[#A3E635] font-bold'
                    : 'border-transparent text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language Selector & Mobile menu toggle */}
          <div className="flex items-center gap-3 z-10">
            <div className="relative group">
              <button 
                className="p-2 rounded-xl bg-[#092D52] border border-white/10 text-gray-300 hover:text-white flex items-center gap-1.5 text-xs font-mono"
                aria-label="Select Language"
              >
                <Languages size={14} className="text-[#A3E635]" />
                <span className="uppercase">{language}</span>
              </button>
              
              {/* Dropdown list */}
              <div className="absolute right-0 mt-2 w-36 bg-[#061C33] border border-white/10 rounded-xl overflow-hidden shadow-2xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-150 py-1.5">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2 text-xs font-mono hover:bg-[#5C9B27]/20 transition-colors block ${
                      language === lang.code ? 'text-[#A3E635] font-bold' : 'text-gray-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu toggle button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#092D52] border border-white/10 text-gray-300 hover:text-white"
              aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#061C33] py-4 px-6 space-y-2 text-left absolute w-full left-0 shadow-2xl">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono block transition-all ${
                  activeTab === item.id
                    ? 'bg-[#5C9B27]/20 text-[#A3E635] border border-[#5C9B27]/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Screen Content Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-8 min-h-[70vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderActiveScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Sci-Fi Botanical Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-8 relative z-10 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <Cpu className="text-[#5C9B27]" size={16} />
            <span className="text-[11px] font-mono text-gray-500">
              © 2026 DR. SURYA RAMACHANDRAN LAB • GUJARAT BIOTECHNOLOGY UNIVERSITY • CARDIOVASCULAR BIOLOGY GROUP
            </span>
          </div>

          <div className="flex gap-4 text-xs font-mono text-gray-600">
            <button onClick={() => setActiveTab('research')} className="hover:text-[#5C9B27] transition-colors">Research Areas</button>
            <span>•</span>
            <button onClick={() => setActiveTab('publications')} className="hover:text-[#5C9B27] transition-colors">Publications</button>
            <span>•</span>
            <button onClick={() => setActiveTab('admin')} className="hover:text-purple-600 transition-colors">CMS Gate</button>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-[#5C9B27] bg-[#F1F8E9] border border-[#C5E1A5] px-3 py-1 rounded-full font-mono">
            <ShieldCheck size={12} />
            <span>WCAG 2.2 compliant</span>
          </div>

        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
};

export default App;
