'use client';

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

  const mailtoHref = `mailto:${profile.email}`;

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="section-rule">
        <span className="eyebrow contact-eyebrow">{contactContent.eyebrow}</span>
        <span className="section-rule-line" aria-hidden="true" />
      </div>

      <div
        className="contact-card contact-split-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="contact-split-grid">
          <div className="contact-left">
            <h2 id="contact-heading" className="contact-split-heading">
              {contactContent.headingLead}
              <br />
              <span className="contact-heading-gradient">{contactContent.headingAccent}</span>
            </h2>

            <p className="contact-split-lead">{contactContent.body}</p>

            <div className="contact-actions-row">
              <a className="contact-btn-mail" href={mailtoHref}>
                {contactContent.emailButtonLabel}
              </a>
              <button
                type="button"
                className="contact-btn-copy"
                onClick={onCopyEmail}
                aria-live="polite"
              >
                {copied ? 'Copied ✓' : contactContent.copyButtonLabel}
              </button>
            </div>

            <motion.a
              className="contact-email-mono"
              href={mailtoHref}
              style={
                reduced || !isDesktopPointer ? undefined : { x: emailX, y: emailY }
              }
            >
              {profile.email}
            </motion.a>
          </div>

          <div className="contact-right">
            <a
              className="contact-social-card arrow-nudge"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-social-name">GitHub</span>
              <span className="contact-social-handle">
                {contactContent.githubHandle}{' '}
                <span className="arrow-glyph" aria-hidden="true">
                  ↗
                </span>
              </span>
            </a>

            <a
              className="contact-social-card arrow-nudge"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-social-name">LinkedIn</span>
              <span className="contact-social-handle">
                {contactContent.linkedinHandle}{' '}
                <span className="arrow-glyph" aria-hidden="true">
                  ↗
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
