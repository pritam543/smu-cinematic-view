import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import {
  Presentation,
  Menu,
  X,
  ArrowRight,
  Layers,
  MapPin,
  Globe,
  Cpu,
  TrendingUp,
  Bot,
  Users,
  Database,
  ArrowUpRight,
  PhoneCall,
  Mail,
  Sparkles,
  Send,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Zap,
  Award,
  Home as HomeIcon,
  Info,
  Grid,
  FolderKanban,
  MessageSquare,
  Star,
} from 'lucide-react';
import CodingBackground3D from '../components/CodingBackground3D';

const GOOGLE_SHEET_API = 'https://script.google.com/macros/s/AKfycbxMoA4qWshOfFMPtFjghmskdTIgYRs72gB9rWfIp6CzbADV25eIqmlU0NCPxesuhjwi/exec';

const SERVICES = [
  {
    title: 'Web & App Solutions',
    tag: 'FULL-STACK & MOBILE',
    desc: 'Custom high-speed websites, mobile apps, and business dashboards designed to convert visitors into loyal customers.',
    stack: ['React.js', 'Next.js', 'Flutter'],
    accent: 'from-sky-500 to-blue-600',
    pill: 'bg-sky-200/80 text-sky-900',
    icon: Globe,
  },
  {
    title: 'IT Strategic Consulting',
    tag: 'ARCHITECTURE & SCALE',
    desc: 'Expert technical guidance to upgrade legacy systems, choose the right tech stack, and scale your digital products efficiently.',
    stack: ['Cloud', 'System Design', 'DevOps'],
    accent: 'from-indigo-500 to-purple-600',
    pill: 'bg-indigo-200/80 text-indigo-900',
    icon: Cpu,
  },
  {
    title: 'Digital Growth & BEST SEO',
    tag: 'PERFORMANCE & LEADS',
    desc: 'Result-driven Google/Meta ads, high-ROI marketing, and SEO strategies to bring daily organic leads to your business.',
    stack: ['Technical SEO', 'Meta Ads', 'Analytics'],
    accent: 'from-pink-500 to-rose-600',
    pill: 'bg-pink-200/80 text-pink-900',
    icon: TrendingUp,
  },
  {
    title: 'AI Solutions',
    tag: 'INTELLIGENT AUTOMATION',
    desc: 'AI integrations, intelligent chatbots, and workflow automation tailored to specific business needs.',
    stack: ['LLM Agents', 'Python', 'Workflows'],
    accent: 'from-violet-500 to-indigo-600',
    pill: 'bg-violet-200/80 text-violet-900',
    icon: Bot,
  },
  {
    title: 'CRM Portals',
    tag: 'SALES & PIPELINES',
    desc: 'Lead management, customer tracking, follow-up workflows, and sales pipeline management.',
    stack: ['Lead Routing', 'Auto Follow-Up', 'Reports'],
    accent: 'from-teal-500 to-emerald-600',
    pill: 'bg-teal-200/80 text-teal-900',
    icon: Users,
  },
  {
    title: 'ERP Portals',
    tag: 'ENTERPRISE CONTROL',
    desc: 'Custom business management systems for operational workflows, reporting, and enterprise resource control.',
    stack: ['Django', 'Inventory', 'Finance'],
    accent: 'from-amber-500 to-orange-600',
    pill: 'bg-amber-200/80 text-amber-900',
    icon: Database,
  },
];

const PROJECTS = [
  {
    category: 'CRM PORTAL',
    title: 'Client Lead & Sales Pipeline CRM',
    desc: 'Centralized lead management portal with automated inquiry capture, agent assignment, follow-up reminders, and real-time conversion reports.',
    stack: ['React.js', 'Python / Node', 'REST API'],
    serviceTarget: 'CRM Portals',
    badgeColor: 'bg-sky-200 text-sky-950',
  },
  {
    category: 'ERP SUITE',
    title: 'Modular ERP & Operations Control System',
    desc: 'End-to-end inventory tracking, vendor billing, role-based staff permissions, and automated executive financial reports.',
    stack: ['Python', 'Django', 'PostgreSQL'],
    serviceTarget: 'ERP Portals',
    badgeColor: 'bg-indigo-200 text-indigo-950',
  },
  {
    category: 'AI AUTOMATION',
    title: 'AI Requirement Scoping & Support Bot',
    desc: 'Conversational AI assistant that analyzes client project requirements, recommends tech stacks, and generates instant estimates.',
    stack: ['Python FastAPI', 'LLM', 'React'],
    serviceTarget: 'AI Solutions',
    badgeColor: 'bg-pink-200 text-pink-950',
  },
  {
    category: 'WEB & BRANDING',
    title: 'Corporate & Architecture Portfolio Platforms',
    desc: 'High-speed, responsive web experiences with interactive project showcases, inquiry routing, and Core Web Vitals optimization.',
    stack: ['React.js', 'Tailwind', 'SEO'],
    serviceTarget: 'Web & App Solutions',
    badgeColor: 'bg-violet-200 text-violet-950',
  },
  {
    category: 'EDTECH PORTAL',
    title: 'School Admissions & TC Verification System',
    desc: 'Digital admission inquiry portal with instant Transfer Certificate verification and cloud spreadsheet synchronization.',
    stack: ['Vite', 'Cloud API', 'Security'],
    serviceTarget: 'Web & App Solutions',
    badgeColor: 'bg-teal-200 text-teal-950',
  },
  {
    category: 'DIGITAL GROWTH',
    title: 'High-ROI SEO & Lead Generation Funnel',
    desc: 'Technical SEO architecture paired with targeted Google and Meta ad landing pages delivering measurable daily business inquiries.',
    stack: ['Technical SEO', 'Meta Ads', 'Analytics'],
    serviceTarget: 'Digital Growth & BEST SEO',
    badgeColor: 'bg-amber-200 text-amber-950',
  },
];

