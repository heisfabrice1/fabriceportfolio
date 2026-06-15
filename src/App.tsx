import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, Menu, X, Terminal, ArrowUpRight, 
  User, Code, Globe, MessageSquare, Briefcase, Mail, Home, ShieldCheck, Lock
} from 'lucide-react';

// Data resources
import { 
  profileData, bioContent, skillCategories
} from './data';

// Component layout sectors
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import AdminSection from './components/AdminSection';
import LoadingScreen from '../components/LoadingScreen';

type TabId = 'home' | 'about' | 'services' | 'skills' | 'projects' | 'testimonials' | 'contact' | 'admin';

export default function App() {
  const [appLoading, setAppLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dbMode, setDbMode] = useState<string>('CHECKING_NODE...');
  
  // Theme state synced with LocalStorage
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return true; // Default to eye-friendly dark mode for developer portfolio
  });

  // Action: Theme change effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Fetch Database connection type on mount
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        if (data && data.nodeMode) {
          setDbMode(data.nodeMode);
        } else {
          setDbMode('LOCAL_FLAT_CACHE');
        }
      })
      .catch(() => {
        setDbMode('LOCAL_FLAT_CACHE');
      });
  }, []);

  // Tabs layout configuration
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'services', label: 'Services', icon: Globe },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'testimonials', label: 'Feedback', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: Mail },
  ] as const;

  const renderTabContent = () => {
    const handleBackHome = () => setActiveTab('home');

    switch (activeTab) {
      case 'home':
        return <HomeSection profile={profileData} setActiveTab={(tab) => setActiveTab(tab as TabId)} />;
      case 'about':
        return <AboutSection content={bioContent} onBackHome={handleBackHome} />;
      case 'skills':
        return <SkillsSection onBackHome={handleBackHome} />;
      case 'services':
        return <ServicesSection onBackHome={handleBackHome} />;
      case 'projects':
        return <ProjectsSection onBackHome={handleBackHome} />;
      case 'testimonials':
        return <TestimonialsSection onBackHome={handleBackHome} />;
      case 'contact':
        return <ContactSection profile={profileData} onBackHome={handleBackHome} />;
      case 'admin':
        return <AdminSection onBackHome={handleBackHome} />;
      default:
        return <HomeSection profile={profileData} setActiveTab={(tab) => setActiveTab(tab as TabId)} />;
    }
  };

  return (
    <>
      {appLoading && (
        <LoadingScreen 
          durationMs={3000} 
          onComplete={() => setAppLoading(false)} 
        />
      )}
      <div className="h-screen max-h-screen overflow-hidden flex flex-col bg-app-bg text-app-text transition-colors duration-300 select-none">
      
      {/* Dynamic Sticky Top Navigation Header */}
      <header className="sticky top-0 z-40 bg-app-card/85 backdrop-blur-md border-b border-app-border shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo Node identifier */}
          <button 
            id="btn-brand-home"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <div className="p-1.5 bg-app-accent/10 text-app-accent rounded-lg border border-app-accent/20">
              <Terminal size={18} className="shrink-0" />
            </div>
            <span className="font-bold tracking-tight text-sm sm:text-base text-app-text font-display">
              FABRICE<span className="text-app-accent">.IO</span>
            </span>
            <div className="hidden md:inline-flex items-center gap-1.5 text-[9px] font-mono leading-none bg-app-bg text-app-accent border border-app-border px-1.5 py-0.5 rounded">
              NODE_ACTIVE
            </div>
          </button>

          {/* Desktop Navigation Link buttons (Tab styling) */}
          <nav className="hidden lg:flex items-center gap-1 bg-app-bg border border-app-border p-1 rounded-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  id={`nav-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1.5 cursor-pointer select-none transition-all ${
                    isActive 
                      ? 'text-white' 
                      : 'text-app-muted hover:text-app-text hover:bg-app-button-hover'
                  }`}
                >
                  {/* Floating Background Bubble Pill */}
                  {isActive && (
                    <motion.div 
                      layoutId="active-tab-bubble"
                      className="absolute inset-0 bg-app-accent rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon size={14} className="shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Toolbar utilities: Theme Toggle, Admin portal & Hamburger menu */}
          <div className="flex items-center gap-2">
            
            {/* Admin Key Switch Entry point */}
            <button
              id="btn-admin-gate-toggle"
              onClick={() => setActiveTab(activeTab === 'admin' ? 'home' : 'admin')}
              className={`p-2.5 rounded-xl border transition-all duration-300 shadow-xs cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-app-accent border-app-accent text-white'
                  : 'bg-app-bg hover:bg-app-button-hover border-app-border text-app-text hover:border-app-accent/30'
              }`}
              title="Enter Administrator Dashboard console"
            >
              <Lock size={15} />
            </button>

            {/* Light/Dark Mode switch */}
            <button
              id="btn-theme-toggle"
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 rounded-xl bg-app-bg hover:bg-app-button-hover border border-app-border text-app-text hover:border-app-accent/30 cursor-pointer transition-all duration-300 shadow-xs"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle visual theme mode"
            >
              {isDark ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-app-accent" />}
            </button>

            {/* Mobile Hamburger menu toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 lg:hidden rounded-xl bg-app-bg hover:bg-app-button-hover border border-app-border text-app-text cursor-pointer transition-colors shrink-0"
              aria-expanded={mobileMenuOpen}
              aria-label="Expand mobile navigation menu"
            >
              {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Expandable Mobile Navigation Overlay panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-app-card border-b border-app-border shrink-0 z-35 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-5 space-y-1.5 font-sans">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    id={`mobile-nav-tab-${tab.id}`}
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-sm font-semibold rounded-lg flex items-center gap-3 transition-colors cursor-pointer ${
                      isActive 
                        ? 'bg-app-accent text-white font-bold' 
                        : 'text-app-muted hover:text-app-text hover:bg-app-bg'
                    }`}
                  >
                    <Icon size={15} className="shrink-0" />
                    {tab.label}
                  </button>
                );
              })}

              {/* Mobile Admin Link */}
              <button
                id="mobile-nav-tab-admin"
                onClick={() => {
                  setActiveTab('admin');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 text-sm font-semibold rounded-lg flex items-center gap-3 transition-colors cursor-pointer ${
                  activeTab === 'admin' 
                    ? 'bg-app-accent text-white font-bold' 
                    : 'text-app-muted hover:text-app-text hover:bg-app-bg'
                }`}
              >
                <Lock size={15} className="shrink-0" />
                Admin Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Dashboard Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col min-h-0 bg-app-bg relative">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-8 flex-1 flex flex-col min-h-0">
          
          {/* Component Swapper Frame */}
          <div className="flex-1 overflow-y-auto pr-0.5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="h-full min-h-0"
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </main>

      {/* Professional Footer */}
      <footer className="bg-app-card border-t border-app-border py-3 px-4 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-app-muted font-sans font-medium">
          <div>
            © {new Date().getFullYear()} Ishimwe Fabrice. All rights reserved.
          </div>
          <div className="flex items-center gap-2.5 font-mono text-[10px]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Database Status: <span className="font-bold">{dbMode === 'MONGODB_ATLAS' ? 'Cluster Active' : 'Cache Mode'}</span></span>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
