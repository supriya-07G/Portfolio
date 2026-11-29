'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile, projects, research } from '../content/profile';

interface CommandItem {
  id: string;
  label: string;
  group: 'Sections' | 'Research' | 'Projects' | 'Actions';
  meta?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  dark,
  onToggleTheme,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = Boolean(useReducedMotion());

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const sectionItems: CommandItem[] = [
      { id: 'sec-about', label: 'About — What I Do', group: 'Sections', meta: '#about', action: () => jumpTo('about') },
      { id: 'sec-research', label: 'Research', group: 'Sections', meta: '#research', action: () => jumpTo('research') },
      { id: 'sec-projects', label: 'Projects', group: 'Sections', meta: '#projects', action: () => jumpTo('projects') },
      { id: 'sec-github', label: 'GitHub & Night Sky', group: 'Sections', meta: '#github', action: () => jumpTo('github') },
      { id: 'sec-experience', label: 'Experience', group: 'Sections', meta: '#experience', action: () => jumpTo('experience') },
      { id: 'sec-education', label: 'Education', group: 'Sections', meta: '#education', action: () => jumpTo('education') },
      { id: 'sec-skills', label: 'Skills & Tools', group: 'Sections', meta: '#skills', action: () => jumpTo('skills') },
      { id: 'sec-certs', label: 'Recognition & Certifications', group: 'Sections', meta: '#certifications', action: () => jumpTo('certifications') },
      { id: 'sec-contact', label: 'Contact', group: 'Sections', meta: '#contact', action: () => jumpTo('contact') },
    ];

    const researchItems: CommandItem[] = research.map((r) => ({
      id: `res-${r.id}`,
      label: r.title,
      group: 'Research',
      meta: r.domain,
      action: () => (r.url ? openExternal(r.url) : jumpTo('research')),
    }));

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      group: 'Projects',
      meta: p.tag,
      action: () => (p.live ? openExternal(p.live) : p.url ? openExternal(p.url) : jumpTo('projects')),
    }));

    const actionItems: CommandItem[] = [
      { id: 'act-github', label: 'Open GitHub Profile', group: 'Actions', meta: 'github.com/supriya-07G', action: () => openExternal(profile.github) },
      { id: 'act-linkedin', label: 'Open LinkedIn Profile', group: 'Actions', meta: 'External', action: () => openExternal(profile.linkedin) },
      { id: 'act-credly', label: 'Open Credly Profile', group: 'Actions', meta: 'External', action: () => openExternal(profile.credly) },
      { id: 'act-resume', label: 'Open Résumé PDF', group: 'Actions', meta: '/resume.pdf', action: () => openExternal(profile.resumeUrl) },
      {
        id: 'act-copy',
        label: 'Copy Email Address',
        group: 'Actions',
        meta: profile.email,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-theme',
        label: dark ? 'Switch to Day Theme' : 'Switch to Night Theme',
        group: 'Actions',
        meta: 'Theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...sectionItems, ...researchItems, ...projectItems, ...actionItems];
  }, [dark, onClose, onCopyEmail, onToggleTheme, reduced]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            className="cmdk-dialog"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmdk-input-wrap">
              <span className="cmdk-prompt" aria-hidden="true">
                &gt;_
              </span>
              <input
                ref={inputRef}
                type="text"
                className="cmdk-input"
                placeholder="Jump to section, project, or link..."
                aria-label="Search sections, projects, and links"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="button" className="cmdk-esc" onClick={onClose} aria-label="Close palette">
                ESC
              </button>
            </div>

            <div className="cmdk-list" role="listbox" aria-label="Command results">
              {filtered.length === 0 ? (
                <div className="cmdk-empty">No matching sections or links.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    type="button"
                    key={item.id}
                    role="option"
                    aria-selected={idx === selectedIndex}
                    className={`cmdk-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.action}
                  >
                    <span className="cmdk-item-left">
                      <span className="cmdk-group">{item.group}</span>
                      <span className="cmdk-label">{item.label}</span>
                    </span>
                    {item.meta && <span className="cmdk-meta">{item.meta}</span>}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
