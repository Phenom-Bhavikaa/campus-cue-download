import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownToLine,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Chrome,
  Copy,
  FileArchive,
  FileText,
  FolderOpen,
  Github,
  KeyRound,
  Laptop,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

const REPO_URL = 'https://github.com/avomaly/campus-cue';
const APP_ZIP_URL = '/downloads/campus-cue-app.zip';
const EXT_ZIP_URL = '/downloads/clg-inbox-extension.zip';
const VERSION = 'v1.0.0';

function detectOS() {
  if (typeof navigator === 'undefined') return 'mac';
  const ua = `${navigator.userAgent} ${navigator.platform}`.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  return 'mac';
}

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-forest-light/70 hover:bg-forest-light text-[#F1EBDD] border border-white/10 transition-colors shrink-0"
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-gold" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

const FEATURES = [
  {
    icon: Mail,
    title: 'Smart Classification',
    desc: 'Automatically sorts cluttered university emails into Academics, Placements, Clubs, Events, and Announcements.',
  },
  {
    icon: FileText,
    title: 'Daily Academic Digest',
    desc: 'One crisp morning briefing summarizing urgent notices, interview slots, and actions waiting on you.',
  },
  {
    icon: CalendarClock,
    title: 'Deadline Radar + .ics Export',
    desc: 'Extracts confirmed dates with confidence checks and exports straight to Google, Apple, or Outlook Calendar.',
  },
  {
    icon: Zap,
    title: 'Works With Any College Inbox',
    desc: 'Quick clipboard paste, .eml/.mbox drag-and-drop, Chrome extension sync, IMAP auto-detect, or optional OAuth.',
  },
  {
    icon: Sparkles,
    title: 'Transparent AI Status',
    desc: 'Runs with Gemini for live intelligence, or falls back offline — clearly labeled as "Basic analysis (AI offline)".',
  },
  {
    icon: ShieldCheck,
    title: 'Overrides & Privacy First',
    desc: 'Override any category, priority, or deadline anytime. Everything stays on your machine with AES-256-GCM encryption.',
  },
];

const INSTALL_TABS = {
  mac: {
    label: 'macOS',
    icon: Laptop,
    subtitle: 'Double-click launcher included — no manual setup needed.',
    steps: [
      {
        title: 'Download & unzip Campus Cue',
        detail: 'Download campus-cue-app.zip (218 KB) and double-click it to extract the campus-cue folder anywhere (e.g., Applications or Documents).',
      },
      {
        title: 'Make sure Node.js v18+ is installed',
        detail: 'Check in Terminal or install the LTS version from nodejs.org if you don’t have it yet.',
        command: 'node -v',
      },
      {
        title: 'Run the 1-click launcher',
        detail: 'Double-click "Start Campus Cue.command" inside the folder. On first run it installs packages and opens http://localhost:5173 automatically. If macOS Gatekeeper asks, right-click → Open.',
        command: 'chmod +x "Start Campus Cue.command" && ./"Start Campus Cue.command"',
      },
    ],
  },
  windows: {
    label: 'Windows',
    icon: Laptop,
    subtitle: 'Includes a ready-to-run .bat launcher for Windows 10/11.',
    steps: [
      {
        title: 'Download & extract the zip',
        detail: 'Download campus-cue-app.zip (218 KB), right-click it, and choose "Extract All…".',
      },
      {
        title: 'Verify Node.js v18+ is installed',
        detail: 'Open Command Prompt or PowerShell and check your Node version. Grab LTS from nodejs.org if missing.',
        command: 'node -v',
      },
      {
        title: 'Double-click Start Campus Cue.bat',
        detail: 'It creates your local server/.env, installs dependencies on the first run only, starts the app, and opens your browser to http://localhost:5173.',
      },
    ],
  },
  terminal: {
    label: 'Linux / Terminal',
    icon: Terminal,
    subtitle: 'Classic developer quick start with npm or git clone.',
    steps: [
      {
        title: 'Get the source code',
        detail: 'Use the extracted zip folder or clone directly from GitHub.',
        command: 'git clone https://github.com/avomaly/campus-cue.git && cd campus-cue',
      },
      {
        title: 'Configure & install dependencies',
        detail: 'No Supabase account or hosted backend is needed — leaving Supabase keys blank uses local disk storage in server/data/.',
        command: 'cp .env.example server/.env && npm run install:all',
      },
      {
        title: 'Launch Campus Cue locally',
        detail: 'Starts both the Express API (:5001) and Vite frontend (:5173) concurrently.',
        command: 'npm run dev',
      },
    ],
  },
  extension: {
    label: 'Chrome Extension',
    icon: Chrome,
    subtitle: '1-click sync from open Gmail, Outlook, Roundcube, or Zimbra tabs.',
    steps: [
      {
        title: 'Download & unzip the extension',
        detail: 'Grab clg-inbox-extension.zip (6.3 KB) and extract it. (It’s also already inside the full app zip under extension/.)',
      },
      {
        title: 'Open Extensions in Chrome / Brave / Edge',
        detail: 'Paste this address in your browser URL bar and turn on "Developer mode" in the top-right corner.',
        command: 'chrome://extensions',
      },
      {
        title: 'Click "Load unpacked"',
        detail: 'Select the extracted extension/ folder. Keep Campus Cue running locally, open your college webmail tab, click the clg.inbox icon, and hit "1-Click Sync Open Webmail Tab".',
      },
    ],
  },
};

const FAQS = [
  {
    q: 'Do I need a hosted backend, server, or Supabase account?',
    a: 'No. Campus Cue runs 100% locally on your own laptop. If you leave Supabase credentials blank, it automatically persists real emails, edits, reminders, digests, and attachments in a local server/data/ folder on your machine.',
  },
  {
    q: 'Do I need a Gemini API key for it to work?',
    a: 'It works right out of the box without one using clearly labeled "Basic analysis (AI offline)". Whenever you want live Gemini summaries and smart deadline extraction, you can paste your own free Gemini API key directly in Settings → Gemini AI Key — no restart required.',
  },
  {
    q: 'What if my college blocks third-party Gmail or Outlook OAuth?',
    a: 'Campus Cue was built specifically for locked-down university accounts. You can paste raw emails, drag-and-drop .eml/.mbox files, or use the bundled Chrome Extension to sync directly from your already-open webmail tab with zero OAuth or IMAP passwords.',
  },
  {
    q: 'Where is my email data stored?',
    a: 'Strictly on your computer in server/data/. Any stored OAuth or IMAP credentials are encrypted locally using AES-256-GCM. Nothing is sent to a Campus Cue cloud server because there isn’t one.',
  },
  {
    q: 'Is Campus Cue free and open source?',
    a: 'Yes! It was built for the coNSTruct hackathon and the full source code is public on GitHub under avomaly/campus-cue.',
  },
];

export default function App() {
  const detectedOs = useMemo(() => detectOS(), []);
  const [activeTab, setActiveTab] = useState(detectedOs === 'linux' ? 'terminal' : detectedOs);
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState(null);
  const [downloads, setDownloads] = useState(0);

  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem('cc_local_dl_count') || '0', 10);
      if (!Number.isNaN(saved)) setDownloads(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const triggerDownload = (url, label) => {
    setDownloads((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem('cc_local_dl_count', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', '');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast(`Downloading ${label}… Check your Downloads folder.`);
    setTimeout(() => setToast(null), 4200);
  };

  const osLabel =
    detectedOs === 'windows' ? 'Windows' : detectedOs === 'linux' ? 'Linux' : 'macOS';

  const currentInstall = INSTALL_TABS[activeTab];

  return (
    <div className="min-h-screen flex flex-col font-sans text-ink selection:bg-gold/25">
      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-forest text-[#F1EBDD] border border-gold/40 shadow-lift text-sm font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* 1. Sticky Top Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-cream/90 border-b border-cream-border/80">
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-forest text-[#F1EBDD] flex items-center justify-center shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span className="font-serif font-bold text-2xl text-forest tracking-tight">
              clg.inbox
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold/15 text-[#7A5D24] border border-gold/30">
              {VERSION}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted">
            <a href="#features" className="hover:text-forest transition-colors">
              Features
            </a>
            <a href="#install" className="hover:text-forest transition-colors">
              How to Install
            </a>
            <a href="#privacy" className="hover:text-forest transition-colors">
              Privacy
            </a>
            <a href="#faq" className="hover:text-forest transition-colors">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-cream-border bg-cream-card hover:border-forest/30 text-sm font-medium text-ink transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <button
              onClick={() => triggerDownload(APP_ZIP_URL, 'campus-cue-app.zip')}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest hover:bg-forest-hover text-[#F1EBDD] text-sm font-medium transition-all shadow-sm"
            >
              <ArrowDownToLine className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy & Download CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-card border border-cream-border text-xs font-medium text-ink-muted shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Built for coNSTruct Hackathon &middot; Runs 100% locally</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-ink leading-[1.08]">
                Your college inbox, <br />
                <span className="italic font-normal text-forest">
                  finally in order.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
                Download <strong>Campus Cue (clg.inbox)</strong> and run it privately on your
                laptop — zero hosted backend, zero cloud account, zero tracking. Surface urgent
                notices, extract deadlines, and read one crisp daily briefing.
              </p>

              {/* Download Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => triggerDownload(APP_ZIP_URL, 'campus-cue-app.zip')}
                  type="button"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-forest hover:bg-forest-hover text-[#F1EBDD] font-medium text-sm sm:text-base transition-all shadow-editorial group"
                >
                  <ArrowDownToLine className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  <span>Download for {osLabel}</span>
                  <span className="text-xs opacity-75 font-mono">218 KB</span>
                </button>

                <button
                  onClick={() => triggerDownload(EXT_ZIP_URL, 'clg-inbox-extension.zip')}
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-cream-card hover:bg-white border border-cream-border hover:border-forest/30 text-ink font-medium text-sm sm:text-base transition-all shadow-sm"
                >
                  <Chrome className="w-4 h-4 text-forest" />
                  <span>Chrome Extension</span>
                  <span className="text-xs text-ink-light font-mono">6.3 KB</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-forest" />
                  No hosted backend required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-forest" />
                  1-click launchers for macOS &amp; Windows
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-forest" />
                  Requires Node.js 18+
                </span>
                {downloads > 0 && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                    &middot; {downloads} download{downloads === 1 ? '' : 's'} started here
                  </span>
                )}
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-cream-border bg-gradient-to-br from-[#F4EFE4] via-[#EAE2D2] to-[#E1D7C2] p-5 sm:p-6 shadow-lift space-y-4">
                <div className="flex items-center justify-between text-xs font-serif italic text-sage border-b border-forest/10 pb-2.5">
                  <span>Daily Academic Command Edition</span>
                  <span className="inline-flex items-center gap-1 not-italic font-sans font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-forest text-gold">
                    <Sparkles className="w-3 h-3" />
                    <span>Briefing</span>
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-cream-card border border-cream-border shadow-sm space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-100 text-red-800">
                        High Priority &middot; Exam
                      </span>
                      <span className="text-[10px] font-mono text-ink-muted">10:00 AM</span>
                    </div>
                    <p className="text-sm font-bold text-ink">
                      OS Midterm Room Relocation &rarr; Faraday 402
                    </p>
                    <p className="text-xs text-ink-muted leading-snug">
                      Carry ID card by 9:45 AM. Verified date extracted automatically.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-cream-card border border-cream-border shadow-sm space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-forest/10 text-forest">
                        Placement Action
                      </span>
                      <span className="text-[10px] font-semibold text-forest inline-flex items-center gap-1">
                        <CalendarClock className="w-3 h-3" /> Tomorrow 6 PM
                      </span>
                    </div>
                    <p className="text-sm font-bold text-ink">
                      Confirm Technical Interview Slot
                    </p>
                    <p className="text-xs text-ink-muted leading-snug">
                      Added to Actions queue &amp; exportable to Calendar (.ics).
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-forest text-[#F1EBDD] flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <Lock className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>Stored locally in server/data/ &middot; zero cloud</span>
                    </span>
                    <span className="text-[10px] font-mono text-gold shrink-0">AES-256</span>
                  </div>
                </div>

                <div className="text-[11px] text-ink-muted border-t border-forest/10 pt-2.5 flex items-center justify-between">
                  <span>Designed for real university inboxes</span>
                  <span className="font-bold text-forest">clg.inbox</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Trust / Highlights Strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: '100% Local', label: 'No hosted backend needed' },
              { value: '218 KB', label: 'Tiny direct zip download' },
              { value: '36 / 36', label: 'College email test checks' },
              { value: 'AES-256', label: 'Encrypted local credentials' },
            ].map((stat) => (
              <div
                key={stat.value}
                className="editorial-card px-5 py-4 text-center sm:text-left"
              >
                <div className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-ink-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-t border-cream-border">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Why clg.inbox
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Built for noisy university inboxes.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
              Every feature from the Campus Cue app, bundled and ready to launch on your own machine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="editorial-card p-6 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#9A7836]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-base text-ink">{feat.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Step-by-Step Install Guide (Newton+ inspired) */}
        <section id="install" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-t border-cream-border">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
                Installation Guide
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                Up and running in 2 minutes.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-2">
                Pick your platform below for step-by-step setup instructions.
              </p>
            </div>

            {/* Platform Tabs */}
            <div
              role="tablist"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-cream-dark/70 border border-cream-border"
            >
              {Object.entries(INSTALL_TABS).map(([key, tab]) => {
                const Icon = tab.icon;
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                      active
                        ? 'bg-forest text-[#F1EBDD] shadow-sm'
                        : 'text-ink-muted hover:text-forest hover:bg-cream-card/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-sm font-medium text-forest mb-5">{currentInstall.subtitle}</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {currentInstall.steps.map((step, idx) => (
              <div
                key={step.title}
                className="editorial-card p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-full bg-forest text-gold font-serif font-bold text-sm flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-ink-light">
                      Step {idx + 1} of {currentInstall.steps.length}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-ink">{step.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{step.detail}</p>
                </div>

                {step.command && (
                  <div className="code-block rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <code className="text-xs font-mono text-[#E8DFC8] overflow-x-auto whitespace-nowrap">
                      {step.command}
                    </code>
                    <CopyButton text={step.command} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* What's Inside the Zip */}
          <div className="mt-8 editorial-card p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                <FileArchive className="w-4 h-4 text-gold" />
                <span>What’s inside campus-cue-app.zip</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { name: 'Start Campus Cue.command', desc: 'macOS' },
                  { name: 'Start Campus Cue.bat', desc: 'Windows' },
                  { name: 'QUICK_START.txt', desc: 'Guide' },
                  { name: 'client/', desc: 'React 19 UI' },
                  { name: 'server/', desc: 'Express API' },
                  { name: 'extension/', desc: 'Chrome MV3' },
                ].map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cream-light border border-cream-border text-xs font-mono text-ink"
                  >
                    <FolderOpen className="w-3 h-3 text-gold" />
                    <span>{item.name}</span>
                    <span className="font-sans text-[10px] text-ink-light">({item.desc})</span>
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => triggerDownload(APP_ZIP_URL, 'campus-cue-app.zip')}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest hover:bg-forest-hover text-[#F1EBDD] text-sm font-medium transition-all shrink-0"
            >
              <ArrowDownToLine className="w-4 h-4" />
              <span>Download Full Zip</span>
            </button>
          </div>
        </section>

        {/* 6. Privacy & Optional AI Section */}
        <section id="privacy" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-t border-cream-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="editorial-card p-7 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-forest" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink">
                Your inbox never leaves your laptop
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Because Campus Cue runs locally, there’s no third-party database storing your
                notices or attendance emails. Real emails stay in <code>server/data/</code>, and any
                saved IMAP/OAuth tokens are encrypted with <strong>AES-256-GCM</strong>.
              </p>
            </div>

            <div className="editorial-card p-7 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-[#9A7836]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink">
                Bring your own Gemini key (optional)
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Works offline out of the box with transparent{' '}
                <strong>Basic analysis (AI offline)</strong> badges. Want live Gemini summaries?
                Paste your free key inside <strong>Settings &rarr; Gemini AI Key</strong> without
                restarting the app.
              </p>
            </div>
          </div>
        </section>

        {/* 7. FAQ Accordion */}
        <section id="faq" className="max-w-4xl mx-auto px-6 lg:px-12 py-16 border-t border-cream-border">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="editorial-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-sm sm:text-base text-ink">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-forest' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm text-ink-muted leading-relaxed border-t border-cream-border/60">
                      <p className="pt-3">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 8. Deep Forest Green Footer */}
      <footer className="bg-forest text-[#F1EBDD] border-t border-forest-light mt-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white/95">
              Less inbox. More progress.
            </p>
            <p className="text-sm text-[#C7CFC6]">
              Campus Cue (clg.inbox) &middot; Built for the coNSTruct hackathon &middot; Open source
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-subtle hover:bg-forest-light border border-white/15 text-sm font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source</span>
            </a>
            <button
              onClick={() => triggerDownload(APP_ZIP_URL, 'campus-cue-app.zip')}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d1b176] text-forest font-semibold text-sm transition-colors"
            >
              <ArrowDownToLine className="w-4 h-4" />
              <span>Download {VERSION}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

