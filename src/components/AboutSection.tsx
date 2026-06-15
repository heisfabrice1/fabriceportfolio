import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Briefcase, Award, Target, Compass, 
  MapPin, Clock, ChevronDown, ChevronUp, CheckCircle, Flame, ArrowLeft
} from 'lucide-react';
import { BioTabContent } from '../types';

interface AboutSectionProps {
  content: BioTabContent;
  onBackHome?: () => void;
}

type SubTabId = 'biography' | 'education' | 'experience' | 'goals' | 'dreamCareer';

export default function AboutSection({ content, onBackHome }: AboutSectionProps) {
  const [activeSubTab, setActiveSubTab] = useState<SubTabId>('biography');
  const [bioExpanded, setBioExpanded] = useState(false);
  const [expandedEduIdx, setExpandedEduIdx] = useState<number | null>(0);
  const [expandedExpIdx, setExpandedExpIdx] = useState<number | null>(0);

  const subTabs = [
    { id: 'biography', label: 'Biography', icon: BookOpen },
    { id: 'education', label: 'Education', icon: GraduateCapIcon }, // We can use Award or BookOpen
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'goals', label: 'Future Goals', icon: Target },
    { id: 'dreamCareer', label: 'Dream Career', icon: Compass }
  ];

  function GraduateCapIcon({ size = 18 }: { size?: number }) {
    return <Award size={size} />;
  }

  const toggleEdu = (idx: number) => {
    setExpandedEduIdx(expandedEduIdx === idx ? null : idx);
  };

  const toggleExp = (idx: number) => {
    setExpandedExpIdx(expandedExpIdx === idx ? null : idx);
  };

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full">
      {/* Title with Go Back */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">Biography & Story</h2>
          <p className="text-xs sm:text-sm text-app-muted">Chronological timelines, core driving principles, and future targets.</p>
        </div>
        {onBackHome && (
          <button
            id="btn-back-home-about"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 self-start sm:self-auto shadow-xs"
          >
            <ArrowLeft size={13} />
            <span>Back to Home</span>
          </button>
        )}
      </div>

      {/* Embedded Horizontal Tabs Control */}
      <div className="flex border-b border-app-border overflow-x-auto gap-1 sm:gap-2 pb-px scrollbar-none shrink-0">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              id={`about-subtab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as SubTabId)}
              className={`relative flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all rounded-t-lg border-b-2 cursor-pointer ${
                isActive 
                  ? 'border-app-accent text-app-accent bg-app-accent/5' 
                  : 'border-transparent text-app-muted hover:text-app-text hover:bg-app-bg'
              }`}
            >
              <Icon size={16} className="shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto pr-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-app-card border border-app-border rounded-xl p-5 sm:p-6 lg:p-7 shadow-xs font-sans h-full flex flex-col justify-between"
          >
            {/* Biography Tab */}
            {activeSubTab === 'biography' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-lg bg-blue-500/10 text-blue-500">
                    <BookOpen size={20} className="shrink-0" />
                  </div>
                  <h3 className="font-semibold text-app-text text-base font-display">Executive Summary</h3>
                </div>

                <div className="space-y-3 text-sm text-app-muted leading-relaxed">
                  <p>
                    {bioExpanded ? content.biography : `${content.biography.slice(0, 220)}...`}
                  </p>
                  
                  <button 
                    id="btn-toggle-bio-expand"
                    onClick={() => setBioExpanded(!bioExpanded)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-app-accent hover:underline focus:outline-none cursor-pointer"
                  >
                    {bioExpanded ? (
                      <>Read Less <ChevronUp size={14} /></>
                    ) : (
                      <>Read Full Biography <ChevronDown size={14} /></>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-app-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="bg-app-bg p-3.5 rounded-lg border border-app-border space-y-1">
                    <span className="text-app-muted block">REGIONAL BASE:</span>
                    <span className="text-app-text font-semibold">Kigali, Kicukiro, Gatenga, Rwanda</span>
                  </div>
                  <div className="bg-app-bg p-3.5 rounded-lg border border-app-border space-y-1">
                    <span className="text-app-muted block">ACADEMIC HUB:</span>
                    <span className="text-app-text font-semibold">APPEC Rukoma TSS (Software Dev)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Education Tab */}
            {activeSubTab === 'education' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-lg bg-emerald-500/10 text-emerald-500">
                    <Award size={20} className="shrink-0" />
                  </div>
                  <h3 className="font-semibold text-app-text text-base font-display">Educational Milestones</h3>
                </div>

                <div className="space-y-3">
                  {content.education.map((edu, idx) => {
                    const isExpanded = expandedEduIdx === idx;
                    return (
                      <div 
                        key={idx} 
                        className="border border-app-border rounded-lg overflow-hidden transition-all duration-200"
                      >
                        <button
                          id={`edu-accordion-btn-${idx}`}
                          onClick={() => toggleEdu(idx)}
                          className="w-full flex items-center justify-between p-4 bg-app-bg hover:bg-app-button-hover text-left cursor-pointer transition-colors"
                        >
                          <div className="space-y-1 pr-3">
                            <h4 className="font-semibold text-app-text text-sm sm:text-base font-display leading-tight">{edu.degree}</h4>
                            <div className="flex flex-wrap items-center gap-x-3 text-xs text-app-muted">
                              <span className="font-medium text-app-accent">{edu.institution}</span>
                              <span className="inline-flex items-center gap-1"><Clock size={11} /> {edu.period}</span>
                            </div>
                          </div>
                          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden bg-app-card border-t border-app-border"
                            >
                              <div className="p-4 text-xs sm:text-sm text-app-muted leading-relaxed">
                                {edu.description}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeSubTab === 'experience' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-lg bg-violet-500/10 text-violet-500">
                    <Briefcase size={20} className="shrink-0" />
                  </div>
                  <h3 className="font-semibold text-app-text text-base font-display">Work History</h3>
                </div>

                <div className="space-y-3">
                  {content.experience.map((exp, idx) => {
                    const isExpanded = expandedExpIdx === idx;
                    return (
                      <div 
                        key={idx} 
                        className="border border-app-border rounded-lg overflow-hidden transition-all duration-200"
                      >
                        <button
                          id={`exp-accordion-btn-${idx}`}
                          onClick={() => toggleExp(idx)}
                          className="w-full flex items-center justify-between p-4 bg-app-bg hover:bg-app-button-hover text-left cursor-pointer transition-colors"
                        >
                          <div className="space-y-1 pr-3">
                            <h4 className="font-semibold text-app-text text-sm sm:text-base font-display leading-tight">{exp.role}</h4>
                            <div className="flex flex-wrap items-center gap-x-3 text-xs text-app-muted">
                              <span className="font-medium text-app-accent">{exp.company}</span>
                              <span className="inline-flex items-center gap-1"><Clock size={11} /> {exp.period}</span>
                            </div>
                          </div>
                          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden bg-app-card border-t border-app-border"
                            >
                              <div className="p-4 space-y-2">
                                {exp.description.map((bullet, bIdx) => (
                                  <div key={bIdx} className="flex gap-2 text-xs sm:text-sm text-app-muted items-start leading-relaxed">
                                    <span className="text-app-accent font-bold mt-0.5">•</span>
                                    <span>{bullet}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Goals Tab */}
            {activeSubTab === 'goals' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-lg bg-amber-500/10 text-amber-500">
                    <Target size={20} className="shrink-0" />
                  </div>
                  <h3 className="font-semibold text-app-text text-base font-display">Future Engineering Goals</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {content.goals.map((goal, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 bg-app-bg rounded-lg border border-app-border flex gap-3 items-start hover:border-app-accent/25 transition-all"
                    >
                      <CheckCircle size={16} className="text-app-accent shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-app-text font-medium leading-relaxed">
                        {goal}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dream Career Tab */}
            {activeSubTab === 'dreamCareer' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-lg bg-rose-500/10 text-rose-500">
                    <Compass size={20} className="shrink-0" />
                  </div>
                  <h3 className="font-semibold text-app-text text-base font-display">Dream Career Objective</h3>
                </div>

                <div className="bg-app-bg p-4 sm:p-5 rounded-lg border border-app-border space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] tracking-wider uppercase font-bold text-app-muted">Target Career Node:</span>
                    <h4 className="text-base sm:text-lg font-bold text-app-accent font-display flex items-center gap-2">
                      <Flame size={18} className="text-amber-500 animate-pulse shrink-0" />
                      {content.dreamCareer.role}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm pt-2 border-t border-app-border/40">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-app-muted">Ideal Organization Type:</span>
                      <p className="font-medium text-app-text">{content.dreamCareer.idealCompany}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-app-muted">Mission Focus:</span>
                      <p className="font-medium text-app-text">{content.dreamCareer.impact}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-app-border/40">
                    <span className="text-[10px] uppercase font-bold text-app-muted block">Dream Tech Stack:</span>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {content.dreamCareer.stack.map((st, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="px-2.5 py-1 text-[11px] font-mono font-semibold bg-app-card border border-app-border text-app-accent rounded-full"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
