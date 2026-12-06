import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Lock, MapPin, ShieldCheck } from 'lucide-react';

const LAYERS = [
  {
    id: 'backend',
    label: 'Spatial API',
    icon: MapPin,
    protocol: 'JWT + Haversine / PostGIS',
    nodes: [
      { id: '01', name: 'React.js + Mapbox GL', detail: 'Debounced bounding-box queries' },
      { id: '02', name: 'Spring Security Filter', detail: 'JWT validation & BCrypt auth' },
      { id: '03', name: 'Haversine / PostGIS', detail: '30m server-side proximity unlock' },
    ],
  },
  {
    id: 'e2ee',
    label: 'E2EE Chat',
    icon: Lock,
    protocol: 'Web Crypto RSA-OAEP',
    nodes: [
      { id: '01', name: 'Browser Web Crypto', detail: 'Client-side RSA-OAEP encryption' },
      { id: '02', name: 'STOMP / SockJS Relay', detail: 'Per-recipient key exchange API' },
      { id: '03', name: 'MongoDB Cipher Store', detail: 'Ciphertext-only persistence' },
    ],
  },
  {
    id: 'pqc',
    label: 'PQC BFT',
    icon: ShieldCheck,
    protocol: 'SSR 2026 · PQC4B 2026',
    nodes: [
      { id: '01', name: 'Weighted Validator Set', detail: 'Classical ECDSA baseline' },
      { id: '02', name: 'Quorum-Aware Schedule', detail: 'Preserves 2f+1 intersection' },
      { id: '03', name: 'Post-Quantum Finality', detail: 'Lattice-hardened consensus' },
    ],
  },
];

export default function SystemTopology() {
  const [activeId, setActiveId] = useState('backend');
  const shouldReduceMotion = useReducedMotion();
  const tabRefs = useRef([]);
  const activeLayer = LAYERS.find((layer) => layer.id === activeId) || LAYERS[0];

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % LAYERS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + LAYERS.length) % LAYERS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = LAYERS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveId(LAYERS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!shouldReduceMotion && (
              <motion.span
                key={activeLayer.id}
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-solid)]"
              />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-solid)]" />
          </span>
          <span>SYSTEM TOPOLOGY</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeLayer.protocol}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs text-[var(--accent)]"
          >
            {activeLayer.protocol}
          </motion.span>
        </AnimatePresence>
      </div>

      <div
        role="tablist"
        aria-label="Engineering architecture domains"
        className="grid grid-cols-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      >
        {LAYERS.map((layer, index) => {
          const Icon = layer.icon;
          const isSelected = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`topology-tab-${layer.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`topology-panel-${layer.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(layer.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative flex items-center justify-center gap-1.5 px-2.5 py-2.5 font-mono text-xs font-medium transition-colors ${
                index > 0 ? 'border-l border-[var(--border-subtle)]' : ''
              } ${
                isSelected
                  ? 'text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : 'topology-active-bg'}
                  transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                  className="absolute inset-0 bg-[var(--bg-surface)]"
                  aria-hidden="true"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span className="relative z-10">{layer.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`topology-panel-${activeLayer.id}`}
        role="tabpanel"
        aria-labelledby={`topology-tab-${activeLayer.id}`}
        tabIndex={0}
        className="p-4 sm:p-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeLayer.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            {activeLayer.nodes.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.24,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex items-start gap-3"
              >
                <div className="flex flex-col items-center">
                  <span className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--accent)] tabular-nums">
                    {node.id}
                  </span>
                  {idx < activeLayer.nodes.length - 1 && (
                    <span
                      className="my-1 h-3.5 w-px bg-[var(--border-strong)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-sm font-medium text-[var(--ink-primary)]">{node.name}</p>
                  <p className="font-mono text-xs text-[var(--ink-secondary)]">{node.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
