import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Globe, ShieldCheck, 
  Sparkles, CheckCircle2, DollarSign, X, ShieldAlert, Video, Palette, HelpCircle, Code, ArrowLeft
} from 'lucide-react';
import { Service } from '../types';

export default function ServicesSection({ onBackHome }: { onBackHome?: () => void }) {
  // Store page index and movement direction inside a combined state for smooth directional slide animations
  const [[page, direction], setPage] = useState([0, 0]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const currentIndex = page;

  // Auto-transition interval: 5 seconds. Pauses when hovered or when learning modal is selected.
  useEffect(() => {
    if (isHovered || selectedService !== null) return;

    const timer = setInterval(() => {
      let nextIndex = page + 1;
      if (nextIndex >= services.length) nextIndex = 0;
      setPage([nextIndex, 1]);
    }, 5000);

    return () => clearInterval(timer);
  }, [page, isHovered, selectedService]);

  const services: Service[] = [
    {
      id: "srv-soft",
      title: "Software Development",
      description: "Developing scalable, responsive custom software solutions, multi-tenant SaaS dashboards, and performant backends configured for high execution speed.",
      iconName: "Code",
      technologies: ["React 19", "Next.js", "TypeScript", "Node.js", "Express"],
      pricing: "$30 - $100 / Hour",
      detailedPoints: [
        "Highly optimized single-screen SPA architectures.",
        "Modular, type-safe development using TS strict-mode rules.",
        "Seamless integration with third-party systems and REST APIs."
      ]
    },
    {
      id: "srv-forex",
      title: "Forex Trading & Analytics",
      description: "Implementing professional technical evaluation methodologies, charting structures, daily trend indexes, and mathematical risk management models.",
      iconName: "DollarSign",
      technologies: ["Market Analysis", "Risk Calculators", "Imbalance Maps", "Capital Allocations"],
      pricing: "$45 - $100 / Hour",
      detailedPoints: [
        "Specialized sessions teaching candlestick structures & liquidity pools.",
        "Development of private risk-allocator spreadsheets with visual feedback.",
        "Formulating disciplined emotional execution frameworks."
      ]
    },
    {
      id: "srv-cyber",
      title: "Cybersecurity Audits",
      description: "Scanning application code structures for security discrepancies, tracing vulnerability leaks, and establishing web protective perimeters.",
      iconName: "ShieldCheck",
      technologies: ["Static Analysis", "Code Auditing", "OWASP top 10", "Penetration Diagnostics"],
      pricing: "$40 - $100 / Hour",
      detailedPoints: [
        "Comprehensive code structure inspection detecting injection slots.",
        "Auditing cross-origin and iframe embedding permissions.",
        "Formulating secure API payload schemas with validation tags."
      ]
    },
    {
      id: "srv-syssec",
      title: "System Security & Hardening",
      description: "Applying robust transport policies, security response headers, encrypted authorization nodes, and setting rate barriers.",
      iconName: "ShieldAlert",
      technologies: ["Helmet.js Headers", "Bcrypt Hashing", "JWT Expirations", "WAF Rules"],
      pricing: "$50 - $100 / Hour",
      detailedPoints: [
        "Setting up rigid helmet guidelines blocking frame hijackings.",
        "Implementing rate limiting to prevent authentication brute-force attacks.",
        "Continuous credential security checks with safe salt values."
      ]
    },
    {
      id: "srv-content",
      title: "Content Creation",
      description: "Developing custom brand assets, written copywriting briefs, educational slideshow guides, and visual identity directions.",
      iconName: "Sparkles",
      technologies: ["Illustrations", "Publishing Roadmaps", "Digital Media", "Copywriting"],
      pricing: "$30 - $75 / Hour",
      detailedPoints: [
        "Building authentic content calendars.",
        "Optimized text layout strategies maximizing mobile screen spaces.",
        "Producing customized graphics aligned to brand colors."
      ]
    },
    {
      id: "srv-video",
      title: "Video Editing",
      description: "Polishing vertical educational clips, adding modern transitions, text graphics, overlay adjustments, and sound optimization.",
      iconName: "Video",
      technologies: ["Vertical Video Specs", "Multi-Track Syncing", "Transitions", "Subtitles Rendering"],
      pricing: "$35 - $80 / Hour",
      detailedPoints: [
        "Synchronized typography text overlays holding user retention.",
        "Applying modern cinematic filters and color grading profiles.",
        "Low-frequency audio filter processing for crisper voices."
      ]
    },
    {
      id: "srv-image",
      title: "Image Editing & Graphics",
      description: "Polishing digital photographs, designing banners, scaling illustration cards, and perfecting colors and values.",
      iconName: "Palette",
      technologies: ["High Quality Banners", "Vector Outlines", "Contrast Optimization", "Format Optimizers"],
      pricing: "$30 - $60 / Hour",
      detailedPoints: [
        "Optimized WebP exports to accelerate application loading speeds.",
        "Surgical background extractions with clear visual margins.",
        "Color correction curves mapped to eye-friendly light/dark presets."
      ]
    },
    {
      id: "srv-advis",
      title: "Production Advisory",
      description: "Providing first-principles consultations on video equipment settings, lighting layouts, and soundproofing setups.",
      iconName: "Globe",
      technologies: ["Audio Acoustics", "Lighting Setups", "Camera Settings", "Hardware Blueprints"],
      pricing: "$40 - $100 / Hour",
      detailedPoints: [
        "Calculating optimal acoustic foam points inside workspace spaces.",
        "Recommending highly cost-effective studio hardware setups.",
        "Dynamic camera profile adjustments based on daylight configurations."
      ]
    }
  ];

  const prevSlide = () => {
    let prevIndex = page - 1;
    if (prevIndex < 0) prevIndex = services.length - 1;
    setPage([prevIndex, -1]);
  };

  const nextSlide = () => {
    let nextIndex = page + 1;
    if (nextIndex >= services.length) nextIndex = 0;
    setPage([nextIndex, 1]);
  };

  const setPageViaDot = (idx: number) => {
    if (idx === page) return;
    setPage([idx, idx > page ? 1 : -1]);
  };

  const getServiceIcon = (iconName: string) => {
    const iconSize = 24;
    switch (iconName) {
      case 'Code':
        return <Code size={iconSize} className="text-blue-500" />;
      case 'DollarSign':
        return <DollarSign size={iconSize} className="text-emerald-500" />;
      case 'ShieldCheck':
        return <ShieldCheck size={iconSize} className="text-teal-500" />;
      case 'ShieldAlert':
        return <ShieldAlert size={iconSize} className="text-rose-500" />;
      case 'Sparkles':
        return <Sparkles size={iconSize} className="text-amber-500" />;
      case 'Video':
        return <Video size={iconSize} className="text-violet-500" />;
      case 'Palette':
        return <Palette size={iconSize} className="text-pink-500" />;
      default:
        return <Globe size={iconSize} className="text-indigo-500" />;
    }
  };

  const currentService = services[currentIndex];

  // Sliding variations for direction-aware carousel transitions
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : dir < 0 ? -120 : 0,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : dir > 0 ? -120 : 0,
      opacity: 0,
      scale: 0.98,
    }),
  };

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full justify-between">
      {/* Title block with Go Back */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">Specialized Services</h2>
          <p className="text-xs sm:text-sm text-app-muted">Explore my professional capabilities across development, security, trading, and production.</p>
        </div>
        {onBackHome && (
          <motion.button
            id="btn-back-home-services"
            onClick={onBackHome}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 self-start sm:self-auto shadow-xs"
          >
            <ArrowLeft size={13} />
            <span>Back to Home</span>
          </motion.button>
        )}
      </motion.div>

      {/* Main Container Carousel */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 100, damping: 15 }}
        className="flex-1 flex flex-col justify-center py-2"
      >
        <motion.div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ 
            y: -4,
            boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="relative w-full max-w-2xl mx-auto rounded-2xl bg-app-card border border-app-border p-6 sm:p-8 hover:border-app-accent/35 transition-all shadow-sm overflow-hidden"
        >
          {/* Subtle Ambient Accent Glows inside the Card 'Well' */}
          <div className="absolute -right-20 -top-20 w-48 h-48 bg-gradient-to-br from-app-accent/20 via-app-accent/5 to-transparent rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-48 h-48 bg-gradient-to-tr from-app-accent/15 via-app-accent/0 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* Page Counter Progress */}
          <div className="absolute top-4 right-4 font-mono text-[10px] text-app-muted font-bold z-10">
            SPECIALTY {currentIndex + 1} / {services.length}
          </div>

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "tween", duration: 0.8, ease: [0.25, 1, 0.5, 1] },
                opacity: { type: "tween", duration: 0.8, ease: "easeInOut" },
                scale: { type: "tween", duration: 0.8, ease: [0.25, 1, 0.5, 1] },
              }}
              className="space-y-5 relative z-10"
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  whileHover={{ rotate: 5, scale: 1.05 }}
                  className="p-3 bg-app-bg text-app-accent rounded-xl border border-app-border shrink-0 shadow-inner"
                >
                  {getServiceIcon(currentService.iconName)}
                </motion.div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-app-text font-display">
                    {currentService.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-app-accent mt-0.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ONLINE & ACTIVE
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-app-muted leading-relaxed">
                {currentService.description}
              </p>

              {/* Technologies list */}
              <div className="space-y-2">
                <span className="text-[10px] tracking-wider uppercase font-bold text-app-muted font-display block">Featured Frameworks / Domains:</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentService.technologies.map((tech, idx) => (
                    <motion.span 
                      key={idx} 
                      whileHover={{ scale: 1.05, y: -1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      className="px-2.5 py-1 text-[10px] sm:text-xs font-mono bg-app-bg border border-app-border text-app-text rounded-md cursor-default select-none hover:border-app-accent/40"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Pricing section */}
              <div className="pt-4 border-t border-app-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg">
                    <DollarSign size={14} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-app-muted block leading-none">Expected Budget Margin</span>
                    <span className="text-xs sm:text-sm font-bold text-app-text font-mono">{currentService.pricing}</span>
                  </div>
                </div>

                <motion.button 
                  id={`btn-service-learn-${currentService.id}`}
                  onClick={() => setSelectedService(currentService)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4.5 py-2 text-xs font-bold text-white bg-app-accent hover:bg-app-accent/95 rounded-lg text-center cursor-pointer transition-colors shadow-sm"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Sliders Controllers */}
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full mt-5 px-1">
          {/* Elastic Stretching Dot Indicators */}
          <div className="flex items-center gap-2.5">
            {services.map((_, idx) => (
              <button
                id={`btn-srv-dot-${idx}`}
                key={idx}
                onClick={() => setPageViaDot(idx)}
                className="relative h-2 rounded-full cursor-pointer transition-all duration-300"
                style={{ width: page === idx ? '24px' : '8px' }}
                aria-label={`Go to service slide ${idx + 1}`}
              >
                <span className={`absolute inset-0 rounded-full transition-colors duration-300 ${page === idx ? 'bg-app-accent' : 'bg-app-border hover:bg-app-muted'}`} />
                {page === idx && (
                  <motion.span
                    layoutId="activeServiceIndicator"
                    className="absolute inset-0 bg-app-accent rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              id="btn-srv-prev"
              onClick={prevSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg bg-app-card hover:bg-app-bg border border-app-border text-app-text cursor-pointer hover:border-app-accent/25 transition-all shadow-xs"
              aria-label="Previous slide"
            >
              <ChevronLeft size={14} />
            </motion.button>
            <motion.button
              id="btn-srv-next"
              onClick={nextSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg bg-app-card hover:bg-app-bg border border-app-border text-app-text cursor-pointer hover:border-app-accent/25 transition-all shadow-xs"
              aria-label="Next slide"
            >
              <ChevronRight size={14} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* DETAIL MODAL DETECTOR POPS UP WITH ENHANCED SPRING & SMOOTH BACKDROP FADE */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="bg-app-card border border-app-border rounded-xl max-w-md w-full p-6 shadow-xl relative overflow-hidden font-sans space-y-5"
            >
              <motion.button
                id="btn-modal-close"
                onClick={() => setSelectedService(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-app-bg hover:bg-app-button-hover border border-app-border text-app-text cursor-pointer"
                aria-label="Close details"
              >
                <X size={14} />
              </motion.button>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-app-bg text-app-accent rounded-lg border border-app-border">
                  {getServiceIcon(selectedService.iconName)}
                </div>
                <div>
                  <h4 className="text-base font-bold text-app-text font-display leading-none">{selectedService.title}</h4>
                  <span className="text-[10px] text-app-accent font-mono">Service SLA Guidelines</span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-app-muted leading-relaxed">
                  {selectedService.description}
                </p>

                {selectedService.detailedPoints && (
                  <div className="space-y-2 bg-app-bg/50 p-3 rounded-lg border border-app-border/60">
                    <span className="text-[10px] font-bold text-app-text font-mono uppercase tracking-wider block">Scope of Delivery Work</span>
                    <ul className="space-y-1.5">
                      {selectedService.detailedPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex gap-2 text-xs text-app-muted leading-normal">
                          <CheckCircle2 size={13} className="text-app-accent shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="p-3 bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/10 rounded-lg flex items-center justify-between text-xs font-mono">
                <span className="text-app-muted">Agreement Turnaround:</span>
                <span className="font-bold text-emerald-500">24-48h Delivery Block</span>
              </div>

              <div className="pt-2 flex gap-2">
                <motion.button
                  id="btn-modal-back"
                  onClick={() => setSelectedService(null)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex-1 py-2 text-xs font-bold rounded-lg border border-app-border text-app-muted hover:text-app-text hover:bg-app-bg cursor-pointer transition-colors"
                >
                  Dismiss Code Overview
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