const INITIAL_REVIEWS = [
  {
    client: 'Ar. Shashank Pare',
    company: 'Shree Bhargava Infrastructure & Development',
    project: 'Corporate Architecture & 3D Web Platform',
    rating: 5,
    review: 'SMU Vnex delivered an ultra-smooth, modern digital showcase for our architectural projects. Their engineering precision, clean UI, and timely execution exceeded expectations.',
    badge: 'ARCHITECTURE • WEB',
  },
  {
    client: 'St. Jude’s School Administration',
    company: 'St. Jude’s Higher Secondary School, Khargone',
    project: 'Admissions, Inquiry & TC Verification Portal',
    rating: 5,
    review: 'Our online admissions and Transfer Certificate verification workflow became completely seamless. Parents and staff can verify records in seconds without manual paperwork.',
    badge: 'EDTECH • CLOUD PORTAL',
  },
  {
    client: 'Shubham Atre',
    company: 'Live Events & Corporate Anchoring',
    project: 'Interactive Event Portfolio & Booking Site',
    rating: 5,
    review: 'The responsive design, fast load speed, and direct booking integration helped me convert corporate event inquiries effortlessly. Truly reliable tech partners in Indore.',
    badge: 'BRANDING • PORTFOLIO',
  },

];
const SCENE_NAV = [
  { label: 'Home', index: 0, icon: HomeIcon },
  { label: 'About Us', index: 1, icon: Info },
  { label: 'Services', index: 2, icon: Grid },
  { label: 'Projects', index: 3, icon: FolderKanban },
  { label: 'Careers', index: 4, icon: Briefcase },
  { label: 'Contact Us', index: 5, icon: MessageSquare },
  { label: 'Client Reviews', index: 6, icon: Star },
];

