import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Copy, Check, Send, Github, Figma, Palette, ArrowUpRight, Loader2, AlertCircle } from 'lucide-react';

function FacebookIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const WEB3FORMS_ACCESS_KEY = '24ea29a7-7bb5-4ed9-b287-e595942f09a6';

export default function Contact({ onNavigate }) {
  const [copiedText, setCopiedText] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: '' });

  const email = 'evanroitabar11@gmail.com';
  const phone = '+63 918 325 0603';

  const handleCopy = (text, type) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2400);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent drop if honeypot field is filled by bots
    if (formData.botcheck) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '', botcheck: '' });
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          replyto: formData.email.trim(),
          subject: `Portfolio inquiry from ${formData.name.trim()}`,
          from_name: 'Evan Roi Tabar Portfolio',
          message: formData.message.trim(),
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormSubmitted(true);
        setFormData({ name: '', email: '', message: '', botcheck: '' });
      } else {
        setSubmitError(result.message || 'Unable to send message right now. Please try again or email me directly.');
      }
    } catch {
      setSubmitError('Network error while sending message. Please check your connection or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/printevan11', Icon: Github },
    { name: 'Behance', url: 'https://www.behance.net/evanroitabar1', Icon: Palette },
    { name: 'Facebook', url: 'https://facebook.com', Icon: FacebookIcon },
    { name: 'Figma', url: 'https://figma.com', Icon: Figma },
  ];

  return (
    <>
      {/* Minimal Toast Notification */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[11.5px] font-mono text-[var(--fg)] flex items-center gap-2 shadow-sm"
          >
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            <span>
              Copied {copiedText === 'email' ? 'email address' : 'phone number'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="contact" className="pt-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* Section Header */}
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 mono-label">
                <span className="text-[var(--fg)]">08</span>
                <span className="w-4 h-px bg-[var(--border-strong)]" />
                <span>Contact</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                Get in touch
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--fg-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Available for hire & contracting</span>
            </div>
          </div>

          <p className="text-[13.5px] text-[var(--fg-secondary)] leading-[1.65] max-w-[56ch]">
            Have a project in mind, an open engineering role, or just want to connect? Copy a direct contact below or send a message.
          </p>

          {/* 2-Column Compact Contact Grid */}
          <div className="grid md:grid-cols-12 gap-6 items-start">
            {/* Left Direct Details */}
            <div className="md:col-span-5 space-y-5">
              <div className="border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] divide-y divide-[var(--border)] overflow-hidden">
                {/* Email Row */}
                <button
                  type="button"
                  onClick={() => handleCopy(email, 'email')}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--fg-muted)]">
                        Email
                      </span>
                      <span className="block text-[12px] font-mono text-[var(--fg)] truncate mt-0.5">
                        {email}
                      </span>
                    </div>
                  </div>
                  <span className="text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors shrink-0">
                    {copiedText === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {/* Phone Row */}
                <button
                  type="button"
                  onClick={() => handleCopy(phone, 'phone')}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--fg-muted)]">
                        Phone / Mobile
                      </span>
                      <span className="block text-[12px] font-mono tabular-nums text-[var(--fg)] truncate mt-0.5">
                        {phone}
                      </span>
                    </div>
                  </div>
                  <span className="text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors shrink-0">
                    {copiedText === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              </div>

              {/* Social Links List */}
              <div className="space-y-2">
                <div className="mono-label px-1">Socials</div>
                <div className="border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] divide-y divide-[var(--border)] overflow-hidden">
                  {socialLinks.map(({ name, url, Icon }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 flex items-center justify-between text-[12.5px] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors group"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors" />
                        <span>{name}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] transition-all" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Minimal Message Form */}
            <div className="md:col-span-7">
              <div className="border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] p-5">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center space-y-3"
                  >
                    <div className="w-9 h-9 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-[14px] font-semibold text-[var(--fg)]">
                        Message sent
                      </h3>
                      <p className="text-[12px] text-[var(--fg-secondary)]">
                        Thank you for reaching out. I'll get back to you within 24 hours.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="btn-mono-secondary px-3 py-1.5 rounded-md text-[11px] font-mono cursor-pointer mt-2"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot field for basic bot protection */}
                    <input
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={formData.botcheck}
                      onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
                      className="hidden"
                    />

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--fg-muted)]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          disabled={isSubmitting}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Sarah Jenkins"
                          className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[12.5px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)] transition-colors disabled:opacity-60"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--fg-muted)]"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="sarah@company.com"
                          className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[12.5px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)] transition-colors disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--fg-muted)]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        disabled={isSubmitting}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project, timeline, or engineering position..."
                        className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[12.5px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)] transition-colors resize-none disabled:opacity-60"
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[11.5px] font-mono text-[var(--fg-secondary)] flex items-start gap-2"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-[var(--fg)] shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="text-[11px] font-mono text-[var(--fg-muted)]">
                        Replies within 24 hours
                      </span>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-mono-primary px-4 py-2 rounded-md text-[12px] font-mono cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3 h-3" />
                            <span>Send message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Minimalist Footer */}
          <footer className="pt-8 mt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] font-mono text-[var(--fg-muted)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[var(--fg)] font-medium">&lt;ERT /&gt;</span>
              <span>© {new Date().getFullYear()} Evan Roi Tabar</span>
              <span className="hidden sm:inline">·</span>
              <span>React · Tailwind · Vite</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href="/about"
                onClick={(e) => onNavigate?.('about', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                About
              </a>
              <a
                href="/skills"
                onClick={(e) => onNavigate?.('skills', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Skills
              </a>
              <a
                href="/experience"
                onClick={(e) => onNavigate?.('experience', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Experience
              </a>
              <a
                href="/work"
                onClick={(e) => onNavigate?.('work', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Work
              </a>
              <a
                href="/behance"
                onClick={(e) => onNavigate?.('behance', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Behance
              </a>
              <a
                href="/gear"
                onClick={(e) => onNavigate?.('gear', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Gear
              </a>
              <a
                href="/contact"
                onClick={(e) => onNavigate?.('contact', e)}
                className="hover:text-[var(--fg)] transition-colors"
              >
                Contact
              </a>
            </div>
          </footer>
        </motion.div>
      </section>
    </>
  );
}
