import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LabShell } from "@/components/lab/lab-shell";

export const Route = createFileRoute("/lab/grover")({
  component: Page,
});

function Page() {
  return <LabShell crumb="Grover Animator"><div className="mb-5 font-mono text-xs text-primary">LAB / 13</div><GroverAnimator /><GroverChallenges /></LabShell>;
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
        <button className="rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-4 py-2 text-cyan-300 hover:bg-cyan-500/30" onClick={() => { if (step === 4) setStep(0); setPlaying(p => step === 4 ? true : !p); }}>{playing ? "Pause" : "Play"}</button>
        <button className="rounded border px-3 py-2" disabled={step === 4} onClick={() => {setPlaying(false); setStep(s => Math.min(4,s+1));}}>Step</button>
        <button className="rounded border px-3 py-2" onClick={() => {setPlaying(false);setStep(0);}}>Reset</button>
        <label>Speed <select className="rounded border bg-background p-2" value={speed} onChange={e => setSpeed(Number(e.target.value))}><option value={1200}>Slow</option><option value={700}>Normal</option><option value={300}>Fast</option></select></label>
      </div>
      <div className="mx-auto max-w-3xl overflow-x-auto rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-3">
        <svg viewBox="0 0 600 150" role="img" aria-label="Three qubit Grover circuit with highlighted current operation" className="w-full min-w-[420px]">
          <defs>
            <linearGradient id="grover-active" x2="0" y2="1"><stop stopColor="#164e63"/><stop offset="1" stopColor="#083344"/></linearGradient>
            <linearGradient id="grover-idle" x2="0" y2="1"><stop stopColor="#312e81"/><stop offset="1" stopColor="#171433"/></linearGradient>
          </defs>
          {[0,1,2].map(q => <g key={q}><text x="8" y={35+q*42} fill="#94a3b8" fontSize="12">q{q}</text><line x1="35" x2="585" y1={30+q*42} y2={30+q*42} stroke="#475569"/>{playing && <circle key={step} cy={30+q*42} r="3" fill="#67e8f9"><animate attributeName="cx" from={String(35+step*105)} to={String(140+step*105)} dur={speed+"ms"} fill="freeze"/></circle>}</g>)}
          {labels.map((label,i) => <g key={i} onClick={() => {setPlaying(false);setStep(i);}} role="button" tabIndex={0} aria-label={"Show "+label+" stage "+(i+1)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setPlaying(false);setStep(i);}}} className="cursor-pointer">
            {i===0 ? [0,1,2].map(q=><g key={q}><rect x="78" y={15+q*42} width="44" height="30" rx="7" fill={i===step?"url(#grover-active)":"url(#grover-idle)"} stroke={i===step?"#67e8f9":"#818cf8"}/><text x="100" y={34+q*42} textAnchor="middle" fill="#e0f2fe" fontSize="13">H</text></g>) : <><rect x={64+i*105} y="14" width="72" height="116" rx="10" fill={i===step?"url(#grover-active)":"url(#grover-idle)"} stroke={i===step?"#67e8f9":"#6366f1"} strokeWidth={i===step?2:1} opacity={i>step?0.65:1} style={{filter:i===step?"drop-shadow(0 0 5px #22d3ee)":"none"}}/><text x={100+i*105} y="70" textAnchor="middle" fill="#e0f2fe" fontSize="11">{label}</text><text x={100+i*105} y="85" textAnchor="middle" fill="#a5b4fc" fontSize="9">{label==="Oracle"?"Phase flip":"Reflect"}</text></>}
          </g>)}
        </svg>
      </div>
      <div className="my-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3"><div className="text-xs text-muted-foreground">Target state</div><div className="font-mono text-xl text-cyan-300">|{target.toString(2).padStart(3,"0")}⟩</div></div>
        <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-3"><div className="text-xs text-muted-foreground">Success probability</div><div className="font-mono text-xl text-violet-300">{(state[target]**2*100).toFixed(2)}%</div></div>
        <div className="rounded-xl border border-border p-3"><div className="text-xs text-muted-foreground">Current operation</div><div className="font-mono text-lg">{labels[step]}</div></div>
      </div>
      <div className="my-3 font-mono text-sm">Stage {step+1}/5 · {labels[step]} · Target probability {(state[target]**2*100).toFixed(2)}%</div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {state.map((a,i) => <div key={i} className={"rounded-xl border p-2 text-center "+(i===target?"border-cyan-400/50 bg-cyan-500/10":"border-border bg-card")}><div className="flex h-32 items-end justify-center rounded bg-background"><div className="w-3/4 rounded-t transition-all duration-500" style={{height: (a*a*100)+"%",background:i===target?"linear-gradient(0deg,#0891b2,#67e8f9)":"linear-gradient(0deg,#4338ca,#a78bfa)"}} /></div><div className="mt-1 font-mono text-xs">{i.toString(2).padStart(3,"0")}</div><div className="text-[10px]">{(a*a*100).toFixed(1)}%</div><div className="text-[10px] text-muted-foreground">{a.toFixed(3)}</div></div>)}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Bars: measurement probabilities. Signed numbers: real amplitudes. The oracle flips the target phase; diffusion reflects amplitudes about their mean.</p>
    </section>
  );
}

