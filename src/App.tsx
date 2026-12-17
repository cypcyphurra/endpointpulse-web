import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Cpu,
  Globe,
  Layers,
  Music,
  Sparkles,
  Terminal,
  WifiOff,
} from 'lucide-react';

export type LandingLang = 'en' | 'de';

const LANG_STORAGE_KEY = 'endpointpulse_lang_v1';

const SINGULARITY_URL =
  import.meta.env.VITE_SINGULARITY_URL?.trim() ||
  'https://singularity.endpointpulse.net';

function getDisplayHost(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

function detectInitialLang(): LandingLang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'de' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

const COPY: Record<
  LandingLang,
  {
    statusTag: string;
    eyebrow: string;
    subtitle: string;
    description: string;
    pillars: [string, string, string];
    sectionFeatured: string;
    liveCount: string;
    p1Badge: string;
    p1Category: string;
    p1Desc: string;
    p1Tags: [string, string, string, string];
    p1Cta: string;
    sectionMore: string;
    comingSoonBadge: string;
    labTitle: string;
    labDesc: string;
    lab2Title: string;
    lab2Desc: string;
    footerNote: string;
    footerLink: string;
  }
> = {
  en: {
    statusTag: 'Hub Online',
    eyebrow: 'endpointpulse.net • Digital Prototypes Hub',
    subtitle: 'A dedicated hub for digital prototypes.',
    description:
      'Welcome to EndpointPulse — an independent hub for digital prototypes and browser-native experiments. Every prototype opens directly in your browser with no account required and full offline PWA support.',
    pillars: ['Digital Prototypes', 'Instant Browser Access', '100% Offline PWA'],
    sectionFeatured: 'Featured Prototype',
    liveCount: '1 Prototype Live',
    p1Badge: 'Prototype 01',
    p1Category: 'Interactive AI Prototype • World Map Interface',
    p1Desc:
      'An interactive AI systems prototype set on a global vector map. Explore competing research labs, balance compute, funding, and public awareness, react to live world dispatches, and experience a two-phase interface with procedural 1980s synth audio.',
    p1Tags: ['14-Region Map', '60 Modules', 'Procedural Synth Audio', '5 Languages'],
    p1Cta: 'Open Singularity Protocol',
    sectionMore: 'Upcoming Prototypes',
    comingSoonBadge: 'In Prototyping',
    labTitle: 'Signal Telemetry Lab',
    labDesc:
      'A new lightweight browser prototype is currently taking shape — stay tuned for future drops on endpointpulse.net.',
    lab2Title: 'More Digital Prototypes',
    lab2Desc:
      'EndpointPulse grows step by step with self-contained digital prototypes, focused web utilities, and offline-ready apps.',
    footerNote: 'Independent hub for digital prototypes on endpointpulse.net',
    footerLink: 'Open Singularity Protocol',
  },
  de: {
    statusTag: 'Hub Online',
    eyebrow: 'endpointpulse.net • Hub für digitale Prototypen',
    subtitle: 'Ein Hub für digitale Prototypen.',
    description:
      'Willkommen bei EndpointPulse — einem unabhängigen Hub für digitale Prototypen und eigenständige Web-Experimente. Jeder Prototyp startet direkt im Browser, ohne Registrierung und komplett offline-fähig als PWA.',
    pillars: ['Digitale Prototypen', 'Direkt im Browser', '100 % Offline-PWA'],
    sectionFeatured: 'Aktueller Prototyp',
    liveCount: '1 Prototyp live',
    p1Badge: 'Prototyp 01',
    p1Category: 'Interaktiver KI-Prototyp • Weltkarten-Interface',
    p1Desc:
      'Ein interaktiver KI-System-Prototyp auf einer globalen Vektor-Weltkarte. Steuere Compute, Funding und globale Aufmerksamkeit, reagiere auf dynamische Weltnachrichten und erlebe ein zweistufiges Interface mit prozeduralem 80er-Synth-Audio.',
    p1Tags: ['14-Regionen-Karte', '60 Module', 'Prozedurales Audio', '5 Sprachen'],
    p1Cta: 'Singularity Protocol öffnen',
    sectionMore: 'Weitere Prototypen in Arbeit',
    comingSoonBadge: 'In Entwicklung',
    labTitle: 'Signal Telemetry Lab',
    labDesc:
      'Der nächste browser-native Prototyp entsteht bereits im Hintergrund — bald direkt verfügbar auf endpointpulse.net.',
    lab2Title: 'Weitere digitale Prototypen',
    lab2Desc:
      'EndpointPulse wächst Schritt für Schritt mit eigenständigen digitalen Prototypen, kompakten Web-Tools und Offline-Apps.',
    footerNote: 'Unabhängiger Hub für digitale Prototypen auf endpointpulse.net',
    footerLink: 'Singularity Protocol öffnen',
  },
};

export const App: React.FC = () => {
  const [lang, setLang] = useState<LandingLang>(() => detectInitialLang());
  const c = COPY[lang];
  const singularityDisplayHost = getDisplayHost(SINGULARITY_URL);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const handleChangeLang = (next: LandingLang) => {
    setLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="pt-safe pb-safe pl-safe pr-safe relative min-h-screen w-full bg-[#f6f8fc] text-slate-900">
      {/* Bright, airy daylight background accents */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 10%, rgba(14, 165, 233, 0.12), transparent 38%), radial-gradient(circle at 88% 12%, rgba(99, 102, 241, 0.08), transparent 36%), radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.09), transparent 42%), radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 26px 26px',
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Bright Frosted Top Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <a
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <img
                src="/icons/endpointpulse-wordmark.png"
                alt="EndpointPulse"
                className="h-7 sm:h-8 w-auto shrink-0 brightness-0 opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-[11px] font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{c.statusTag}</span>
              </span>
            </a>

            {/* Crisp Light-Mode EN / DE Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 bg-slate-100/90">
              <button
                type="button"
                onClick={() => handleChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
                  lang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
                    : 'text-slate-500 hover:text-slate-800 border border-transparent'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleChangeLang('de')}
                aria-pressed={lang === 'de'}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
                  lang === 'de'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
                    : 'text-slate-500 hover:text-slate-800 border border-transparent'
                }`}
              >
                DE
              </button>
            </div>
          </div>
        </header>

        {/* Main Hub Content */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-8 sm:space-y-10">
          {/* Bright Hero Intro */}
          <section className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 shadow-sm">
              <Activity className="w-3.5 h-3.5 text-sky-500" />
              <span>{c.eyebrow}</span>
            </div>

            <div className="py-1">
              <img
                src="/icons/endpointpulse-wordmark.png"
                alt="EndpointPulse Logo"
                className="h-11 sm:h-14 w-auto mx-auto brightness-0 opacity-90"
              />
              <h1 className="sr-only">EndpointPulse</h1>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
              {c.subtitle}
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              {c.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-sm">
                <Terminal className="w-3.5 h-3.5 text-sky-600" />
                {c.pillars[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-sm">
                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                {c.pillars[1]}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-sm">
                <WifiOff className="w-3.5 h-3.5 text-indigo-600" />
                {c.pillars[2]}
              </span>
            </div>
          </section>

          {/* Featured Prototype: Singularity Protocol */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-500" />
                <span>{c.sectionFeatured}</span>
              </h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {c.liveCount}
              </span>
            </div>

            <a
              href={SINGULARITY_URL}
              className="group block rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_42px_rgba(14,165,233,0.16)] hover:-translate-y-1 transition-all duration-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400" />

              <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] items-stretch">
                {/* Framed Prototype Visual */}
                <div className="p-4 flex items-center justify-center bg-slate-50/70 border-b md:border-b-0 md:border-r border-slate-100">
                  <div className="relative w-full rounded-xl bg-[#040b14] overflow-hidden border border-slate-200/80 aspect-[16/9] flex items-center justify-center shadow-sm">
                    <img
                      src="/icons/logo-hero.jpg"
                      alt="Singularity Protocol — Interactive AI Prototype"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/20" />
                    <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-sky-700 text-[11px] font-bold shadow-sm">
                      <Cpu className="w-3.5 h-3.5 text-sky-600" />
                      <span>{c.p1Badge}</span>
                    </div>
                    <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                      V1.0 LIVE
                    </div>
                  </div>
                </div>

                {/* Prototype Details & Open CTA */}
                <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-600">
                      {c.p1Category}
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                      Singularity Protocol
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {c.p1Desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-100 text-xs font-medium text-sky-800">
                        <Globe className="w-3.5 h-3.5 text-sky-600" />
                        {c.p1Tags[0]}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700">
                        <Layers className="w-3.5 h-3.5 text-slate-500" />
                        {c.p1Tags[1]}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-xs font-medium text-emerald-800">
                        <Music className="w-3.5 h-3.5 text-emerald-600" />
                        {c.p1Tags[2]}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700">
                        <WifiOff className="w-3.5 h-3.5 text-slate-500" />
                        {c.p1Tags[3]}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <div className="touch-target w-full rounded-xl flex items-center justify-between gap-3 px-4 py-3 bg-gradient-to-r from-sky-600 to-teal-500 group-hover:from-sky-500 group-hover:to-teal-400 text-white font-bold text-sm shadow-md shadow-sky-500/20 transition-all">
                      <span>{c.p1Cta}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                      <span className="font-mono">{singularityDisplayHost}</span>
                      <span className="font-semibold text-sky-600">HTML5 / PWA</span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </section>

          {/* Upcoming Digital Prototypes */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              {c.sectionMore}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200/85 bg-white/85 p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Sparkles className="w-4 h-4 text-sky-500" />
                    {c.labTitle}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-[11px] font-semibold text-sky-700">
                    {c.comingSoonBadge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {c.labDesc}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/85 bg-white/85 p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Terminal className="w-4 h-4 text-emerald-600" />
                    {c.lab2Title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-600">
                    LAB 02
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {c.lab2Desc}
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Clean Light Footer */}
        <footer className="border-t border-slate-200/90 bg-white/85">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <img
                src="/icons/endpointpulse-mark.png"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 brightness-0 opacity-75"
              />
              <span>
                © {new Date().getFullYear()} EndpointPulse — {c.footerNote}
              </span>
            </div>
            <a
              href={SINGULARITY_URL}
              className="text-sky-600 hover:text-sky-800 font-semibold inline-flex items-center gap-1"
            >
              <span>{c.footerLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
