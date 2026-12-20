import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Blocks,
  Braces,
  BrainCircuit,
  Check,
  CircleDashed,
  Code2,
  Cpu,
  Database,
  FileText,
  Github,
  LineChart,
  Linkedin,
  Menu,
  Network,
  Orbit,
  ScanSearch,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { QuantumLab } from "@/components/quantum-lab";
import { QuantumField } from "@/components/quantum-field";
import { AIResearchAssistant } from "@/components/ai-research-assistant";
import { LiveResearchMarquee } from "@/components/live-research-marquee";
import { QuantumProjectsShowcase } from "@/components/quantum-projects-showcase";
import { AIProjectsShowcase } from "@/components/ai-projects-showcase";
import { AiAgentExecutionMonitor } from "@/components/ai-agent-execution-monitor";

const projectIcons = [ShieldCheck, Network, Orbit];
const researchIcons = [Orbit, Atom, Braces, Cpu];
const disciplineIcons = [BrainCircuit, Code2, Blocks, LineChart, Atom];

/** Agentic pipeline shown in the AI Multi-Agent Research System section. */
const pipelineSteps = [
  { label: "Research Question", icon: Search, endpoint: true },
  { label: "Planner Agent", icon: BrainCircuit, endpoint: false },
  { label: "Data Agent", icon: Database, endpoint: false },
  { label: "Market Agent", icon: LineChart, endpoint: false },
  { label: "Risk Agent", icon: ShieldCheck, endpoint: false },
  { label: "Critic Agent", icon: ScanSearch, endpoint: false },
  { label: "Final Synthesis", icon: FileText, endpoint: true },
];

const agentCapabilities = [
  "Python",
  "Multi-agent AI",
  "Market Analysis",
  "News / Sentiment",
  "Risk Analysis",
  "LLM orchestration",
];

const agentDetails: Record<string, { title: string; description: string; output: string }> = {
  "Research Question": {
    title: "Research Question",
    description: "Defines the financial or market research problem that starts the workflow.",
    output: "Output · structured research objective",
  },
  "Planner Agent": {
    title: "Planner Agent",
    description:
      "Breaks the research question into ordered tasks and assigns work to the specialist agents.",
    output: "Output · research plan + task sequence",
  },
  "Data Agent": {
    title: "Data Agent",
    description: "Collects and prepares the quantitative data required by the research plan.",
    output: "Output · structured datasets + key metrics",
  },
  "Market Agent": {
    title: "Market Agent",
    description: "Analyses market conditions, price behaviour, news and sentiment signals.",
    output: "Output · market analysis + signal context",
  },
  "Risk Agent": {
    title: "Risk Agent",
    description:
      "Stress-tests the findings, evaluates downside scenarios and identifies material risks.",
    output: "Output · risk assessment + stress scenarios",
  },
  "Critic Agent": {
    title: "Critic Agent",
    description:
      "Challenges assumptions, checks inconsistencies and critiques the other agents before synthesis.",
    output: "Output · critique + validation notes",
  },
  "Final Synthesis": {
    title: "Final Synthesis",
    description: "Combines the validated agent outputs into one concise research conclusion.",
    output: "Output · final research synthesis",
  },
};

/**
 * Honest capability map: each discipline links only to items already present
 * on this page (project titles / research codes). No proficiency scores.
 */
