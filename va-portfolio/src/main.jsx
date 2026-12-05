import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sun, Moon, Monitor, Menu, X, ArrowUpRight, ArrowUp, Check, Clock3,
  FolderTree, CalendarDays, MessageCircle, BarChart3, ShieldCheck,
  ClipboardList, Sparkles, Globe2, FileCheck2, HeartHandshake, Workflow,
  Video, Mail, MapPin, ChevronLeft, ChevronRight, RotateCcw, Send,
  HardDrive, LockKeyhole, MessagesSquare, FileSpreadsheet, BriefcaseBusiness
} from 'lucide-react';
import './styles.css';

/* ============================================================================
   PORTFOLIO_DATA: EDIT THIS OBJECT TO UPDATE ALL PERSONAL DETAILS AND CONTENT.
   Personal fields, links, colors, service copy, workflow steps, tools and quiz
   choices are centralized here. The form is a browser-only demo and sends nothing.
   ============================================================================ */
export const PORTFOLIO_DATA = {
  identity: {
    name: 'Erwin P. Sanchez',
    monogram: 'ES',
    title: 'Executive & Operations Virtual Assistant',
    email: 'sanchezerwin.va@gmail.com',
    location: 'Philippines Standard Time (UTC+8)',
    tagline: 'Turning operational chaos into calm, repeatable systems.',
    availability: 'Available for Executive & Operations Support',
    portraitLabel: 'Your profile photo',
    socials: [
      // Add only verified public profile URLs, for example: { label: 'LinkedIn', url: 'https://...' }
    ]
  },
  colors: {
    light: { bg: '#FAF9F6', surface: '#FFFFFF', border: '#E5E2DC', primary: '#134E5E', accent: '#C85A32', tint: '#E6F2F0', text: '#1E293B', muted: '#475569' },
    dark: { bg: '#0E1518', surface: '#162126', border: '#24353D', primary: '#4DB6AC', accent: '#E07A5F', tint: '#1B2E35', text: '#F1F5F9', muted: '#94A3B8' }
  },
  navigation: [
    { label: 'About', href: '#about' }, { label: 'Services', href: '#services' },
    { label: 'Timeline', href: '#timeline' }, { label: 'Toolchain', href: '#toolchain' },
    { label: 'Client-Fit Quiz', href: '#quiz' }, { label: 'Contact', href: '#contact' }
  ],
  services: [
    { icon: 'calendar', title: 'Executive Calendar & Global Scheduling', text: 'Multi-timezone coordination, pre-meeting availability checks, and time-boxed agendas that keep decisions moving.' },
    { icon: 'folder', title: 'Digital Workspace & File Architecture', text: 'Google Drive and File Explorer audits, ISO date-version naming conventions, and practical _Archive systems.' },
    { icon: 'heart', title: 'Humanized Customer Experience', text: 'Empathetic complaint de-escalation, clear policy communication, and thoughtful, zero-cost retention solutions.' },
    { icon: 'chart', title: 'Social Media Ops & Analytics Reporting', text: 'Performance audits, peak-window scheduling, CTA optimization, and plain-English performance recaps.' },
    { icon: 'shield', title: 'Credential Hygiene & Security SOPs', text: 'Password manager workflows, post-phishing remediation standards, and repeatable team checklists.' },
    { icon: 'briefcase', title: 'Concise Executive Updates', text: 'Scannable three-line status briefs and proactive follow-ups delivered before deadlines.' }
  ],
  timeline: [
    { number: '01', title: 'Discovery & Workspace Audit', text: 'Reviewing your current inbox, calendar, file clutter, and communication bottlenecks.' },
    { number: '02', title: 'Architecture & SOP Setup', text: 'Building numbered folder structures, locking time zones, and establishing naming and security standards.' },
    { number: '03', title: 'Proactive Daily Execution', text: 'Managing schedules, customer inquiries, and content workflows with ahead-of-schedule updates.' },
    { number: '04', title: 'Concise Reporting & Optimization', text: 'Delivering clear data takeaways and continuous workflow improvements.' }
  ],
  tools: [
    { icon: 'drive', name: 'Google Workspace', tag: 'Organize • Coordinate • Report' },
    { icon: 'video', name: 'Zoom', tag: 'Meet • Align • Record' },
    { icon: 'windows', name: 'Microsoft Office', tag: 'Create • Structure • Track' },
    { icon: 'shield', name: 'Bitwarden / 1Password', tag: 'Secure • Share • Audit' },
    { icon: 'social', name: 'Meta Business Suite', tag: 'Schedule • Monitor • Analyze' },
    { icon: 'workflow', name: 'Slack / Notion', tag: 'Communicate • Document • Align' }
  ],
  quiz: [
    { question: 'What’s your biggest daily operational bottleneck?', options: ['Messy files & digital clutter', 'Cross-timezone meeting coordination', 'Customer emails & social scheduling', 'A mix of everything'] },
    { question: 'How do you prefer receiving updates?', options: ['Quick 3-line executive briefs', 'Weekly structured reports', 'Proactive same-day check-ins'] },
    { question: 'Which region best matches your primary business hours?', options: ['North America', 'Australia & APAC', 'Middle East & Europe'] }
  ],
  supportOptions: ['Executive calendar & scheduling', 'Digital workspace & file organization', 'Customer experience & inbox support', 'Social media operations & reporting', 'Credential security & SOPs', 'Executive updates & operations', 'A mix of services'],
  timezoneOptions: ['North America', 'Australia & APAC', 'Middle East & Europe', 'Philippines / Asia', 'Other / Flexible'],
  contactChecklist: ['A clear view of priorities and deadlines', 'Documented workflows and ownership', 'Consistent, proactive communication']
};

