import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Terminal, Wrench } from 'lucide-react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';
import { staggerContainerVariant, tileItemVariant } from '../animations/transitions';
import { skillCategories } from '../data/skills';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Database,
  Wrench,
};

function TiltSkillCard({ category }) {
  const cardRef = useRef(null);
  const Icon = CATEGORY_ICONS[category.icon] || Terminal;

  const handleMouseMove = (e) => {
    if (!isFinePointer() || prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${
      x * 6
    }deg) translateZ(0)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <motion.div variants={tileItemVariant}>
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-card border border-border-neon bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/65 hover:shadow-glow"
        style={{ willChange: 'transform', transition: 'transform 0.2s ease-out, border-color 0.3s, box-shadow 0.3s' }}
      >
        {/* Subtle animated neon top border accent on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent via-accent-bright to-transparent transition-transform duration-500 group-hover:scale-x-100"
        />

        <div>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-neon bg-void text-accent transition-transform duration-300 group-hover:scale-105 group-hover:border-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-subtle">
                  MODULE // {category.code}
                </span>
                <h3 className="font-display text-xl font-bold tracking-wide text-ink">
                  {category.title}
                </h3>
              </div>
            </div>
          </div>

          <p className="mb-5 text-sm leading-relaxed text-ink-muted">{category.summary}</p>

          <ul className="space-y-3">
            {category.items.map((skill) => (
              <li
                key={skill.name}
                className="rounded-xl border border-white/10 bg-void/75 p-3.5 transition-all duration-200 group-hover:border-border-neon"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-ink">{skill.name}</span>
                  <span className="rounded-md border border-border-neon bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {skill.tag}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{skill.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
          <span>02 / MY ARSENAL</span>
          <span className="h-px w-14 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="skills-heading"
              className="font-display text-4xl font-bold uppercase leading-none text-ink sm:text-5xl"
            >
              TECH STACK &amp; <span className="text-accent">ARSENAL</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base text-ink-muted">
              Verified languages, frameworks, databases, and engineering tools used across active
              projects.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-ink-subtle">
            4 Core Modules
          </span>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {skillCategories.map((category) => (
            <TiltSkillCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
