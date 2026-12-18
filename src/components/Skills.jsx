import { motion } from 'framer-motion';
import { Database, Layout, Server, Terminal, Wrench, AlertTriangle } from 'lucide-react';
import { staggerContainerVariant, tileItemVariant } from '../animations/transitions';
import { skillCategories } from '../data/skills';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Server,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span>03 / Technical Skills</span>
          <span className="h-px w-12 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Core Stack &amp; Engineering Toolkit
            </h2>
            <p className="mt-3 max-w-2xl text-base text-ink-muted">
              Grouped by discipline—focused on fundamentals and practical tools rather than
              arbitrary percentage ratings.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-subtle">
            5 Disciplines · Verified Capabilities
          </span>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <motion.article
                key={category.id}
                variants={tileItemVariant}
                className="group flex flex-col justify-between rounded-card border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-void text-accent transition-colors group-hover:border-accent/40">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-ink-subtle">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-ink-muted">{category.summary}</p>

                  <ul className="space-y-3">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-xl border border-white/5 bg-void/70 p-3.5 transition-colors group-hover:border-white/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-ink">
                            {skill.name}
                          </span>
                          {!skill.verified && (
                            <span
                              title="Confirm before publishing"
                              className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200"
                            >
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              Verify
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {skill.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
