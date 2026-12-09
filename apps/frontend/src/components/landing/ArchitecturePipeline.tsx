import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Cpu, Layout, RefreshCw, Layers } from 'lucide-react';

const PIPELINE_STEPS = [
  {
    id: 'prompt',
    label: '1. Prompt Intent',
    icon: Sparkles,
    desc: 'Classifies natural language requests into CREATE, MODIFY, CODE_TO_DIAGRAM, or read-only EXPLAIN/CRITIQUE intents.',
    artifact: 'Intent: MODIFY · Target: Order Service + Redis Cache',
  },
  {
    id: 'ir',
    label: '2. Structured IR',
    icon: Cpu,
    desc: 'Compiles Groq LLM output into canonical Diagram IR nodes, typed shapes, edge protocols, and relationship syntax.',
    artifact: '[API Gateway] -->|gRPC| [Order Service] --> [[PostgreSQL]]',
  },
  {
    id: 'validation',
    label: '3. Rule Validation',
    icon: ShieldCheck,
    desc: 'Verifies graph integrity, enforces deterministic node IDs via slugifyId, and strips malformed tokens or dangling edges.',
    artifact: '0 dangling edges · 0 duplicate IDs · Schema verified',
  },
  {
    id: 'repair',
    label: '4. Bounded Repair',
    icon: RefreshCw,
    desc: 'Auto-repairs broken brackets, arrows, or missing endpoints in up to 3 bounded passes while preserving manual canvas work.',
    artifact: 'Repair Pass 1/3 · Preserved 6 manual coordinates',
  },
  {
    id: 'layout',
    label: '5. Auto Layout',
    icon: Layout,
    desc: 'Applies cycle-safe topological layering, barycenter crossing reduction, and snap-to-grid column alignment.',
    artifact: '4 columns · Zero node overlaps · Grid 20px aligned',
  },
  {
    id: 'critic',
    label: '6. Architecture Critic',
    icon: Layers,
    desc: 'Audits topology for direct client-to-DB leaks, unconsumed queues, circular dependencies, and single points of failure.',
    artifact: 'Quality Score: 98/100 · 0 Critical Security Findings',
  },
];

export function ArchitecturePipeline() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PIPELINE_STEPS[activeStep];

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d10] p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/[0.08] pb-6 mb-8 gap-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">ENGINE PIPELINE</span>
          <h3 className="text-2xl font-bold text-white mt-1">Deterministic Architecture Compiler</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-zinc-300 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.08] whitespace-nowrap">
            Max 3 Repair Passes
          </span>
          <span className="text-[11px] font-mono text-white bg-white/[0.08] px-3 py-1.5 rounded-lg border border-white/15 whitespace-nowrap">
            Position-Preserving Diff
          </span>
        </div>
      </div>

      {/* Grid of Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
        {PIPELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === activeStep;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`flex flex-col items-start p-4 rounded-xl border transition-all text-left ${
                isActive
                  ? 'border-white/50 bg-white/[0.09] shadow-lg shadow-black/40'
                  : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                {isActive && <span className="w-2 h-2 rounded-full bg-white animate-pulse" />}
              </div>
              <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-zinc-300'}`}>{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Step Detail Box */}
      <motion.div
        key={activeStep}
        initial={{ opacity: 0.7, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="rounded-xl border border-white/[0.08] bg-[#09090b] p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
      >
        <div className="space-y-2.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-zinc-400 font-semibold">STAGE {activeStep + 1} OF 6</span>
            <span className="text-xs text-zinc-600">•</span>
            <span className="text-sm font-semibold text-white">{current.label}</span>
          </div>
          <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">{current.desc}</p>
          <div className="inline-block rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-200">
            {current.artifact}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
            className="px-3 py-2 rounded-lg border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:border-white/20 transition-colors disabled:opacity-30 disabled:hover:border-white/[0.08]"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={activeStep === PIPELINE_STEPS.length - 1}
            onClick={() => setActiveStep((prev) => Math.min(PIPELINE_STEPS.length - 1, prev + 1))}
            className="px-4 py-2 text-xs font-semibold text-[#09090b] bg-white hover:bg-zinc-200 rounded-lg transition-colors disabled:opacity-30"
          >
            Next Stage →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
