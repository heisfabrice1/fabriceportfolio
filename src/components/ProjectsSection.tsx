import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Github, ExternalLink, Calendar, 
  CheckCircle2, Clock, X, Terminal, Search, ArrowUpRight, ArrowLeft
} from 'lucide-react';
import { Project } from '../types';
import { initialProjects } from '../data';

export default function ProjectsSection({ onBackHome }: { onBackHome?: () => void }) {
  const [list, setList] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'All' | 'Completed' | 'Pending'>('All');
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/projects');
      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          // Map response elements matching Project shape
          const formatted: Project[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            longDescription: item.longDescription || item.description,
            status: item.status,
            completionDate: item.completionDate || item.date || "2026",
            image: item.image || item.imageUrl || "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=400&h=300",
            tags: item.tags || (item.technologies ? item.technologies.split(',').map((s: string) => s.trim()) : []),
            githubUrl: item.githubUrl,
            demoUrl: item.demoUrl || item.liveDemoUrl,
            features: item.features || []
          }));
          setList(formatted);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('API error fetching projects, defaulting to initial catalog:', err);
    }
    setList(initialProjects);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Filter & Search Logic
  const filteredAndSearched = list.filter((proj) => {
    const matchesFilter = filter === 'All' || proj.status === filter;
    const cleanQuery = searchQuery.trim().toLowerCase();
    if (!cleanQuery) return matchesFilter;

    const matchesSearch = 
      proj.title.toLowerCase().includes(cleanQuery) ||
      proj.description.toLowerCase().includes(cleanQuery) ||
      (proj.longDescription && proj.longDescription.toLowerCase().includes(cleanQuery)) ||
      proj.tags.some(tag => tag.toLowerCase().includes(cleanQuery));

    return matchesFilter && matchesSearch;
  });

  const showLoadMore = filteredAndSearched.length > visibleCount;
  const visibleProjects = filteredAndSearched.slice(0, visibleCount);

  const handleFilterChange = (newFilter: 'All' | 'Completed' | 'Pending') => {
    setFilter(newFilter);
    setVisibleCount(4);
  };

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">Engineering Matrix</h2>
          <p className="text-xs sm:text-sm text-app-muted">Explore completed production releases, risk analysers, and active databases.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
          {onBackHome && (
            <button
              id="btn-back-home-projects"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 shadow-xs"
            >
              <ArrowLeft size={13} />
              <span>Back to Home</span>
            </button>
          )}

          {/* Filter Badges */}
          <div className="flex items-center gap-1 p-1 bg-app-bg border border-app-border rounded-xl">
            {(['All', 'Completed', 'Pending'] as const).map((tab) => (
              <button
                id={`tab-filter-project-${tab.toLowerCase()}`}
                key={tab}
                onClick={() => handleFilterChange(tab)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  filter === tab 
                    ? 'bg-app-accent text-white shadow-xs' 
                    : 'text-app-muted hover:text-app-text hover:bg-app-card'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Instant Search Bar */}
      <div className="relative max-w-md w-full">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-app-muted">
          <Search size={14} />
        </div>
        <input 
          id="project-search-bar"
          type="text"
          placeholder="Query repositories (e.g. Next.js, gateway, express)..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisibleCount(4);
          }}
          className="w-full pl-10 pr-4 py-2.5 bg-app-card border border-app-border focus:border-app-accent/60 focus:outline-none rounded-xl text-xs text-app-text placeholder-app-muted transition-colors font-sans"
        />
        {searchQuery && (
          <button
            id="clear-proj-search"
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-app-muted hover:text-app-text cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Scroll Grid Canvas */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-6">
        {loading ? (
          <div className="py-20 text-center text-xs text-app-muted font-mono animate-pulse">
            AUDITING LIVE REPOSITORIES VIA SECURE CHANNEL...
          </div>
        ) : visibleProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {visibleProjects.map((proj, idx) => (
              <motion.div
                id={`project-card-${proj.id}`}
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group flex flex-col justify-between bg-app-card border border-app-border hover:border-app-accent/30 rounded-xl overflow-hidden cursor-pointer shadow-xs hover:shadow-md transition-all h-[340px]"
              >
                {/* Image panel */}
                <div className="h-40 overflow-hidden relative bg-slate-900 shrink-0">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Status Overlay Badge */}
                  <div className="absolute top-3 left-3">
                    {proj.status === 'Completed' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500 text-white text-[10px] font-bold tracking-wider uppercase shadow-md font-mono">
                        <CheckCircle2 size={10} /> Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 text-white text-[10px] font-bold tracking-wider uppercase shadow-md font-mono">
                        <Clock size={10} /> Pending
                      </span>
                    )}
                  </div>
                </div>

                {/* Info summary */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-app-text text-sm sm:text-base font-display group-hover:text-app-accent transition-colors line-clamp-1">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-app-muted line-clamp-2 leading-relaxed h-8">
                      {proj.description}
                    </p>
                  </div>

                  <div className="space-y-3.5 mt-2">
                    <div className="flex flex-wrap gap-1">
                      {proj.tags.slice(0, 3).map((tag, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-2 py-0.5 text-[10px] font-mono bg-app-bg border border-app-border text-app-text rounded font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                      {proj.tags.length > 3 && (
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-app-bg border border-app-border text-app-muted rounded font-medium">
                          +{proj.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-semibold text-app-accent flex items-center gap-1 group-hover:underline pt-1">
                      Details & Telemetry
                      <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-dashed border-app-border rounded-xl text-xs text-app-muted font-sans">
            No matching engineering repositories found. Try clearing your search filters.
          </div>
        )}

        {/* Load More Button */}
        {showLoadMore && (
          <div className="flex justify-center pt-2">
            <button
              id="btn-more-projects"
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="px-5 py-2.5 text-xs font-bold rounded-xl border border-app-border bg-app-card hover:bg-app-bg text-app-text hover:border-app-accent/30 shadow-xs cursor-pointer transition-all font-sans"
            >
              Load Additional Repositories
            </button>
          </div>
        )}
      </div>

      {/* DETAIL SPECS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-app-card border border-app-border rounded-xl shadow-2xl overflow-hidden flex flex-col font-sans"
            >
              {/* Banner */}
              <div className="h-44 sm:h-52 overflow-hidden relative shrink-0">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                <button
                  id="btn-close-proj-specs"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white cursor-pointer transition-colors"
                >
                  <X size={15} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <div className="flex flex-wrap gap-2 items-center">
                    {selectedProject.status === 'Completed' ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500 text-[9px] font-bold tracking-wider text-white uppercase font-mono">
                        Completed ({selectedProject.completionDate})
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500 text-[9px] font-bold tracking-wider text-white uppercase font-mono">
                        Pending / Active Sprint
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-xl font-bold text-white font-display">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable details */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm leading-relaxed">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-app-muted block">Project Overview</span>
                  <p className="text-app-text leading-relaxed font-sans">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Features list */}
                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-app-muted block">Key Spec Features</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map((feat, fId) => (
                        <div key={fId} className="p-2 bg-app-bg border border-app-border/70 rounded-md text-xs flex gap-2 items-center text-app-muted">
                          <CheckCircle2 size={13} className="text-app-accent shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tag stack */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-app-muted block">Configured Environment</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, tId) => (
                      <span 
                        key={tId} 
                        className="px-2 py-1 text-[10px] sm:text-xs font-mono bg-app-bg border border-app-border text-app-accent rounded font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer specs */}
              <div className="p-4 bg-app-bg border-t border-app-border flex items-center justify-between gap-3 shrink-0 text-xs">
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a 
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-app-muted hover:text-app-accent transition-colors font-semibold"
                    >
                      <Github size={14} /> Source Code
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a 
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-app-muted hover:text-app-accent transition-colors font-semibold"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>

                <button
                  id="btn-close-modal-footer"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 bg-app-accent hover:bg-app-accent/90 text-white font-bold rounded-lg cursor-pointer text-xs"
                >
                  Close specs
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
