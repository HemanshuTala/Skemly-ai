import React, { useState } from 'react';
import { ArchitecturePreview, SAMPLE_ARCHITECTURES } from './ArchitecturePreview';
import { ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const EXAMPLES = [
  { id: 'ecommerce', label: 'E-Commerce Microservices', desc: 'API Gateway, Auth, Order, Payment, PostgreSQL, Redis' },
  { id: 'chat', label: 'Real-Time Chat', desc: 'WebSocket Server, Kafka Event Bus, Message Workers, MongoDB' },
  { id: 'urlShortener', label: 'URL Shortener', desc: 'Load Balancer, Redirect Service, Redis Key Cache, Postgres Fallback' },
];

export function ExampleArchitecture() {
  const [selectedKey, setSelectedKey] = useState<string>('ecommerce');
  const currentData = SAMPLE_ARCHITECTURES[selectedKey] || SAMPLE_ARCHITECTURES.ecommerce;
  const activeMeta = EXAMPLES.find((e) => e.id === selectedKey) || EXAMPLES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">INTERACTIVE EXAMPLES</span>
          <h2 className="text-3xl font-bold text-white mt-1">Explore Pre-Built Architecture Patterns</h2>
          <p className="text-sm text-zinc-400 mt-1.5">{activeMeta.desc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/diagram/new?template=${selectedKey}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-xs font-semibold text-[#09090b] shadow-lg shadow-black/30 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open This Pattern</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
          <Link
            to="/diagram/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] hover:text-white transition-all"
          >
            <span>Start Blank</span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
        {EXAMPLES.map((ex) => {
          const isSelected = selectedKey === ex.id;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedKey(ex.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-white text-[#09090b] shadow-sm'
                  : 'border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/20 hover:bg-white/[0.05]'
              }`}
            >
              {ex.label}
            </button>
          );
        })}
      </div>

      {/* Preview Component */}
      <div className="relative">
        <ArchitecturePreview data={currentData} />
      </div>
    </div>
  );
}
