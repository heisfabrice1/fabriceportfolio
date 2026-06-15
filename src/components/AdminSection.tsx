import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, ShieldCheck, Lock, LogIn, LogOut, Check, X, 
  Trash2, Mail, MessageSquare, Plus, Edit, RefreshCw, BarChart2, Calendar, Link, BookOpen, Layers, CheckCircle2, Clock, ArrowLeft
} from 'lucide-react';
import { Project, Message, Feedback } from '../types';

export default function AdminSection({ onBackHome }: { onBackHome?: () => void }) {
  const [authToken, setAuthToken] = useState<string | null>(() => localStorage.getItem('admin_token'));
  const [adminUser, setAdminUser] = useState<string | null>(() => localStorage.getItem('admin_user'));
  
  // Login Form States
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Admin Operational States
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'projects' | 'messages' | 'feedbacks'>('analytics');
  const [stats, setStats] = useState({
    totalProjects: 0,
    completedProjects: 0,
    pendingProjects: 0,
    feedbackCount: 0,
    messagesCount: 0
  });

  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [messagesList, setMessagesList] = useState<Message[]>([]);
  const [feedbacksList, setFeedbacksList] = useState<Feedback[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Project Form States (For Add AND Edit)
  const [editingProj, setEditingProj] = useState<Project | null>(null);
  const [pId, setPId] = useState("");
  const [pTitle, setPTitle] = useState("");
  const [pDescription, setPDescription] = useState("");
  const [pLongDescription, setPLongDescription] = useState("");
  const [pStatus, setPStatus] = useState<'Completed' | 'Pending'>('Completed');
  const [pCompletionDate, setPCompletionDate] = useState("");
  const [pImage, setPImage] = useState("");
  const [pTags, setPTags] = useState("");
  const [pFeatures, setPFeatures] = useState("");
  const [pGithubUrl, setPGithubUrl] = useState("");
  const [pDemoUrl, setPDemoUrl] = useState("");
  
  const [actionSuccessMsg, setActionSuccessMsg] = useState("");
  const [actionErrorMsg, setActionErrorMsg] = useState("");
  const [submittingProject, setSubmittingProject] = useState(false);

  // Auto-clear helper for success dialog lines
  useEffect(() => {
    if (actionSuccessMsg) {
      const timer = setTimeout(() => setActionSuccessMsg(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [actionSuccessMsg]);

  // Fetch administrator metrics
  const fetchAdminStats = async (token: string) => {
    try {
      const res = await fetch('/api/stats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const d = await res.json();
        setStats(d);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loadDataCore = async (token: string) => {
    setLoadingData(true);
    try {
      // 1. Fetch Projects
      const resProj = await fetch('/api/projects');
      if (resProj.ok) {
        const dProj = await resProj.json();
        setProjectsList(dProj);
      }

      // 2. Fetch Messages
      const resMsg = await fetch('/api/messages', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (resMsg.ok) {
        const dMsg = await resMsg.json();
        setMessagesList(dMsg);
      }

      // 3. Fetch Feedbacks
      const resFeed = await fetch('/api/feedback', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (resFeed.ok) {
        const dFeed = await resFeed.json();
        setFeedbacksList(dFeed);
      }
    } catch (e) {
      console.error('Error refreshing admin payloads', e);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      fetchAdminStats(authToken);
      loadDataCore(authToken);
    }
  }, [authToken]);

  // Handle Login submission
  const hrHandleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput || !passwordInput) {
      setLoginError("Credentials are required.");
      return;
    }

    setLoginLoading(true);
    setLoginError("");

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput })
      });

      if (response.ok) {
        const resData = await response.json();
        const token = resData.token;
        const user = resData.username;
        
        localStorage.setItem('admin_token', token);
        localStorage.setItem('admin_user', user);
        setAuthToken(token);
        setAdminUser(user);
        setUsernameInput("");
        setPasswordInput("");
      } else {
        const errData = await response.json();
        setLoginError(errData.error || "Execution error during handshake signature.");
      }
    } catch (err) {
      setLoginError("Authentic connection offline. Check port routing variables.");
    } finally {
      setLoginLoading(false);
    }
  };

  const hrHandleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setAuthToken(null);
    setAdminUser(null);
  };

  // Manage Message State Marking Read
  const hrMarkMsgRead = async (msgId: string) => {
    if (!authToken) return;
    try {
      const res = await fetch(`/api/messages/${msgId}/read`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        setActionSuccessMsg("Message marked as read successfully.");
        await fetchAdminStats(authToken);
        await loadDataCore(authToken);
      }
    } catch (e: any) {
      setActionErrorMsg(e.message);
    }
  };

  // Manage Feedback deletion
  const hrDeleteFeedback = async (feedId: string) => {
    if (!authToken) return;
    if (!confirm("Are you sure you want to permanently delete this feedback?")) return;

    try {
      const res = await fetch(`/api/feedback/${feedId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        setActionSuccessMsg("Feedback record removed successfully.");
        await fetchAdminStats(authToken);
        await loadDataCore(authToken);
      }
    } catch (e: any) {
      setActionErrorMsg(e.message);
    }
  };

  // Select project for editing
  const handleEditSelect = (proj: Project) => {
    setEditingProj(proj);
    setPId(proj.id);
    setPTitle(proj.title);
    setPDescription(proj.description);
    setPLongDescription(proj.longDescription || "");
    setPStatus(proj.status);
    setPCompletionDate(proj.completionDate || "");
    setPImage(proj.image);
    setPTags(proj.tags ? proj.tags.join(', ') : "");
    setPFeatures(proj.features ? proj.features.join(', ') : "");
    setPGithubUrl(proj.githubUrl || "");
    setPDemoUrl(proj.demoUrl || "");
  };

  const handleResetProjectForm = () => {
    setEditingProj(null);
    setPId("");
    setPTitle("");
    setPDescription("");
    setPLongDescription("");
    setPStatus("Completed");
    setPCompletionDate("");
    setPImage("");
    setPTags("");
    setPFeatures("");
    setPGithubUrl("");
    setPDemoUrl("");
  };

  // Project mutation submission
  const hrHandleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle || !pDescription) {
      setActionErrorMsg("Please provide a valid Title and Summary!");
      return;
    }
    if (!authToken) return;

    setSubmittingProject(true);
    setActionErrorMsg("");
    setActionSuccessMsg("");

    const tagsArray = pTags ? pTags.split(',').map(s => s.trim()).filter(Boolean) : [];
    const featuresArray = pFeatures ? pFeatures.split(',').map(s => s.trim()).filter(Boolean) : [];

    const projectPayload = {
      id: pId || 'proj-' + Math.floor(Math.random() * 10000000),
      title: pTitle,
      description: pDescription,
      longDescription: pLongDescription || pDescription,
      status: pStatus,
      completionDate: pCompletionDate || "2026",
      image: pImage || "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=400&h=300",
      tags: tagsArray,
      features: featuresArray,
      githubUrl: pGithubUrl,
      demoUrl: pDemoUrl
    };

    try {
      const url = editingProj ? `/api/projects/${editingProj.id}` : '/api/projects';
      const method = editingProj ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(projectPayload)
      });

      if (res.ok) {
        setActionSuccessMsg(editingProj ? "Project successfully modernized!" : "Brand new project registered live!");
        handleResetProjectForm();
        await fetchAdminStats(authToken);
        await loadDataCore(authToken);
      } else {
        const dErr = await res.json();
        setActionErrorMsg(dErr.error || "Database rejection during commit.");
      }
    } catch (err: any) {
      setActionErrorMsg("Gateway database offline.");
    } finally {
      setSubmittingProject(false);
    }
  };

  // Delete project
  const hrDeleteProject = async (projId: string) => {
    if (!authToken) return;
    if (!confirm("Are you sure you want to permanently delete this engineering project? This is irreversible.")) return;

    try {
      const res = await fetch(`/api/projects/${projId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        setActionSuccessMsg("Project removed from live repositories database successfully.");
        await fetchAdminStats(authToken);
        await loadDataCore(authToken);
      }
    } catch (e: any) {
      setActionErrorMsg(e.message);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col h-full font-sans">
      {/* Dynamic Navigation Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-app-text font-display">Administration Console</h2>
          <p className="text-xs sm:text-sm text-app-muted">Configure live databases, audit customer logs, and modify custom projects.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
          {onBackHome && (
            <button
              id="btn-back-home-admin"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-app-muted hover:text-app-text bg-app-card hover:bg-app-button-hover border border-app-border rounded-xl cursor-pointer transition-all shrink-0 shadow-xs"
            >
              <ArrowLeft size={13} />
              <span>Back to Home</span>
            </button>
          )}

          {authToken && (
            <button
              id="btn-admin-logout"
              onClick={hrHandleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/20 rounded-lg cursor-pointer transition-all shrink-0"
            >
              <LogOut size={13} />
              Logout Secure Node
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!authToken ? (
          /* HIGH SECURITY LOGIN DECK */
          <motion.div
            key="login-view-key"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center py-6"
          >
            <div className="max-w-md w-full bg-app-card border border-app-border rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="text-center space-y-2">
                <div className="mx-auto p-3.5 bg-app-accent/10 text-app-accent rounded-full border border-app-accent/20 w-fit shrink-0">
                  <Lock size={28} className="animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-app-text font-display uppercase tracking-wider">Secure Node Entry-Point</h3>
                <p className="text-xs text-app-muted leading-relaxed">
                  Provide credentials authorized under secure cryptography keys to enter parameters.
                </p>
              </div>

              <form onSubmit={hrHandleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-app-muted block">Administrator Username</label>
                  <input 
                    id="admin-username-input"
                    type="text"
                    required
                    placeholder="Enter username (e.g. admin)"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-app-bg border border-app-border rounded-xl focus:border-app-accent focus:outline-none text-app-text"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-app-muted block">Secure Password Key</label>
                  <input 
                    id="admin-password-input"
                    type="password"
                    required
                    placeholder="Enter security password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-app-bg border border-app-border rounded-xl focus:border-app-accent focus:outline-none text-app-text font-sans"
                  />
                </div>

                {loginError && (
                  <div className="p-2.5 rounded-lg text-rose-500 bg-rose-500/10 border border-rose-500/20 text-xs font-mono font-bold text-center">
                    GPG ERR: {loginError}
                  </div>
                )}

                <button
                  id="btn-admin-login-submit"
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-2.5 bg-app-accent hover:bg-app-accent/90 disabled:opacity-55 text-white text-xs font-bold rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <LogIn size={14} />
                  {loginLoading ? 'Signing Handshake...' : 'Authenticate Signature Key'}
                </button>
              </form>


            </div>
          </motion.div>
        ) : (
          /* LIVE ACTIVE WORKSPACE CABINET */
          <motion.div
            key="dashboard-view-key"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col space-y-6"
          >
            {/* Top Stat Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 shrink-0">
              <div className="p-4 bg-app-card border border-app-border rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-app-muted block leading-none">TOTAL REPOSITORIES</span>
                <span className="text-xl font-bold text-app-text font-display">{stats.totalProjects}</span>
              </div>
              <div className="p-4 bg-app-card border border-app-border rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-app-muted block leading-none">COMPLETED BUILDS</span>
                <span className="text-xl font-bold text-emerald-500 font-display">{stats.completedProjects}</span>
              </div>
              <div className="p-4 bg-app-card border border-app-border rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-app-muted block leading-none">PENDING SPRINT LIST</span>
                <span className="text-xl font-bold text-amber-500 font-display">{stats.pendingProjects}</span>
              </div>
              <div className="p-4 bg-app-card border border-app-border rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-app-muted block leading-none">CONTACT INBOX</span>
                <span className="text-xl font-bold text-blue-500 font-display">{stats.messagesCount}</span>
              </div>
              <div className="p-4 bg-app-card border border-app-border rounded-xl space-y-1 col-span-2 md:col-span-1">
                <span className="text-[10px] font-mono text-app-muted block leading-none">FEEDBACK LOGS</span>
                <span className="text-xl font-bold text-purple-500 font-display">{stats.feedbackCount}</span>
              </div>
            </div>

            {/* Sub-Tabs Selector row */}
            <div className="flex border-b border-app-border overflow-x-auto gap-1 pb-px shrink-0 scrollbar-none">
              {(['analytics', 'projects', 'messages', 'feedbacks'] as const).map((subtab) => (
                <button
                  id={`admin-btn-tab-${subtab}`}
                  key={subtab}
                  onClick={() => setActiveSubTab(subtab)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 rounded-t-lg transition-all cursor-pointer ${
                    activeSubTab === subtab 
                      ? 'border-app-accent bg-app-accent/5 text-app-accent font-bold' 
                      : 'border-transparent text-app-muted hover:text-app-text hover:bg-app-card'
                  }`}
                >
                  {subtab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Display success / error banner bars */}
            {(actionSuccessMsg || actionErrorMsg) && (
              <div className="p-3 text-xs font-mono font-bold rounded-lg shrink-0 flex items-center gap-2">
                {actionSuccessMsg && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 w-full p-2.5 rounded-lg flex items-center gap-2">
                    <Check size={14} className="shrink-0 animate-bounce" />
                    <span>SUCCESS_TX: {actionSuccessMsg}</span>
                  </div>
                )}
                {actionErrorMsg && (
                  <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 w-full p-2.5 rounded-lg flex items-center gap-2">
                    <X size={14} className="shrink-0" />
                    <span>ERROR_TX: {actionErrorMsg}</span>
                  </div>
                )}
              </div>
            )}

            {/* Work Content Swapper Frame */}
            <div className="flex-1 overflow-y-auto min-h-0 pr-1">
              {loadingData ? (
                <div className="py-20 text-center font-mono text-xs text-app-muted animate-pulse uppercase tracking-wider">
                  Retrieving diagnostic databases records...
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {/* ANALYTICS PREVIEW TAB */}
                  {activeSubTab === 'analytics' && (
                    <motion.div 
                      key="subtab-analytics" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-app-card border border-app-border rounded-xl p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-app-accent uppercase font-display">
                          <BarChart2 size={14} /> Systems Server Telemetry
                        </div>
                        <p className="text-xs text-app-muted leading-relaxed">
                          Your full-stack application routing systems are compiled successfully. Flatfile databases are functioning properly, ensuring zero-configuration high performance and offline-proof endurance acrossEast African edge nodes.
                        </p>

                        <div className="pt-3 border-t border-app-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] font-mono leading-none">
                          <div className="p-3 bg-app-bg border border-app-border rounded-lg flex justify-between">
                            <span className="text-app-muted">ACTIVE SERVER MODULE:</span>
                            <span className="text-app-text font-bold uppercase">Express LTS</span>
                          </div>
                          <div className="p-3 bg-app-bg border border-app-border rounded-lg flex justify-between">
                            <span className="text-app-muted">SYSTEM RE ENCRYPTION KEY:</span>
                            <span className="text-app-text font-bold uppercase">RSA-4096</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* PROJECTS CRUD PANEL TAB */}
                  {activeSubTab === 'projects' && (
                    <motion.div 
                      key="subtab-projects" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-5"
                    >
                      {/* Left: Project Form (7 Columns wide on desktop) */}
                      <form onSubmit={hrHandleProjectSubmit} className="lg:col-span-6 bg-app-card border border-app-border rounded-xl p-5 space-y-4 h-fit">
                        <div className="flex items-center justify-between border-b border-app-border pb-3">
                          <h4 className="font-bold text-app-text text-xs sm:text-sm font-display uppercase tracking-wider">
                            {editingProj ? `Modernize Project Specs` : `Bootstrap New Project`}
                          </h4>
                          {editingProj && (
                            <button
                              id="btn-quit-edit"
                              type="button"
                              onClick={handleResetProjectForm}
                              className="text-xs text-rose-500 hover:underline cursor-pointer"
                            >
                              Reset Form
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Project ID (Unique)</label>
                            <input 
                              id="admin-p-id"
                              type="text" 
                              placeholder="e.g. proj-custom" 
                              disabled={!!editingProj}
                              value={pId}
                              onChange={(e) => setPId(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text disabled:opacity-45"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Project Title *</label>
                            <input 
                              id="admin-p-title"
                              type="text" 
                              placeholder="e.g. Atlas Database Audit" 
                              required
                              value={pTitle}
                              onChange={(e) => setPTitle(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] uppercase font-bold text-app-muted">Summary Paragraph *</label>
                          <input 
                            id="admin-p-desc"
                            type="text" 
                            placeholder="Brief project hook statement..." 
                            required
                            value={pDescription}
                            onChange={(e) => setPDescription(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] uppercase font-bold text-app-muted">Long Technical Overview</label>
                          <textarea 
                            id="admin-p-longdesc"
                            rows={3}
                            placeholder="Complete diagnostic and design scope specifications details..." 
                            value={pLongDescription}
                            onChange={(e) => setPLongDescription(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Build Status</label>
                            <select 
                              id="admin-p-status"
                              value={pStatus}
                              onChange={(e) => setPStatus(e.target.value as 'Completed' | 'Pending')}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text cursor-pointer"
                            >
                              <option value="Completed" className="bg-app-card text-app-text">Completed</option>
                              <option value="Pending" className="bg-app-card text-app-text">Pending</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Completion Date</label>
                            <input 
                              id="admin-p-date"
                              type="text" 
                              placeholder="e.g. May 2026" 
                              value={pCompletionDate}
                              onChange={(e) => setPCompletionDate(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Tags (Comma Separated)</label>
                            <input 
                              id="admin-p-tags"
                              type="text" 
                              placeholder="Next.js, Tailwind, Express" 
                              value={pTags}
                              onChange={(e) => setPTags(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Core Features (Comma Separated)</label>
                            <input 
                              id="admin-p-features"
                              type="text" 
                              placeholder="JWT audits, API proxies" 
                              value={pFeatures}
                              onChange={(e) => setPFeatures(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Source URL (Github)</label>
                            <input 
                              id="admin-p-github"
                              type="text" 
                              placeholder="https://github.com/..." 
                              value={pGithubUrl}
                              onChange={(e) => setPGithubUrl(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase font-bold text-app-muted">Sandbox Demo URL</label>
                            <input 
                              id="admin-p-demo"
                              type="text" 
                              placeholder="https://demo-link.io" 
                              value={pDemoUrl}
                              onChange={(e) => setPDemoUrl(e.target.value)}
                              className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text font-sans"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] uppercase font-bold text-app-muted">Thumnail Image URL</label>
                          <input 
                            id="admin-p-image"
                            type="text" 
                            placeholder="https://images.unsplash.com/..." 
                            value={pImage}
                            onChange={(e) => setPImage(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-app-bg border border-app-border rounded-lg text-app-text font-sans"
                          />
                        </div>

                        <button
                          id="btn-admin-submit-project"
                          type="submit"
                          disabled={submittingProject}
                          className="w-full py-2 bg-app-accent hover:bg-app-accent/90 disabled:opacity-50 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <Plus size={14} />
                          {submittingProject ? 'Saving changes...' : editingProj ? 'Commit modernist updates' : 'Push new specs live'}
                        </button>
                      </form>

                      {/* Right: Active Project Repository List (5 Columns wide on desktop) */}
                      <div className="lg:col-span-6 bg-app-card border border-app-border rounded-xl p-5 space-y-3">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-app-accent block font-mono">Active Database Repositories ({projectsList.length})</span>
                        
                        <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                          {projectsList.map((proj) => (
                            <div 
                              key={proj.id}
                              className="p-3.5 bg-app-bg border border-app-border rounded-lg flex items-center justify-between gap-3 group hover:border-app-accent/20 transition-all font-sans"
                            >
                              <div className="space-y-1 truncate pr-2">
                                <div className="flex items-center gap-2">
                                  <h5 className="font-bold text-app-text text-sm truncate font-display">{proj.title}</h5>
                                  {proj.status === 'Completed' ? (
                                    <span className="text-[8px] bg-emerald-500/15 text-emerald-500 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono uppercase font-semibold">Done</span>
                                  ) : (
                                    <span className="text-[8px] bg-amber-500/15 text-amber-500 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono uppercase font-semibold">Pending</span>
                                  )}
                                </div>
                                <p className="text-[11px] text-app-muted truncate">{proj.description}</p>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  id={`btn-admin-edit-${proj.id}`}
                                  onClick={() => handleEditSelect(proj)}
                                  className="p-1.5 bg-app-card hover:bg-app-button-hover text-app-muted hover:text-indigo-400 border border-app-border hover:border-indigo-400/20 rounded cursor-pointer transition-all"
                                  title="Edit project"
                                >
                                  <Edit size={12} />
                                </button>
                                <button
                                  id={`btn-admin-del-${proj.id}`}
                                  onClick={() => hrDeleteProject(proj.id)}
                                  className="p-1.5 bg-app-card hover:bg-app-button-hover text-app-muted hover:text-rose-400 border border-app-border hover:border-rose-400/20 rounded cursor-pointer transition-all"
                                  title="Delete project"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* MESSAGES / INQUIRIES LIST TAB */}
                  {activeSubTab === 'messages' && (
                    <motion.div 
                      key="subtab-messages" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] uppercase font-bold text-app-accent font-mono block">Inbound Inquiries Register ({messagesList.length} items)</span>
                      </div>

                      <div className="space-y-3">
                        {messagesList.length > 0 ? (
                          messagesList.map((msg) => (
                            <div 
                              key={msg.id}
                              className={`p-4 rounded-xl border border-app-border shadow-xs space-y-3 transition-colors ${
                                msg.read ? 'bg-app-card/60 border-app-border/70' : 'bg-app-card border-l-4 border-l-amber-500'
                              }`}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-app-border/40 pb-2.5">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h5 className="font-bold text-app-text text-sm sm:text-base font-display">{msg.name}</h5>
                                    {msg.company && (
                                      <span className="text-[10px] bg-app-bg text-app-muted px-2 py-0.5 rounded border border-app-border">{msg.company}</span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-3 text-[10px] font-mono text-app-muted">
                                    <a href={`mailto:${msg.email}`} className="hover:text-app-accent hover:underline">{msg.email}</a>
                                    <span className="text-[9px] uppercase font-bold text-app-accent bg-app-accent/5 px-2 py-0.5 rounded border border-app-accent/15">{msg.inquiryType}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="text-[10px] font-mono text-app-muted">{new Date(msg.createdAt).toLocaleString()}</span>
                                  {!msg.read && (
                                    <button
                                      id={`btn-read-msg-${msg.id}`}
                                      onClick={() => hrMarkMsgRead(msg.id)}
                                      className="px-2.5 py-1 text-[10px] font-mono font-bold text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 rounded cursor-pointer"
                                    >
                                      Mark read
                                    </button>
                                  )}
                                </div>
                              </div>
                              <p className="text-xs sm:text-sm text-app-text font-medium leading-relaxed leading-normal whitespace-pre-wrap">
                                {msg.message}
                              </p>
                            </div>
                          ))
                        ) : (
                          <div className="p-12 border border-dashed border-app-border rounded-xl text-center text-xs text-app-muted">
                            No incoming inquiries logged inside secure memory database logs.
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* VISITOR FEEDBACKS PANEL TAB */}
                  {activeSubTab === 'feedbacks' && (
                    <motion.div 
                      key="subtab-feedbacks" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <span className="text-[10px] uppercase font-bold text-app-accent font-mono block">User Feedback Ledger ({feedbacksList.length} reviews)</span>

                      <div className="space-y-2.5">
                        {feedbacksList.length > 0 ? (
                          feedbacksList.map((feed) => (
                            <div 
                              key={feed.id}
                              className="p-4 bg-app-card border border-app-border rounded-xl flex items-center justify-between gap-4 font-sans"
                            >
                              <div className="space-y-1.5 pr-2 flex-1">
                                <div className="flex items-center gap-2.5">
                                  <h5 className="font-bold text-app-text text-sm sm:text-base font-display">{feed.author}</h5>
                                  <span className="text-[10px] text-app-muted">({feed.role})</span>
                                </div>
                                <p className="text-xs sm:text-sm text-app-text italic">"{feed.comment}"</p>
                                <span className="text-[10px] font-mono text-amber-500 font-bold block">★ {feed.rating} STARS</span>
                              </div>

                              <button
                                id={`btn-admin-del-feed-${feed.id}`}
                                onClick={() => hrDeleteFeedback(feed.id)}
                                className="p-2 bg-app-bg hover:bg-app-button-hover text-app-muted hover:text-rose-500 border border-app-border hover:border-rose-500/20 rounded-lg cursor-pointer shrink-0 transition-colors"
                                title="Delete Feedback"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className="p-12 border border-dashed border-app-border rounded-xl text-center text-xs text-app-muted font-sans">
                            No visitor feedbacks submitted into memory nodes.
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
