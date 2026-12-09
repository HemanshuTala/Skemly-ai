import React from 'react';
import { motion } from 'framer-motion';

export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'client' | 'gateway' | 'service' | 'database' | 'queue' | 'cache';
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
}

export interface ArchitectureData {
  title: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const TYPE_STYLES: Record<string, { fill: string; border: string; badge: string }> = {
  client:   { fill: '#121216', border: '#3f3f46', badge: 'CLIENT' },
  gateway:  { fill: '#16161b', border: '#52525b', badge: 'EDGE' },
  service:  { fill: '#121216', border: '#3f3f46', badge: 'SVC' },
  database: { fill: '#141418', border: '#52525b', badge: 'DB' },
  queue:    { fill: '#141418', border: '#52525b', badge: 'QUEUE' },
  cache:    { fill: '#141418', border: '#52525b', badge: 'CACHE' },
};

function renderNodeGlyph(type: ArchitectureNode['type'], x: number, y: number) {
  const stroke = '#e4e4e7';
  switch (type) {
    case 'client':
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="1" width="12" height="9" rx="1.5" />
          <path d="M4 12h4M6 10v2" />
        </g>
      );
    case 'gateway':
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 1l5 2.2v3.3c0 3-2.1 5.3-5 6.2-2.9-.9-5-3.2-5-6.2V3.2L6 1z" />
        </g>
      );
    case 'database':
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="6" cy="2.8" rx="4.8" ry="1.8" />
          <path d="M1.2 2.8v6.4c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8V2.8" />
          <path d="M1.2 6c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8" />
        </g>
      );
    case 'queue':
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 3.5l5-2.3 5 2.3-5 2.3-5-2.3z" />
          <path d="M1 6.5l5 2.3 5-2.3" />
          <path d="M1 9.5l5 2.3 5-2.3" />
        </g>
      );
    case 'cache':
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.8 1L2 7h4l-.8 5L10 6H6l.8-5z" />
        </g>
      );
    default:
      return (
        <g transform={`translate(${x}, ${y})`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="1" width="10" height="10" rx="2" />
          <circle cx="6" cy="6" r="1.8" />
        </g>
      );
  }
}

export const SAMPLE_ARCHITECTURES: Record<string, ArchitectureData> = {
  ecommerce: {
    title: 'E-Commerce Microservices',
    nodes: [
      { id: 'web', label: 'Web / Mobile Client', type: 'client', x: 14, y: 108, width: 138, height: 46 },
      { id: 'gw', label: 'API Gateway', type: 'gateway', x: 174, y: 108, width: 122, height: 46 },
      { id: 'auth', label: 'Auth Service', type: 'service', x: 328, y: 36, width: 128, height: 46 },
      { id: 'order', label: 'Order Service', type: 'service', x: 328, y: 108, width: 128, height: 46 },
      { id: 'pay', label: 'Payment Service', type: 'service', x: 328, y: 180, width: 128, height: 46 },
      { id: 'db', label: 'PostgreSQL DB', type: 'database', x: 486, y: 72, width: 130, height: 46 },
      { id: 'redis', label: 'Redis Cache', type: 'cache', x: 486, y: 144, width: 130, height: 46 },
    ],
    edges: [
      { from: 'web', to: 'gw', label: 'HTTPS', animated: true },
      { from: 'gw', to: 'auth', label: 'JWT' },
      { from: 'gw', to: 'order', label: 'gRPC', animated: true },
      { from: 'gw', to: 'pay', label: 'REST' },
      { from: 'order', to: 'db', label: 'SQL' },
      { from: 'order', to: 'redis', label: 'Cache' },
    ],
  },
  chat: {
    title: 'Real-Time Chat System',
    nodes: [
      { id: 'client', label: 'Mobile Client', type: 'client', x: 14, y: 104, width: 126, height: 46 },
      { id: 'ws', label: 'WebSocket Server', type: 'gateway', x: 168, y: 104, width: 138, height: 46 },
      { id: 'kafka', label: 'Kafka Event Bus', type: 'queue', x: 334, y: 104, width: 134, height: 46 },
      { id: 'worker', label: 'Message Worker', type: 'service', x: 492, y: 48, width: 124, height: 46 },
      { id: 'mongo', label: 'MongoDB Store', type: 'database', x: 492, y: 160, width: 124, height: 46 },
    ],
    edges: [
      { from: 'client', to: 'ws', label: 'WSS', animated: true },
      { from: 'ws', to: 'kafka', label: 'Publish', animated: true },
      { from: 'kafka', to: 'worker', label: 'Consume' },
      { from: 'worker', to: 'mongo', label: 'Write' },
    ],
  },
  urlShortener: {
    title: 'URL Shortener Architecture',
    nodes: [
      { id: 'user', label: 'User Browser', type: 'client', x: 14, y: 104, width: 126, height: 46 },
      { id: 'lb', label: 'Load Balancer', type: 'gateway', x: 168, y: 104, width: 128, height: 46 },
      { id: 'app', label: 'Redirect Service', type: 'service', x: 324, y: 104, width: 134, height: 46 },
      { id: 'cache', label: 'Redis Key Store', type: 'cache', x: 484, y: 48, width: 132, height: 46 },
      { id: 'db', label: 'Postgres DB', type: 'database', x: 484, y: 160, width: 132, height: 46 },
    ],
    edges: [
      { from: 'user', to: 'lb', label: 'GET /:hash', animated: true },
      { from: 'lb', to: 'app', label: 'Proxy' },
      { from: 'app', to: 'cache', label: 'Hit' },
      { from: 'app', to: 'db', label: 'Miss' },
    ],
  },
};

