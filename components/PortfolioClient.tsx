'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  certifications,
  education,
  experience,
  heroContent,
  profile,
  projects,
  projectsLead,
  recognition,
  research,
  researchLead,
  skills,
  whatIDo,
} from '../content/profile';
import type { GitHubOverview } from '../lib/github';
import { CaseStudyPanel } from './CaseStudyPanel';
import { CommandPalette } from './CommandPalette';
import { ContactSection } from './ContactSection';
import { CursorGlow } from './CursorGlow';
import { ExperienceLogo } from './ExperienceLogos';
import { GitHubSection } from './GitHubSection';
import { HeroBackdrop } from './HeroBackdrop';
import { Navbar } from './Navbar';
import {
  CosmoraSignature,
  SmartHomeSignature,
  TrueLabelSignature,
} from './ProjectSignatures';
import { SgMonogram } from './SgMonogram';
import { SkillIcon, getBrandAccent } from './SkillIcon';
import { SkyShift } from './SkyShift';

const COMMIT_HASHES = ['a1f9c02', '7e4b21d', '5b8e42f', '3c08d5a'];

export function PortfolioClient({ githubData }: { githubData: GitHubOverview }) {
  const [dark, setDark] = useState(true);
  const [paused, setPaused] = useState(false);
  const [videoAllowed, setVideoAllowed] = useState(true);
  const [copied, setCopied] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<{ name: string; relatedIds: string[] } | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<{ name: string; relatedIds: string[] } | null>(null);
  const reduced = Boolean(useReducedMotion());

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 75%'],
  });
  const smoothTimeline = useSpring(timelineProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const curiosityXRaw = useMotionValue(0);
  const curiosityYRaw = useMotionValue(0);
  const curiosityX = useSpring(curiosityXRaw, { stiffness: 140, damping: 18 });
  const curiosityY = useSpring(curiosityYRaw, { stiffness: 140, damping: 18 });

  const activeSkill = pinnedSkill ?? hoveredSkill;
  const highlightedIds = new Set(activeSkill?.relatedIds ?? []);
  const hasHighlight = highlightedIds.size > 0;

  useEffect(() => {
    try {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'light' || current === 'dark') {
        setDark(current === 'dark');
        return;
      }
      const saved = localStorage.getItem('portfolio-theme');
      const nextDark = saved
        ? saved === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDark(nextDark);
      document.documentElement.setAttribute('data-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Keep default theme.
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsDesktopPointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setDark((prev) => {
      const next = !prev;
      const mode = next ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', mode);
      try {
        localStorage.setItem('portfolio-theme', mode);
      } catch {
        // Ignore storage restrictions.
      }
      return next;
    });
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    curiosityXRaw.set(nx * 10);
    curiosityYRaw.set(ny * 6);
  };

  const handleHeroMouseLeave = () => {
    curiosityXRaw.set(0);
    curiosityYRaw.set(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-root">
        <SkyShift />
        <CursorGlow />
        <a className="skip" href="#about">
          Skip to content
        </a>

        <Navbar
          dark={dark}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          dark={dark}
          onToggleTheme={toggleTheme}
          onCopyEmail={copyEmail}
        />

        <main id="top">
          <section
            className="hero"
            aria-labelledby="hero-heading"
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
          >
            <HeroBackdrop
              dark={dark}
              paused={paused}
              onMediaCapabilityChange={setVideoAllowed}
            />

            <div className="hero-inner">
              <div className="hero-copy">
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="eyebrow eyebrow-pill hero-highlight-pill" aria-label={heroContent.eyebrow}>
                    <span className="hero-pill-dot" aria-hidden="true" />
                    <span className="hero-pill-highlight">{heroContent.roleHighlight}</span>
                    <span className="role-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="hero-pill-secondary">{heroContent.roleSecondary}</span>
                  </span>
                </motion.div>

                <motion.p
                  className="hello"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Built on{' '}
                  <motion.span
                    className="curiosity-drift"
                    style={
                      reduced || !isDesktopPointer
                        ? undefined
                        : { x: curiosityX, y: curiosityY }
                    }
                  >
                    curiosity.
                  </motion.span>
                </motion.p>

                <motion.h1
                  id="hero-heading"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {heroContent.headlineLead}
                  <br />
                  <em>{heroContent.headlineAccent}</em>
                </motion.h1>

                <motion.p
                  className="intro"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="hero-inline-highlight">{heroContent.introLead}</span>{' '}
                  {heroContent.intro}
                </motion.p>

                <motion.div
                  className="actions"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a className="btn-primary arrow-nudge" href="#projects">
                    {heroContent.primaryCta}{' '}
                    <span className="arrow-glyph" aria-hidden="true">
                      ↘
                    </span>
                  </a>
                  <a
                    className="btn-secondary arrow-nudge"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {heroContent.secondaryCta}{' '}
                    <span className="arrow-glyph" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </motion.div>

                <motion.div
                  className="social-row"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.46 }}
                >
                  <a
                    className="social-link arrow-nudge"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span className="arrow-glyph" aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="social-link arrow-nudge"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <span className="arrow-glyph" aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="social-link arrow-nudge"
                    href={profile.credly}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Credly <span className="arrow-glyph" aria-hidden="true">↗</span>
                  </a>
                </motion.div>
              </div>
            </div>

            <div className="hero-bottom">
              <div className="hero-bottom-left">
                <div className="hero-caption">
                  <span>{heroContent.caption}</span>
                </div>
                <div className="hero-terminal" aria-label="Status">
                  <span className="term-prompt">supriya@portfolio</span>{' '}
                  <span className="term-tilde">~</span> available for collaboration
                  <span className="term-cursor" aria-hidden="true" />
                </div>
              </div>

              {videoAllowed && (
                <div className="media-controls">
                  <button
                    type="button"
                    className="video-pill"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Play ambient backdrop' : 'Pause ambient backdrop'}
                  >
                    <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
                    <span>{paused ? 'Paused' : dark ? 'Nightloop' : 'Dayloop'}</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          <div className="content dot-grid-backdrop">
            {/* ABOUT / WHAT I DO */}
            <section id="about" className="section about-section" aria-labelledby="about-heading">
              <div className="section-rule">
                <span className="eyebrow">01 / WHAT I DO</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="about-heading">
                  Three ways I <em>work.</em>
                </h2>
              </div>

              <div className="grid-3">
                {whatIDo.map((pillar, idx) => (
                  <motion.article
                    className="spotlight-card"
                    key={pillar.title}
                    initial={reduced ? false : { opacity: 0.25, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: reduced ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div>
                      <h3 className="card-title" style={{ marginTop: 0 }}>
                        {pillar.title}
                      </h3>
                      <p className="card-desc">{pillar.description}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* RESEARCH */}
            <section id="research" className="section" aria-labelledby="research-heading">
              <div className="section-rule">
                <span className="eyebrow">02 / RESEARCH</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="research-heading">
                  Reproducible <em>experiments.</em>
                </h2>
                <p className="section-lead">{researchLead}</p>
              </div>

              <div className="research-stack">
                {research.map((item, idx) => {
                  const matched = highlightedIds.has(item.id);
                  return (
                    <motion.article
                      className={`spotlight-card readme-card research-card ${matched ? 'is-skill-highlighted' : ''} ${hasHighlight && !matched ? 'is-skill-dimmed' : ''}`}
                      key={item.id}
                      style={
                        isDesktopPointer && !reduced
                          ? ({ '--stack-top': `${94 + idx * 22}px`, zIndex: idx + 1 } as React.CSSProperties)
                          : undefined
                      }
                      initial={reduced ? false : { opacity: 0.28, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.45,
                        delay: reduced ? 0 : idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="readme-header">
                        <span className="readme-path">
                          <span className="syntax-kw">research</span>/0{idx + 1}/README.md
                        </span>
                        <div className="readme-badges">
                          <span className="tag-badge">{item.domain}</span>
                          <span className="status-badge">{item.status}</span>
                          {matched && activeSkill && (
                            <span className="skill-match-tag">{activeSkill.name}</span>
                          )}
                        </div>
                      </div>

                      <div className="research-card-body">
                        <div className="research-title-pin">
                          <h3 className="card-title">{item.title}</h3>
                          <p className="card-desc">{item.description}</p>
                        </div>

                        <div>
                          <div className="mini-chips">
                            {item.stack.map((tech, tIdx) => (
                              <span key={tech} className={tIdx % 2 === 0 ? 'chip-syntax-a' : 'chip-syntax-b'}>
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="readme-actions">
                            {item.url && (
                              <a
                                className="readme-btn arrow-nudge"
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                              >
                                repo <span className="arrow-glyph" aria-hidden="true">↗</span>
                              </a>
                            )}
                          </div>

                          <CaseStudyPanel
                            id={item.id}
                            title={item.title}
                            caseStudy={item.caseStudy}
                          />
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="section" aria-labelledby="projects-heading">
              <div className="section-rule">
                <span className="eyebrow">03 / PROJECTS</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="projects-heading">
                  End-to-end <em>systems.</em>
                </h2>
                <p className="section-lead">{projectsLead}</p>
              </div>

              <div className="projects-bento">
                {projects.map((project, idx) => {
                  const matched = highlightedIds.has(project.id);
                  const isFeatured = idx === 0;
                  return (
                    <motion.article
                      className={`spotlight-card readme-card ${isFeatured ? 'bento-featured' : 'bento-sub'} ${matched ? 'is-skill-highlighted' : ''} ${hasHighlight && !matched ? 'is-skill-dimmed' : ''}`}
                      key={project.id}
                      initial={reduced ? false : { opacity: 0.25, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.44,
                        delay: reduced ? 0 : idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div>
                        <div className="readme-header">
                          <span className="readme-path">
                            <span className="syntax-kw">projects</span>/{project.id}/README.md
                          </span>
                          <div className="readme-badges">
                            <span className="tag-badge">{project.tag}</span>
                            {project.liveBadge && (
                              <span className="live-badge">
                                <span className="live-dot" />
                                Live
                              </span>
                            )}
                            {matched && activeSkill && (
                              <span className="skill-match-tag">{activeSkill.name}</span>
                            )}
                          </div>
                        </div>

                        <div className={isFeatured ? 'bento-featured-split' : undefined}>
                          <div>
                            <h3 className="card-title">{project.title}</h3>
                            <p className="card-desc">{project.description}</p>
                          </div>

                          {project.id === 'true-label' && <TrueLabelSignature />}
                        </div>

                        {project.id === 'sharp-hems' && <SmartHomeSignature />}
                        {project.id === 'cosmora' && <CosmoraSignature />}
                      </div>

                      <div>
                        <div className="mini-chips">
                          {project.stack.map((tech, tIdx) => (
                            <span key={tech} className={tIdx % 2 === 0 ? 'chip-syntax-a' : 'chip-syntax-b'}>
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="readme-actions">
                          {project.live && (
                            <a
                              className="readme-btn is-live arrow-nudge"
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                            >
                              live <span className="arrow-glyph" aria-hidden="true">↗</span>
                            </a>
                          )}
                          {project.url && (
                            <a
                              className="readme-btn arrow-nudge"
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              repo <span className="arrow-glyph" aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>

                        <CaseStudyPanel
                          id={project.id}
                          title={project.title}
                          caseStudy={project.caseStudy}
                        />
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </section>

            {/* GITHUB */}
            <GitHubSection data={githubData} />

            {/* EXPERIENCE */}
            <section id="experience" className="section" aria-labelledby="experience-heading">
              <div className="section-rule">
                <span className="eyebrow">05 / EXPERIENCE</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="experience-heading">
                  Where I’ve <em>worked.</em>
                </h2>
              </div>

              <div className="git-timeline-list" ref={timelineRef}>
                <div className="git-timeline-track" aria-hidden="true">
                  <motion.div
                    className="git-timeline-spine-fill"
                    style={{ scaleY: reduced ? 1 : smoothTimeline }}
                  />
                </div>
                {experience.map((item, idx) => (
                  <motion.article
                    className="timeline-item git-timeline-item"
                    key={`${item.organization}-${item.role}`}
                    initial={reduced ? false : { opacity: 0.25, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: reduced ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="git-node" aria-hidden="true" />
                    <div className="timeline-head">
                      <div className="git-meta-left">
                        <span className="git-commit-hash" aria-hidden="true">
                          {COMMIT_HASHES[idx] ?? '9f2a10c'}
                        </span>
                        <span className="timeline-period">{item.period}</span>
                      </div>
                      {item.current && !item.roles && (
                        <span className="exp-present-badge">Present</span>
                      )}
                      {!item.current && item.location && (
                        <span className="timeline-kind">{item.location}</span>
                      )}
                    </div>

                    <div className="exp-header-row">
                      <ExperienceLogo logo={item.logo} />
                      <div className="exp-header-text">
                        {item.roles ? (
                          <>
                            <h3>{item.organization}</h3>
                            <p className="timeline-org">{item.period}</p>
                          </>
                        ) : (
                          <>
                            <h3>{item.role}</h3>
                            <p className="timeline-org">
                              {item.organization}
                              {item.employmentType ? ` · ${item.employmentType}` : ''}
                            </p>
                            {item.location && item.current && (
                              <p className="exp-location-line">{item.location}</p>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {item.roles && (
                      <div className="exp-subroles">
                        {item.roles.map((sub) => (
                          <div className="exp-subrole-item" key={`${sub.role}-${sub.period}`}>
                            <span
                              className={`exp-subrole-dot ${sub.current ? 'is-current' : ''}`}
                              aria-hidden="true"
                            />
                            <div className="exp-subrole-body">
                              <div className="exp-subrole-top">
                                <h4 className="exp-subrole-title">{sub.role}</h4>
                                {sub.current && (
                                  <span className="exp-present-badge">Present</span>
                                )}
                              </div>
                              <p className="exp-subrole-period">{sub.period}</p>
                              {sub.bullets && sub.bullets.length > 0 && (
                                <ul className="timeline-bullets exp-subrole-bullets">
                                  {sub.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="timeline-bullets">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {item.skillsSummary && (
                      <p className="exp-skills-line">
                        <span className="exp-skills-diamond" aria-hidden="true">
                          ◆
                        </span>
                        <span>{item.skillsSummary}</span>
                      </p>
                    )}
                  </motion.article>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section id="education" className="section" aria-labelledby="education-heading">
              <div className="section-rule">
                <span className="eyebrow">06 / EDUCATION</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="education-heading">
                  Academic <em>background.</em>
                </h2>
              </div>

              <div className="grid-2">
                {education.map((edu, idx) => (
                  <motion.article
                    className="spotlight-card"
                    key={`${edu.degree}-${edu.period}`}
                    initial={reduced ? false : { opacity: 0.25, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.4,
                      delay: reduced ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div>
                      <span className="timeline-period">{edu.period}</span>
                      <h3 className="card-title" style={{ marginTop: 10 }}>
                        {edu.degree}
                      </h3>
                      <p className="card-desc">{edu.institution}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* SKILLS */}
            <section id="skills" className="section" aria-labelledby="skills-heading">
              <div className="section-rule">
                <span className="eyebrow">07 / SKILLS</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="skills-header-row">
                <div className="section-head" style={{ marginBottom: 0 }}>
                  <h2 id="skills-heading">
                    Skills &amp; <em>Tools</em>
                  </h2>
                </div>
                <p className="skills-tagline">
                  {activeSkill
                    ? activeSkill.relatedIds.length > 0
                      ? `Highlighting work built with ${activeSkill.name}.`
                      : `${activeSkill.name} — used across engineering workflows.`
                    : 'Hover or tap a tool to highlight matching research and projects.'}
                </p>
              </div>

              <div className="skills-editorial">
                {skills.map((group, rowIdx) => (
                  <motion.div
                    className={`skill-row ${activeSkill && group.items.some((i) => i.name === activeSkill.name) ? 'is-row-active' : ''}`}
                    key={group.category}
                    initial={reduced ? false : { opacity: 0.2, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.38,
                      delay: reduced ? 0 : rowIdx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="skill-cat-cell">
                      <span className="constellation-node" aria-hidden="true" />
                      <h3 className="skill-group-title">{group.category}</h3>
                      <span className="constellation-wire" aria-hidden="true" />
                    </div>
                    <div className="skill-list">
                      {group.items.map((skill) => {
                        const isSelected = activeSkill?.name === skill.name;
                        const brandColor = getBrandAccent(skill.icon);
                        const related = skill.relatedIds ?? [];
                        return (
                          <button
                            type="button"
                            key={skill.name}
                            className={`skill-item ${isSelected ? 'is-active' : ''}`}
                            style={
                              brandColor
                                ? ({ '--brand-color': brandColor } as React.CSSProperties)
                                : undefined
                            }
                            aria-pressed={pinnedSkill?.name === skill.name}
                            onMouseEnter={() =>
                              setHoveredSkill({ name: skill.name, relatedIds: related })
                            }
                            onMouseLeave={() => setHoveredSkill(null)}
                            onFocus={() =>
                              setHoveredSkill({ name: skill.name, relatedIds: related })
                            }
                            onBlur={() => setHoveredSkill(null)}
                            onClick={() =>
                              setPinnedSkill((prev) =>
                                prev?.name === skill.name
                                  ? null
                                  : { name: skill.name, relatedIds: related }
                              )
                            }
                          >
                            <motion.span
                              className="skill-icon-wrap"
                              initial={reduced ? false : { opacity: 0.25, y: 4 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 'some' }}
                              transition={{
                                duration: 0.3,
                                delay: reduced ? 0 : rowIdx * 0.045 + 0.07,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            >
                              <SkillIcon icon={skill.icon} />
                            </motion.span>
                            <span className="skill-name">{skill.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* RECOGNITION & CERTIFICATIONS */}
            <section id="certifications" className="section" aria-labelledby="certifications-heading">
              <div className="section-rule">
                <span className="eyebrow">08 / RECOGNITION &amp; CERTIFICATIONS</span>
                <span className="section-rule-line" aria-hidden="true" />
              </div>
              <div className="section-head">
                <h2 id="certifications-heading">
                  Awards and <em>credentials.</em>
                </h2>
              </div>

              <div className="recognition-ribbons">
                {recognition.map((item, idx) => (
                  <motion.div
                    className="ribbon-card"
                    key={item.event}
                    initial={reduced ? false : { opacity: 0.28, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.36,
                      delay: reduced ? 0 : idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="ribbon-accent-bar" aria-hidden="true" />
                    <span className="ribbon-title">{item.event}</span>
                    <span className={`award-tier ${item.tier === 'winner' ? 'Winner' : 'Finalist'}`}>
                      {item.tier}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="cert-row-grid">
                {certifications.map((cert, idx) =>
                  cert.href ? (
                    <motion.a
                      key={cert.name}
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-tile arrow-nudge"
                      initial={reduced ? false : { opacity: 0.3, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.32, delay: reduced ? 0 : idx * 0.04 }}
                    >
                      <span>{cert.name}</span>
                      <span className="arrow-glyph" aria-hidden="true">↗</span>
                    </motion.a>
                  ) : (
                    <motion.div
                      key={cert.name}
                      className="cert-tile"
                      initial={reduced ? false : { opacity: 0.3, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.32, delay: reduced ? 0 : idx * 0.04 }}
                    >
                      <span>{cert.name}</span>
                    </motion.div>
                  )
                )}
              </div>
            </section>

            {/* CONTACT */}
            <ContactSection
              isDesktopPointer={isDesktopPointer}
              copied={copied}
              onCopyEmail={copyEmail}
            />

            <footer>
              <span>© 2026 {profile.name} · {profile.location}</span>
              <div className="footer-right">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href="#top">Back to top ↑</a>
                <a className="footer-monogram" href="#top" aria-label="Supriya Gali — Back to top">
                  <SgMonogram size={44} />
                </a>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
