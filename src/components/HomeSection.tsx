import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Code, Globe, MessageSquare, Briefcase, Mail, ArrowRight,
  FileDown, PlusCircle, Database, Star, CheckCircle2, Lock, Sparkles, X, Heart
} from 'lucide-react';
import { Profile, Project, Feedback } from '../types';

interface HomeSectionProps {
  profile: Profile;
  setActiveTab: (tab: string) => void;
}

export default function HomeSection({ profile, setActiveTab }: HomeSectionProps) {
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Feedback[]>([]);
  const [loadingProjs, setLoadingProjs] = useState<boolean>(true);
  const [dbConnected, setDbConnected] = useState<boolean>(false);

  // Recommendations Form Modal State
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackAuthor, setFeedbackAuthor] = useState('');
  const [feedbackRole, setFeedbackRole] = useState('');
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Job Offer / Hiring Form Modal State
  const [showJobModal, setShowJobModal] = useState(false);
  const [hiringName, setHiringName] = useState('');
  const [hiringEmail, setHiringEmail] = useState('');
  const [hiringCompany, setHiringCompany] = useState('');
  const [hiringType, setHiringType] = useState('Full-Time Remote Position');
  const [hiringBudget, setHiringBudget] = useState('100');
  const [hiringMessage, setHiringMessage] = useState('');
  const [submittingJobOffer, setSubmittingJobOffer] = useState(false);
  const [jobSuccess, setJobSuccess] = useState(false);

  const fetchPortfolioData = async () => {
    // Check if MongoDB / Backend API is operational
    try {
      const hRes = await fetch('/api/health');
      if (hRes.ok) {
        const hData = await hRes.json();
        setDbConnected(hData.nodeMode === 'MONGODB_ATLAS');
      }
    } catch (e) {
      setDbConnected(false);
    }

    // Load recent projects
    try {
      setLoadingProjs(true);
      const prRes = await fetch('/api/projects');
      if (prRes.ok) {
        const prData = await prRes.json();
        setProjectsList(prData.slice(0, 3)); // Display top 3 projects on Home
      }
    } catch (err) {
      console.warn('Unable to load projects from backend API:', err);
    } finally {
      setLoadingProjs(false);
    }

    // Load approved client/peer recommendations
    try {
      const fbRes = await fetch('/api/feedback');
      if (fbRes.ok) {
        const fbData = await fbRes.json();
        const approved = fbData.filter((x: any) => x.approved !== false);
        setTestimonials(approved.slice(0, 3));
      }
    } catch (e) {
      console.warn('Unable to load recommendations from backend API:', e);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  const triggerCVDownload = () => {
    const cvBody = `ISHIMWE FABRICE - SOFTWARE ENGINEER & CYBERSECURITY PORTFOLIO\n
Location: ${profile.location}
Email: ${profile.email}
Phone: ${profile.phoneNumbers.join(', ')}
Age: 20 Years Old
Education: ${profile.education} - A1 Diploma in Software Development
Availability: ${profile.availability}
Expected Salary: ${profile.expectedSalary}
\nTECHNICAL SPECIALTIES:\n- Full-Stack Software Engineering (JavaScript/TypeScript, Next.js, FastAPI, Node.js)\n- Cybersecurity Systems & Secure Architecture Hashing\n- Forex Market Technical Analytics`;

    const blob = new Blob([cvBody], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_Ishimwe_Fabrice.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const submitRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackAuthor || !feedbackComment) return;

    setSubmittingFeedback(true);
    setFeedbackSuccess(false);

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: feedbackAuthor,
          role: feedbackRole || 'Software Professional',
          rating: Number(feedbackRating),
          comment: feedbackComment
        })
      });

      if (res.ok) {
        setFeedbackSuccess(true);
        setFeedbackAuthor('');
        setFeedbackRole('');
        setFeedbackComment('');
        // Autoclose and refresh
        setTimeout(() => {
          setShowFeedbackModal(false);
          setFeedbackSuccess(false);
          fetchPortfolioData();
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to submit recommendation:', err);
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const submitJobOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hiringName || !hiringEmail || !hiringMessage) return;

    setSubmittingJobOffer(true);
    setJobSuccess(false);

    const fullMessage = `Engagement Model Selected: ${hiringType}\nExpected Budget Margin: $${hiringBudget} / Hour\nCorporate Entity: ${hiringCompany || 'Self-Represented'}\n\nProject Scope Details:\n${hiringMessage}`;

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: hiringName,
          email: hiringEmail,
          company: hiringCompany || 'Direct Client / Partner',
          inquiryType: `Hiring Offer: ${hiringType}`,
          message: fullMessage
        })
      });

      if (res.ok) {
        setJobSuccess(true);
        // Clear forms
        setHiringName('');
        setHiringEmail('');
        setHiringCompany('');
        setHiringMessage('');
        
        setTimeout(() => {
          setShowJobModal(false);
          setJobSuccess(false);
        }, 2200);
      }
    } catch (err) {
      console.error('Failed to submit job offer:', err);
    } finally {
      setSubmittingJobOffer(false);
    }
  };

  return (
    <div id="home-view" className="space-y-12">
      
      {/* 1. MINIMALIST PROFESSIONAL ELEGANT HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl bg-app-card border border-app-border p-8 sm:p-12 shadow-md hover:shadow-lg transition-all duration-300 dark:hover:border-app-accent/30 group">
        {/* Subtle grid and glowing radial circle decorations */}
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none transition-opacity duration-300 group-hover:opacity-[0.05]" 
          style={{
            backgroundImage: `radial-gradient(var(--accent-color) 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px'
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-app-accent/5 blur-[95px] pointer-events-none animate-pulse" />
        <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none animate-pulse" />
        
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20 shadow-xs animate-pulse">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Senior Roles & Freelance Tasks
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-app-text font-display leading-[1.15]">
            Designing <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">resilient web applications</span> & secure systems.
          </h2>

          <p className="text-base sm:text-lg text-app-muted font-sans leading-relaxed">
            I am <span className="text-app-text font-semibold">{profile.name}</span>, a professional full-stack engineer and cybersecurity enthusiast based in Kigali, Rwanda. I build scalable modern API systems, evaluate digital vulnerabilities from first-principles, and engineer clean client-side dashboards.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="hero-contact-cta"
              onClick={() => setActiveTab('contact')}
              className="flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-xl bg-app-accent hover:opacity-95 text-white transition-all cursor-pointer shadow-xs hover:-translate-y-0.5"
            >
              Get in Touch <ArrowRight size={14} />
            </button>
            <button
              id="hero-give-me-job"
              onClick={() => setActiveTab('contact')}
              className="flex items-center gap-2 px-6 py-3 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-md hover:shadow-lg transition-all cursor-pointer hover:-translate-y-0.5 border border-emerald-500/20 active:scale-95 duration-200"
            >
              <Briefcase size={14} className="animate-pulse" /> Give Me a Job
            </button>
            <button
              id="hero-download-cv"
              onClick={triggerCVDownload}
              className="flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-xl bg-app-card hover:bg-app-button-hover border border-app-border text-app-text transition-all cursor-pointer hover:-translate-y-0.5"
            >
              <FileDown size={14} /> Download CV
            </button>
          </div>
        </div>
      </section>

      {/* 2. CORE EXPERT PILLARS SECTION */}
      <section className="space-y-6">
        <div className="border-b border-app-border pb-3">
          <h3 className="text-lg font-bold text-app-text font-display">Core Competencies</h3>
          <p className="text-xs text-app-muted font-sans">Key domains of professional practice and software curation.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-app-card border border-app-border space-y-3">
            <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-lg w-fit">
              <Code size={20} />
            </div>
            <h4 className="font-bold text-sm tracking-tight text-app-text font-display">Full-Stack Development</h4>
            <p className="text-xs text-app-muted leading-relaxed font-sans">
              Developing modern responsive client-side architectures using Vite & React paired with high-performance Node.js and Python backend controllers.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-app-card border border-app-border space-y-3">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-lg w-fit">
              <Lock size={20} />
            </div>
            <h4 className="font-bold text-sm tracking-tight text-app-text font-display">Cybersecurity Hardening</h4>
            <p className="text-xs text-app-muted leading-relaxed font-sans">
              Threat audit evaluation, static code analyses, reliable session management, and securing user databases against standard OWASP injection vulnerabilities.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-app-card border border-app-border space-y-3">
            <div className="p-2.5 bg-indigo-500/10 text-indigo-500 rounded-lg w-fit">
              <Globe size={20} />
            </div>
            <h4 className="font-bold text-sm tracking-tight text-app-text font-display">Financial Technologies</h4>
            <p className="text-xs text-app-muted leading-relaxed font-sans">
              Creating custom automated market charting algorithms, risk management calculators, and technical statistics dashboards for active trading communities.
            </p>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC RECENT PROJECTS */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-app-border pb-3">
          <div>
            <h3 className="text-lg font-bold text-app-text font-display">Featured Work</h3>
            <p className="text-xs text-app-muted font-sans">Recent production-grade systems stored in the active project database.</p>
          </div>
          <button
            onClick={() => setActiveTab('projects')}
            className="text-xs font-semibold text-app-accent hover:underline flex items-center gap-1 cursor-pointer"
          >
            Explore All Projects <ArrowRight size={12} />
          </button>
        </div>

        {loadingProjs ? (
          <div className="p-16 text-center border border-dashed border-app-border rounded-xl bg-app-card/50 text-xs text-app-muted font-mono animate-pulse">
            LOADING DIGITAL REPOSITORY...
          </div>
        ) : projectsList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectsList.map((project) => (
              <div 
                key={project.id}
                className="bg-app-card border border-app-border rounded-xl overflow-hidden hover:border-app-accent/20 transition-all flex flex-col justify-between"
              >
                {project.image && (
                  <div className="aspect-video w-full overflow-hidden border-b border-app-border bg-app-bg relative">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                    />
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-black/75 text-white text-[9px] font-mono rounded select-none uppercase">
                      {project.status}
                    </span>
                  </div>
                )}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-sm text-app-text font-display line-clamp-1">{project.title}</h4>
                    <p className="text-xs text-app-muted leading-relaxed font-sans line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="pt-4 flex flex-wrap gap-1.5 border-t border-app-border/40">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-app-bg border border-app-border text-[9px] font-mono rounded text-app-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center border border-dashed border-app-border rounded-xl text-xs text-app-muted font-sans">
            No projects found in the system registry. Add a project from the Administrator panel.
          </div>
        )}
      </section>

      {/* 4. REAL DYNAMIC TESTIMONIALS / RECOMMENDATIONS */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-app-border pb-3">
          <div>
            <h3 className="text-lg font-bold text-app-text font-display">User Feedback & Testimonials</h3>
            <p className="text-xs text-app-muted font-sans font-normal">Feedback from clients, users, and collaborators who have worked with or used my software solutions.</p>
          </div>
          <button
            onClick={() => setShowFeedbackModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-app-accent hover:opacity-95 text-white cursor-pointer shadow-xs"
          >
            <PlusCircle size={14} /> Leave Feedback
          </button>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div 
                key={test.id}
                className="bg-app-card border border-app-border rounded-xl p-5 flex flex-col justify-between hover:border-app-accent/15 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} size={11} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xs text-app-muted italic font-sans leading-relaxed line-clamp-4">
                    "{test.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-app-border/40">
                  <div className="h-8 w-8 rounded-full bg-app-accent/10 flex items-center justify-center text-xs text-app-accent font-bold shrink-0">
                    {test.author.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-semibold text-xs text-app-text truncate">{test.author}</h5>
                    <p className="text-[10px] text-app-muted truncate">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-app-border rounded-xl text-xs text-app-muted font-sans">
            No feedback has been submitted yet. Be the first to share your experience using this software or working with me.
          </div>
        )}
      </section>

      {/* 5. GUESTBOOK TESTIMONIAL SUBMISSION MODAL */}
      <AnimatePresence>
        {showFeedbackModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-md bg-app-card border border-app-border rounded-xl shadow-xl p-6 space-y-4 font-sans select-text"
            >
              <div className="flex items-center justify-between pb-2 border-b border-app-border">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-app-accent" />
                  <h3 className="font-bold text-sm sm:text-base text-app-text font-display">
                    Leave Feedback
                  </h3>
                </div>
                <button
                  onClick={() => setShowFeedbackModal(false)}
                  className="p-1 rounded-full hover:bg-app-bg text-app-muted hover:text-app-text cursor-pointer transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              {feedbackSuccess ? (
                <div className="py-6 text-center space-y-3">
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-emerald-500/10 text-emerald-500">
                    <CheckCircle2 size={24} />
                  </span>
                  <h4 className="font-bold text-emerald-500 text-sm">Thank You!</h4>
                  <p className="text-xs text-app-muted leading-relaxed">
                    Your recommendation has been securely transmitted and recorded in our system.
                  </p>
                </div>
              ) : (
                <form onSubmit={submitRecommendation} className="space-y-3.5 text-xs">
                  
                  <div className="space-y-1">
                    <label className="font-semibold text-app-text">Name / Identity *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexis Pacifique"
                      value={feedbackAuthor}
                      onChange={(e) => setFeedbackAuthor(e.target.value)}
                      className="w-full px-3 py-2 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-lg text-app-text placeholder-app-muted/50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-app-text">Affiliated Title / Role</label>
                    <input
                      type="text"
                      placeholder="e.g. Technical Project Lead"
                      value={feedbackRole}
                      onChange={(e) => setFeedbackRole(e.target.value)}
                      className="w-full px-3 py-2 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-lg text-app-text placeholder-app-muted/50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-app-text">Overall Rating</label>
                    <select
                      value={feedbackRating}
                      onChange={(e) => setFeedbackRating(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-lg text-app-text"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Great)</option>
                      <option value="3">3 Stars (Good)</option>
                      <option value="2">2 Stars (Satisfactory)</option>
                      <option value="1">1 Star (Needs Improvement)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-app-text">Recommendation *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share a short statement on technical achievements or collaboration experience..."
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      className="w-full px-3 py-2 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-lg text-app-text resize-none placeholder-app-muted/50"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowFeedbackModal(false)}
                      className="px-4 py-2 border border-app-border hover:bg-app-bg rounded-lg text-app-text cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingFeedback}
                      className="px-4 py-2 bg-app-accent hover:opacity-95 text-white font-semibold rounded-lg cursor-pointer transition-colors"
                    >
                      {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                  </div>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. HIRE / GIVE ME JOB MODAL */}
      <AnimatePresence>
        {showJobModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-lg bg-app-card border border-app-border rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 font-sans select-text my-8"
            >
              <div className="flex items-center justify-between pb-3 border-b border-app-border">
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                    <Briefcase size={20} />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-app-text font-display">
                      Secure Fabrice's Software Service
                    </h3>
                    <p className="text-[11px] text-app-muted">Submit an automated corporate hiring or freelance proposal</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowJobModal(false)}
                  className="p-1 rounded-full hover:bg-app-bg text-app-muted hover:text-app-text cursor-pointer transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {jobSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-500 animate-bounce">
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-emerald-500 text-base font-display">PROPOSAL TRANSMITTED CERTIFIED!</h4>
                    <p className="text-xs text-app-muted leading-relaxed max-w-sm mx-auto">
                      Thank you for the hiring offer! Your inquiry of type <strong className="text-app-text">{hiringType}</strong> has been saved directly to Fabrice's message center.
                    </p>
                  </div>
                  <div className="bg-app-bg p-3.5 rounded-xl border border-app-border text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    STATUS: SECURE DELIVERY REGISTERED ✓
                  </div>
                </div>
              ) : (
                <form onSubmit={submitJobOffer} className="space-y-4 text-xs">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-bold text-app-text">Recruiter Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jean de Dieu / HR"
                        value={hiringName}
                        onChange={(e) => setHiringName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-xl text-app-text placeholder-app-muted/50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-bold text-app-text">Corporate / Recruiter Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. hr@agency.com"
                        value={hiringEmail}
                        onChange={(e) => setHiringEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-xl text-app-text placeholder-app-muted/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-bold text-app-text">Company name</label>
                      <input
                        type="text"
                        placeholder="e.g. ApexSecure Labs Ltd"
                        value={hiringCompany}
                        onChange={(e) => setHiringCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-xl text-app-text placeholder-app-muted/50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-bold text-app-text">Contract type</label>
                      <select
                        value={hiringType}
                        onChange={(e) => setHiringType(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-xl text-app-text"
                      >
                        <option value="Full-Time Remote Position">Full-Time Remote Position</option>
                        <option value="Part-Time Dev Engagement">Part-Time Dev Engagement</option>
                        <option value="Urgent 1-Sprint Contract">Urgent 1-Sprint Contract</option>
                        <option value="Specialized Cybersecurity Audit">Specialized Cybersecurity Audit</option>
                        <option value="Hourly Consultation">Hourly Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-app-text">Offered Budget Range</label>
                      <span className="text-emerald-500 font-bold font-mono px-2 py-0.5 bg-emerald-500/10 rounded-md text-[11px]">
                        ${hiringBudget} / Hour
                      </span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="150"
                      step="5"
                      value={hiringBudget}
                      onChange={(e) => setHiringBudget(e.target.value)}
                      className="w-full h-1.5 bg-app-border rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <div className="flex justify-between text-[10px] text-app-muted font-mono">
                      <span>$30/hr (Standard)</span>
                      <span>$90/hr (Expert)</span>
                      <span>$150+/hr (Premium Security)</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-app-text">Project description & requirements *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="e.g. We seek an elite react programmer to overhaul our client database secure layers and integrate API routes..."
                      value={hiringMessage}
                      onChange={(e) => setHiringMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-app-bg border border-app-border focus:border-app-accent focus:outline-none rounded-xl text-app-text resize-none placeholder-app-muted/50"
                    />
                  </div>

                  <div className="bg-app-bg p-3.5 rounded-xl border border-app-border flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-app-muted leading-relaxed">
                      By submitting this form, you acknowledge that Fabrice will receive this pre-arranged project packet. Standard response times are under 12 hours.
                    </p>
                  </div>

                  <div className="pt-2 flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowJobModal(false)}
                      className="px-4 py-2.5 border border-app-border hover:bg-app-bg rounded-xl text-app-text cursor-pointer transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingJobOffer}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl cursor-pointer transition-colors shadow-md flex items-center gap-2"
                    >
                      {submittingJobOffer ? 'Registering...' : 'Verify & Send Contract Offer'}
                    </button>
                  </div>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
