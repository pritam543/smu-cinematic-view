import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Layers,
  Globe,
  Cpu,
  TrendingUp,
  Bot,
  Users,
  Database,
  MapPin,
  Mail,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import CodingBackground3D from '../components/CodingBackground3D';

const DECK_SLIDES = [
  {
    id: '01',
    tag: 'SLIDE 01 / 05 • CORPORATE OVERVIEW',
    title: 'SMU Vnex Technologies',
    subtitle: 'Enterprise Digital Engineering & Tech Incubation — Indore, MP',
    description:
      'SMU Vnex Technologies is an end-to-end enterprise software engineering and digital transformation firm headquartered in Indore, Madhya Pradesh. We build high-performance React web platforms, secure Python/Django API architectures, and conversion-focused digital systems.',
    highlights: [
      'High-Reliability Full-Stack Web & Mobile Platforms',
      'Enterprise CRM, ERP & AI Workflow Automation',
      'Real-World Mentorship & Tech Incubation Program',
    ],
    badge: 'BUILD SMARTER • GROW FASTER',
  },
  {
    id: '02',
    tag: 'SLIDE 02 / 05 • LEADERSHIP & SQUAD',
    title: 'Our Path Holders & Engineering Squad',
    subtitle: 'Structured Execution & High-Performance Engineering',
    description:
      'Driven by experienced leadership and a dedicated full-stack engineering squad delivering scalable client platforms on time.',
    team: [
      { name: 'Sakshi Pare', role: 'Founder', note: 'Business strategy, client relationships & digital growth vision' },
      { name: 'Shashank Bhargava', role: 'Co-Founder', note: 'Technology planning, execution & digital delivery' },
      { name: 'Vidhi Naramdeo', role: 'Management Head', note: 'Operational excellence & cross-functional coordination' },
      { name: 'Vijay Chourey', role: 'Team Lead', note: 'Technical Lead & Engineering Operations' },
      { name: 'Shubham Kanungo', role: 'Project Management', note: 'Driving Delivery & Client Success' },
      { name: 'Pritam Carpenter', role: 'Full Stack Developer', note: 'React.js, Python, Django Systems' },
    ],
    badge: 'CENTRAL INDIA TECH LEADERS',
  },
  {
    id: '03',
    tag: 'SLIDE 03 / 05 • CLIENT IT SERVICES',
    title: '6 Core Technology Domains',
    subtitle: 'Engineered for Speed, Absolute Security & Effortless Scalability',
    domains: [
      { name: 'Web & App Solutions', desc: 'High-speed websites, mobile apps & business dashboards', icon: 'globe' },
      { name: 'IT Strategic Consulting', desc: 'Legacy upgrades, tech stack architecture & scaling', icon: 'cpu' },
      { name: 'Digital Growth & BEST SEO', desc: 'Google/Meta ads, high-ROI marketing & organic SEO', icon: 'trending' },
      { name: 'AI Solutions', desc: 'AI integrations, intelligent chatbots & workflow automation', icon: 'bot' },
      { name: 'CRM Portals', desc: 'Lead management, customer tracking & sales pipelines', icon: 'users' },
      { name: 'ERP Portals', desc: 'Operational workflows, reporting & enterprise control', icon: 'database' },
    ],
    badge: 'END-TO-END DIGITAL TRANSFORMATION',
  },
  {
    id: '04',
    tag: 'SLIDE 04 / 05 • MENTORSHIP & INCUBATION',
    title: 'Transforming Careers Through Technology',
    subtitle: 'Hands-On Production Experience on Live IT Client Systems',
    description:
      'Our mentorship program bridges academic learning and enterprise software engineering—enabling developers to ship production React, Python, Django, and AI platforms alongside senior architects.',
    highlights: [
      'Direct Mentorship from Path Holders & Technical Leads',
      'Live Client Codebases, Git Workflows & Cloud Deployment',
      'Full-Stack Web, App, CRM/ERP & Digital Growth Tracks',
    ],
    badge: 'CAREER ACCELERATION PROGRAM',
  },
  {
    id: '05',
    tag: 'SLIDE 05 / 05 • CONNECT WITH US',
    title: 'Start Your Next Digital Initiative',
    subtitle: 'B-57, MIG Colony, RSS Nagar, Indore - 452011',
    description:
      'Partner with SMU Vnex Technologies for custom enterprise software, high-converting web platforms, or dedicated tech mentorship.',
    contact: {
      phone: '+91 8435299100, +91 95845 52255',
      email: 'smunextech@gmail.com',
      instagram: '@smunextech',
      location: 'B-57, MIG Colony, RSS Nagar, Indore - 452011',
    },
    badge: 'LET’S BUILD TOGETHER',
  },
];