const challenges = [
  { title: "Find the target", question: "For target |101⟩, which decimal index is marked by the oracle?", options: ["3","5","6","7"], correct: 1, explanation: "Binary 101 equals decimal 5." },
  { title: "Superposition", question: "After three Hadamard gates, what is the probability of each of the eight states?", options: ["25%","50%","12.5%","100%"], correct: 2, explanation: "All eight amplitudes are 1/√8, so each probability is 1/8." },
  { title: "Oracle phase flip", question: "What happens to the marked amplitude immediately after the first oracle?", options: ["It doubles","It becomes zero","Its probability doubles","Its sign reverses"], correct: 3, explanation: "The oracle changes the sign, not the measurement probability." },
  { title: "Amplitude amplification", question: "After one oracle and diffusion iteration, what is the target probability for eight states?", options: ["78.125%","12.5%","50%","100%"], correct: 0, explanation: "The target amplitude becomes 5/(2√8), giving 25/32." },
  { title: "Optimal iterations", question: "For one marked state among eight, how many Grover iterations maximize success in the first amplification peak?", options: ["1","2","4","8"], correct: 1, explanation: "Two iterations give 121/128 ≈ 94.53% success." },
  { title: "Quantum versus classical", question: "What is the asymptotic oracle query complexity of Grover search with one marked item among N?", options: ["O(N)","O(log N)","O(√N)","O(1)"], correct: 2, explanation: "Grover offers a quadratic query-complexity improvement over classical unstructured search." },
  { title: "Classical search", question: "Two distinct uniformly chosen classical guesses among eight states succeed with what probability?", options: ["12.5%","25%","50%","94.53%"], correct: 1, explanation: "Two guesses cover 2/8 states." },
  { title: "Measurement uncertainty", question: "After two ideal Grover iterations, is success guaranteed?", options: ["Yes","No, about 94.53%"], correct: 1, explanation: "Unmarked states retain nonzero measurement probability." },
  { title: "Diffusion operator", question: "How does diffusion transform a real amplitude a?", options: ["−a","2 × mean − a","a²","0"], correct: 1, explanation: "It reflects amplitudes about their mean." },
  { title: "Overshooting", question: "What is the target probability after a third iteration for eight states?", options: ["100%","94.53%","33.01%","12.5%"], correct: 2, explanation: "The probability is sin²(7 arcsin(1/√8)) = 169/512, about 33.01%." },
];
function GroverChallenges() {
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const score=challenges.filter((c,i)=>answers[i]===c.correct).length;
  return <section className="mb-6 rounded-2xl border border-cyan-500/30 bg-card p-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="font-mono text-xs text-cyan-300">INTERACTIVE TRAINING</div><h2 className="text-xl font-semibold">Grover Challenge Lab</h2></div><div aria-live="polite" className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-cyan-300">{score} / {challenges.length} correct</div></div>
    <div className="my-4 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-cyan-400 transition-all" style={{width:100*score/challenges.length+"%"}}/></div>
    <div className="grid gap-4 md:grid-cols-2">{challenges.map((c,i)=><article key={c.title} className="rounded-xl border border-border bg-background/60 p-4"><div className="font-mono text-xs text-violet-400">CHALLENGE {String(i+1).padStart(2,"0")}</div><h3 className="my-2 font-semibold">{c.title}</h3><p className="mb-3 text-sm text-muted-foreground">{c.question}</p><div className="grid grid-cols-2 gap-2">{c.options.map((o,j)=><button type="button" key={o} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>({...a,[i]:j}))} className={"rounded-lg border p-2 text-sm transition-colors "+(answers[i]===j?(j===c.correct?"border-emerald-400 bg-emerald-500/15 text-emerald-300":"border-rose-400 bg-rose-500/15 text-rose-300"):"border-border hover:border-cyan-400")}>{o}</button>)}</div>{answers[i]!==undefined&&<p aria-live="polite" className="mt-3 text-xs text-muted-foreground">{answers[i]===c.correct?"Correct! "+c.explanation:"Not quite. Try again using the animator above."}</p>}</article>)}</div>
    <button type="button" className="mt-4 rounded-lg border border-border px-4 py-2 hover:border-cyan-400" onClick={()=>setAnswers({})}>Reset challenges</button>
  </section>;
}
