import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, ChevronUp, Code, ShieldCheck, 
  Sparkles, Layers, Terminal, Cpu, Database, 
  Fingerprint, Award, Flame, Star, ArrowLeft
} from 'lucide-react';
import { roleModelsData } from '../data';

interface SkillItem {
  name: string;
  level: number;
  description: string;
  icon: any;
}

interface Category {
  id: string;
  title: string;
  description: string;
  icon: any;
  skills: SkillItem[];
}

export default function SkillsSection({ onBackHome }: { onBackHome?: () => void }) {
  const [expandedCats, setExpandedCats] = useState<string[]>(['prog-langs', 'cybersec']);

  const categories: Category[] = [
    {
      id: "prog-langs",
      title: "Programming Languages",
      description: "Fast-executing, typed, and portable programmatic runtimes.",
      icon: Code,
      skills: [
        { name: "TypeScript / JavaScript", level: 95, description: "Advanced asynchronous loops, runtime configurations, and Next/Vite server integrations.", icon: Code },
        { name: "Python", description: "Backend development framework APIs, machine learning query handlers, and threat scripting.", level: 90, icon: Terminal },
        { name: "Go (Golang)", description: "High-performance microgateway design, low-overhead REST APIs, and thread-safe channels.", level: 85, icon: Cpu },
        { name: "Rust", description: "Extremely resilient memory-safe routines, compilation safety, and webassembly edge targets.", level: 80, icon: ShieldCheck },
        { name: "Java / C#", description: "Structured desktop environments, corporate MVC systems, and OOP paradigms.", level: 83, icon: Code },
        { name: "C / C++", description: "Fundamental pointer logic operations, binary optimization, and resource limit controls.", level: 75, icon: Cpu },
        { name: "Kotlin / Swift", description: "Native mobile architecture compiler pipelines for touch layouts.", level: 78, icon: Layers },
        { name: "SQL", description: "Advanced database projections, table joins, index execution plans, and injection barriers.", level: 88, icon: Database }
      ]
    },
    {
      id: "cybersec",
      title: "Cybersecurity & Defenses",
      description: "Hardening system structures, implementing encryption pipelines, and preventing breach scenarios.",
      icon: Fingerprint,
      skills: [
        { name: "System Hardening", level: 92, description: "Setting up secure transport headers, Content Security Policies (CSP), and session validations.", icon: ShieldCheck },
        { name: "JWT Token Handlers", level: 94, description: "Generating secure hashes, token expiration lifecycles, and backend route guards.", icon: Fingerprint },
        { name: "Bcrypt & Password Hashing", level: 95, description: "Rigid security checks, salt factors processing, and encrypted user credentials verification.", icon: ShieldCheck },
        { name: "Network Infrastructure Security", level: 85, description: "Defending port 3000 routes, rate limits config, and DDoS prevention blocks.", icon: Terminal }
      ]
    },
    {
      id: "ai-tools",
      title: "AI Tools & Workflows",
      description: "Harnessing deep cognitive APIs to automate workflows and optimize decision making.",
      icon: Sparkles,
      skills: [
        { name: "Google Gemini SDK", level: 92, description: "Interactions, routing payloads safely, and processing context values server-side.", icon: Sparkles },
        { name: "Automated Scraping & Classification", level: 88, description: "Structuring asynchronous data parsers and training category classifiers.", icon: Layers },
        { name: "Large Language Models Fine-Tuning", level: 80, description: "Setting up parameters, testing responses, and utilizing token buffers efficiently.", icon: Sparkles }
      ]
    },
    {
      id: "other-skills",
      title: "Other Specialized Skills",
      description: "Additional operational abilities bridging trading analytics, web engineering, and content media.",
      icon: Layers,
      skills: [
        { name: "Forex Market & Trend Analysis", level: 88, description: "Analyzing macro currency news, candlestick formations, and implementing rigid trading rules.", icon: Star },
        { name: "Content Creation & Video Production", level: 90, description: "Polishing dynamic educational media clips and technical graphic assets.", icon: Star },
        { name: "Web & API Design (REST/Mongoose)", level: 94, description: "Structuring flexible databases, collection schemas, and backend routers.", icon: Database }
      ]
    }
  ];

  const toggleCategory = (id: string) => {
    if (expandedCats.includes(id)) {
      setExpandedCats(expandedCats.filter(catId => catId !== id));
    } else {
      setExpandedCats([...expandedCats, id]);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full">
      {/* Page Title with Go Back */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">Technical Matrix & Inspiration</h2>
          <p className="text-xs sm:text-sm text-app-muted">Diagnostic arrays of skills, operational benchmarks, and primary career roles.</p>
        </div>
        {onBackHome && (
          <button
            id="btn-back-home-skills"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 self-start sm:self-auto shadow-xs"
          >
            <ArrowLeft size={13} />
            <span>Back to Home</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Collapsible Categories (7 Columns wide on desktop) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-app-accent font-display">Collapsible Experience Arrays</h3>
            <span className="text-[10px] font-mono text-app-muted">Toggle cards to view levels</span>
          </div>

          <div className="space-y-3.5">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              const isExpanded = expandedCats.includes(cat.id);
              return (
                <div 
                  key={cat.id}
                  className="bg-app-card border border-app-border rounded-xl shadow-xs overflow-hidden transition-all duration-300"
                >
                  <button
                    id={`skills-tab-toggle-${cat.id}`}
                    onClick={() => toggleCategory(cat.id)}
                    className="w-full flex items-center justify-between p-4 bg-app-card hover:bg-app-bg text-left cursor-pointer transition-colors focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-app-bg text-app-accent border border-app-border rounded-lg shrink-0">
                        <IconComp size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-app-text text-xs sm:text-sm font-display">{cat.title}</h4>
                        <p className="text-[10px] text-app-muted line-clamp-1">{cat.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-app-bg border border-app-border text-app-muted">
                        {cat.skills.length} Arrays
                      </span>
                      {isExpanded ? <ChevronUp size={14} className="text-app-muted" /> : <ChevronDown size={14} className="text-app-muted" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden bg-app-bg/15 border-t border-app-border"
                      >
                        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {cat.skills.map((skill, sIdx) => {
                            const SkillIcon = skill.icon;
                            return (
                              <div 
                                key={sIdx}
                                className="bg-app-card border border-app-border/75 hover:border-app-accent/25 rounded-lg p-3.5 flex flex-col justify-between transition-all duration-200"
                              >
                                <div className="space-y-1.5 h-full">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-app-text font-display">
                                      <SkillIcon size={12} className="text-app-accent shrink-0" />
                                      {skill.name}
                                    </div>
                                    <span className="text-[10px] font-mono font-bold text-app-accent bg-app-accent/5 px-1.5 py-0.5 rounded border border-app-accent/10">
                                      {skill.level}%
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-app-muted leading-relaxed">
                                    {skill.description}
                                  </p>
                                </div>

                                <div className="mt-3">
                                  <div className="w-full bg-app-bg rounded-full h-1 overflow-hidden border border-app-border-hover/10">
                                    <motion.div 
                                      initial={{ width: 0 }}
                                      animate={{ width: `${skill.level}%` }}
                                      transition={{ duration: 0.6, delay: sIdx * 0.03 }}
                                      className="bg-app-accent h-full rounded-full"
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Role Models Section (4 Columns wide on desktop) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2 px-1">
            <Award size={15} className="text-amber-500 shrink-0" />
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-app-text font-display">Inspirations & Role Models</h3>
          </div>

          <div className="space-y-4">
            {roleModelsData.map((rm) => (
              <div 
                key={rm.id}
                className="bg-app-card border border-app-border hover:border-app-accent/20 rounded-xl p-5 shadow-xs relative overflow-hidden group transition-all"
              >
                <div className="absolute -right-12 -bottom-12 w-24 h-24 rounded-full bg-app-accent/5 blur-xl pointer-events-none" />
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-app-border shrink-0 bg-app-bg">
                    <img 
                      src={rm.imageUrl} 
                      alt={rm.name} 
                      className="w-full h-full object-cover shrink-0 grayscale group-hover:grayscale-0 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-app-text text-sm font-display group-hover:text-app-accent transition-colors">
                      {rm.name}
                    </h4>
                    <span className="text-[10px] font-mono text-app-accent bg-app-accent/5 px-2 py-0.5 rounded border border-app-accent/10">
                      {rm.tagline}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-app-border/40">
                  <p className="text-[11px] text-app-muted leading-relaxed italic">
                    "{rm.description}"
                  </p>
                </div>
              </div>
            ))}

            {/* Quick Interactive Motivation box */}
            <div className="bg-gradient-to-br from-app-accent/10 to-transparent border border-app-accent/20 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-app-accent font-display">
                <Flame size={14} className="text-amber-500 shrink-0 animate-pulse" />
                Systems Engineering Mindset
              </div>
              <p className="text-[11px] text-app-muted leading-relaxed">
                "Talk is cheap. Show me the code." — Linus Torvalds. Building beautiful, real things and taking decisive, disciplined action drives the engineering blueprint forwards in Gatenga and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