export default function Home() {
  const scrollTrackRef = useRef(null);
  const lenisRef = useRef(null);
  const isJumpingRef = useRef(false);
  const jumpTimerRef = useRef(null);

  const [activeScene, setActiveScene] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [sidebarWidth, setSidebarWidth] = useState(248);
  const isResizingRef = useRef(false);

  const startSidebarResize = (e) => {
    e.preventDefault();
    isResizingRef.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizingRef.current) return;
      const clamped = Math.min(360, Math.max(210, e.clientX));
      setSidebarWidth(clamped);
    };
    const handleMouseUp = () => {
      if (!isResizingRef.current) return;
      isResizingRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Web & App Solutions',
    subject: 'General Business Inquiry',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const [careerData, setCareerData] = useState({
    name: '',
    email: '',
    phone: '',
    track: 'Full Stack Web Development (React / Python)',
    experience: 'Student / Fresher',
    portfolio: '',
    message: '',
  });
  const [careerSubmitting, setCareerSubmitting] = useState(false);
  const [careerStatus, setCareerStatus] = useState('');

  const [visitorModalOpen, setVisitorModalOpen] = useState(false);
  const [visitorData, setVisitorData] = useState({
    name: '',
    contact: '',
    interest: 'Custom Software / Website Project',
  });
  const [visitorSubmitting, setVisitorSubmitting] = useState(false);
  const [visitorStatus, setVisitorStatus] = useState('');

  // Client Reviews State
  const [reviewsList, setReviewsList] = useState(INITIAL_REVIEWS);

  useEffect(() => {
    fetch(GOOGLE_SHEET_API)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviewsList([...data.reviews, ...INITIAL_REVIEWS]);
        }
      })
      .catch(() => {});
  }, []);

  const averageRating = (
    reviewsList.reduce((acc, item) => acc + (Number(item.rating) || 5), 0) /
    Math.max(1, reviewsList.length)
  ).toFixed(1);
  const [newReview, setNewReview] = useState({
    client: '',
    company: '',
    project: '',
    rating: 5,
    review: '',
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewStatus, setReviewStatus] = useState('');

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.client.trim() || !newReview.review.trim()) return;
    setReviewSubmitting(true);
    setReviewStatus('');

    const createdItem = {
      client: newReview.client.trim(),
      company: newReview.company.trim() || 'Verified Client Partner',
      project: newReview.project.trim() || 'Custom Digital Solution',
      rating: Number(newReview.rating) || 5,
      review: newReview.review.trim(),
      badge: 'VERIFIED CLIENT',
    };

    try {
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ formType: 'Review', ...createdItem }),
      });
    } catch {
      // ignore network error
    } finally {
      setReviewsList((prev) => [createdItem, ...prev]);
      setNewReview({ client: '', company: '', project: '', rating: 5, review: '' });
      setReviewStatus('Thank you! Your review is saved in our Google Sheet and live on the website.');
      setReviewSubmitting(false);
    }
  };

  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! Tell me what platform you want to build (Web/App, CRM, ERP, AI Solution, or SEO Growth) and I will outline the recommended stack, architecture & timeline.',
    },
  ]);
  const [sideAiInput, setSideAiInput] = useState('');
  const [sideAiExpanded, setSideAiExpanded] = useState(false);
  const [sideAiHistory, setSideAiHistory] = useState([
    { sender: 'bot', text: 'Ask SMU AI about Web, App, CRM, ERP or SEO...' },
  ]);
  const [sideAiLoading, setSideAiLoading] = useState(false);
  const sideChatScrollRef = useRef(null);

  useEffect(() => {
    if (sideChatScrollRef.current) {
      sideChatScrollRef.current.scrollTop = sideChatScrollRef.current.scrollHeight;
    }
  }, [sideAiHistory, sideAiLoading]);

  const handleSideAiSubmit = async (e) => {
    e.preventDefault();
    const q = sideAiInput.trim();
    if (!q) return;
    setSideAiInput('');
    setSideAiHistory((prev) => [...prev, { sender: 'user', text: q }]);
    setSideAiLoading(true);
    const lower = q.toLowerCase();
    let replyText = 'SMU Vnex Architecture: React.js + Tailwind Frontend, Python/Django or Node.js API & Cloud DB (3–5 Weeks). WhatsApp: +91 8435299100.';
    if (lower.includes('crm')) {
      replyText = 'CRM Scope: Automated Lead Capture, Sales Pipeline Stages, Follow-Up Reminders & Team Analytics (React + Node/Python, 3–4 Weeks).';
    } else if (lower.includes('erp')) {
      replyText = 'ERP Scope: Inventory Control, Vendor Billing, Role-Based Staff Access & Financial Dashboards (Python Django + PostgreSQL, 5–7 Weeks).';
    } else if (lower.includes('ai') || lower.includes('bot')) {
      replyText = 'AI Solution Scope: Custom LLM Workflow Automation, Smart Support Chatbot & API Integration (Python FastAPI + React, 2–4 Weeks).';
    } else if (lower.includes('seo') || lower.includes('marketing') || lower.includes('lead')) {
      replyText = 'Digital Growth Scope: Technical SEO Audit, Core Web Vitals Optimization & High-Converting Google/Meta Lead Funnels.';
    } else if (lower.includes('app') || lower.includes('mobile') || lower.includes('flutter')) {
      replyText = 'Mobile App Scope: Cross-Platform Android & iOS App with Push Notifications & Admin Dashboard (Flutter + Cloud API, 4–6 Weeks).';
    }
    setTimeout(() => {
      setSideAiHistory((prev) => [...prev, { sender: 'bot', text: replyText }]);
      setSideAiLoading(false);
    }, 350);
  };

  const goToScene = (sceneIndex) => {
    setMobileMenuOpen(false);
    setActiveScene(sceneIndex);

    if (window.innerWidth < 1024) {
      const targetEl = document.getElementById('mobile-scene-' + sceneIndex);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    isJumpingRef.current = true;
    const totalScenes = 7;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = (sceneIndex / (totalScenes - 1)) * maxScroll;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { immediate: true });
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    }

    if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = setTimeout(() => {
      isJumpingRef.current = false;
    }, 180);
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    let visitedLaterScenes = false;
    let visitorPromptShown = false;

    const onResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (window.innerWidth < 1024) {
        if (progress > 0.25) visitedLaterScenes = true;
        if (visitedLaterScenes && window.scrollY < 80 && !visitorPromptShown) {
          visitorPromptShown = true;
          setVisitorModalOpen(true);
        }
        return;
      }

      if (isJumpingRef.current) return;
      const nearest = Math.round(progress * 6);
      setActiveScene((prev) => (prev !== nearest ? nearest : prev));

      if (nearest >= 1) visitedLaterScenes = true;
      if (visitedLaterScenes && nearest === 0 && !visitorPromptShown) {
        visitorPromptShown = true;
        setVisitorModalOpen(true);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  const handleCardTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const x = relX / rect.width - 0.5;
    card.style.setProperty('--mx', relX.toFixed(0) + 'px');
    card.style.setProperty('--my', relY.toFixed(0) + 'px');
    card.style.transform = 'translateY(-6px) translateX(' + (x * 10).toFixed(1) + 'px)';
  };

  const resetCardTilt = (e) => {
    e.currentTarget.style.transform = '';
  };

  const selectServiceAndGo = (serviceTitle) => {
    setFormData((prev) => ({ ...prev, service: serviceTitle }));
    goToScene(5);
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    try {
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ formType: 'Inquiry', ...formData }),
      });
      setStatusMsg('Thank you, ' + formData.name + '! Your inquiry is saved and emailed to smunextech@gmail.com.');
      setFormData({
        name: '',
        email: '',
        service: 'Web & App Solutions',
        subject: 'General Business Inquiry',
        message: '',
      });
    } catch {
      setStatusMsg('Could not send right now. Please WhatsApp us on +91 8435299100.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCareerSubmit = async (e) => {
    e.preventDefault();
    setCareerSubmitting(true);
    setCareerStatus('');
    try {
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ formType: 'Career', ...careerData }),
      });
      setCareerStatus('Application received for ' + careerData.name + '! Saved & emailed to smunextech@gmail.com.');
      setCareerData({
        name: '',
        email: '',
        phone: '',
        track: 'Full Stack Web Development (React / Python)',
        experience: 'Student / Fresher',
        portfolio: '',
        message: '',
      });
    } catch {
      setCareerStatus('Submission error. Please email your resume to smunextech@gmail.com.');
    } finally {
      setCareerSubmitting(false);
    }
  };

  const handleVisitorSubmit = async (e) => {
    e.preventDefault();
    setVisitorSubmitting(true);
    setVisitorStatus('');
    try {
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ formType: 'Callback', ...visitorData }),
      });
      setVisitorStatus('Thank you, ' + visitorData.name + '! Our Indore desk will call you shortly.');
      setTimeout(() => setVisitorModalOpen(false), 1800);
    } catch {
      setVisitorStatus('Please connect directly on WhatsApp: +91 8435299100.');
    } finally {
      setVisitorSubmitting(false);
    }
  };

  const handleAiSubmit = async (e) => {
    e.preventDefault();
    const promptText = aiPrompt.trim();
    if (!promptText) return;

    setSideAiHistory((prev) => [...prev, { sender: 'user', text: promptText }]);
    setAiPrompt('');
    setAiLoading(true);

    const lower = promptText.toLowerCase();
    let replyText = 'SMU Vnex Architecture Estimate: React.js + Tailwind Frontend, Python/Django or Node.js REST API & Cloud Database (3–5 Weeks). WhatsApp: +91 8435299100.';
    if (lower.includes('crm')) {
      replyText = 'CRM Portal Blueprint: Lead Capture Engine, Agent Assignment, Follow-Up Alerts & Live Conversion Reports (3–4 Weeks).';
    } else if (lower.includes('erp')) {
      replyText = 'ERP Suite Blueprint: Inventory Management, Billing/Invoicing, Staff Permissions & Executive Reports (5–7 Weeks).';
    } else if (lower.includes('ai') || lower.includes('bot')) {
      replyText = 'AI Automation Blueprint: Custom AI Assistant, Document/Lead Processing & API Webhooks (2–4 Weeks).';
    } else if (lower.includes('seo') || lower.includes('marketing')) {
      replyText = 'Digital Growth Blueprint: Technical SEO Architecture, Speed Optimization & Targeted Ad Landing Pages.';
    }
    setTimeout(() => {
      setSideAiHistory((prev) => [...prev, { sender: 'bot', text: replyText }]);
      setAiLoading(false);
    }, 350);
  };

  const progressPercent = Math.round(((activeScene + 1) / 7) * 100);

  return (
    <div ref={scrollTrackRef} className="relative min-h-screen lg:h-[700vh] text-slate-950">
      <CodingBackground3D />

      {/* ANIMATED PASTEL VERTICAL LEFT NAVIGATION BAR */}
      <aside style={{ width: sidebarWidth + "px" }} className="hidden lg:flex fixed left-0 top-0 bottom-0 z-50 vertical-nav-rail flex-col justify-between py-6 px-4">
        <div>
          <div className="px-3 pb-4 mb-4 border-b border-pink-200/80">
            <span className="block text-base font-black tracking-tight bg-gradient-to-r from-pink-600 via-indigo-700 to-sky-600 bg-clip-text text-transparent">
              SMU VNEX
            </span>
            <span className="block text-[10px] font-mono font-bold tracking-[0.22em] text-slate-600 uppercase mt-0.5">
              TECHNOLOGIES
            </span>
          </div>

          <nav className="space-y-2">
            {SCENE_NAV.map((item) => {
              const IconComp = item.icon;
              const isActive = activeScene === item.index;
              return (
                <button
                  key={item.label}
                  onClick={() => goToScene(item.index)}
                  className={
                    isActive
                      ? 'group w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-extrabold tracking-wide transition-all duration-300 nav-btn-active translate-x-1.5 scale-[1.02]'
                      : 'group nav-btn-idle w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-extrabold tracking-wide text-slate-700'
                  }
                >
                  <span className="flex items-center gap-3">
                    <IconComp
                      className={
                        isActive
                          ? 'w-4 h-4 transition-transform duration-300 group-hover:rotate-12 text-white'
                          : 'w-4 h-4 transition-transform duration-300 group-hover:rotate-12 text-pink-500 group-hover:text-indigo-600'
                      }
                    />
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={
                      isActive
                        ? 'w-1.5 h-1.5 rounded-full transition-all duration-300 bg-amber-200 scale-125'
                        : 'w-1.5 h-1.5 rounded-full transition-all duration-300 bg-transparent group-hover:bg-pink-400'
                    }
                  />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-pink-200/80">
          {/* Larger VS Code Sidebar Style Embedded AI Chat Box */}
          <div className="copilot-box-hover rounded-2xl bg-white/95 border border-indigo-200 p-3 shadow-md">
            <div className="flex items-center justify-between gap-1 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold text-indigo-950 uppercase">
                <Bot className="w-4 h-4 text-pink-600 shrink-0" />
                SMU AI
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSideAiExpanded((v) => !v)}
                  className="px-2 py-0.5 rounded-md bg-indigo-100 text-[10px] font-mono font-bold text-indigo-800 hover:bg-indigo-200 transition-colors"
                >
                  {sideAiExpanded ? 'Shrink' : 'Tall'}
                </button>
                <button
                  type="button"
                  onClick={() => setAiOpen(true)}
                  title="Open Full Expanded AI Modal"
                  className="px-2 py-0.5 rounded-md bg-pink-100 text-[10px] font-mono font-bold text-pink-700 hover:bg-pink-200 transition-colors"
                >
                  Expand
                </button>
              </div>
            </div>

            <div
              ref={sideChatScrollRef}
              onWheel={(e) => e.stopPropagation()}
              className={(sideAiExpanded ? 'h-64' : 'h-36') + ' transition-all duration-300 overflow-y-auto overscroll-contain scene-scroll space-y-2 text-xs leading-relaxed text-slate-800 bg-gradient-to-br from-indigo-50/90 to-pink-50/80 rounded-xl p-2.5 mb-2.5 border border-indigo-100'}
            >
              {sideAiHistory.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.sender === 'user'
                      ? 'bg-indigo-700 text-white px-2.5 py-1.5 rounded-xl ml-4 text-[11px] font-medium shadow-2xs'
                      : 'bg-white/95 text-slate-800 px-2.5 py-1.5 rounded-xl mr-2 text-[11px] border border-pink-200/80'
                  }
                >
                  {m.text}
                </div>
              ))}
              {sideAiLoading && (
                <div className="font-mono text-[11px] text-pink-600 animate-pulse px-1">
                  Analyzing architecture...
                </div>
              )}
            </div>

            <form onSubmit={handleSideAiSubmit} className="flex items-center gap-1.5">
              <input
                type="text"
                value={sideAiInput}
                onChange={(e) => setSideAiInput(e.target.value)}
                placeholder="Ask AI project scope..."
                className="w-full min-w-0 px-3 py-2 rounded-xl bg-pink-50/80 border border-pink-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
              />
              <button
                type="submit"
                disabled={sideAiLoading}
                aria-label="Send to AI"
                className="p-2 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-700 text-white hover:opacity-95 shrink-0 shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <Link
            to="/corporate-deck"
            className="group w-full flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-gradient-to-r from-amber-300 via-pink-200 to-sky-200 hover:from-pink-300 hover:to-indigo-300 text-slate-950 text-xs font-black shadow-sm border border-pink-300/60 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Presentation className="w-4 h-4 text-indigo-800 group-hover:scale-110 transition-transform" />
            <span>Corporate Deck</span>
          </Link>

          <div className="bg-white/80 rounded-xl p-2.5 border border-indigo-100">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-600 mb-1.5">
              <span>STAGE 0{activeScene + 1}/07</span>
              <span className="text-pink-600">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-indigo-600 transition-all duration-500 rounded-full"
                style={{ width: progressPercent + '%' }}
              />
            </div>
          </div>
        </div>

        {/* VS Code Right-Edge Drag Handle (Max 360px Mobile Width) */}
        <div
          onMouseDown={startSidebarResize}
          title="Drag to resize sidebar (max 360px)"
          className="absolute top-0 right-0 bottom-0 w-1.5 cursor-col-resize hover:bg-pink-500/60 active:bg-indigo-600 transition-colors flex items-center justify-center group"
        >
          <span className="w-1 h-10 rounded-full bg-pink-400/60 group-hover:bg-white transition-colors" />
        </div>
      </aside>

      {/* MOBILE NAV BUTTON */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="p-3 rounded-2xl bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow-lg"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-y-0 left-0 w-60 z-50 vertical-nav-rail p-5 flex flex-col justify-between">
          <div className="space-y-2 mt-4">
            <div className="pb-3 mb-3 border-b border-pink-200">
              <span className="block text-base font-black text-indigo-950">SMU VNEX</span>
              <span className="block text-[10px] font-mono font-bold text-pink-600">TECHNOLOGIES</span>
            </div>
            {SCENE_NAV.map((item) => (
              <button
                key={item.label}
                onClick={() => goToScene(item.index)}
                className={
                  activeScene === item.index
                    ? 'block w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all nav-btn-active'
                    : 'block w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-slate-800 hover:bg-white'
                }
              >
                {item.label}
              </button>
            ))}
          </div>
          <Link
            to="/corporate-deck"
            className="block text-center btn-magnetic w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-600 text-white font-extrabold text-xs"
          >
            Corporate Deck
          </Link>
        </div>
      )}

      {/* LOCKED 100VH STAGE */}
      <div style={isDesktop ? { paddingLeft: (sidebarWidth + 32) + "px" } : undefined} className="relative lg:sticky lg:top-0 min-h-screen lg:h-screen w-full overflow-visible lg:overflow-hidden z-10 flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-16 lg:gap-0 pt-20 pb-16 lg:py-0 px-5 sm:px-8 lg:pr-10">
        {/* ================= SCENE 0: HERO ================= */}
        {(!isDesktop || activeScene === 0) && (
          <section id="mobile-scene-0" key="scene-0" className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flow-item flow-delay-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 text-white font-mono text-xs font-bold tracking-wider uppercase mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-200"></span>
                SMU VNEX TECHNOLOGIES • INDORE
              </div>

              <h1 className="flow-item flow-delay-2 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-[1.08] mb-5">
                Transforming Careers <br />
                <span className="bg-gradient-to-r from-indigo-700 via-blue-700 to-pink-600 bg-clip-text text-transparent">
                  Through Technology
                </span>
              </h1>

              <p className="flow-item flow-delay-3 text-base sm:text-lg text-slate-800 font-medium max-w-xl leading-relaxed mb-7">
                Join SMU Vnex's mentorship program to work on real-world IT client systems and platforms. Engineering enterprise web, mobile, AI, CRM & ERP solutions from Central India.
              </p>

              <div className="flow-item flow-delay-4 flex flex-wrap items-center gap-4 mb-8">
                <button
                  onClick={() => goToScene(5)}
                  className="btn-magnetic inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-700 to-pink-600 hover:from-indigo-800 hover:to-pink-700 text-white font-bold text-sm shadow-lg transition-all"
                >
                  <span>Discuss Your Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/corporate-deck"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-pink-100 hover:bg-pink-200 text-pink-950 border border-pink-300 font-bold text-sm shadow-sm transition-colors"
                >
                  <Layers className="w-4 h-4 text-pink-700" />
                  <span>View Corporate Deck</span>
                </Link>
              </div>

              <div className="flow-item flow-delay-5 inline-flex items-center gap-3 font-mono text-xs sm:text-sm font-extrabold tracking-[0.22em] text-indigo-950 uppercase bg-white/90 px-4 py-2 rounded-xl border border-pink-200">
                <span>BUILD SMARTER</span>
                <span className="text-pink-600">•</span>
                <span className="text-teal-800">GROW FASTER</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-3 group card-pastel rounded-3xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-indigo-200 text-indigo-950 font-mono text-[11px] font-bold">
                    PRODUCTION TECH STACK
                  </span>
                  <Code2 className="w-5 h-5 text-indigo-700" />
                </div>
                <h3 className="hover-gradient-text text-lg font-extrabold text-slate-950 mb-2">
                  Full-Stack Enterprise Architecture
                </h3>
                <p className="text-xs text-slate-700 mb-3">
                  Scalable cloud systems, RESTful APIs, and responsive interfaces built for speed.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Python', 'Django', 'Node.js', 'AI Agents', 'CRM / ERP'].map((tech) => (
                    <span
                      key={tech}
                      className="tech-chip px-2.5 py-1 rounded-lg bg-gradient-to-r from-indigo-900 to-slate-900 text-indigo-100 text-xs font-mono font-bold cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-4 group card-pastel rounded-2xl p-5">
                  <Zap className="w-5 h-5 text-pink-600 mb-2" />
                  <span className="block text-2xl font-black text-slate-950">6 Domains</span>
                  <span className="text-xs font-semibold text-slate-700">Web, AI, CRM, ERP & SEO</span>
                </div>
                <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-5 group card-pastel rounded-2xl p-5">
                  <Award className="w-5 h-5 text-teal-700 mb-2" />
                  <span className="block text-2xl font-black text-slate-950">Indore HQ</span>
                  <span className="text-xs font-semibold text-slate-700">Live Mentorship & Delivery</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 1: ABOUT US & LEADERSHIP ================= */}
        {(!isDesktop || activeScene === 1) && (
          <section id="mobile-scene-1" key="scene-1" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="flow-item flow-delay-1 flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-pink-700">
                  Corporate Profile & Leadership
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mt-1">
                  About SMU Vnex Technologies
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 text-white text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" />
                Headquartered in Indore, Madhya Pradesh
              </span>
            </div>

            <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-2 group card-pastel rounded-3xl p-6 sm:p-7 mb-5">
              <h3 className="hover-gradient-text text-xl sm:text-2xl font-extrabold text-slate-950 mb-2">
                Engineering Tomorrow's Platforms Today
              </h3>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                SMU Vnex Technologies is an end-to-end enterprise software engineering and digital transformation firm. We specialize in building high-performance React web platforms, secure API architectures, and conversion-focused digital systems. From custom web development to full-scale digital growth, we deliver robust, scalable solutions tailored precisely to your business objectives.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mb-5">
              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-3 group card-pastel rounded-3xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="hover-icon-pop w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-black flex items-center justify-center">SP</div>
                  <span className="px-3 py-1 rounded-full bg-sky-200 text-sky-950 font-mono text-xs font-bold">Founder</span>
                </div>
                <h4 className="hover-gradient-text text-lg font-extrabold text-slate-950">Sakshi Pare</h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mt-2">
                  "Leads business strategy, client relationships, and the company's vision for digital growth."
                </p>
              </div>

              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-4 group card-pastel rounded-3xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="hover-icon-pop w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-black flex items-center justify-center">SB</div>
                  <span className="px-3 py-1 rounded-full bg-indigo-200 text-indigo-950 font-mono text-xs font-bold">Co-Founder</span>
                </div>
                <h4 className="hover-gradient-text text-lg font-extrabold text-slate-950">Shashank Bhargava</h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mt-2">
                  "Supports technology planning, project execution, and the delivery of digital solutions."
                </p>
              </div>

              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-5 group card-pastel rounded-3xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="hover-icon-pop w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-white font-black flex items-center justify-center">VN</div>
                  <span className="px-3 py-1 rounded-full bg-pink-200 text-pink-950 font-mono text-xs font-bold">Management Head</span>
                </div>
                <h4 className="hover-gradient-text text-lg font-extrabold text-slate-950">Vidhi Naramdeo</h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mt-2">
                  "Driving operational excellence, structured execution, and high-performance cross-functional coordination."
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-4 group card-pastel rounded-2xl p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-950">Vijay Chourey</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-200 text-sky-950 font-mono text-[11px] font-bold">Team Lead</span>
                </div>
                <p className="text-xs text-slate-700">Technical Lead & Engineering Operations</p>
              </div>
              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-5 group card-pastel rounded-2xl p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-950">Shubham Kanungo</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-200 text-pink-950 font-mono text-[11px] font-bold">Project Mgmt</span>
                </div>
                <p className="text-xs text-slate-700">Driving Delivery • Managing Client Success</p>
              </div>
              <div onMouseMove={handleCardTilt} onMouseLeave={resetCardTilt} className="flow-item flow-delay-6 group card-pastel rounded-2xl p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-950">Pritam Carpenter</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-200 text-indigo-950 font-mono text-[11px] font-bold">Full Stack Dev</span>
                </div>
                <p className="text-xs text-slate-700">React.js, Python, Django Systems</p>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 2: 6 CLIENT IT SERVICES ================= */}
        {(!isDesktop || activeScene === 2) && (
          <section id="mobile-scene-2" key="scene-2" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="flow-item flow-delay-1 flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-indigo-800">
                  Client IT Services
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mt-1">
                  Core Technology Domains
                </h2>
              </div>
              <span className="text-xs font-bold text-pink-950 bg-pink-200/90 px-3.5 py-1.5 rounded-full">
                Engineered for Speed, Security & Scalability
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((srv, idx) => {
                const IconComp = srv.icon;
                const delayClass = 'flow-item flow-delay-' + ((idx % 6) + 1) + ' group card-pastel rounded-3xl p-6 flex flex-col justify-between';
                return (
                  <div
                    key={srv.title}
                    onMouseMove={handleCardTilt}
                    onMouseLeave={resetCardTilt}
                    className={delayClass}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={'font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ' + srv.pill}>
                          {srv.tag}
                        </span>
                        <div className={'hover-icon-pop w-9 h-9 rounded-xl bg-gradient-to-br ' + srv.accent + ' text-white flex items-center justify-center'}>
                          <IconComp className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="hover-gradient-text text-lg font-extrabold text-slate-950 mb-1.5">{srv.title}</h3>
                      <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-3">{srv.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {srv.stack.map((st) => (
                          <span key={st} className="tech-chip px-2 py-0.5 rounded-md bg-indigo-950/10 text-indigo-950 font-mono text-[11px] font-bold cursor-default">
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => selectServiceAndGo(srv.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-pink-700 hover:text-indigo-800 transition-colors"
                    >
                      <span>Explore Domain</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ================= SCENE 3: REAL-WORLD CLIENT PROJECTS ================= */}
        {(!isDesktop || activeScene === 3) && (
          <section id="mobile-scene-3" key="scene-3" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="flow-item flow-delay-1 flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-pink-700">
                  Production Portfolio & Case Studies
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mt-1">
                  Real-World Client Projects
                </h2>
              </div>
              <span className="text-xs font-bold text-indigo-950 bg-indigo-200/90 px-3.5 py-1.5 rounded-full">
                Live Systems Engineered & Deployed from Indore
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROJECTS.map((proj, idx) => {
                const delayClass = 'flow-item flow-delay-' + ((idx % 6) + 1) + ' group card-pastel rounded-3xl p-6 flex flex-col justify-between';
                return (
                  <div
                    key={proj.title}
                    onMouseMove={handleCardTilt}
                    onMouseLeave={resetCardTilt}
                    className={delayClass}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={'font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ' + proj.badgeColor}>
                          {proj.category}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-emerald-700">● LIVE</span>
                      </div>
                      <h3 className="hover-gradient-text text-lg font-extrabold text-slate-950 mb-1.5">
                        {proj.title}
                      </h3>
                      <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-3">
                        {proj.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {proj.stack.map((st) => (
                          <span key={st} className="tech-chip px-2 py-0.5 rounded-md bg-indigo-950/10 text-indigo-950 font-mono text-[11px] font-bold cursor-default">
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => selectServiceAndGo(proj.serviceTarget)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-pink-700 hover:text-indigo-800 transition-colors"
                    >
                      <span>Build Similar Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ================= SCENE 4: CAREERS APPLICATION FORM ================= */}
        {(!isDesktop || activeScene === 4) && (
          <section id="mobile-scene-4" key="scene-4" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="flow-item flow-delay-1 card-pastel rounded-3xl p-6 sm:p-9">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="flow-item flow-delay-2 lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-200 text-teal-950 font-mono text-xs font-bold uppercase">
                    <Briefcase className="w-3.5 h-3.5" />
                    Careers & Tech Incubation
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
                    Transforming Careers Through Technology
                  </h2>
                  <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                    Join SMU Vnex's mentorship program to build live React.js, Python, Django & AI platforms alongside our engineering leads.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm font-semibold text-slate-800">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Direct Mentorship from Path Holders & Core Squad</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Forwarded directly to smunextech@gmail.com</span>
                    </li>
                  </ul>
                </div>

                <div className="flow-item flow-delay-3 lg:col-span-7 bg-white/80 border border-pink-200 rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg font-black text-slate-950 mb-4">Apply for Mentorship / Internship</h3>
                  <form onSubmit={handleCareerSubmit} className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={careerData.name}
                        onChange={(e) => setCareerData({ ...careerData, name: e.target.value })}
                        placeholder="Full Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                      <input
                        type="email"
                        required
                        value={careerData.email}
                        onChange={(e) => setCareerData({ ...careerData, email: e.target.value })}
                        placeholder="Email Address *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        required
                        value={careerData.phone}
                        onChange={(e) => setCareerData({ ...careerData, phone: e.target.value })}
                        placeholder="WhatsApp / Mobile Number *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                      <select
                        value={careerData.track}
                        onChange={(e) => setCareerData({ ...careerData, track: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      >
                        <option value="Full Stack Web Development (React / Python)">Full Stack Web (React / Python)</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="AI & Automation Engineering">AI & Automation Engineering</option>
                        <option value="Digital Marketing & SEO">Digital Marketing & SEO</option>
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <select
                        value={careerData.experience}
                        onChange={(e) => setCareerData({ ...careerData, experience: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      >
                        <option value="Student / Fresher">Student / Fresher</option>
                        <option value="0–1 Year Experience">0–1 Year Experience</option>
                        <option value="1–3 Years Experience">1–3 Years Experience</option>
                      </select>
                      <input
                        type="text"
                        value={careerData.portfolio}
                        onChange={(e) => setCareerData({ ...careerData, portfolio: e.target.value })}
                        placeholder="GitHub / LinkedIn Link"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                    </div>

                    <textarea
                      rows="2"
                      value={careerData.message}
                      onChange={(e) => setCareerData({ ...careerData, message: e.target.value })}
                      placeholder="Brief note about your skills..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-pink-50/60 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                    />

                    <button
                      type="submit"
                      disabled={careerSubmitting}
                      className="btn-magnetic w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-700 hover:from-pink-700 hover:to-indigo-800 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                    >
                      <span>{careerSubmitting ? 'Sending...' : 'Submit Career Application'}</span>
                      <Send className="w-4 h-4" />
                    </button>

                    {careerStatus && (
                      <p className="text-xs font-bold text-teal-900 bg-teal-100 border border-teal-300 rounded-xl px-3 py-2 text-center">
                        {careerStatus}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 5: QUICK CONNECT, CONTACT FORM & FOOTER ================= */}
        {(!isDesktop || activeScene === 5) && (
          <section id="mobile-scene-5" key="scene-5" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-3.5">
                <div className="flow-item flow-delay-1 mb-2">
                  <span className="font-mono text-xs font-bold tracking-widest uppercase text-pink-700">Quick Connect</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-950">Get In Touch With SMU Vnex</h2>
                </div>

                <a
                  href="https://wa.me/918435299100"
                  target="_blank"
                  rel="noreferrer"
                  className="flow-item flow-delay-2 group card-pastel rounded-2xl p-4 flex items-center gap-3.5 block"
                >
                  <div className="hover-icon-pop w-10 h-10 rounded-xl bg-emerald-200 text-emerald-900 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono font-bold uppercase text-slate-600">WhatsApp / Call</span>
                    <span className="block text-sm font-extrabold text-slate-950">+91 8435299100, +91 95845 52255</span>
                  </div>
                </a>

                <a
                  href="mailto:smunextech@gmail.com"
                  onMouseMove={handleCardTilt}
                  onMouseLeave={resetCardTilt}
                  className="flow-item flow-delay-3 group card-pastel rounded-2xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="hover-icon-pop w-10 h-10 rounded-xl bg-sky-200 text-sky-900 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-mono font-bold uppercase text-slate-600">Official Email</span>
                      <span className="hover-gradient-text block text-sm font-extrabold text-slate-950">smunextech@gmail.com</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-sky-700 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <a
                  href="https://instagram.com/smunextech"
                  target="_blank"
                  rel="noreferrer"
                  onMouseMove={handleCardTilt}
                  onMouseLeave={resetCardTilt}
                  className="flow-item flow-delay-4 group card-pastel rounded-2xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="hover-icon-pop w-10 h-10 rounded-xl bg-gradient-to-br from-pink-200 to-rose-300 text-pink-900 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </div>
                    <div>
                      <span className="block text-[11px] font-mono font-bold uppercase text-slate-600">Instagram Official</span>
                      <span className="hover-gradient-text block text-sm font-extrabold text-slate-950">@smunextech</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-pink-700 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <div className="flow-item flow-delay-4 card-pastel rounded-2xl p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-pink-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] font-mono font-bold uppercase text-slate-600">Indore Headquarters</span>
                      <span className="block text-xs font-bold text-slate-950">
                        B-57, MIG Colony, RSS Nagar, Indore - 452011
                      </span>
                      <a
                        href="https://maps.google.com/?q=B-57,+MIG+Colony,+RSS+Nagar,+Indore+-+452011"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-1.5 text-xs font-bold text-indigo-800 hover:underline"
                      >
                        View Office on Map →
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setAiOpen(true)}
                  className="flow-item flow-delay-5 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-600 to-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start AI Requirement Chat</span>
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="flow-item flow-delay-3 card-pastel rounded-3xl p-6 sm:p-7">
                  <h3 className="text-xl font-black text-slate-950 mb-4">Send Inquiry Message</h3>
                  <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Full Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Email Address *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                    </div>

                    <textarea
                      rows="3"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Enter your message here... *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                    />

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-magnetic w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-700 to-pink-600 hover:from-indigo-800 hover:to-pink-700 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <span>{submitting ? 'Sending to Email...' : 'Send Inquiry Message'}</span>
                      <Send className="w-4 h-4" />
                    </button>

                    {statusMsg && (
                      <p className="text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 rounded-xl px-3 py-2 text-center">
                        {statusMsg}
                      </p>
                    )}
                  </form>

                  <div className="mt-4 pt-3 border-t border-pink-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
                    <span>© 2026 SMU Vnex Technologies. All rights reserved.</span>
                    <span className="font-mono text-pink-700">BUILD SMARTER • GROW FASTER</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
        {/* ================= SCENE 6: CLIENTS & THEIR REVIEWS ================= */}
        {(!isDesktop || activeScene === 6) && (
          <section id="mobile-scene-6" key="scene-6" className="max-w-6xl mx-auto w-full lg:max-h-[88vh] lg:overflow-y-auto scene-scroll pr-1">
            <div className="flow-item flow-delay-1 flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-pink-700">
                  Trusted Partners & Testimonials
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mt-1">
                  Clients &amp; Their Reviews
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/90 text-amber-950 border border-amber-300 text-xs font-extrabold">
                <Star className="w-4 h-4 fill-amber-500 text-amber-600" />
                <span>{averageRating}/5 Average Client Satisfaction ({reviewsList.length} Reviews)</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Cols: Client Review Cards */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {reviewsList.map((rev, idx) => {
                  const delayClass = 'flow-item flow-delay-' + ((idx % 6) + 1) + ' group card-pastel rounded-3xl p-5 flex flex-col justify-between';
                  return (
                    <div
                      key={rev.client + '-' + idx}
                      onMouseMove={handleCardTilt}
                      onMouseLeave={resetCardTilt}
                      className={delayClass}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="font-mono text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-indigo-200/80 text-indigo-950">
                            {rev.badge}
                          </span>
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: rev.rating }).map((_, sIdx) => (
                              <Star key={sIdx} className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                            ))}
                          </div>
                        </div>

                        <p className="text-slate-800 text-xs sm:text-sm leading-relaxed italic mb-4">
                          &ldquo;{rev.review}&rdquo;
                        </p>
                      </div>

                      <div className="pt-3 border-t border-pink-200/70">
                        <h4 className="hover-gradient-text text-sm font-extrabold text-slate-950">
                          {rev.client}
                        </h4>
                        <span className="block text-[11px] font-semibold text-slate-600">
                          {rev.company}
                        </span>
                        <span className="block text-[10px] font-mono font-bold text-pink-700 mt-0.5">
                          Delivered: {rev.project}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right 5 Cols: Submit Client Review Form */}
              <div className="lg:col-span-5">
                <div className="flow-item flow-delay-3 card-pastel rounded-3xl p-6">
                  <span className="inline-block font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-pink-200 text-pink-950 mb-2">
                    CLIENT FEEDBACK DESK
                  </span>
                  <h3 className="text-xl font-black text-slate-950 mb-1">
                    Share Your Experience
                  </h3>
                  <p className="text-xs text-slate-700 mb-4">
                    Worked with SMU Vnex Technologies? Post your feedback for our engineering team.
                  </p>

                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={newReview.client}
                      onChange={(e) => setNewReview({ ...newReview, client: e.target.value })}
                      placeholder="Your Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                    />
                    <input
                      type="text"
                      value={newReview.company}
                      onChange={(e) => setNewReview({ ...newReview, company: e.target.value })}
                      placeholder="Company / Organization Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={newReview.project}
                        onChange={(e) => setNewReview({ ...newReview, project: e.target.value })}
                        placeholder="Project Built (e.g. CRM)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                      />
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-200 text-sm font-bold text-amber-800 focus:outline-none focus:border-indigo-700"
                      >
                        <option value={5}>★★★★★ (5/5)</option>
                        <option value={4}>★★★★☆ (4/5)</option>
                        <option value={3}>★★★☆☆ (3/5)</option>
                        <option value={2}>★★☆☆☆ (2/5)</option>
                        <option value={1}>★☆☆☆☆ (1/5)</option>
                      </select>
                    </div>
                    <textarea
                      rows="3"
                      required
                      value={newReview.review}
                      onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                      placeholder="Write your review about our work & support... *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
                    />
                    <button
                      type="submit"
                      disabled={reviewSubmitting}
                      className="btn-magnetic w-full py-3 rounded-2xl bg-gradient-to-r from-pink-600 to-indigo-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
                    >
                      <span>{reviewSubmitting ? 'Publishing...' : 'Publish Client Review'}</span>
                      <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                    </button>

                    {reviewStatus && (
                      <p className="text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 rounded-xl px-3 py-2 text-center">
                        {reviewStatus}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* RETURN-TO-HERO TRUSTABLE VISITOR MODAL */}
      {visitorModalOpen && (
        <div className="fixed inset-0 z-50 bg-indigo-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-sky-50 via-white to-pink-50 rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-pink-300 relative">
            <button
              onClick={() => setVisitorModalOpen(false)}
              aria-label="Close"
              className="absolute top-5 right-5 p-2 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-950"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 font-mono text-[11px] font-bold mb-3">
              <ShieldCheck className="w-4 h-4" />
              VERIFIED INDORE ENGINEERING DESK • 100% PRIVACY
            </div>

            <h3 className="text-2xl font-black text-slate-950 mb-2">
              Need Direct Technical Guidance?
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed mb-5">
              We noticed you explored our services and engineering teams. Leave your details for a direct, no-obligation callback from our Indore office (<strong>B-57, MIG Colony, RSS Nagar</strong>). We never spam or share your contact information.
            </p>

            <form onSubmit={handleVisitorSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={visitorData.name}
                onChange={(e) => setVisitorData({ ...visitorData, name: e.target.value })}
                placeholder="Your Full Name *"
                className="w-full px-4 py-3 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
              />
              <input
                type="text"
                required
                value={visitorData.contact}
                onChange={(e) => setVisitorData({ ...visitorData, contact: e.target.value })}
                placeholder="Email or WhatsApp Number *"
                className="w-full px-4 py-3 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
              />
              <select
                value={visitorData.interest}
                onChange={(e) => setVisitorData({ ...visitorData, interest: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
              >
                <option value="Custom Software / Website Project">Custom Software / Website Project</option>
                <option value="CRM / ERP / AI Automation">CRM / ERP / AI Automation</option>
                <option value="Digital Growth & SEO">Digital Growth & SEO</option>
                <option value="Mentorship / Internship Program">Mentorship / Internship Program</option>
              </select>

              <button
                type="submit"
                disabled={visitorSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-700 hover:from-pink-700 hover:to-indigo-800 text-white font-bold text-sm shadow-lg transition-all"
              >
                {visitorSubmitting ? 'Connecting...' : 'Request Official Callback'}
              </button>

              <p className="text-[11px] text-slate-600 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                Direct inquiry routed strictly to smunextech@gmail.com
              </p>

              {visitorStatus && (
                <p className="text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 rounded-xl px-4 py-2.5 text-center">
                  {visitorStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* AI REQUIREMENT ASSISTANT MODAL */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 bg-indigo-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-sky-50 via-white to-pink-50 rounded-3xl max-w-xl w-full p-7 shadow-2xl border border-pink-300 relative">
            <button
              onClick={() => setAiOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-950"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-700 text-white flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950">SMU Vnex AI Requirement Assistant</h3>
                <p className="text-xs text-slate-600">Instant Architecture & Project Estimation</p>
              </div>
            </div>

            <div className="h-80 overflow-y-auto overscroll-contain scene-scroll bg-indigo-50/70 rounded-2xl p-4 space-y-3 text-sm border border-pink-200 mb-4">
              {sideAiHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    msg.sender === 'user'
                      ? 'bg-indigo-800 text-white p-3 rounded-xl ml-8'
                      : 'bg-white p-3.5 rounded-xl border border-pink-200 text-slate-900 mr-6'
                  }
                >
                  {msg.text}
                </div>
              ))}
              {aiLoading && <div className="text-xs font-mono text-pink-700">Analyzing architecture...</div>}
            </div>

            <form onSubmit={handleAiSubmit} className="flex gap-2">
              <input
                type="text"
                required
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., Custom CRM portal for 50 sales agents..."
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:border-indigo-700"
              />
              <button type="submit" className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-700 text-white font-bold text-sm">
                Scope
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}