const iconMap = { calendar: CalendarDays, folder: FolderTree, heart: HeartHandshake, chart: BarChart3, shield: ShieldCheck, briefcase: BriefcaseBusiness, drive: HardDrive, video: Video, windows: FileSpreadsheet, social: MessagesSquare, workflow: Workflow };
const ease = [0.22, 1, 0.36, 1];
const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .55, ease } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: .09 } } };

function App() {
  const [themeMode, setThemeMode] = useState('system');
  const [systemDark, setSystemDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [supportFocus, setSupportFocus] = useState('');
  const [formValues, setFormValues] = useState({ name: '', email: '', timezone: '', focus: '', notes: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const activeTheme = themeMode === 'system' ? (systemDark ? 'dark' : 'light') : themeMode;
  const data = PORTFOLIO_DATA;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const update = e => setSystemDark(e.matches);
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
    document.documentElement.style.colorScheme = activeTheme;
    Object.entries(data.colors[activeTheme]).forEach(([token, value]) => {
      document.documentElement.style.setProperty(`--${token}`, value);
    });
  }, [activeTheme, data.colors]);

  const cycleTheme = () => setThemeMode(current => current === 'light' ? 'dark' : current === 'dark' ? 'system' : 'light');
  const ThemeIcon = themeMode === 'light' ? Sun : themeMode === 'dark' ? Moon : Monitor;
  const scrollTo = id => { document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const setField = (key, value) => setFormValues(current => ({ ...current, [key]: value }));
  const quizSummary = useMemo(() => {
    const [bottleneck, updates, region] = quizAnswers;
    let packageName = 'Operations Reset & Ongoing Executive Support';
    let detail = 'A coordinated mix of workspace organization, scheduling, customer communication, and clear operating rhythms.';
    if (bottleneck?.includes('files')) { packageName = 'Digital Workspace Reset'; detail = 'Start with a clean file architecture, consistent naming rules, and documented workflows, then add ongoing executive support.'; }
    else if (bottleneck?.includes('timezone')) { packageName = 'Global Scheduling & Executive Support'; detail = 'Prioritize calendar coordination, timezone clarity, meeting preparation, and proactive schedule updates.'; }
    else if (bottleneck?.includes('Customer')) { packageName = 'Client Experience & Social Operations'; detail = 'Focus on a thoughtful inbox workflow, customer de-escalation, content scheduling, and useful performance recaps.'; }
    return `${packageName}. ${detail} Updates: ${updates}. Business hours: ${region}.`;
  }, [quizAnswers]);
  const prefillQuiz = () => {
    const answer = quizAnswers[0] || '';
    const matched = answer.includes('files') ? data.supportOptions[1] : answer.includes('timezone') ? data.supportOptions[0] : answer.includes('Customer') ? data.supportOptions[2] : data.supportOptions[6];
    setSupportFocus(matched); setField('focus', matched); scrollTo('#contact');
  };
  const submitDemo = e => {
    e.preventDefault(); setFormError('');
    if (!formValues.name.trim() || !/^\S+@\S+\.\S+$/.test(formValues.email) || !formValues.timezone || !formValues.focus || !formValues.notes.trim()) {
      setFormError('Please complete every field with a valid email address before previewing the confirmation.'); return;
    }
    setFormSubmitted(true);
  };
  const resetForm = () => { setFormValues({ name: '', email: '', timezone: '', focus: '', notes: '' }); setSupportFocus(''); setFormSubmitted(false); setFormError(''); };

  return <div className="site-shell">
    <header className="header">
      <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label={`${data.identity.name}, back to top`}>
        <span className="brand-mark">{data.identity.monogram}</span><span className="brand-copy"><strong>{data.identity.name}</strong><small>EXECUTIVE OPERATIONS SUPPORT</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">{data.navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions">
        <button className="icon-button theme-button" onClick={cycleTheme} aria-label={`Theme mode: ${themeMode}. Activate to change theme.`} title={`Theme: ${themeMode}`}><AnimatePresence mode="wait" initial={false}><motion.span key={themeMode} initial={{ opacity: 0, rotate: -35, scale: .7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 35, scale: .7 }} transition={{ duration: .18 }}><ThemeIcon size={18}/></motion.span></AnimatePresence></button>
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
      <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28, ease }} aria-label="Mobile navigation">{data.navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}</motion.nav>}</AnimatePresence>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={stagger}>
          <motion.div className="eyebrow status" variants={fadeUp}><span className="status-dot"/>{data.identity.availability}</motion.div>
          <motion.h1 variants={fadeUp}>Reliable, Detail-Obsessed Operations<span className="accent-period">—</span><em>Handled Before You Ask.</em></motion.h1>
          <motion.p className="hero-lede" variants={fadeUp}>From proactive inbox and file organization to seamless multi-timezone scheduling and human client communication, I keep the moving parts in order so you can focus on the work that matters.</motion.p>
          <motion.div className="hero-actions" variants={fadeUp}><button className="button button-primary" onClick={() => scrollTo('#quiz')}>Take the 30-Second Fit Quiz <ArrowUpRight size={17}/></button><button className="button button-secondary" onClick={() => scrollTo('#services')}>Explore Services <ArrowUpRight size={17}/></button></motion.div>
          <motion.div className="hero-meta" variants={fadeUp}><span><Globe2 size={15}/> Cross-timezone ready</span><span><ShieldCheck size={15}/> Process-minded support</span></motion.div>
        </motion.div>
        <motion.div className="workspace-card" initial={{ opacity: 0, y: 30, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .8, delay: .2, ease }}>
          <div className="workspace-top"><div><span className="eyebrow">LIVE WORKSPACE PREVIEW</span><h3>Everything in its place.</h3></div><span className="live-pill"><i/> LIVE</span></div>
          <div className="workspace-window"><div className="window-bar"><span/><span/><span/><small>CLIENT WORKSPACE / DRIVE</small></div><div className="folder-row"><FolderTree size={17}/><span>01_Admin_and_Billing</span><span className="file-tag">FOLDER</span></div><div className="folder-row muted-folder"><FolderTree size={17}/><span>02_Operations</span></div><div className="folder-row"><FolderTree size={17}/><span>03_Deliverables</span><span className="file-tag">FOLDER</span></div><div className="file-row"><FileCheck2 size={16}/><span>2026-12-04_Proposal_v03_FINAL</span><span className="file-tag final-tag">FINAL</span></div></div>
          <div className="timezone-card"><div className="mini-icon"><Clock3 size={18}/></div><div className="timezone-copy"><small>COORDINATED MEETING</small><strong>3:00 PM Manila <b>↔</b> 11:00 AM Dubai</strong></div><span className="check-bubble"><Check size={14}/></span></div>
          <motion.div className="ahead-card" animate={{ y: [0, -4, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}><span className="ahead-icon"><Sparkles size={16}/></span><span><strong>Ahead of Schedule</strong><small>Next steps prepared before the deadline</small></span><span className="ahead-check"><Check size={15}/></span></motion.div>
          <div className="workspace-foot"><span>STRUCTURE</span><span>CLARITY</span><span>FOLLOW-THROUGH</span></div>
        </motion.div>
      </section>

      <section className="about section-wrap section-block" id="about">
        <SectionHeading kicker="A CALM, CAPABLE RIGHT HAND" title="Good operations should feel almost invisible." text="The right support gives you room to think, decide, and lead."/>
        <div className="about-grid">
          <motion.div className="profile-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={fadeUp}>
            <div className="portrait-frame"><div className="portrait-art"><div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/><div className="portrait-monogram">{data.identity.monogram}</div><span className="portrait-caption">{data.identity.portraitLabel}</span></div></div>
            <div className="trait-chip chip-one"><Sparkles size={14}/> Proactive Ownership</div><div className="trait-chip chip-two"><Globe2 size={14}/> Cross-Timezone Fluency</div><div className="trait-chip chip-three"><FolderTree size={14}/> Zero-Clutter Systems</div>
            <div className="profile-bottom"><span className="profile-label">YOUR OPERATIONS PARTNER</span><strong>{data.identity.title}</strong><small>{data.identity.location}</small></div>
          </motion.div>
          <div className="about-content"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><span className="eyebrow">THE PERSON BEHIND THE PROCESS</span><h3>Reliable support is more than getting tasks off a list.</h3><p>I bring a steady, detail-oriented approach to the daily work that keeps a business moving. I look for what could become a bottleneck, organize information so it is easy to find, and communicate clearly before you need to ask for an update.</p><p>My goal is to make your operations feel lighter: transparent reporting, thoughtful client interactions, and systems your team can actually follow. I treat every task and every client relationship with genuine care.</p></motion.div>
            <motion.div className="principles-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {[['01','Always Two Steps Ahead','I anticipate the next action and prepare before a deadline becomes urgent.'],['02','Crystal-Clear Documentation','Naming rules, notes, and handoffs make work easy to pick up and trust.'],['03','Human First, Never Scripted','Clients get thoughtful, empathetic communication, not robotic replies.']].map(([n,t,d]) => <motion.article className="principle-card" key={n} variants={fadeUp}><span>{n}</span><h4>{t}</h4><p>{d}</p></motion.article>)}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="services section-block" id="services"><div className="section-wrap"><SectionHeading kicker="HOW I CAN HELP" title="The details are handled. The momentum stays yours." text="Practical, connected support across the executive and operational workday."/><motion.div className="services-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }}>{data.services.map((service, i) => { const Icon = iconMap[service.icon] || ClipboardList; return <motion.article className="service-card" key={service.title} variants={fadeUp} whileHover={{ y: -6, transition: { duration: .2 } }}><div className="service-card-top"><span className="service-icon"><Icon size={20}/></span><span className="service-index">0{i + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><span className="card-rule"/></motion.article>; })}</motion.div></div></section>

      <section className="timeline-section section-wrap section-block" id="timeline"><SectionHeading kicker="A CLEAR WAY OF WORKING" title="A thoughtful start. A dependable rhythm." text="A four-phase workflow designed to create clarity first, then consistent follow-through."/><div className="timeline-grid"><motion.div className="timeline-progress" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}/>{data.timeline.map((step, i) => <motion.article className="timeline-step" key={step.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .4 }} variants={fadeUp} transition={{ delay: i * .12 }}><span className="timeline-node">{step.number}</span><span className="eyebrow">PHASE {step.number}</span><h3>{step.title}</h3><p>{step.text}</p></motion.article>)}</div></section>

      <section className="toolchain-section section-block" id="toolchain"><div className="section-wrap"><SectionHeading kicker="THE DIGITAL DESK" title="A practical toolchain, used with purpose." text="The platform matters less than the clean workflow and reliable handoff behind it."/><motion.div className="tools-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>{data.tools.map(tool => { const Icon = iconMap[tool.icon] || Workflow; return <motion.div className="tool-card" key={tool.name} variants={fadeUp} whileHover={{ y: -4 }}><span className="tool-icon"><Icon size={20}/></span><strong>{tool.name}</strong><small>{tool.tag}</small></motion.div>; })}</motion.div></div></section>

      <section className="quiz-section section-block" id="quiz"><div className="section-wrap"><SectionHeading kicker="FIND YOUR BEST STARTING POINT" title="What would make your workday feel lighter?" text="Three quick questions. A useful starting recommendation. No signup required."/><div className="quiz-card">
        {!quizDone ? <><div className="quiz-card-top"><span className="eyebrow">CLIENT-FIT QUIZ</span><span className="quiz-count">0{quizStep + 1} <i>/ 03</i></span></div><div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${((quizStep + 1) / data.quiz.length) * 100}%` }} transition={{ duration: .35 }}/></div><AnimatePresence mode="wait"><motion.div className="quiz-question" key={quizStep} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: .24 }}><h3>{data.quiz[quizStep].question}</h3><div className="quiz-options">{data.quiz[quizStep].options.map(option => <button className={`quiz-option ${quizAnswers[quizStep] === option ? 'selected' : ''}`} key={option} onClick={() => setQuizAnswers(old => { const next = [...old]; next[quizStep] = option; return next; })}><span className="option-radio">{quizAnswers[quizStep] === option && <i/>}</span>{option}<ArrowUpRight size={16}/></button>)}</div></motion.div></AnimatePresence><div className="quiz-controls"><button className="text-button" disabled={quizStep === 0} onClick={() => setQuizStep(s => s - 1)}><ChevronLeft size={16}/> Back</button><button className="button button-primary" disabled={!quizAnswers[quizStep]} onClick={() => quizStep === data.quiz.length - 1 ? setQuizDone(true) : setQuizStep(s => s + 1)}>{quizStep === data.quiz.length - 1 ? 'See My Recommendation' : 'Next Question'} <ChevronRight size={16}/></button></div></> : <motion.div className="quiz-result" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><span className="result-icon"><Sparkles size={22}/></span><span className="eyebrow">YOUR STARTING RECOMMENDATION</span><h3>{quizSummary.split('.')[0]}</h3><p>{quizSummary}</p><div className="result-actions"><button className="button button-primary" onClick={prefillQuiz}>Pre-Fill Contact Form with My Result <ArrowUpRight size={16}/></button><button className="button button-secondary" onClick={() => { setQuizAnswers([]); setQuizStep(0); setQuizDone(false); }}> <RotateCcw size={15}/> Retake Quiz</button></div></motion.div>}
      </div></div></section>

      <section className="contact-section section-block" id="contact"><div className="section-wrap"><SectionHeading kicker="LET'S MAKE ROOM FOR BETTER WORK" title="Tell me what needs to run more smoothly." text="Share a little about your day-to-day. This demo form previews the experience without sending or saving your information."/><div className="contact-grid"><div className="contact-info"><span className="eyebrow">DIRECT CONTACT</span><h3>Clear communication starts here.</h3><p>Have a workflow, schedule, or client experience that needs a steadier hand? Start with the details that matter most.</p><a className="email-link" href={`mailto:${data.identity.email}`}><span><Mail size={18}/></span>{data.identity.email}<ArrowUpRight size={16}/></a><div className="availability-card"><span className="availability-icon"><Clock3 size={18}/></span><div><strong>Timezone-aware coordination</strong><small>{data.identity.location}</small></div><span className="availability-dot"/></div><div className="contact-checklist">{data.contactChecklist.map(item => <div key={item}><Check size={15}/>{item}</div>)}</div><div className="contact-location"><MapPin size={15}/>{data.identity.location}</div></div>
        <div className="form-panel"><AnimatePresence mode="wait">{!formSubmitted ? <motion.form key="form" onSubmit={submitDemo} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .25 }}>
          <div className="form-heading"><span className="eyebrow">PROJECT INQUIRY</span><span className="required-note">All fields required</span></div>
          <div className="form-row"><label>Full Name<input required value={formValues.name} onChange={e => setField('name', e.target.value)} placeholder="Your name" autoComplete="name"/></label><label>Email Address<input required type="email" value={formValues.email} onChange={e => setField('email', e.target.value)} placeholder="you@company.com" autoComplete="email"/></label></div>
          <label>Timezone / Region<select required value={formValues.timezone} onChange={e => setField('timezone', e.target.value)}><option value="">Select your region</option>{data.timezoneOptions.map(v => <option key={v}>{v}</option>)}</select></label>
          <label>Support Focus<select required value={formValues.focus || supportFocus} onChange={e => { setField('focus', e.target.value); setSupportFocus(e.target.value); }}><option value="">Choose a support area</option>{data.supportOptions.map(v => <option key={v}>{v}</option>)}</select></label>
          <label>Project / Task Notes<textarea required rows="4" value={formValues.notes} onChange={e => setField('notes', e.target.value)} placeholder="What would you like help organizing, coordinating, or improving?"/></label>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="button button-primary submit-button" type="submit">Preview Demo Confirmation <Send size={16}/></button><p className="privacy-note"><ShieldCheck size={14}/> Browser-only demo. Nothing is transmitted or stored.</p>
        </motion.form> : <motion.div className="confirmation-panel" key="confirmation" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><span className="confirmation-check"><Check size={24}/></span><span className="eyebrow">FORM PREVIEW COMPLETE</span><h3>Thanks, {formValues.name.split(' ')[0] || 'there'}.</h3><p>Your demo inquiry is ready for review. No message has been sent.</p><div className="summary-list"><div><small>NAME</small><strong>{formValues.name}</strong></div><div><small>EMAIL</small><strong>{formValues.email}</strong></div><div><small>TIMEZONE / REGION</small><strong>{formValues.timezone}</strong></div><div><small>SUPPORT FOCUS</small><strong>{formValues.focus}</strong></div><div><small>PROJECT / TASK NOTES</small><p>{formValues.notes}</p></div></div><div className="demo-badge"><ShieldCheck size={17}/><span><strong>Demo Preview Mode</strong><small>No data was sent or stored. Ready to connect your preferred form handler when deployed.</small></span></div><button className="button button-secondary reset-button" onClick={resetForm}><RotateCcw size={15}/> Reset Demo Form</button></motion.div>}</AnimatePresence></div>
      </div></div></section>
    </main>
    <footer className="footer"><div className="section-wrap"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark">{data.identity.monogram}</span><span className="brand-copy"><strong>{data.identity.name}</strong><small>EXECUTIVE OPERATIONS SUPPORT</small></span></a><p>{data.identity.tagline}</p></div><div className="footer-links"><span className="eyebrow">EXPLORE</span><div>{data.navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</div></div><div className="footer-contact"><span className="eyebrow">GET IN TOUCH</span><a href={`mailto:${data.identity.email}`}>{data.identity.email} <ArrowUpRight size={14}/></a><span>{data.identity.location}</span></div></div><div className="footer-bottom"><small>© {new Date().getFullYear()} {data.identity.name} — Virtual Assistant Portfolio</small><button className="back-top" onClick={() => scrollTo('#top')}>Back to Top <ArrowUp size={14}/></button></div></div></footer>
  </div>;
}

function SectionHeading({ kicker, title, text }) {
  return <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .4 }} variants={fadeUp}><span className="eyebrow">{kicker}</span><h2>{title}</h2><p>{text}</p></motion.div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