const disciplineLinks: Record<string, string[]> = {
  "AI agents": ["AgentTrust", "AI Financial Research Platform", "AI Multi-Agent Research System"],
  Python: ["AI Financial Research Platform", "Qiskit workflows"],
  Blockchain: ["AgentTrust", "Blockchain Research Lab"],
  "Quantitative finance": ["AI Financial Research Platform", "Quantum Portfolio Lab"],
  "Quantum computing": ["QAOA", "VQE", "Hybrid algorithms"],
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function PlaceholderLink({
  label,
  icon,
  compact = false,
}: {
  label: string;
  icon?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <span
      aria-label={`${label}. Link pending verification.`}
      title="URL pending verification"
      className={`inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-dashed border-border-strong bg-surface px-3 font-mono text-muted-foreground ${compact ? "h-8 text-[10px] uppercase" : "h-11 text-xs"}`}
    >
      <CircleDashed className="size-3" aria-hidden="true" />
      {icon}
      {label}
    </span>
  );
}

function SectionHeading({ index, title, copy }: { index: string; title: string; copy?: string }) {
  return (
    <div className="mb-12 grid gap-4 border-b border-border pb-8 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] md:items-end">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
          <span className="h-px w-6 bg-primary" aria-hidden="true" />
          {index}
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {copy ? (
        <p className="max-w-xl text-sm leading-7 text-muted-foreground md:justify-self-end">
          {copy}
        </p>
      ) : null}
    </div>
  );
}

/** Tracks which section is in view to highlight the nav item. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = portfolio.navigation
  .filter((n) => n.href.startsWith("#"))
  .map((n) => n.href.slice(1));

export function PortfolioSite() {
  const certificateDialog = useRef<HTMLDialogElement>(null);
  const [certificatePreview, setCertificatePreview] = useState<{src: string; title: string} | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryTopic, setGalleryTopic] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [researchPulse, setResearchPulse] = useState(false);
  const [activeAgent, setActiveAgent] = useState("Planner Agent");
  const [demoQuestion, setDemoQuestion] = useState(
    "What are the main risks of investing in Bitcoin?",
  );
  const [demoResult, setDemoResult] = useState(false);
  const [btcQuote, setBtcQuote] = useState<{
    usd: number;
    change24h: number | null;
    fetchedAt: string;
  } | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const runDemo = async () => {
    setDemoResult(false);
    setBtcQuote(null);
    setQuoteError("");
    setQuoteLoading(true);
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true",
        { headers: { accept: "application/json" } },
      );
      if (!response.ok) throw new Error("Price provider unavailable");
      const json: unknown = await response.json();
      if (!json || typeof json !== "object" || !("bitcoin" in json))
        throw new Error("Invalid response");
      const btc = (json as { bitcoin?: { usd?: unknown; usd_24h_change?: unknown } }).bitcoin;
      if (!btc || typeof btc.usd !== "number" || !Number.isFinite(btc.usd) || btc.usd <= 0)
        throw new Error("Invalid BTC price");
      setBtcQuote({
        usd: btc.usd,
        change24h:
          typeof btc.usd_24h_change === "number" && Number.isFinite(btc.usd_24h_change)
            ? btc.usd_24h_change
            : null,
        fetchedAt: new Date().toLocaleString(),
      });
    } catch {
      setQuoteError(
        "Live BTC data could not be retrieved. Please retry later; no price has been estimated.",
      );
    } finally {
      setQuoteLoading(false);
      setDemoResult(true);
    }
  };
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkedin = portfolio.social.find((link) => link.label === "LinkedIn")?.href ?? "#";
  const github = portfolio.social.find((link) => link.label === "GitHub")?.href ?? "#";

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || menuOpen ? "border-border/80 bg-background/85 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
      >
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className={`flex min-w-0 items-center gap-3 rounded-sm ${focusRing}`}
            aria-label="Quantum AI Lab home"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-sm border border-primary/50 bg-signal-soft text-primary">
              <Atom className="size-4" aria-hidden="true" />
            </span>
            <span className="truncate font-mono text-xs font-medium uppercase tracking-wider text-foreground sm:text-sm">
              Quantum AI Lab
            </span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {portfolio.navigation.map((item) => {
              const isActive = item.href.startsWith("#") && active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-sm px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors hover:text-primary ${focusRing} ${isActive ? "text-primary" : "text-muted-foreground"}`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3 -bottom-px h-px bg-primary transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0"}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
            <Link
              to="/web3-terminal"
              className="rounded-sm border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-cyan-300 transition-colors hover:bg-cyan-500/20"
            >
              Web3 Market Terminal
            </Link>
            <Link
              to="/account"
              className="rounded-sm px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-cyan-400 hover:text-cyan-200"
            >
              Sign in / Sign up
            </Link>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen ? (
          <nav
            id="mobile-navigation"
            className="animate-fade-in border-t border-border bg-surface/95 px-5 py-4 backdrop-blur-xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2 sm:gap-x-6">
              {portfolio.navigation.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-sm border-b border-border/60 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-primary ${focusRing}`}
                >
                  <span className="text-primary/70">0{i + 1}</span>
                  {item.label}
                </a>
              ))}
              <Link
                to="/web3-terminal"
                onClick={() => setMenuOpen(false)}
                className="border-b border-border/60 py-3.5 font-mono text-xs uppercase tracking-wider text-cyan-300"
              >
                Web3 Market Terminal
              </Link>
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
                className="border-b border-border/60 py-3.5 font-mono text-xs uppercase tracking-wider text-cyan-400"
              >
                Belépés / Regisztráció
              </Link>
            </div>
          </nav>
        ) : null}
      </header>

      <AIResearchAssistant />

      <main id="main">
        {/* HERO */}
        <section
          id="top"
          className="lab-grid relative isolate flex items-center overflow-hidden border-b border-border px-5 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32"
        >
          <QuantumField className="absolute inset-0 -z-10 h-full w-full opacity-80" />
          <div
            className="hero-glow absolute -right-40 top-1/4 -z-10 size-[36rem] rounded-full"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-background)_0%,color-mix(in_oklab,var(--color-background)_55%,transparent)_55%,transparent_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl">
            <div className="reveal-up mb-10 inline-flex items-center gap-3 rounded-full border border-primary/30 bg-signal-soft px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
              <span className="signal-pulse size-1.5 rounded-full bg-primary" />
              Independent research portfolio
            </div>
            <div className="reveal-up max-w-5xl [animation-delay:100ms]">
              <p className="mb-5 font-mono text-sm text-muted-foreground">
                {portfolio.name} / Researcher
              </p>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                AI & Quantum
                <span className="text-gradient-signal block">Computing Researcher</span>
              </h1>
              <p className="mt-7 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
                AI Development <span className="text-muted-foreground">/</span> Quantum Computing{" "}
                <span className="text-muted-foreground">/</span> Blockchain &amp; Web3
              </p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-foreground/90 sm:text-lg">
                I design and develop intelligent AI applications, collaborative multi-agent research
                systems, and quantum computing solutions—connecting financial intelligence, advanced
                automation, and blockchain innovation through hands-on engineering and research.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild variant="signal" size="lg">
                  <a href="#projects">
                    Explore research <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="signalOutline" size="lg">
                  <a href="#quantum-lab">
                    Try the Quantum Lab <Atom aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a href="#contact">
                    Connect <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="reveal-up mt-16 grid max-w-4xl grid-cols-2 overflow-hidden rounded-md border border-border bg-background/60 backdrop-blur-sm sm:grid-cols-3 lg:grid-cols-5 [animation-delay:200ms]">
              {portfolio.disciplines.map((item, index) => {
                const cell = (
                  <>
                    <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                    <p className="mt-2 text-xs text-foreground/80">{item}</p>
                  </>
                );
                if (item === "AI agents") {
                  return (
                    <a
                      key={item}
                      href="#ai-agents"
                      aria-label="AI agents — jump to the AI Multi-Agent Research System section"
                      className={`group min-w-0 border-b border-r border-border px-4 py-4 transition-colors last:border-r-0 hover:bg-signal-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${focusRing}`}
                    >
                      {cell}
                    </a>
                  );
                }
                return (
                  <div
                    key={item}
                    className="min-w-0 border-b border-r border-border px-4 py-4 last:border-r-0"
                  >
                    {cell}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <LiveResearchMarquee />

        {/* RESEARCH HIGHLIGHTS */}
        <section className="border-b border-border px-5 py-10 sm:px-8 lg:py-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  Research highlights
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Three active research directions
                </h2>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:block">
                AI · Finance · Quantum
              </span>
            </div>

            {/* Colorful animated research spectrum: intentionally distinct from the quantum orb elsewhere. */}
            <div aria-hidden="true" className="relative mb-6 h-52 overflow-hidden rounded-2xl border border-fuchsia-400/35 bg-[#09071b] shadow-[0_0_32px_rgba(217,70,239,.14)] sm:h-64">
              <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 16% 55%,rgba(236,72,153,.22),transparent 40%),radial-gradient(ellipse at 50% 55%,rgba(14,165,233,.2),transparent 43%),radial-gradient(ellipse at 86% 50%,rgba(250,204,21,.18),transparent 42%)"}}/>
              <svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" focusable="false">
                <defs>
                  <linearGradient id="research-spectrum" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#fb7185"/><stop offset=".22" stopColor="#e879f9"/><stop offset=".48" stopColor="#38bdf8"/><stop offset=".72" stopColor="#34d399"/><stop offset="1" stopColor="#facc15"/></linearGradient>
                  <filter id="research-spectrum-glow"><feGaussianBlur stdDeviation="9"/></filter>
                </defs>
                {Array.from({length:6},(_,j)=>{const points=Array.from({length:101},(_,i)=>{const x=i*10;const y=130+Math.sin(i*.105+j*.65)* (34+j*7)+Math.cos(i*.052-j*.8)*25;return `${x},${y}`}).join(" ");return <g key={j}><polyline points={points} fill="none" stroke="url(#research-spectrum)" strokeWidth={j===2?8:4} opacity=".25" filter="url(#research-spectrum-glow)"/><polyline points={points} fill="none" stroke="url(#research-spectrum)" strokeWidth={j===2?3:1.5} opacity={.5+j*.075} strokeDasharray={j%2?"16 9":"none"} style={{animation:`research-spectrum-flow ${10+j*3}s linear infinite`}}/></g>})}
                {Array.from({length:28},(_,i)=>{const x=25+i*36;const y=130+Math.sin(i*.44)*70;return <circle key={i} cx={x} cy={y} r={i%5===0?4:2} fill={["#fb7185","#e879f9","#38bdf8","#34d399","#facc15"][i%5]} style={{animation:`research-spectrum-twinkle ${2+i%4}s ease-in-out infinite`}}/>})}
                {/* Three extra independently moving depth layers, with warm and cool colors. */}
                <g style={{animation:"research-depth-drift 16s ease-in-out infinite"}}>
                  {Array.from({length:5},(_,j)=><ellipse key={j} cx={500+j*17-34} cy={130+j*6-12} rx={135+j*38} ry={24+j*13} transform={`rotate(${j*17-33} 500 130)`} fill="none" stroke={["#22d3ee","#f472b6","#facc15","#a78bfa","#34d399"][j]} strokeWidth={j===0?3:1.6} strokeOpacity={.72-j*.08}/>)}
                </g>
                <g style={{animation:"research-depth-drift-reverse 22s ease-in-out infinite"}}>
                  {Array.from({length:4},(_,j)=><path key={j} d={`M -50 ${65+j*43} C 210 ${-20+j*35}, 350 ${270-j*27}, 550 ${115+j*15} S 850 ${65+j*35}, 1050 ${180-j*21}`} fill="none" stroke={["#ff4fa3","#38bdf8","#a3e635","#f59e0b"][j]} strokeWidth={2.6-j*.3} strokeOpacity=".58"/>)}
                </g>
                <path d="M0 215 Q250 175 500 220 T1000 200" fill="none" stroke="#a78bfa" strokeWidth="1" opacity=".35"/>
              </svg>
              <div className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[.24em] text-pink-200/80 sm:left-6">AI <span className="text-sky-300">/ Finance</span> <span className="text-amber-200">/ Quantum</span></div>
              <style>{`@keyframes research-depth-drift{0%,100%{transform:translateY(-7px) rotate(-2deg)}50%{transform:translateY(8px) rotate(2deg)}}@keyframes research-depth-drift-reverse{0%,100%{transform:translateX(-15px)}50%{transform:translateX(18px)}}@keyframes research-spectrum-flow{to{stroke-dashoffset:-300}}@keyframes research-spectrum-twinkle{0%,100%{opacity:.3;transform:scale(.75)}50%{opacity:1;transform:scale(1.3)}}@media(prefers-reduced-motion:reduce){svg [style*="research-spectrum"],svg [style*="research-depth"]{animation:none!important}}`}</style>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <a
                href="#ai-agents"
                className={`group rounded-xl border border-border bg-surface/80 p-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-signal-soft ${focusRing}`}
                aria-label="Open Autonomous AI Systems research"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-primary">01</span>
                  <div className="flex items-center gap-2 text-primary">
                    <BrainCircuit className="size-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-foreground">
                  Autonomous AI Systems
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Multi-agent coordination, financial research workflows and verifiable decision
                  support.
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-primary">
                  Open AI research →
                </p>
              </a>

              <Link
                to="/lab/finance"
                className={`group rounded-xl border border-border bg-surface/80 p-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-signal-soft ${focusRing}`}
                aria-label="Open Quantum Finance Lab"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-primary">02</span>
                  <div className="flex items-center gap-2 text-primary">
                    <LineChart className="size-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-foreground">Quantum Finance</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Portfolio optimization, stress testing and hybrid classical-quantum financial
                  experiments.
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-primary">
                  Open finance lab →
                </p>
              </Link>

              <Link
                to="/lab"
                className={`group rounded-xl border border-border bg-surface/80 p-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-signal-soft ${focusRing}`}
                aria-label="Open Quantum Algorithms Lab"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-primary">03</span>
                  <div className="flex items-center gap-2 text-primary">
                    <Atom className="size-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-foreground">Quantum Algorithms</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  QAOA, VQE and QML research focused on practical hybrid system design.
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-primary">
                  Open quantum lab →
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* FEATURED INTERACTIVE PROJECT */}
        <section className="border-b border-border px-5 py-10 sm:px-8 lg:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-xl border border-primary/25 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_10%,var(--color-background)),var(--color-surface))] p-6 shadow-[0_0_80px_color-mix(in_oklab,var(--color-primary)_8%,transparent)] sm:p-8 lg:p-10">
              <div
                className="absolute -right-20 -top-20 size-64 rounded-full border border-primary/15"
                aria-hidden="true"
              />
              <div
                className="absolute -right-8 -top-8 size-40 rounded-full border border-primary/20"
                aria-hidden="true"
              />
              <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative z-10">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-signal-soft px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                    <span className="signal-pulse size-1.5 rounded-full bg-primary" />
                    New interactive project
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    AI × Quantum Systems / Project 2026
                  </p>
                  <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    Quantum AI <span className="text-gradient-signal">Research Navigator</span>
                  </h2>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                    An interactive research concept that connects agentic AI, quantum optimization,
                    QML and hybrid decision systems into one visual research pulse.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["AI Agents", "QAOA", "QML", "Hybrid Systems"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-background/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant="signal"
                      size="lg"
                      onClick={() => setResearchPulse(true)}
                    >
                      Run research pulse <Orbit aria-hidden="true" />
                    </Button>
                    <Button asChild variant="signalOutline" size="lg">
                      <a href="#quantum-lab">
                        Open Quantum Lab <ArrowRight aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Local interactive simulation · research visualization · no quantum advantage
                    claim
                  </p>
                </div>

                <div className="relative min-h-[300px] rounded-lg border border-border bg-background/45 p-5 backdrop-blur-sm">
                  <div className="absolute inset-0 overflow-hidden rounded-lg" aria-hidden="true">
                    <div className="absolute left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20" />
                    <div className="absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/30" />
                    <div className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/45 bg-signal-soft shadow-[0_0_45px_color-mix(in_oklab,var(--color-primary)_25%,transparent)]" />
                  </div>
                  <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                          Research field
                        </p>
                        <p className="mt-1 text-sm text-foreground">Hybrid intelligence topology</p>
                      </div>
                      <Atom
                        className={"size-7 text-primary " + (researchPulse ? "animate-spin" : "")}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        ["Agent coordination", researchPulse ? "84%" : "—"],
                        ["Quantum optimization", researchPulse ? "72%" : "—"],
                        ["QML signal", researchPulse ? "79%" : "—"],
                        ["Hybrid confidence", researchPulse ? "81%" : "—"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-md border border-border bg-surface/80 p-3"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                            {label}
                          </p>
                          <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-wider">
                      <span className={researchPulse ? "text-primary" : "text-muted-foreground"}>
                        {researchPulse ? "Pulse complete" : "Awaiting pulse"}
                      </span>
                      <span className="text-muted-foreground">Simulation / v1.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* New original GitHub-uploaded artwork above About. */}
        <QuantumResearchDemo />
        <AIEngineeringDemo />
        <FinancialIntelligenceDemo />

        <section className="border-b border-border px-5 py-14 sm:px-8 lg:py-20" aria-label="Research artwork">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <p className="font-mono text-[11px] uppercase tracking-[.2em] text-fuchsia-400">Research gallery</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">AI &amp; Quantum Visions</h2>
            </div>
            <div className="grid gap-7">
              {[
                {src:"https://raw.githubusercontent.com/Tamas22-cell/quantum-ai-showcase/main/cc720d50-073d-46f9-9378-1e97226c39b2.png",alt:"AI research visual presentation",topics:["AI Intelligence","Quantum Research","Financial Innovation"]},
                {src:"https://raw.githubusercontent.com/Tamas22-cell/quantum-ai-showcase/main/fa39176a-5b1c-43f6-a705-0760ddae19c7.png",alt:"Quantum innovation visual presentation",topics:["Blockchain","Machine Learning","Super Charts & AI"]}
              ].map((item)=>(
                <figure key={item.src} className="overflow-hidden rounded-2xl border border-fuchsia-400/35 bg-[#060b20] p-1 shadow-[0_0_40px_rgba(139,92,246,.12)] sm:p-2">
                  <div className="relative">
                    <img src={item.src} alt={item.alt} loading="lazy" className="block h-auto w-full object-contain" />
                    <GalleryMotion variant={item.topics[0] === "AI Intelligence" ? 0 : 1} />
                    <div className="absolute inset-x-0 bottom-0 grid h-[34%] grid-cols-3">
                      {item.topics.map((topic)=>(
                        <button key={topic} type="button" onClick={()=>setGalleryTopic(topic)} aria-label={`Learn more about ${topic}`} title={`Learn more: ${topic}`} className="cursor-pointer rounded-md bg-transparent transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-300" />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 p-2 sm:gap-3 sm:p-3">
                    {item.topics.map((topic)=>(
                      <button key={topic} type="button" onClick={()=>setGalleryTopic(topic)} className="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2 py-2 text-center text-[10px] font-semibold text-cyan-100 transition-colors hover:bg-cyan-400/25 sm:text-sm">{topic} <span aria-hidden="true">→</span></button>
                    ))}
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {galleryTopic && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/85 p-4 backdrop-blur-md" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setGalleryTopic(null)}}>
            <section role="dialog" aria-modal="true" aria-labelledby="gallery-topic-title" className="relative w-full max-w-xl rounded-2xl border border-fuchsia-400/45 bg-[#0b1230] p-6 shadow-[0_0_75px_rgba(139,92,246,.25)] sm:p-9">
              <button type="button" onClick={()=>setGalleryTopic(null)} aria-label="Close details" className="absolute right-4 top-4 rounded-lg p-2 text-slate-300 hover:bg-white/10"><X className="size-5"/></button>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-300">Research Lab · Explore</p>
              <h2 id="gallery-topic-title" className="mb-4 pr-8 text-2xl font-bold text-white sm:text-3xl">{galleryTopic}</h2>
              <p className="mb-7 leading-7 text-slate-300">{({
                "AI Intelligence":"Multi-agent AI research, autonomous workflows, intelligent decision support and evaluation pipelines built with Python and modern agent frameworks.",
                "Quantum Research":"Hybrid quantum-classical research covering QAOA, VQE, quantum optimization and practical experiments with quantum computing tools.",
                "Financial Innovation":"Data-driven financial research, portfolio optimization, risk analysis and AI-assisted quantitative workflows.",
                "Blockchain":"Smart contract development, Ethereum and Solidity experiments, on-chain verification and decentralized application research.",
                "Machine Learning":"Predictive modeling, data preparation, evaluation, neural networks and research-oriented machine learning experiments.",
                "Super Charts & AI":"Interactive financial charts, market intelligence, quantitative signals and AI-powered research visualization."
              } as Record<string,string>)[galleryTopic]}</p>
              <Link to={({
                "AI Intelligence":"/lab/python",
                "Quantum Research":"/lab/finance",
                "Financial Innovation":"/lab/finance",
                "Blockchain":"/lab/blockchain",
                "Machine Learning":"/lab/python",
                "Super Charts & AI":"/lab/finance"
              } as Record<string,string>)[galleryTopic]} onClick={()=>setGalleryTopic(null)} className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/60 bg-cyan-400/15 px-5 py-3 font-semibold text-cyan-100 hover:bg-cyan-400/25">Explore research lab <ArrowUpRight className="size-4"/></Link>
            </section>
          </div>
        )}



        {/* ABOUT + capability map */}
        <section id="about" className="border-b border-border px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="01"
              title="About"
              copy="Cross-disciplinary research spanning intelligent systems, financial computation, and emerging quantum methods."
            />
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div className="font-mono text-xs leading-6 text-primary">
                RESEARCH PROFILE
                <br />
                BUDAPEST, HUNGARY
              </div>
              <div className="max-w-3xl space-y-6 text-xl leading-9 text-foreground sm:text-2xl sm:leading-10">
                {portfolio.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-20">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  Capability map
                </h3>
                <span className="hidden font-mono text-[10px] uppercase text-muted-foreground sm:block">
                  Disciplines → where they appear on this page
                </span>
              </div>
              <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div
                  className="signal-line absolute inset-x-8 top-10 hidden h-px opacity-40 lg:block"
                  aria-hidden="true"
                />
                {portfolio.disciplines.map((item, i) => {
                  const Icon = disciplineIcons[i] ?? Cpu;
                  const card = (
                    <>
                      <span className="relative grid size-10 place-items-center rounded-full border border-primary/40 bg-background text-primary transition-shadow group-hover:shadow-[var(--shadow-signal)]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <p className="mt-5 font-medium">{item}</p>
                      <ul className="mt-3 space-y-1.5">
                        {(disciplineLinks[item] ?? []).map((l) => (
                          <li
                            key={l}
                            className="flex items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground"
                          >
                            <span
                              className="size-1 rounded-full bg-primary/70"
                              aria-hidden="true"
                            />
                            {l}
                          </li>
                        ))}
                      </ul>
                      {item === "AI agents" && (
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-primary">
                          Open AI Multi-Agent Research System{" "}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      )}
                      {item === "Python" && (
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-primary">
                          Open Python Research Lab{" "}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      )}
                      {item === "Blockchain" && (
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-primary">
                          Open Blockchain Research Lab{" "}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      )}
                      {item === "Quantitative finance" && (
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-primary">
                          Open Quantum Finance Lab{" "}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      )}
                      {item === "Quantum computing" && (
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-primary">
                          Open Quantum Research Lab{" "}
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      )}
                    </>
                  );
                  const cardClass =
                    "card-interactive group relative rounded-md border border-border bg-card p-5";
                  if (item === "AI agents") {
                    return (
                      <a
                        key={item}
                        href="#ai-agents"
                        aria-label="AI agents — open the AI Multi-Agent Research System"
                        className={`${cardClass} block ${focusRing}`}
                      >
                        {card}
                      </a>
                    );
                  }
                  if (item === "Python") {
                    return (
                      <Link
                        key={item}
                        to="/lab/python"
                        aria-label="Python — open the Python Research Lab"
                        className={`${cardClass} block ${focusRing}`}
                      >
                        {card}
                      </Link>
                    );
                  }
                  if (item === "Blockchain") {
                    return (
                      <Link
                        key={item}
                        to="/lab/blockchain"
                        aria-label="Blockchain — open the Blockchain Research Lab"
                        className={`${cardClass} block ${focusRing}`}
                      >
                        {card}
                      </Link>
                    );
                  }
                  if (item === "Quantitative finance") {
                    return (
                      <Link
                        key={item}
                        to="/lab/finance"
                        aria-label="Quantitative finance — open the Live Quantum Finance Lab"
                        className={`${cardClass} block ${focusRing}`}
                      >
                        {card}
                      </Link>
                    );
                  }
                  if (item === "Quantum computing") {
                    return (
                      <Link
                        key={item}
                        to="/lab"
                        aria-label="Quantum computing — open the Quantum Research Lab"
                        className={`${cardClass} block ${focusRing}`}
                      >
                        {card}
                      </Link>
                    );
                  }
                  return (
                    <div key={item} className={cardClass}>
                      {card}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <QuantumProjectsShowcase />
        <AIProjectsShowcase />

        <section id="publications" aria-labelledby="book-title" className="border-b border-border px-5 py-10 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="grid gap-6 rounded-xl border border-primary/30 bg-card p-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
            <img src="/qiskit-book-cover.svg" alt="Qiskit Engineering — Developer Preview Edition book cover" width={480} height={679} className="mx-auto h-auto w-full max-w-48 rounded-md" />
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">Publications</p>
              <h2 id="book-title" className="mt-3 text-3xl font-semibold tracking-tight">Qiskit Engineering</h2>
              <p className="mt-2 text-muted-foreground">Developer Preview Edition · 50 pages · 23 code listings</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">From quantum fundamentals to hybrid AI and financial optimization.</p>
              <Button asChild variant="signal" className="mt-5">
                <a href="https://qiskit-engineering-reader.onrender.com/read/1" target="_blank" rel="noopener noreferrer">Read the Book <ArrowUpRight aria-hidden="true" /></a>
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">Registration or sign-in required.</p>
            </div>
          </div>
          <div className="grid gap-6 rounded-xl border border-primary/30 bg-card p-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
            <img src="/1be65fc1-baeb-4cfa-b84b-b0ded21742a3.png" alt="AI Engineering and Machine Learning book cover" width={480} height={679} className="mx-auto h-auto w-full max-w-48 rounded-md" />
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">Publications</p>
              <h2 id="ai-book-title" className="mt-3 text-3xl font-semibold tracking-tight">AI Engineering &amp; Machine Learning</h2>
              <p className="mt-2 text-muted-foreground">Independent Learning Edition · 55 pages · 48 lessons</p>
              <p className="mt-2 text-sm font-medium">Compiled by Tamás Németh with AI assistance</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">From neural networks to autonomous AI agents.</p>
              <Button asChild variant="signal" className="mt-5">
                <a href="https://qiskit-engineering-reader.onrender.com/ai/read/1" target="_blank" rel="noopener noreferrer">Read the Book <ArrowUpRight aria-hidden="true" /></a>
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">Registration or sign-in required.</p>
            </div>
          </div>
          <div className="grid gap-6 rounded-xl border border-primary/30 bg-card p-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
            <a href="https://qiskit-engineering-reader.onrender.com/circuits/register" target="_blank" rel="noopener noreferrer" aria-label="Register for Qiskit Quantum Circuits">
              <img src="/qiskit-quantum-circuits-cover.svg" alt="Qiskit Quantum Circuits — From Beginner to Advanced book cover; click to register" width={480} height={679} className="mx-auto h-auto w-full max-w-48 rounded-md transition-transform hover:scale-[1.02]" />
            </a>
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">Publications</p>
              <h2 id="circuits-book-title" className="mt-3 text-3xl font-semibold tracking-tight">Qiskit Quantum Circuits</h2>
              <p className="mt-2 text-muted-foreground">From Beginner to Advanced · 90 pages · English</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">A practical guide to building and understanding quantum circuits with Qiskit.</p>
              <Button asChild variant="signal" className="mt-5">
                <a href="https://qiskit-engineering-reader.onrender.com/circuits/register" target="_blank" rel="noopener noreferrer">Register / enter the book <ArrowUpRight aria-hidden="true" /></a>
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">Click the cover or button to create a Circuits account.</p>
            </div>
          </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="bg-surface px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="02"
              title="Selected projects"
              copy="Live deployed research projects and production-ready portfolio showcases."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <article className="card-interactive group relative flex min-h-[26rem] flex-col rounded-md border border-cyan-500/50 bg-card p-6 sm:p-8">
                <span className="font-mono text-xs text-primary">WEB3 / EXPERIMENTAL</span>
                <h3 className="mt-12 text-2xl font-semibold tracking-tight">Web3 Market Terminal</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">Experimental BTC, ETH and SOL charts with candles, RSI, MACD, Bollinger Bands and volume. Market data depends on Kraken public API availability.</p>
                <div className="mt-auto pt-8">
                  <Link to="/web3-terminal" className={`inline-flex min-h-10 items-center gap-2 rounded-sm border border-primary/40 bg-signal-soft px-4 py-2 font-mono text-xs uppercase text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground ${focusRing}`}>
                    <ArrowUpRight className="size-4" aria-hidden="true" /> Open terminal
                  </Link>
                </div>
              </article>

              <article className="card-interactive group relative flex min-h-[26rem] flex-col rounded-md border border-primary/50 bg-card p-6 sm:p-8">
                <Cpu className="size-9 text-primary" aria-hidden="true" />
                <span className="mt-5 font-mono text-xs text-primary">HPC / RESEARCH RELEASE CANDIDATE</span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">Hybrid Quantum–AI HPC Platform</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Cloud CPU and Qiskit simulation workloads, Redis job orchestration, PostgreSQL benchmark history, CSV/JSON reports and dependency status. Local CUDA experiments are separate; physical QPU and cloud GPU validation remain open.
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a href="https://hybrid-quantum-ai-hpc-platform.vercel.app" target="_blank" rel="noopener noreferrer" className="rounded-sm border border-primary/40 px-3 py-2 font-mono text-xs text-primary">Open dashboard (authenticated)</a>
                  <a href="https://github.com/Tamas22-cell/hybrid-quantum-ai-hpc-platform" target="_blank" rel="noopener noreferrer" className="rounded-sm border border-border px-3 py-2 font-mono text-xs">GitHub source</a>
                </div>
              </article>

              {portfolio.projects.map((project, index) => {
                const Icon = projectIcons[index] ?? Cpu;
                return (
                  <article
                    key={project.title}
                    tabIndex={0}
                    className={`card-interactive group relative flex min-h-[26rem] flex-col overflow-hidden rounded-md border border-border bg-card p-6 sm:p-8 ${focusRing}`}
                  >
                    <div
                      className="signal-line absolute inset-x-0 top-0 h-px scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      aria-hidden="true"
                    />
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-muted-foreground">
                        PRJ / {project.index}
                      </span>
                      <span className="grid size-11 place-items-center rounded-sm border border-border text-primary transition-colors group-hover:border-primary/60 group-hover:bg-signal-soft">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <span className="mt-12 inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-2 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                      <span
                        className="size-1 rounded-full bg-muted-foreground"
                        aria-hidden="true"
                      />{" "}
                      Live · deployed
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">{project.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-auto pt-8">
                      <div className="mb-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-border bg-surface px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {project.link.placeholder ? (
                        <PlaceholderLink label={project.link.label} compact />
                      ) : (
                        <a
                          href={project.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex h-8 w-fit items-center gap-2 rounded-sm border border-primary/40 bg-signal-soft px-3 font-mono text-[10px] uppercase text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground ${focusRing}`}
                        >
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                          {project.link.label}
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* AI MULTI-AGENT RESEARCH SYSTEM */}
        <section id="ai-agents" className="border-b border-border px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="AI"
              title="AI Multi-Agent Research System"
              copy="A deployed multi-agent financial research system: specialised agents plan the work, gather and analyse market and news data, stress-test risk, and critique each other before a final synthesis is produced."
            />
            <div className="card-interactive group relative overflow-hidden rounded-md border border-border bg-card p-6 sm:p-10">
              <div className="signal-line absolute inset-x-0 top-0 h-px" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                Deployed system · agentic workflow
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                Given a research question, the Planner decomposes it into tasks. The Data and Market
                agents collect and analyse market and news/sentiment data, the Risk agent
                stress-tests the findings, and the Critic challenges them before the Final Synthesis
                is written.
              </p>

              {/* Workflow pipeline: horizontal on desktop, stacked on mobile */}
              <div
                className="mt-10 flex flex-col items-stretch gap-1.5 md:flex-row md:items-center"
                role="img"
                aria-label="Workflow: Research Question flows through Planner, Data, Market, Risk and Critic agents to a Final Synthesis"
              >
                {pipelineSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <Fragment key={step.label}>
                      <button
                        type="button"
                        onClick={() => setActiveAgent(step.label)}
                        aria-pressed={activeAgent === step.label}
                        className={`flex min-w-0 flex-1 items-center gap-3 rounded-md border px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-signal-soft md:flex-col md:items-center md:gap-2 md:px-2 md:py-4 md:text-center ${focusRing} ${
                          activeAgent === step.label || step.endpoint
                            ? "border-primary/40 bg-signal-soft"
                            : "border-border bg-background"
                        }`}
                      >
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-sm border ${step.endpoint ? "border-primary/50 text-primary" : "border-border text-primary/80"}`}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <p
                          className={`min-w-0 font-mono text-[11px] uppercase tracking-wider md:text-[10px] ${step.endpoint ? "text-primary" : "text-foreground/85"}`}
                        >
                          {step.label}
                        </p>
                      </button>
                      {i < pipelineSteps.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="mx-auto size-4 shrink-0 rotate-90 text-primary/60 md:rotate-0"
                        />
                      ) : null}
                    </Fragment>
                  );
                })}
              </div>

              <div
                className="mt-6 rounded-md border border-primary/30 bg-signal-soft p-5"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Active workflow node
                  </p>
                  <span className="rounded-full border border-primary/30 px-2.5 py-1 font-mono text-[9px] uppercase text-primary">
                    Interactive
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  {agentDetails[activeAgent]!.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
                  {agentDetails[activeAgent]!.description}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-primary">
                  {agentDetails[activeAgent]!.output}
                </p>
              </div>

              {/* Local, clearly labelled educational demo; no live AI/API calls. */}
              <div className="mt-8 rounded-lg border border-primary/40 bg-background/70 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-foreground">Launch Interactive Demo</h3>
                  <span className="rounded-full border border-primary/40 px-3 py-1 font-mono text-[10px] uppercase text-primary">
                    Live BTC data + guided workflow
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Enter a research question and explore how a multi-agent workflow could organize
                  its analysis. Bitcoin price and 24-hour change are fetched from CoinGecko when
                  available. Agent steps remain illustrative, not live AI reasoning or investment
                  advice.
                </p>
                <label
                  htmlFor="agent-demo-question"
                  className="mt-5 block font-mono text-xs text-primary"
                >
                  Your research question
                </label>
                <textarea
                  id="agent-demo-question"
                  rows={3}
                  maxLength={500}
                  value={demoQuestion}
                  onChange={(event) => {
                    setDemoQuestion(event.target.value);
                    setDemoResult(false);
                  }}
                  placeholder="e.g. What are the risks of investing in Bitcoin?"
                  className={`mt-2 w-full resize-y rounded-md border border-border bg-card p-3 text-sm text-foreground placeholder:text-muted-foreground ${focusRing}`}
                />
                <Button
                  type="button"
                  variant="signal"
                  className="mt-3"
                  disabled={quoteLoading || !demoQuestion.trim()}
                  onClick={runDemo}
                >
                  Run research demo <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <AiAgentExecutionMonitor
                  running={quoteLoading}
                  completed={demoResult}
                  error={quoteError}
                  fetchedAt={btcQuote?.fetchedAt ?? null}
                />
                {quoteLoading ? (
                  <p className="mt-4 text-sm text-primary" role="status">
                    Fetching live Bitcoin market data…
                  </p>
                ) : null}
                {demoResult ? (
                  <div className="mt-6 space-y-3" aria-live="polite">
                    <p className="text-sm font-semibold text-foreground">
                      Research question: {demoQuestion}
                    </p>
                    {btcQuote ? (
                      <div className="rounded-md border border-primary/40 bg-signal-soft p-4">
                        <p className="font-mono text-[10px] uppercase text-primary">
                          Live Bitcoin market snapshot · CoinGecko
                        </p>
                        <p className="mt-2 text-2xl font-semibold text-foreground">
                          {btcQuote.usd.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          24h change:{" "}
                          {btcQuote.change24h === null
                            ? "Not available"
                            : `${btcQuote.change24h >= 0 ? "+" : ""}${btcQuote.change24h.toFixed(2)}%`}{" "}
                          · Retrieved: {btcQuote.fetchedAt}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Provider quote may be delayed. Not an exchange execution price.
                        </p>
                      </div>
                    ) : (
                      <p
                        role="alert"
                        className="rounded-md border border-border p-3 text-sm text-muted-foreground"
                      >
                        {quoteError}
                      </p>
                    )}
                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        {
                          name: "Planner Agent",
                          icon: BrainCircuit,
                          label: "01 / RESEARCH PLAN",
                          output:
                            "Define the scope, time horizon, key assumptions, and evidence needed to answer the question.",
                        },
                        {
                          name: "Data Agent",
                          icon: Database,
                          label: "02 / MARKET DATA",
                          output:
                            "Retrieve a live BTC/USD market snapshot when the provider is available; other datasets are not fetched.",
                        },
                        {
                          name: "Market Agent",
                          icon: LineChart,
                          label: "03 / MARKET CONTEXT",
                          output:
                            "Display the fetched 24-hour BTC change; broader market drivers and news require separate verified sources.",
                        },
                        {
                          name: "Risk Agent",
                          icon: ShieldCheck,
                          label: "04 / RISK REVIEW",
                          output:
                            "Consider volatility, liquidity, counterparty exposure, uncertainty, and downside scenarios.",
                        },
                        {
                          name: "Critic Agent",
                          icon: ScanSearch,
                          label: "05 / CRITICAL REVIEW",
                          output:
                            "Flag missing sources, unverified claims, biases, and assumptions requiring further checks.",
                        },
                        {
                          name: "Final Synthesis",
                          icon: FileText,
                          label: "06 / RESEARCH SUMMARY",
                          output:
                            "Summarize the verified BTC snapshot and the remaining research steps. These agent descriptions are illustrative, not AI-generated conclusions.",
                        },
                      ].map(({ name, icon: AgentIcon, label, output }, index) => (
                        <article
                          key={name}
                          className={`relative overflow-hidden rounded-xl border p-5 sm:p-6 transition-colors ${index === 5 ? "border-primary/60 bg-signal-soft shadow-[0_0_35px_color-mix(in_oklab,var(--color-primary)_12%,transparent)] md:col-span-2" : "border-border bg-card hover:border-primary/40"}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-primary/40 bg-signal-soft text-primary">
                              <AgentIcon className="size-5" aria-hidden="true" />
                            </span>
                            <div>
                              <p className="font-mono text-[11px] font-semibold tracking-wider text-primary">
                                {label}
                              </p>
                              <h4 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                                {name}
                              </h4>
                            </div>
                          </div>
                          <p className="mt-4 text-sm leading-7 text-foreground/85 sm:text-base">
                            {output}
                          </p>
                          {index === 5 ? (
                            <div className="mt-5 rounded-lg border border-primary/35 bg-background/60 p-4">
                              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                                Verified market snapshot
                              </p>
                              <p className="mt-2 text-lg font-semibold text-foreground">
                                {btcQuote
                                  ? `BTC/USD ${btcQuote.usd.toLocaleString("en-US", { style: "currency", currency: "USD" })}`
                                  : "Live market data unavailable"}
                              </p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {btcQuote?.change24h != null
                                  ? `24h change: ${btcQuote.change24h >= 0 ? "+" : ""}${btcQuote.change24h.toFixed(2)}%`
                                  : "No verified 24-hour change"}
                              </p>
                              <p className="mt-3 text-xs text-muted-foreground">
                                Illustrative agent workflow · Not an AI-generated investment
                                recommendation
                              </p>
                            </div>
                          ) : null}
                        </article>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Capability chips */}
              <div className="mt-8 flex flex-wrap gap-2" aria-label="System capabilities">
                {agentCapabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-sm border border-border bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    {cap}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="signal">
                  <a
                    href="https://ai-multi-agent-financial-research-p.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open the live AI Multi-Agent Research System (opens in a new tab)"
                  >
                    Open live project <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="signalOutline">
                  <a href="#projects">
                    See project details <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section id="research" className="border-y border-border px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="03"
              title="Research vectors"
              copy="Current areas of study across variational methods, quantum software, and hybrid computation."
            />
            <div className="divide-y divide-border border-y border-border">
              {portfolio.research.map((item, index) => {
                const Icon = researchIcons[index] ?? Cpu;
                const href =
                  "href" in item && typeof item.href === "string" ? item.href : undefined;
                const body = (
                  <>
                    <div className="flex items-center gap-3 text-primary">
                      <span className="grid size-8 place-items-center rounded-sm border border-primary/30 bg-signal-soft">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs">{item.code}</span>
                    </div>
                    <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
                      {item.title}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="inline size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
                  </>
                );
                if (href) {
                  // Native anchor on purpose: a plain document navigation works even if the
                  // client router bundle is stale or not hydrated, so rows are always clickable.
                  return (
                    <a
                      key={item.code}
                      href={href}
                      aria-label={`${item.title} — open the interactive lab`}
                      className="group relative z-10 grid cursor-pointer gap-4 rounded-md py-8 transition-colors hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:grid-cols-[8rem_minmax(0,0.8fr)_minmax(0,1fr)] md:items-center md:px-4"
                    >
                      {body}
                    </a>
                  );
                }
                return (
                  <article
                    key={item.code}
                    className="group grid gap-4 py-8 transition-colors hover:bg-surface/60 md:grid-cols-[8rem_minmax(0,0.8fr)_minmax(0,1fr)] md:items-center md:px-4"
                  >
                    {body}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* QUANTUM LAB */}
        <section
          id="quantum-lab"
          className="lab-grid relative border-b border-border px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="Q"
              title="Interactive Quantum Lab"
              copy="A single-qubit circuit simulator running in your browser. Apply gates, watch the state move on the Bloch sphere, and sample measurements."
            />
            <QuantumLab />
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-md border border-border bg-card/80 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase text-primary">
                  Quantum Research Dashboard
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Multi-qubit circuit builder with statevector, seeded sampling and histograms. More
                  labs in development.
                </p>
              </div>
              <Button asChild variant="signal">
                <Link to="/lab">
                  Open Research Lab <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="bg-surface px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              index="04"
              title="Certifications"
              copy="Certificates from university and professional courses, with document previews and official credential links where available."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {portfolio.certifications.map((item, index) => {
                const verified = (item as { verified?: boolean }).verified === true;
                const preview = "previewHref" in item ? item.previewHref : item.href === "/certificate/heisenberg" ? "/certificates/heisenberg-institute-quantum-computing.webp" : item.href === "/certificate/galway" ? "/certificates/university-of-galway-quantum-computing.webp" : null;
                return (
                  <div
                    key={index}
                    className={`grid min-h-36 grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-md border bg-card p-6 ${verified || preview ? "border-primary/40" : "border-dashed border-border-strong"}`}
                  >
                    <span
                      className={`grid size-9 place-items-center rounded-sm border ${verified || preview ? "border-primary/50 text-primary" : "border-border text-muted-foreground"}`}
                    >
                      {verified ? (
                        <ShieldCheck className="size-4" aria-hidden="true" />
                      ) : (
                        <FileText className="size-4" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-medium text-muted-foreground">{item.title}</h3>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase ${verified || preview ? "border-primary/50 text-primary" : "border-border-strong text-muted-foreground"}`}
                        >
                          {verified ? "Verified" : item.href === "/certificate/galway" ? "Diploma" : "Certificate"}
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-[10px] uppercase leading-5 text-muted-foreground">
                        {item.detail.replace(" (as stated on submitted document; not independently verified)", " (as stated on submitted document)")}
                      </p>
                      {"href" in item && item.href ? (
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                          <a
                            href={item.href}
                            onClick={preview ? (event) => { event.preventDefault(); setCertificatePreview({src: preview, title: item.title}); certificateDialog.current?.showModal(); } : undefined}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                          >
                            {item.href === "/certificate/galway" ? "View Diploma" : preview ? "View Certificate" : "View credential"} <ArrowUpRight className="size-3" aria-hidden="true" />
                          </a>
                          {"previewHref" in item && item.previewHref ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              Verify on Coursera <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                          {"programHref" in item && item.programHref ? (
                            <a
                              href={item.programHref}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              {item.href === "/certificate/galway" ? "Programme information (ICT Skillnet)" : "IBM official program"} <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                          {"universityHref" in item && item.universityHref ? (
                            <a
                              href={item.universityHref}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              University of Galway – verification information <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                          {"heisenbergVerificationHref" in item && item.heisenbergVerificationHref ? (
                            <a
                              href={item.heisenbergVerificationHref}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              Heisenberg Institute – verification information <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                          {"badgeHref" in item && item.badgeHref ? (
                            <a
                              href={item.badgeHref}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              View Credly badge <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                          {"pdfHref" in item && item.pdfHref ? (
                            <a
                              href={item.pdfHref}
                              download
                              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase text-primary hover:underline ${focusRing}`}
                            >
                              Download PDF <ArrowDown className="size-3" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <dialog ref={certificateDialog} className="fixed inset-0 m-auto max-h-[92vh] w-[95vw] max-w-6xl overflow-auto rounded-lg border border-border bg-background p-4 text-foreground backdrop:bg-black/80" aria-label="Certificate preview">
          <div className="sticky top-0 flex items-center justify-between gap-4 bg-background p-2">
            <h2 className="text-sm font-semibold">{certificatePreview?.title}</h2>
            <button type="button" aria-label="Close certificate" onClick={() => certificateDialog.current?.close()} className="rounded border border-border p-2"><X className="size-5" /></button>
          </div>
          {certificatePreview && <img src={certificatePreview.src} alt={certificatePreview.title} className="mx-auto h-auto max-w-full" />}
        </dialog>

        {/* CONTACT */}
        <section
          id="contact"
          className="lab-grid relative overflow-hidden px-5 py-24 sm:px-8 lg:py-36"
        >
          <div className="signal-line absolute inset-x-0 top-0 h-px" aria-hidden="true" />
          <div
            className="hero-glow absolute -left-40 bottom-0 size-[30rem] rounded-full"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                <span className="h-px w-6 bg-primary" aria-hidden="true" />
                05 / CONTACT
              </span>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Interested in the intersection of intelligence, markets, and quantum systems?
              </h2>
            </div>
            <div className="lg:justify-self-end">
              <p className="max-w-md text-sm leading-7 text-muted-foreground">
                Reach out through LinkedIn or follow ongoing work on GitHub. Both links open in a
                new tab.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="signal" size="lg">
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile of Tamás Németh (opens in a new tab)"
                  >
                    <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="signalOutline" size="lg">
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile of Tamás Németh (opens in a new tab)"
                  >
                    <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 font-mono text-[10px] uppercase text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {portfolio.name} · Quantum AI Lab</span>
          <span className="flex items-center gap-2">
            <Check className="size-3 text-primary" aria-hidden="true" /> Independent research projects and live data
          </span>
        </div>
      </footer>
    </div>
  );
}


function GalleryMotion({ variant }: { variant: number }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{mixBlendMode:"screen"}}>
      <style>{`
        @keyframes gallery-pulse { 0%,100% {opacity:.21;transform:scale(.85)} 50% {opacity:1;transform:scale(1.12)} }
        @keyframes gallery-orbit { from {transform:rotate(0deg)} to {transform:rotate(360deg)} }
        @keyframes gallery-scan { 0% {transform:translateX(-100%);opacity:0} 25%,75% {opacity:.9625} 100% {transform:translateX(100%);opacity:0} }
        @keyframes gallery-particle { 0% {transform:translate(0,0);opacity:0} 20% {opacity:1} 80% {opacity:.85} 100% {transform:translate(55px,-65px);opacity:0} }
        @keyframes gallery-ring-pulse { 0%,100% {transform:scale(.88);opacity:.65} 50% {transform:scale(1.12);opacity:1} }
        @media (prefers-reduced-motion: reduce) { .gallery-motion-layer {display:none!important} }
      `}</style>
      <div className="gallery-motion-layer absolute inset-0" style={{visibility:active?"visible":"hidden"}}>
        {[0,1,2].map((column) => (
          <div key={column} className="absolute overflow-hidden" style={{left:`${4+column*31}%`,width:"29%",top:"12%",height:"40%"}}>
            <div className="absolute inset-0" style={{background:`radial-gradient(ellipse at 50% 50%, ${["#22d3ee","#a855f7","#facc15"][column]}60, transparent 70%)`,animation:"gallery-pulse 5s ease-in-out infinite",animationDelay:`${column*-1.3}s`,animationPlayState:active?"running":"paused"}} />
            {Array.from({length:6},(_,p) => <span key={p} className="absolute rounded-full" style={{left:`${8+(p*17)%82}%`,top:`${25+(p*23)%65}%`,width:p%2===0?4:3,height:p%2===0?4:3,background:"#ecfeff",boxShadow:"0 0 7px 2px #22d3ee",animation:"gallery-particle 4s ease-in-out infinite",animationDelay:`${-p*.67-column*.4}s`,animationPlayState:active?"running":"paused"}} />)}
            {column===1 && variant===0 && <div className="absolute inset-[18%] rounded-full" style={{border:"2px solid #a855f7",boxShadow:"0 0 12px #a855f7,inset 0 0 8px #22d3ee",animation:"gallery-ring-pulse 3s ease-in-out infinite",animationPlayState:active?"running":"paused"}} />}
            {column===1 && variant===0 ? <div className="absolute inset-[10%] rounded-full" style={{border:"3px solid transparent",filter:"drop-shadow(0 0 7px #a855f7)",borderTopColor:"#c084fc",borderBottomColor:"#22d3ee",animation:"gallery-orbit 5s linear infinite",animationPlayState:active?"running":"paused"}} /> : <div className="absolute inset-0" style={{background:"linear-gradient(110deg,transparent 30%,#22d3ee55 43%,#ecfeffcc 50%,#a855f755 57%,transparent 70%)",animation:"gallery-scan 4.5s linear infinite",animationDelay:`${column*-2}s`,animationPlayState:active?"running":"paused"}} />}
          </div>
        ))}
      </div>
    </div>
  );
}


function QuantumResearchDemo() {
  const [mode, setMode] = useState("bell");
  const [shots, setShots] = useState(1024);
  const [counts, setCounts] = useState<number[] | null>(null);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
  function run() {
    setRunning(true); setCounts(null);
    timer.current = setTimeout(() => {
      const result = [0,0,0,0];
      for (let i=0;i<shots;i++) {
        const outcome = mode === "bell" ? (Math.random()<.5?0:3) : Math.floor(Math.random()*4);
        result[outcome]++;
      }
      setCounts(result); setRunning(false);
    }, 1000);
  }
  return (
    <section aria-label="Live quantum research demo" className="border-b border-border px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[.25em] text-cyan-400">Interactive research • Browser simulation</p>
        <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">Live Quantum Research Demo</h2>
        <p className="mt-3 text-sm text-muted-foreground">Explore two-qubit measurement statistics using an ideal circuit probability model. No quantum hardware is connected.</p>
        <div className="mt-7 rounded-2xl border border-cyan-400/40 bg-[#080f25] p-5 text-slate-100 shadow-[0_0_35px_rgba(34,211,238,.15)] sm:p-8">
          <div className="flex flex-wrap items-end gap-4">
            <label className="grid gap-2 text-xs text-cyan-200">Circuit<select disabled={running} value={mode} onChange={e=>{setMode(e.target.value);setCounts(null)}} className="rounded-lg border border-cyan-400/40 bg-slate-900 p-2 text-white"><option value="bell">Bell state (H + CNOT)</option><option value="uniform">Superposition (H + H)</option></select></label>
            <label className="grid gap-2 text-xs text-cyan-200">Shots<select disabled={running} value={shots} onChange={e=>{setShots(Number(e.target.value));setCounts(null)}} className="rounded-lg border border-cyan-400/40 bg-slate-900 p-2 text-white">{[128,512,1024,4096].map(n=><option key={n}>{n}</option>)}</select></label>
            <button type="button" disabled={running} onClick={run} className="rounded-lg bg-cyan-300 px-5 py-2 font-semibold text-slate-950 shadow-[0_0_18px_rgba(34,211,238,.5)] disabled:opacity-50">{running?"Measuring…":"Run Simulation"}</button>
          </div>
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-violet-400/30 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-widest text-violet-300">Quantum circuit</p>
              <svg viewBox="0 0 340 145" className="mt-4 w-full" role="img" aria-label={mode==="bell"?"Hadamard and controlled NOT circuit":"Two Hadamard gates"}>
                <g stroke="#67e8f9" strokeWidth="2"><path d="M45 45 H315 M45 105 H315"/>{mode==="bell"&&<path d="M185 45 V105"/>}</g>
                <g fill="#c4b5fd" fontSize="13"><text x="4" y="49">q0 |0⟩</text><text x="4" y="109">q1 |0⟩</text></g>
                <g fill="#312e81" stroke="#a78bfa" strokeWidth="2"><rect x="90" y="28" width="34" height="34" rx="5"/>{mode==="uniform"?<rect x="90" y="88" width="34" height="34" rx="5"/>:<><circle cx="185" cy="45" r="5" fill="#67e8f9"/><circle cx="185" cy="105" r="13"/><path d="M172 105 H198 M185 92 V118" stroke="#67e8f9"/></>}</g>
                <g fill="white" textAnchor="middle" fontSize="15"><text x="107" y="50">H</text>{mode==="uniform"&&<text x="107" y="110">H</text>}</g>
                {[45,105].map(y=><g key={y}><rect x="260" y={y-15} width="32" height="30" rx="5" fill="#164e63" stroke="#67e8f9"/><text x="276" y={y+5} fill="white" textAnchor="middle">M</text>{running&&<circle cy={y} r="4" fill="#fff"><animate attributeName="cx" from="45" to="315" dur="0.8s" repeatCount="indefinite"/></circle>}</g>)}
              </svg>
              <p className="text-xs text-slate-400">{mode==="bell"?"Ideal Bell state: (|00⟩ + |11⟩) / √2":"Ideal independent superposition: all four outcomes equally likely."}</p>
            </div>
            <div className="rounded-xl border border-cyan-400/30 bg-slate-950/60 p-4" aria-live="polite">
              <p className="text-xs uppercase tracking-widest text-cyan-300">Measurement results</p>
              <div className="mt-5 grid gap-3">{["00","01","10","11"].map((label,i)=><div key={label} className="grid grid-cols-[28px_1fr_76px] items-center gap-2 text-xs"><span>{label}</span><div className="h-4 overflow-hidden rounded bg-slate-800"><div className="h-full rounded bg-gradient-to-r from-violet-500 to-cyan-300 transition-all duration-700" style={{width:counts?String(counts[i]/shots*100)+"%":"0%"}}/></div><span className="text-right tabular-nums">{counts?counts[i]+" / "+(counts[i]/shots*100).toFixed(1)+"%":"—"}</span></div>)}</div>
              <p className="mt-4 text-xs text-slate-400">{running?"Sampling ideal probabilities…":counts?shots+" simulated measurements completed.":"Run the simulation to generate a new sample."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AIEngineeringDemo() {
  const [mode,setMode]=useState("rag");
  const [step,setStep]=useState(-1);
  const [running,setRunning]=useState(false);
  const timer=useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current)},[]);
  const rag=mode==="rag";
  const stages=rag?["Query","Retrieve","Rank","Generate","Validate"]:["Task","Plan","Tool call","Observe","Respond"];
  const details=rag?["How does a Bell circuit work?","Local reference: H gate and CNOT","Select relevant circuit facts","H creates superposition; CNOT correlates the qubits.","Check answer against local reference."]:["Summarize a research task","Select a calculation tool","Calculate 4096 × 0.25","Expected count: 1024 per outcome","Return the calculated result."];
  function run(){
    setRunning(true);setStep(0);
    let i=0;
    function next(){i++;if(i===5){setRunning(false);return;}setStep(i);timer.current=setTimeout(next,650);}
    timer.current=setTimeout(next,650);
  }
  return <section aria-label="Live AI engineering demo" className="border-b border-border px-5 py-14 sm:px-8 lg:py-20">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-400">Interactive engineering • Workflow simulation</p>
      <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">Live AI Engineering Demo</h2>
      <p className="mt-3 text-sm text-muted-foreground">Explore RAG and agentic tool orchestration with illustrative local workflows. No external LLM or API is called.</p>
      <div className="mt-7 rounded-2xl border border-violet-400/40 bg-[#080f25] p-5 text-slate-100 shadow-[0_0_35px_rgba(168,85,247,.18)] sm:p-8">
        <div className="flex flex-wrap items-end gap-4">
          <label className="grid gap-2 text-xs text-violet-200">Workflow<select value={mode} disabled={running} onChange={e=>{setMode(e.target.value);setStep(-1)}} className="rounded-lg border border-violet-400/40 bg-slate-900 p-2 text-white"><option value="rag">RAG Pipeline</option><option value="agent">AI Agent / Tool Calling</option></select></label>
          <button type="button" disabled={running} onClick={run} className="rounded-lg bg-violet-300 px-5 py-2 font-semibold text-slate-950 shadow-[0_0_18px_rgba(168,85,247,.5)] disabled:opacity-50">{running?"Processing…":"Run AI Workflow"}</button>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-5">{stages.map((s,i)=><div key={s} className={"rounded-xl border p-4 transition-all duration-500 "+(i<=step?"border-cyan-300 bg-cyan-950/60 shadow-[0_0_18px_rgba(34,211,238,.25)]":"border-violet-400/25 bg-slate-950/60")}><p className="text-xs text-violet-300">0{i+1} / {i<step||(!running&&i===step)?"DONE":i===step?"ACTIVE":"WAIT"}</p><p className="mt-2 font-semibold">{s}</p><div className="mt-3 h-1 rounded bg-slate-800"><div className="h-full rounded bg-gradient-to-r from-violet-500 to-cyan-300 transition-all duration-500" style={{width:i<=step?"100%":"0%"}}/></div></div>)}</div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-violet-400/30 bg-slate-950/60 p-4" aria-live="polite"><p className="text-xs uppercase tracking-widest text-violet-300">Execution trace</p><div className="mt-4 grid gap-2 font-mono text-xs">{step<0?<p className="text-slate-400">Run a workflow to inspect its stages.</p>:details.slice(0,step+1).map((d,i)=><p key={i} className="text-cyan-200">[{stages[i]}] {d}</p>)}</div></div>
          <div className="rounded-xl border border-cyan-400/30 bg-slate-950/60 p-4"><p className="text-xs uppercase tracking-widest text-cyan-300">Workflow output</p><p className="mt-4 text-sm">{step===4&&!running?(rag?"A Bell circuit applies H to the first qubit and CNOT to entangle the pair. Ideal measurements yield 00 or 11.":"4096 × 25% = "+(4096*.25)+" expected measurements per outcome."):running?"Executing illustrative pipeline…":"Awaiting execution."}</p><p className="mt-4 text-xs text-slate-400">Local demonstration • scripted stages, not live model inference</p></div>
        </div>
      </div>
    </div>
  </section>;
}

function FinancialIntelligenceDemo() {
  const [risk,setRisk]=useState(50);
  const [objective,setObjective]=useState("balanced");
  const [capital,setCapital]=useState(10000);
  const [years,setYears]=useState(5);
  const [result,setResult]=useState<{weights:number[];ret:number;vol:number;sharpe:number}|null>(null);
  const assets=["Equities","Bonds","Crypto"];
  const returns=[.09,.035,.16];
  const cov=[[.0324,.0018,.0495],[.0018,.0036,.00165],[.0495,.00165,.3025]];
  function metrics(w:number[]){
    const ret=w.reduce((s,x,i)=>s+x*returns[i],0);
    const vol=Math.sqrt(w.reduce((s,x,i)=>s+w.reduce((t,y,j)=>t+x*y*cov[i][j],0),0));
    return {weights:w,ret,vol,sharpe:(ret-.02)/vol};
  }
  function optimize(){
    let best=metrics([0,1,0]),score=-Infinity;
    for(let i=0;i<=100;i+=2)for(let j=0;j<=100-i;j+=2){
      const m=metrics([i/100,j/100,(100-i-j)/100]);
      const value=objective==="sharpe"?m.sharpe:objective==="minimum"?-m.vol:m.ret-(.2+(100-risk)/100*12)*m.vol*m.vol/2;
      if(value>score){score=value;best=m;}
    }
    setResult(best);
  }
  const baseline=metrics([.4,.4,.2]);
  const current=result??baseline;
  const colors=["#22d3ee","#a78bfa","#fbbf24"];
  const money=(n:number)=>"$"+Math.round(n).toLocaleString("en-US");
  const maxValue=capital*Math.pow(1+Math.max(current.ret,baseline.ret),years)*1.05;
  const curve=(ret:number)=>Array.from({length:years+1},(_,i)=>[40+280*i/years,145-120*(capital*Math.pow(1+ret,i)-capital)/(maxValue-capital)].join(",")).join(" ");
  const pie=current.weights.map((w,i)=>colors[i]+" "+(current.weights.slice(0,i).reduce((a,b)=>a+b,0)*100)+"% "+(current.weights.slice(0,i+1).reduce((a,b)=>a+b,0)*100)+"%").join(",");
  return <section aria-label="Financial intelligence demo" className="border-b border-border px-5 py-14 sm:px-8 lg:py-20">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-amber-400">Interactive research • Quantitative finance</p>
      <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">Live Financial Intelligence Demo</h2>
      <p className="mt-3 text-sm text-muted-foreground">Explore long-only mean-variance portfolio optimization using hypothetical annual returns and covariance. Educational model, not live market data or investment advice.</p>
      <div className="mt-7 rounded-2xl border border-amber-400/40 bg-[#080f25] p-5 text-slate-100 shadow-[0_0_35px_rgba(251,191,36,.15)] sm:p-8">
        <div className="flex flex-wrap items-end gap-5">
          <label className="grid gap-2 text-xs text-amber-200">Strategy<select value={objective} onChange={e=>{setObjective(e.target.value);setResult(null)}} className="rounded-lg border border-amber-400/40 bg-slate-900 p-2 text-white"><option value="balanced">Risk / Return</option><option value="sharpe">Maximum Sharpe</option><option value="minimum">Minimum Volatility</option></select></label>
          <label className="grid gap-2 text-xs text-amber-200">Capital (USD)<select value={capital} onChange={e=>setCapital(Number(e.target.value))} className="rounded-lg border border-amber-400/40 bg-slate-900 p-2 text-white">{[1000,5000,10000,50000,100000].map(n=><option key={n} value={n}>{money(n)}</option>)}</select></label>
          <label className="grid gap-2 text-xs text-amber-200">Horizon<select value={years} onChange={e=>setYears(Number(e.target.value))} className="rounded-lg border border-amber-400/40 bg-slate-900 p-2 text-white">{[1,3,5,10,20].map(n=><option key={n} value={n}>{n} years</option>)}</select></label>
          <label className="grid min-w-48 flex-1 gap-2 text-xs text-amber-200">Risk tolerance: {objective==="balanced"?risk+"/100":"Not used for this strategy"}<input type="range" disabled={objective!=="balanced"} min="0" max="100" step="5" value={risk} onChange={e=>{setRisk(Number(e.target.value));setResult(null)}} className="w-full accent-amber-400"/><span className="flex justify-between text-slate-400"><span>Conservative</span><span>Aggressive</span></span></label>
          <button type="button" onClick={optimize} className="rounded-lg bg-amber-300 px-5 py-2 font-semibold text-slate-950 shadow-[0_0_18px_rgba(251,191,36,.5)]">Optimize Portfolio</button>
        </div>
        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-amber-400/30 bg-slate-950/60 p-4" aria-live="polite">
            <p className="text-xs uppercase tracking-widest text-amber-300">Portfolio allocation</p>
            <div className="mt-5 grid gap-4">{assets.map((name,i)=><div key={name}><div className="flex justify-between text-xs"><span>{name}</span><span>{((result??baseline).weights[i]*100).toFixed(0)}%</span></div><div className="mt-2 h-4 overflow-hidden rounded bg-slate-800"><div className="h-full rounded transition-all duration-700" style={{width:((result??baseline).weights[i]*100)+"%",background:["#22d3ee","#a78bfa","#fbbf24"][i]}}/></div></div>)}</div>
            <p className="mt-4 text-xs text-slate-400">{result?"Optimized allocation • weights sum to 100%":"Baseline allocation • 40/40/20"}</p>
          </div>
          <div className="rounded-xl border border-cyan-400/30 bg-slate-950/60 p-4" aria-live="polite">
            <p className="text-xs uppercase tracking-widest text-cyan-300">Annualized model metrics</p>
            <div className="mt-4 grid gap-3">{[["Expected return",((result??baseline).ret*100).toFixed(2)+"%"],["Volatility",((result??baseline).vol*100).toFixed(2)+"%"],["Sharpe ratio",((result??baseline).sharpe).toFixed(2)]].map(([label,value])=><div key={label} className="flex items-center justify-between rounded-lg border border-slate-700 p-3"><span className="text-xs text-slate-300">{label}</span><span className="font-mono text-lg text-cyan-300">{value}</span></div>)}</div>
            <p className="mt-4 text-xs text-slate-400">Grid search in 2% increments • assumed risk-free rate 2% • no leverage or shorting.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-amber-400/30 bg-slate-950/60 p-4"><p className="text-xs uppercase tracking-widest text-amber-300">Capital distribution</p><div className="mt-5 flex flex-wrap items-center justify-center gap-6"><div role="img" aria-label="Portfolio allocation donut chart" className="grid size-40 place-items-center rounded-full shadow-[0_0_24px_rgba(251,191,36,.2)]" style={{background:"conic-gradient("+pie+")"}}><div className="grid size-28 place-items-center rounded-full bg-[#080f25] font-mono text-sm">{money(capital)}</div></div><div className="grid gap-3">{assets.map((name,i)=><div key={name} className="flex items-center gap-2 text-xs"><span className="size-3 rounded-full" style={{background:colors[i]}}/>{name}: {money(capital*current.weights[i])}</div>)}</div></div></div>
          <div className="rounded-xl border border-cyan-400/30 bg-slate-950/60 p-4"><p className="text-xs uppercase tracking-widest text-cyan-300">Hypothetical growth • {years} years</p><svg viewBox="0 0 340 175" className="mt-3 w-full" role="img" aria-label="Illustrative compounded growth comparison"><path d="M40 15 V145 H320" stroke="#64748b" fill="none"/>{[25,65,105,145].map(y=><path key={y} d={"M40 "+y+" H320"} stroke="#334155" strokeDasharray="3 5"/>)}<polyline points={curve(baseline.ret)} stroke="#a78bfa" strokeWidth="2" strokeDasharray="5 4" fill="none"/><polyline points={curve(current.ret)} stroke="#22d3ee" strokeWidth="3" fill="none"/><text x="40" y="165" fill="#94a3b8" fontSize="10">Today</text><text x="320" y="165" textAnchor="end" fill="#94a3b8" fontSize="10">Year {years}</text></svg><div className="flex flex-wrap justify-between gap-2 text-xs"><span className="text-violet-300">Baseline: {money(capital*Math.pow(1+baseline.ret,years))}</span><span className="text-cyan-300">Selected: {money(capital*Math.pow(1+current.ret,years))}</span></div><p className="mt-3 text-xs text-slate-400">Constant assumed return; excludes fees, taxes and market fluctuations.</p></div>
        </div>
        <p className="mt-5 text-xs text-slate-400">Model assumptions: annual expected returns 9%, 3.5%, 16%; volatility 18%, 6%, 55% for equities, bonds and crypto respectively. Hypothetical inputs, not forecasts.</p>
      </div>
    </div>
  </section>;
}
