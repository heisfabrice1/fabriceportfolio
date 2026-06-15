import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star, MessageSquarePlus, Share2, Check, Sparkles, X, ArrowLeft } from 'lucide-react';
import { Testimonial } from '../types';
import { testimonialsData } from '../data';

export default function TestimonialsSection({ onBackHome }: { onBackHome?: () => void }) {
  const [list, setList] = useState<Testimonial[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Form Fields
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Fetch Testimonials on mount
  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/feedback');
      if (response.ok) {
        const data = await response.json();
        // Transform backend Feedback matching Testimonial shape if needed
        const formatted = data.map((item: any) => ({
          id: item.id || item._id,
          author: item.author,
          role: item.role || 'Visitor',
          company: item.company || 'External reviewer',
          avatarUrl: item.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100',
          text: item.comment,
          rating: Number(item.rating) || 5
        }));

        if (formatted.length > 0) {
          setList(formatted);
          return;
        }
      }
    } catch (err) {
      console.warn('API connection failed, loading static testimonials:', err);
    }
    // Fallback if API fails or is empty
    const staticFormatted = testimonialsData.map(t => ({
      id: t.id,
      author: t.author,
      role: t.role,
      company: t.company,
      avatarUrl: t.avatarUrl,
      text: t.text,
      rating: t.rating
    }));
    setList(staticFormatted);
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const prevSlide = () => {
    if (list.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    if (list.length === 0) return;
    setCurrentIndex((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  };

  const hrSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) {
      setStatusMessage({ type: 'error', text: "Please enter your Name and Comments to validate!" });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    try {
      const payload = {
        author,
        role: role ? `${role}${company ? ' at ' + company : ''}` : 'Visitor Guest',
        rating,
        comment
      };

      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setStatusMessage({ type: 'success', text: "Thank you! Your feedback has been registered and displayed live successfully." });
        setAuthor("");
        setRole("");
        setCompany("");
        setRating(5);
        setComment("");
        // Reload testimonials real-time
        await fetchTestimonials();
        // Hide form after delay
        setTimeout(() => {
          setShowForm(false);
          setStatusMessage(null);
        }, 2200);
      } else {
        const errData = await res.json();
        setStatusMessage({ type: 'error', text: errData.error || "Submission failure." });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: "Local network offline. Feel free to submit when ready." });
    } finally {
      setSubmitting(false);
    }
  };

  const activeTestimonial = list[currentIndex];

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full justify-between">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">User Feedback & Testimonials</h2>
          <p className="text-xs sm:text-sm text-app-muted">Feedback from clients, users, and collaborators who have worked with or used my software solutions.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
          {onBackHome && (
            <button
              id="btn-back-home-testimonials"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 shadow-xs"
            >
              <ArrowLeft size={13} />
              <span>Back to Home</span>
            </button>
          )}

          <button
            id="btn-reveal-feedback-form"
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg bg-app-accent/10 hover:bg-app-accent/20 border border-app-accent/20 text-app-accent cursor-pointer transition-all shrink-0"
          >
            <MessageSquarePlus size={14} />
            {showForm ? "Close Form View" : "Leave Feedback"}
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col justify-center py-2 h-full">
        {/* Toggle Form and Carousel overlays */}
        <AnimatePresence mode="wait">
          {showForm ? (
            <motion.div
              key="feedback-form-key"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl mx-auto bg-app-card border border-app-border rounded-xl p-5 sm:p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between border-b border-app-border pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-amber-500 animate-pulse" />
                  <h3 className="font-bold text-app-text text-sm sm:text-base font-display">Leave Feedback</h3>
                </div>
                <button 
                  id="btn-dismiss-review-form"
                  onClick={() => setShowForm(false)}
                  className="text-app-muted hover:text-app-text cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={hrSubmitFeedback} className="space-y-3 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-app-muted uppercase tracking-wider mb-1">Your Full Name *</label>
                    <input 
                      id="f-input-author"
                      type="text" 
                      required
                      placeholder="e.g., Hirwa Jean"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border focus:border-app-accent rounded-lg text-app-text"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-app-muted uppercase tracking-wider mb-1">Affiliation / Role</label>
                    <input 
                      id="f-input-role"
                      type="text" 
                      placeholder="e.g., Director of AI Integration"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border focus:border-app-accent rounded-lg text-app-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-app-muted uppercase tracking-wider mb-1">Company / Team Name</label>
                    <input 
                      id="f-input-company"
                      type="text" 
                      placeholder="e.g., APPEC Tech Labs"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border focus:border-app-accent rounded-lg text-app-text"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-app-muted uppercase tracking-wider mb-1">Star Assessment Rating</label>
                    <div className="flex items-center gap-1.5 h-8">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          id={`star-btn-${star}`}
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="text-amber-400 p-0.5 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star size={18} className={rating >= star ? "fill-amber-400" : "text-app-border"} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-app-muted uppercase tracking-wider mb-1">Your detailed comment *</label>
                  <textarea 
                    id="f-input-comment"
                    rows={3}
                    required
                    placeholder="Write a constructive reference about Ishimwe Fabrice's delivery quality, speed, communication or learning agility..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border focus:border-app-accent rounded-lg text-app-text font-sans resize-none"
                  />
                </div>

                {statusMessage && (
                  <div className={`p-2.5 text-xs rounded-lg flex items-center gap-2 ${
                    statusMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                  }`}>
                    {statusMessage.type === 'success' ? <Check size={14} className="shrink-0" /> : <X size={14} className="shrink-0" />}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <button
                  id="btn-feedback-submit"
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2 bg-app-accent hover:bg-app-accent/90 disabled:opacity-55 text-white text-xs font-bold rounded-lg cursor-pointer transition-all"
                >
                  {submitting ? 'Registering...' : 'Submit Feedback'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="carousel-core-key"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl mx-auto"
            >
              {list.length > 0 && activeTestimonial ? (
                <div className="relative overflow-hidden bg-app-card border border-app-border rounded-2xl p-6 sm:p-8 hover:border-app-accent/25 transition-all shadow-xs">
                  {/* Quoting backdrop markup */}
                  <div className="absolute right-6 top-6 text-app-accent/5 pointer-events-none">
                    <Quote size={90} />
                  </div>

                  <div className="space-y-4">
                    {/* Stars render */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                        <Star key={i} size={15} className="fill-amber-400 text-amber-400 shrink-0" />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm md:text-base text-app-text italic font-medium leading-relaxed font-sans relative z-10 antialiased">
                      "{activeTestimonial.text}"
                    </p>

                    <div className="pt-4 border-t border-app-border/40 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-app-border shrink-0 bg-app-bg">
                        <img 
                          src={activeTestimonial.avatarUrl} 
                          alt={activeTestimonial.author} 
                          className="w-full h-full object-cover shrink-0 grayscale hover:grayscale-0 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-app-text text-xs sm:text-sm font-display leading-tight">
                          {activeTestimonial.author}
                        </h4>
                        <p className="text-[10px] text-app-muted">
                          {activeTestimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-10 border border-dashed border-app-border text-center text-app-muted rounded-2xl text-xs">
                  No feedback has been submitted yet. Be the first to share your experience using this software or working with me.
                </div>
              )}

              {/* Sliders Controllers */}
              {list.length > 1 && (
                <div className="flex items-center justify-between mt-5 px-1">
                  {/* Indicators */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {list.map((_, idx) => (
                      <button
                        id={`review-indicator-dot-${idx}`}
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                          currentIndex === idx ? 'w-5 bg-app-accent' : 'w-1.5 bg-app-border hover:bg-app-muted'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id="btn-test-prev"
                      onClick={prevSlide}
                      className="p-2 rounded-lg bg-app-card hover:bg-app-bg border border-app-border text-app-text cursor-pointer hover:border-app-accent/25 transition-all shadow-xs shrink-0"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      id="btn-test-next"
                      onClick={nextSlide}
                      className="p-2 rounded-lg bg-app-card hover:bg-app-bg border border-app-border text-app-text cursor-pointer hover:border-app-accent/25 transition-all shadow-xs shrink-0"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
