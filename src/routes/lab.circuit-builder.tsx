import { lazy, Suspense, useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { BlochSphereVisualizer } from "@/components/lab/bloch-sphere-visualizer";
import { LabShell } from "@/components/lab/lab-shell";

// Lazy-load the simulator so the portfolio and dashboard don't pay for it.
const CircuitBuilder = lazy(() =>
  import("@/components/lab/circuit-builder").then((m) => ({ default: m.CircuitBuilder })),
);

export const Route = createFileRoute("/lab/circuit-builder")({
  head: () => ({
    meta: [
      { title: "Quantum Circuit Builder — Quantum AI Lab" },
      {
        name: "description",
        content:
          "Build 1–5 qubit circuits with H, X, Y, Z, S, T, Rx, Ry, Rz, CNOT and CZ; inspect the exact statevector, seeded shot sampling and an interactive Bloch sphere.",
      },
      { property: "og:title", content: "Quantum Circuit Builder — Quantum AI Lab" },
      {
        property: "og:description",
        content:
          "Exact statevector simulation, measurement probabilities and an interactive single-qubit Bloch sphere.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LabShell crumb="Circuit Builder">
      <div className="mb-8 max-w-3xl">
        <span className="font-mono text-xs text-primary">LAB / 01</span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Quantum Circuit Builder
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Compose a circuit from the gate palette. The statevector is recomputed exactly after every
          edit; shot sampling draws from that exact distribution with a seeded random generator.
        </p>
      </div>
      <div className="mb-5" data-feature="bloch-sphere">
        <BlochSphereVisualizer />
      </div>
      <GroverAnimator />
      <Suspense
        fallback={
          <div
            className="h-96 animate-pulse rounded-md border border-border bg-card"
            aria-label="Loading simulator"
          />
        }
      >
        <CircuitBuilder />
      </Suspense>
    </LabShell>
  );
}

function GroverAnimator() {
  const [target, setTarget] = useState(5);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);
  const frames: number[][] = [Array(8).fill(1 / Math.sqrt(8))];
  for (let i = 0; i < 2; i++) {
    const oracle = frames[frames.length - 1].map((a, j) => j === target ? -a : a);
    frames.push(oracle);
    const mean = oracle.reduce((a, b) => a + b, 0) / 8;
    frames.push(oracle.map(a => 2 * mean - a));
  }
  useEffect(() => {
    if (!playing || step >= 4) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step === 3) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed]);
  const labels = ["H × 3", "Oracle", "Diffusion", "Oracle", "Diffusion"];
  const state = frames[step];
  return (
    <section className="mb-6 rounded-xl border border-border bg-card p-5">
      <h2 className="text-xl font-semibold text-primary">Grover · Quantum Circuit Animator</h2>
      <p className="my-2 text-xs text-muted-foreground">Exact ideal three-qubit amplitude simulation on a classical computer. Oracle and diffusion are composite operations, not individual hardware gates.</p>
      <div className="my-4 flex flex-wrap items-center gap-3">
        <label>Target <select className="rounded border bg-background p-2" value={target} onChange={e => { setTarget(Number(e.target.value)); setStep(0); setPlaying(false); }}>
          {Array.from({length:8}, (_, i) => <option key={i} value={i}>{i.toString(2).padStart(3,"0")}</option>)}
        </select></label>
        <button className="rounded border px-3 py-2" onClick={() => { if (step === 4) setStep(0); setPlaying(!playing); }}>{playing ? "Pause" : "Play"}</button>
        <button className="rounded border px-3 py-2" disabled={step === 4} onClick={() => {setPlaying(false); setStep(s => Math.min(4,s+1));}}>Step</button>
        <button className="rounded border px-3 py-2" onClick={() => {setPlaying(false);setStep(0);}}>Reset</button>
        <label>Speed <select className="rounded border bg-background p-2" value={speed} onChange={e => setSpeed(Number(e.target.value))}><option value={1200}>Slow</option><option value={700}>Normal</option><option value={300}>Fast</option></select></label>
      </div>
      <svg viewBox="0 0 600 150" role="img" aria-label="Three qubit Grover circuit with highlighted current operation" className="w-full">
        {[0,1,2].map(q => <g key={q}><text x="5" y={35+q*42} fill="currentColor" fontSize="12">q{q}</text><line x1="35" x2="585" y1={30+q*42} y2={30+q*42} stroke="#64748b"/></g>)}
        {labels.map((label,i) => <g key={i}><rect x={55+i*105} y="12" width="90" height="120" rx="8" fill={i===step?"#155e75":"#312e81"} stroke={i===step?"#67e8f9":"#6366f1"} opacity={i>step?0.45:1}/><text x={100+i*105} y="76" textAnchor="middle" fill="white" fontSize="12">{label}</text></g>)}
      </svg>
      <div className="my-3 font-mono text-sm">Stage {step+1}/5 · {labels[step]} · Target probability {(state[target]**2*100).toFixed(2)}%</div>
      <div className="grid grid-cols-8 gap-2">
        {state.map((a,i) => <div key={i} className="text-center"><div className="flex h-32 items-end justify-center rounded bg-background"><div className="w-3/4 rounded-t transition-all duration-500" style={{height: (a*a*100)+"%",background:i===target?"#22d3ee":"#8b5cf6"}} /></div><div className="mt-1 font-mono text-xs">{i.toString(2).padStart(3,"0")}</div><div className="text-[10px]">{(a*a*100).toFixed(1)}%</div><div className="text-[10px] text-muted-foreground">{a.toFixed(3)}</div></div>)}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Bars: measurement probabilities. Signed numbers: real amplitudes. The oracle flips the target phase; diffusion reflects amplitudes about their mean.</p>
    </section>
  );
}
