import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Cpu,
  Globe,
  Database,
  Shield,
  Layers,
  Layout,
  CheckCircle2,
  Code2,
  GitCompare,
  GraduationCap,
  Download,
  Menu,
  X,
} from 'lucide-react';
import SkemlyLogo from '../assets/Skemly.png';
import { ArchitecturePreview, SAMPLE_ARCHITECTURES } from '../components/landing/ArchitecturePreview';
import { ArchitecturePipeline } from '../components/landing/ArchitecturePipeline';
import { ExampleArchitecture } from '../components/landing/ExampleArchitecture';
import { useAuthStore } from '@/stores/authStore';

const FEATURES = [
  {
    icon: Sparkles,
    tag: 'GROQ STREAMING',
    title: 'AI Architecture Copilot',
    desc: 'Generate or modify multi-service diagrams in plain English with live SSE streaming and coordinate-preserving diffs.',
  },
  {
    icon: Code2,
    tag: 'DSL + SHAPES',
    title: 'Bidirectional Code & Canvas',
    desc: 'Author concise node/arrow DSL side-by-side with 89 drag-and-drop palette elements and Quick-Add node handles.',
  },
  {
    icon: Shield,
    tag: 'CRITIC ENGINE',
    title: 'Automated Architecture Review',
    desc: 'Score architectures 0–100 and catch direct Client-to-DB leaks, unconsumed queues, circular calls, and SPOF bottlenecks.',
  },
  {
    icon: GitCompare,
    tag: 'INSIGHTS SUITE',
    title: 'Tradeoff & Requirements Map',
    desc: 'Analyze latency, cost, and scalability tradeoffs and trace architecture components directly to product requirements.',
  },
  {
    icon: GraduationCap,
    tag: 'INTERVIEW MODE',
    title: 'Mock System Design Prep',
    desc: 'Practice real-time system design Q&A with an AI interviewer that evaluates your live diagram topology.',
  },
  {
    icon: Download,
    tag: '1X–3X EXPORTS',
    title: 'Crisp PNG, SVG & Cloud Sync',
    desc: 'Export full canvas or viewport snapshots at up to 3× scale, inspect version history, and collaborate with live cursors.',
  },
];

const USE_CASES = [
  { icon: Cpu, label: 'System Design Interviews' },
  { icon: Globe, label: 'Cloud Infrastructure' },
  { icon: Database, label: 'Data Processing Pipelines' },
  { icon: Shield, label: 'Security & Auth Flows' },
  { icon: Layers, label: 'Microservices Architecture' },
  { icon: Layout, label: 'API Gateway Routing' },
];

const PILLARS = [
  { value: '6 Stages', label: 'Deterministic IR Compiler' },
  { value: '89 Shapes', label: 'Drag-and-Drop Library' },
  { value: '4 Views', label: 'Logical, Infra, Data & Security' },
  { value: '3× Scale', label: 'Full & Viewport PNG / SVG' },
];