export function ArchitecturePreview({
  data = SAMPLE_ARCHITECTURES.ecommerce,
  className = '',
}: {
  data?: ArchitectureData;
  className?: string;
}) {
  const nodeMap = new Map(data.nodes.map((n) => [n.id, n]));
  const markerId = `arrow-${React.useId().replace(/:/g, '')}`;

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c0c10] p-4 shadow-2xl shadow-black/50 sm:p-5 ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.05),transparent_60%)]" />
      {/* Top Header Bar */}
      <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3 sm:mb-4 sm:pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]">
            <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]" />
          </div>
          <span className="truncate text-xs font-semibold text-zinc-100 sm:text-sm">{data.title}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-mono font-semibold tracking-wider sm:text-[10px]">
          <span className="rounded-md border border-white/20 bg-white/[0.08] px-2 py-1 text-white">IR VALIDATED</span>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-zinc-300">98% QUALITY</span>
        </div>
      </div>

      {/* SVG Connections & Nodes */}
      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#09090b]">
        <svg
          className="relative block h-auto w-full"
          viewBox="0 0 630 260"
          role="img"
          aria-label={`${data.title} architecture diagram`}
        >
          <defs>
            <pattern id={`${markerId}-grid`} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" fill="#27272a" />
            </pattern>
            <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#a1a1aa" />
            </marker>
          </defs>
          <rect width="630" height="260" fill={`url(#${markerId}-grid)`} />
          {data.edges.map((edge, idx) => {
            const src = nodeMap.get(edge.from);
            const tgt = nodeMap.get(edge.to);
            if (!src || !tgt) return null;

            const x1 = src.x + (src.width || 130);
            const y1 = src.y + (src.height || 46) / 2;
            const x2 = tgt.x;
            const y2 = tgt.y + (tgt.height || 46) / 2;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;

            const pathD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

            return (
              <g key={idx}>
                <path d={pathD} fill="none" stroke="#52525b" strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
                {edge.animated && (
                  <circle r="2.8" fill="#ffffff">
                    <animateMotion
                      dur="2.4s"
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                )}
                {edge.label && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x={-(edge.label.length * 3.1 + 6)}
                      y="-8"
                      width={edge.label.length * 6.2 + 12}
                      height="15"
                      rx="4"
                      fill="#09090b"
                      stroke="#27272a"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="2.5"
                      textAnchor="middle"
                      fill="#a1a1aa"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {data.nodes.map((node, index) => {
            const cfg = TYPE_STYLES[node.type] || TYPE_STYLES.service;
            const width = node.width || 130;
            const height = node.height || 46;
            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0.75, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.16, delay: index * 0.015 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <rect x={node.x} y={node.y} width={width} height={height} rx="9" fill={cfg.fill} stroke={cfg.border} strokeWidth="1.25" />
                {renderNodeGlyph(node.type, node.x + 11, node.y + height / 2 - 6)}
                <text
                  x={node.x + 30}
                  y={node.y + height / 2 + 4}
                  fill="#f4f4f5"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
