import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Layers } from 'lucide-react';

interface CraftItem {
  id: string;
  label: string;
  icon: typeof Code2;
  note: string;
}

const CRAFTS: CraftItem[] = [
  {
    id: 'python',
    label: 'Python & Django',
    icon: Code2,
    note: 'Production web apps, clean ORM queries, and reliable backend architecture.',
  },
  {
    id: 'rust',
    label: 'Rust & Systems',
    icon: Cpu,
    note: 'Low-latency Linux tooling, Wayland layer-shell UIs, and zero-allocation paths.',
  },
  {
    id: 'ui',
    label: 'TypeScript & UI',
    icon: Layers,
    note: 'Tactile interfaces, Astro + React islands, and accessible micro-interactions.',
  },
];

export default function CraftFocusPills() {
  const [activeId, setActiveId] = useState<string>('python');
  const activeCraft = CRAFTS.find((c) => c.id === activeId) ?? CRAFTS[0];

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="Core engineering focus"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-sm"
      >
        {CRAFTS.map((craft) => {
          const Icon = craft.icon;
          const isActive = craft.id === activeId;
          return (
            <button
              key={craft.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(craft.id)}
              className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--color-surface)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="craft-pill-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--color-text-primary)]"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{craft.label}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[24px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeCraft.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="text-sm text-[var(--color-text-secondary)]"
          >
            {activeCraft.note}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