export default function LandingPage() {
  const { user } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-white/20 selection:text-white">
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_50%_0%,black_40%,transparent_80%)]"
      />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={SkemlyLogo} alt="Schemely AI" className="w-8 h-8 rounded-lg" />
            <span className="text-lg font-bold tracking-tight text-white">Schemely AI</span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <a href="#pipeline" className="hover:text-white transition-colors">Pipeline</a>
            <a href="#features" className="hover:text-white transition-colors">Capabilities</a>
            <a href="#examples" className="hover:text-white transition-colors">Examples</a>
            <Link to="/templates" className="hover:text-white transition-colors">Templates</Link>
            <Link to="/docs" className="hover:text-white transition-colors">Docs</Link>
            <Link to="/api-docs" className="hover:text-white transition-colors">API</Link>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-xs font-semibold text-[#09090b] shadow-lg shadow-black/30 transition-all"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline-block text-xs font-semibold text-zinc-400 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-xs font-semibold text-[#09090b] shadow-lg shadow-black/30 transition-all"
                >
                  <span>Try Schemely AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.08] bg-[#09090b]/95 px-6 py-4 space-y-3 text-sm font-medium">
            <div className="grid grid-cols-2 gap-2.5 text-zinc-300">
              <a href="#pipeline" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">Pipeline</a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">Capabilities</a>
              <a href="#examples" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">Examples</a>
              <Link to="/templates" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">Templates</Link>
              <Link to="/docs" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">Docs</Link>
              <Link to="/api-docs" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 hover:text-white">API</Link>
            </div>
            {!user && (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center rounded-lg border border-white/10 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/[0.05]"
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-zinc-200 text-[11px] font-mono tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-NATIVE SYSTEM DESIGN STUDIO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Design systems with AI,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-500">
                not static boxes.
              </span>
            </h1>

            <p className="text-base text-zinc-400 leading-relaxed max-w-xl">
              Describe cloud architectures, microservices, or data pipelines in natural language. Schemely AI compiles prompts into deterministic Diagram IR, syncs code and drag-and-drop canvas shapes two-way, and audits every topology before production.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to={user ? '/diagram/new' : '/register'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-sm font-semibold text-[#09090b] shadow-xl shadow-black/40 transition-all"
              >
                <span>{user ? 'Launch Studio' : 'Create Your First Diagram'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#examples"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-sm font-semibold text-zinc-200 hover:text-white transition-all"
              >
                <span>Explore Examples</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                Bidirectional Code DSL
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                Architecture Critic
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                PNG & SVG Exports
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ArchitecturePreview data={SAMPLE_ARCHITECTURES.ecommerce} />
          </div>
        </div>

        {/* Engineering Pillars Strip */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PILLARS.map((item) => (
            <div
              key={item.value}
              className="rounded-xl border border-white/[0.08] bg-[#0d0d10]/90 px-4 py-3.5 flex flex-col gap-0.5"
            >
              <span className="text-base sm:text-lg font-bold text-white tracking-tight">{item.value}</span>
              <span className="text-xs text-zinc-400">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Engine Pipeline Section */}
      <section id="pipeline" className="relative py-16 sm:py-20 px-6 max-w-[1200px] mx-auto border-t border-white/[0.06]">
        <ArchitecturePipeline />
      </section>

      {/* Core Capabilities */}
      <section id="features" className="relative py-16 sm:py-20 px-6 max-w-[1200px] mx-auto border-t border-white/[0.06]">
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">ENGINEERING CAPABILITIES</span>
            <h2 className="text-3xl font-bold text-white mt-1">Built for Serious Architecture Engineering</h2>
          </div>
          <Link
            to="/docs"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
          >
            <span>Read DSL & Editor Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-3 hover:border-white/25 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono font-semibold text-zinc-400">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white pt-1">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Examples */}
      <section id="examples" className="relative py-16 sm:py-20 px-6 max-w-[1200px] mx-auto border-t border-white/[0.06]">
        <ExampleArchitecture />
      </section>

      {/* Use Cases Grid */}
      <section id="use-cases" className="relative py-16 sm:py-20 px-6 max-w-[1200px] mx-auto border-t border-white/[0.06]">
        <div className="mb-10 sm:mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">USE CASES</span>
          <h2 className="text-3xl font-bold text-white mt-1">Architectural Patterns Across Engineering Domains</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {USE_CASES.map((uc, idx) => {
            const Icon = uc.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-5 rounded-xl border border-white/[0.08] bg-[#0d0d10] text-center hover:border-white/25 transition-all"
              >
                <Icon className="w-6 h-6 text-white mb-2.5" />
                <span className="text-xs font-medium text-zinc-300">{uc.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 sm:py-24 px-6 max-w-[1200px] mx-auto border-t border-white/[0.06]">
        <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-[#0d0d10] p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Design your next system with Schemely AI.</h2>
          <p className="text-sm text-zinc-400 max-w-lg mx-auto">
            Turn natural language prompts into verified, structured system design artifacts in seconds — complete with Critic scoring and high-resolution vector exports.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to={user ? '/diagram/new' : '/register'}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-sm font-semibold text-[#09090b] shadow-xl shadow-black/30 transition-all"
            >
              <span>Start Designing Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-sm font-semibold text-zinc-200 hover:text-white transition-all"
            >
              <span>Browse Templates</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/[0.08] py-12 px-6 text-xs text-zinc-400">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <img src={SkemlyLogo} alt="Schemely AI" className="w-6 h-6 rounded-md" />
              <span className="font-sans font-bold text-white text-sm">Schemely AI</span>
            </div>
            <p className="text-zinc-500 font-mono">AI-Native System Architecture & Diagramming Studio</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-zinc-400">
            <Link to="/templates" className="hover:text-white transition-colors">Templates</Link>
            <Link to="/docs" className="hover:text-white transition-colors">Documentation</Link>
            <Link to="/api-docs" className="hover:text-white transition-colors">API Reference</Link>
            {user ? (
              <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
                <Link to="/register" className="hover:text-white transition-colors">Register</Link>
              </>
            )}
          </div>

          <div className="font-mono text-zinc-500">© {new Date().getFullYear()} Schemely AI.</div>
        </div>
      </footer>
    </div>
  );
}
