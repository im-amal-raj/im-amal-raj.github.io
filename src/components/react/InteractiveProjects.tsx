import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';

export interface ProjectItem {
  title: string;
  tagline: string;
  category: string;
  tech: string[];
  github: string;
  highlights: string[];
}

interface Props {
  projects: ProjectItem[];
}

export default function InteractiveProjects({ projects }: Props) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedTitle, setExpandedTitle] = useState<string | null>(projects[0]?.title ?? null);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Tactile Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat)}
              className={`relative inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--color-surface)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <motion.div layout className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const isExpanded = expandedTitle === project.title;
            return (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="group rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 transition-shadow hover:shadow-[0_12px_32px_-12px_oklch(0.22_0.012_35/0.12)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                        {project.title}
                      </h3>
                      <span className="rounded-full bg-[var(--color-surface-elevated)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-secondary)]">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedTitle(isExpanded ? null : project.title)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-transform active:scale-95 hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                      <span>{isExpanded ? 'Hide notes' : 'Details'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-full bg-[var(--color-text-primary)] px-3.5 py-2 text-xs font-medium text-[var(--color-surface)] transition-transform active:scale-95 hover:bg-[var(--color-accent)]"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Expandable Highlights Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && project.highlights.length > 0 && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-text-secondary)]">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
