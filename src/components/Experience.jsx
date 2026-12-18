import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, Trophy } from 'lucide-react';
import { staggerContainerVariant, tileItemVariant } from '../animations/transitions';
import { timelineEntries } from '../data/experience';

const TYPE_ICONS = {
  Education: GraduationCap,
  'Internship / Project Experience': Briefcase,
  'Hackathon / Workshop': Trophy,
  Certification: Award,
};

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span>05 / Experience &amp; Achievements</span>
          <span className="h-px w-12 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Education, Milestones &amp; Credentials
            </h2>
            <p className="mt-3 max-w-2xl text-base text-ink-muted">
              A structured timeline reserved exclusively for verified academic milestones,
              internships, hackathons, workshops, and certifications.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-subtle">Chronological Record</span>
        </div>

        <motion.ol
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-white/10 sm:before:left-6"
        >
          {timelineEntries.map((entry) => {
            const Icon = TYPE_ICONS[entry.type] || Award;
            return (
              <motion.li
                key={entry.id}
                variants={tileItemVariant}
                className="relative pl-14 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-surface text-accent shadow-card sm:h-12 sm:w-12"
                >
                  <Icon className="h-5 w-5" />
                </span>

                <article className="rounded-card border border-white/10 bg-surface p-6 transition-colors duration-300 hover:border-accent/35">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                      {entry.type}
                    </span>

                    <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                      <span>{entry.period}</span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">{entry.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {entry.description}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