export default function CorporateDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = DECK_SLIDES[activeIndex];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % DECK_SLIDES.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + DECK_SLIDES.length) % DECK_SLIDES.length);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderDomainIcon = (type) => {
    switch (type) {
      case 'globe':
        return <Globe className="w-5 h-5 text-blue-600" />;
      case 'cpu':
        return <Cpu className="w-5 h-5 text-indigo-600" />;
      case 'trending':
        return <TrendingUp className="w-5 h-5 text-teal-600" />;
      case 'bot':
        return <Bot className="w-5 h-5 text-blue-600" />;
      case 'users':
        return <Users className="w-5 h-5 text-indigo-600" />;
      default:
        return <Database className="w-5 h-5 text-teal-600" />;
    }
  };

  return (
    <div className="min-h-screen relative text-slate-950">
      <CodingBackground3D />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Deck Header */}
        <header className="nav-glass sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-teal-500 flex items-center justify-center text-white font-mono font-extrabold shadow-md">
                &lt;/&gt;
              </div>
              <div>
                <span className="block text-base font-black text-slate-950 leading-none">SMU VNEX</span>
                <span className="block text-[10px] font-mono font-bold tracking-[0.22em] text-blue-600 mt-1">
                  CORPORATE DECK
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Website
              </Link>
              <Link
                to="/#contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
              >
                Discuss Project
              </Link>
            </div>
          </div>
        </header>

        {/* Main Slide Stage */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 flex flex-col justify-center">
          {/* Slide Selector Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              {DECK_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-all ${
                    idx === activeIndex
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : 'bg-white/85 text-slate-600 border border-slate-200 hover:border-blue-400'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-slate-600 bg-white/80 px-3 py-1.5 rounded-full border border-slate-200">
              Use ← / → Arrow Keys to Navigate
            </span>
          </div>

          {/* Slide Card */}
          <div className="card-3d rounded-3xl p-8 sm:p-12 transition-all duration-300">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-blue-600">
                {slide.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-700 font-mono text-[11px] font-bold">
                <Layers className="w-3.5 h-3.5" />
                {slide.badge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight mb-2">
              {slide.title}
            </h1>
            <p className="text-base sm:text-lg font-bold text-indigo-600 mb-6">{slide.subtitle}</p>

            {slide.description && (
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-4xl mb-8">
                {slide.description}
              </p>
            )}

            {/* Highlights List */}
            {slide.highlights && (
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {slide.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-bold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Team Grid */}
            {slide.team && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                {slide.team.map((member, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <span className="inline-block font-mono text-[11px] font-bold uppercase text-blue-600 mb-1">
                      {member.role}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-950">{member.name}</h3>
                    <p className="text-xs text-slate-600 mt-1">{member.note}</p>
                  </div>
                ))}
              </div>
            )}

            {/* 6 Domains Grid */}
            {slide.domains && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                {slide.domains.map((dom, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <div className="flex items-center gap-2.5 mb-2">
                      {renderDomainIcon(dom.icon)}
                      <h3 className="text-sm font-extrabold text-slate-950">{dom.name}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{dom.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Contact Slide Info */}
            {slide.contact && (
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <span className="block text-xs font-mono font-bold text-slate-500">WHATSAPP / CALL</span>
                    <span className="text-sm font-extrabold text-slate-950">{slide.contact.phone}</span>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-indigo-600 shrink-0" />
                  <div>
                    <span className="block text-xs font-mono font-bold text-slate-500">OFFICIAL EMAIL</span>
                    <span className="text-sm font-extrabold text-slate-950">{slide.contact.email}</span>
                  </div>
                </div>
                <div className="sm:col-span-2 p-5 rounded-2xl bg-teal-50/80 border border-teal-200 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
                    <div>
                      <span className="block text-xs font-mono font-bold text-slate-500">HEADQUARTERS</span>
                      <span className="text-sm font-extrabold text-slate-950">{slide.contact.location}</span>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=B-57,+MIG+Colony,+RSS+Nagar,+Indore+-+452011"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
                  >
                    View Office on Map
                  </a>
                </div>
              </div>
            )}

            {/* Slide Bottom Controls */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between">
              <button
                onClick={prevSlide}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Slide
              </button>

              <span className="font-mono text-xs font-bold text-slate-500">
                {activeIndex + 1} / {DECK_SLIDES.length}
              </span>

              <button
                onClick={nextSlide}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/20 transition-colors"
              >
                Next Slide
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
