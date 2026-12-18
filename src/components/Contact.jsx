import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { fadeUpVariant } from '../animations/transitions';
import { developerProfile } from '../data/profile';
import { downloadResumeIfAvailable } from '../utils/resumeHelper';
import MagneticButton from './MagneticButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [resumeStatus, setResumeStatus] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEmailJsConfigured) {
      setSubmitting(true);
      setSubmitStatus(null);

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            message: formData.message.trim(),
          },
          { publicKey: EMAILJS_PUBLIC_KEY },
        );

        setSubmitStatus({
          ok: true,
          message: 'Your message has been delivered. Thank you for reaching out!',
        });
        setFormData({ name: '', email: '', message: '' });
      } catch (error) {
        console.error('Contact form delivery error (EmailJS):', error);
        setSubmitStatus({
          ok: false,
          message:
            'Delivery failed due to a mail service error. Please verify your EmailJS configuration or reach out directly via email.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Direct AJAX delivery via FormSubmit when EmailJS keys are not set in .env
    const recipientEmail = developerProfile.links.email;
    if (!recipientEmail) {
      setSubmitStatus({
        ok: false,
        message: 'Message not sent: no recipient email address is configured.',
      });
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio inquiry from ${formData.name.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setSubmitStatus({
          ok: true,
          message: 'Your message has been delivered to Aravind’s inbox. Thank you for reaching out!',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        const rawMsg = typeof data.message === 'string' ? data.message : '';
        const needsActivation = rawMsg.toLowerCase().includes('activat');
        setSubmitStatus({
          ok: false,
          message: needsActivation
            ? `One-time setup required: FormSubmit sent an "Activate Form" email to ${recipientEmail}. Open ${recipientEmail}, click Activate, and then re-submit. (Server response: "${rawMsg}")`
            : rawMsg || 'Delivery could not be confirmed by the mail endpoint. Please use the direct email link instead.',
        });
      }
    } catch (error) {
      console.error('Contact form delivery error (FormSubmit):', error);
      setSubmitStatus({
        ok: false,
        message:
          'Network error while contacting the mail endpoint. Please try again or email directly using the address on the left.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResumeDownload = async () => {
    const res = await downloadResumeIfAvailable(developerProfile.resumePath);
    setResumeStatus(res);
  };

  const { links } = developerProfile;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span>06 / Contact</span>
          <span className="h-px w-12 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct links & resume */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="lg:col-span-5"
          >
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Open to software engineering internships, technical collaborations, and project
              discussions. Reach out through the form or verified direct channels below.
            </p>

            <div className="mt-8 space-y-3.5">
              {links.email ? (
                <a
                  href={`mailto:${links.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Email
                    </span>
                    <span className="text-sm font-medium text-ink">{links.email}</span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-white/15 bg-surface/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-ink-subtle">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Email
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      [Placeholder: Add verified email in src/data/profile.js]
                    </span>
                  </div>
                </div>
              )}

              {links.github ? (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-accent">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      GitHub
                    </span>
                    <span className="text-sm font-medium text-ink">{links.github}</span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-white/15 bg-surface/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-ink-subtle">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      GitHub
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      [Placeholder: Add GitHub URL in src/data/profile.js]
                    </span>
                  </div>
                </div>
              )}

              {links.linkedin ? (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-accent">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      LinkedIn
                    </span>
                    <span className="text-sm font-medium text-ink">{links.linkedin}</span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-white/15 bg-surface/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void text-ink-subtle">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      LinkedIn
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      [Placeholder: Add LinkedIn URL in src/data/profile.js]
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6">
              <MagneticButton
                as="button"
                type="button"
                onClick={handleResumeDownload}
                className="w-full rounded-xl border border-accent/40 bg-accent/10 px-5 py-3.5 font-display text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-void sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </MagneticButton>

              {resumeStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-3 text-xs ${
                    resumeStatus.ok ? 'text-accent' : 'text-amber-200'
                  }`}
                >
                  {resumeStatus.message}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right column: Validated contact form */}
          <motion.div
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-card border border-white/10 bg-surface p-6 shadow-card sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display text-xl font-semibold text-ink">Send a Message</h3>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                  {isEmailJsConfigured ? 'EmailJS Active' : 'Direct Mail Active'}
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-void px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-void px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about your team, project, or opportunity..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-void px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Honest delivery feedback */}
              {submitStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    submitStatus.ok
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-rose-400/40 bg-rose-400/10 text-rose-200'
                  }`}
                >
                  {submitStatus.ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-accent px-6 py-3.5 font-display text-sm font-semibold text-void shadow-glow transition-all hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </MagneticButton>

                {links.email && (
                  <a
                    href={`mailto:${links.email}?subject=${encodeURIComponent(
                      `Portfolio inquiry from ${formData.name || 'visitor'}`,
                    )}`}
                    className="font-mono text-xs text-ink-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent"
                  >
                    Or open default mail client
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
