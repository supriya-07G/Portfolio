'use client';

import { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { contactContent, profile } from '../content/profile';

interface ContactSectionProps {
  isDesktopPointer: boolean;
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactSection({
  isDesktopPointer,
  copied,
  onCopyEmail,
}: ContactSectionProps) {
  const reduced = Boolean(useReducedMotion());
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
    mailtoFallback?: string;
  } | null>(null);

  const emailXRaw = useMotionValue(0);
  const emailYRaw = useMotionValue(0);
  const emailX = useSpring(emailXRaw, { stiffness: 160, damping: 20 });
  const emailY = useSpring(emailYRaw, { stiffness: 160, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    emailXRaw.set(nx * 14);
    emailYRaw.set(ny * 7);
  };

  const handleMouseLeave = () => {
    emailXRaw.set(0);
    emailYRaw.set(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name || 'Visitor'}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setStatus({
          type: 'error',
          text: json.error || 'Could not send message right now.',
          mailtoFallback: mailtoHref,
        });
      } else if (json.delivered) {
        setStatus({ type: 'success', text: json.notice });
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus({
          type: 'info',
          text: json.notice,
          mailtoFallback: mailtoHref,
        });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while submitting. You can open your email app directly instead.',
        mailtoFallback: mailtoHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="section-rule">
        <span className="eyebrow">09 / CONTACT</span>
        <span className="section-rule-line" aria-hidden="true" />
      </div>

      <div
        className="contact-card contact-centered"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="contact-header-block">
          <h2 id="contact-heading" className="contact-display-heading">
            {contactContent.heading}
          </h2>
          <span className="contact-underline" aria-hidden="true" />
          <p className="contact-lead">{contactContent.body}</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={submitting}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={submitting}
            />
          </div>

          <div className="contact-submit-row">
            <button type="submit" className="contact-submit-btn" disabled={submitting}>
              {submitting ? 'SENDING...' : 'SUBMIT'}
            </button>
          </div>

          {status && (
            <div className={`contact-status is-${status.type}`} role="status">
              <p>{status.text}</p>
              {status.mailtoFallback && (
                <a className="card-link" href={status.mailtoFallback}>
                  Open in email app <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </form>

        <div className="contact-meta-footer">
          <motion.a
            className="contact-email-line"
            href={`mailto:${profile.email}`}
            style={
              reduced || !isDesktopPointer ? undefined : { x: emailX, y: emailY }
            }
          >
            {profile.email}
          </motion.a>

          <div className="actions" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn-secondary" onClick={onCopyEmail}>
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a
              className="btn-secondary arrow-nudge"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <span className="arrow-glyph" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
