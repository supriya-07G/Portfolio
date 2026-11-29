'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { GitHubContributionDay, GitHubOverview } from '../lib/github';

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function groupIntoWeeks(days: GitHubContributionDay[]): GitHubContributionDay[][] {
  const weeks: GitHubContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function starVisual(level: 0 | 1 | 2 | 3 | 4) {
  switch (level) {
    case 4:
      return { r: 2.8, fill: '#ffd27d', opacity: 1, glow: true };
    case 3:
      return { r: 2.3, fill: '#f3edff', opacity: 0.95, glow: true };
    case 2:
      return { r: 1.85, fill: '#cbb7ff', opacity: 0.85, glow: false };
    case 1:
      return { r: 1.4, fill: '#9f8ee0', opacity: 0.65, glow: false };
    default:
      return { r: 0.75, fill: '#6c6f93', opacity: 0.2, glow: false };
  }
}

export function GitHubSection({ data }: { data: GitHubOverview }) {
  const [accessibleView, setAccessibleView] = useState(false);
  const [selectedDay, setSelectedDay] = useState<GitHubContributionDay | null>(null);
  const reduced = Boolean(useReducedMotion());

  const weeks = groupIntoWeeks(data.contributions);
  const hasCalendar = weeks.length > 0;

  return (
    <section id="github" className="section" aria-labelledby="github-heading">
      <div className="section-rule">
        <span className="eyebrow">04 / GITHUB</span>
        <span className="section-rule-line" aria-hidden="true" />
      </div>
      <div className="section-head">
        <h2 id="github-heading">
          Open source and <em>GitHub.</em>
        </h2>
        <p className="section-lead">
          Most of my research and project code is public. This is the day-to-day record.
        </p>
      </div>

      {!data.ok && data.fallbackReason && (
        <div className="gh-fallback-banner" role="status">
          {data.fallbackReason}
        </div>
      )}

      <div className="gh-panel">
        <div className="gh-panel-head">
          <div className="gh-live-stats">
            <div className="gh-stat-pill">
              <span className="gh-stat-label">Public repositories</span>
              <strong className="gh-stat-value">
                {data.publicRepoCount !== null ? data.publicRepoCount : '—'}
              </strong>
            </div>

            {data.totalContributions !== null && (
              <div className="gh-stat-pill">
                <span className="gh-stat-label">Yearly contributions</span>
                <strong className="gh-stat-value">{data.totalContributions}</strong>
              </div>
            )}

            {data.activeDaysCount !== null && (
              <div className="gh-stat-pill">
                <span className="gh-stat-label">Active days</span>
                <strong className="gh-stat-value">{data.activeDaysCount}</strong>
              </div>
            )}
          </div>

          {hasCalendar && (
            <button
              type="button"
              className="gh-view-toggle"
              aria-pressed={accessibleView}
              onClick={() => setAccessibleView((prev) => !prev)}
            >
              {accessibleView ? 'Night sky view' : 'Accessible grid'}
            </button>
          )}
        </div>

        {hasCalendar ? (
          accessibleView ? (
            <div className="gh-accessible-wrap">
              <p className="gh-summary-text">
                Contribution calendar for {data.username}:{' '}
                {data.totalContributions !== null
                  ? `${data.totalContributions} contributions across ${data.activeDaysCount} active days in the past year.`
                  : `${data.activeDaysCount} active days in the past year.`}
              </p>
              <div className="gh-scroll-container" tabIndex={0} aria-label="Scrollable GitHub contribution grid">
                <div className="gh-plain-grid" role="grid" aria-label="GitHub contributions">
                  {weeks.map((week, wIdx) => (
                    <div className="gh-plain-week" role="row" key={`w-${wIdx}`}>
                      {week.map((day) => (
                        <button
                          type="button"
                          key={day.date}
                          role="gridcell"
                          className={`gh-plain-cell level-${day.level}`}
                          aria-label={`${day.date}: activity level ${day.level}${
                            typeof day.count === 'number' ? `, ${day.count} contributions` : ''
                          }`}
                          onClick={() => setSelectedDay(day)}
                          onFocus={() => setSelectedDay(day)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="gh-sky-wrap">
              <p className="sr-only">
                Night sky visualization of GitHub activity for {data.username}.{' '}
                {data.totalContributions !== null
                  ? `${data.totalContributions} contributions across ${data.activeDaysCount} active days.`
                  : `${data.activeDaysCount} active days recorded.`}
              </p>
              <div className="gh-scroll-container" tabIndex={0} aria-label="Scrollable GitHub night-sky contribution graph">
                <motion.svg
                  className="gh-sky-svg"
                  viewBox={`0 0 ${weeks.length * 14 + 16} 114`}
                  role="img"
                  aria-label={`GitHub contribution night sky for ${data.username}`}
                  initial={reduced ? false : { opacity: 0.25 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55 }}
                >
                  <defs>
                    <radialGradient id="sky-nebula" cx="50%" cy="40%" r="70%">
                      <stop offset="0%" stopColor="#26224a" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#090b16" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect
                    x="0"
                    y="0"
                    width={weeks.length * 14 + 16}
                    height="114"
                    rx="12"
                    fill="url(#sky-nebula)"
                  />

                  {weeks.map((week, wIdx) =>
                    week.map((day, dIdx) => {
                      const vis = starVisual(day.level);
                      const cx = 12 + wIdx * 14;
                      const cy = 14 + dIdx * 14;
                      const active = day.level > 0;
                      const delay = reduced ? 0 : ((wIdx * 7 + dIdx) % 19) * 0.025;

                      return (
                        <g key={day.date}>
                          {vis.glow && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={vis.r * 2.4}
                              fill={vis.fill}
                              opacity={day.level === 4 ? 0.22 : 0.14}
                            />
                          )}
                          <motion.circle
                            cx={cx}
                            cy={cy}
                            r={vis.r}
                            fill={vis.fill}
                            initial={
                              reduced || !active
                                ? { opacity: vis.opacity }
                                : { opacity: 0.15, scale: 0.65 }
                            }
                            whileInView={{
                              opacity: vis.opacity,
                              scale: 1,
                            }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{
                              duration: 0.45,
                              delay,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ cursor: 'pointer' }}
                            onMouseEnter={() => setSelectedDay(day)}
                            onClick={() => setSelectedDay(day)}
                          />
                          {day.level === 4 && (
                            <path
                              d={`M ${cx} ${cy - 4.6} L ${cx} ${cy + 4.6} M ${cx - 4.6} ${cy} L ${cx + 4.6} ${cy}`}
                              stroke="#fff6d6"
                              strokeWidth="0.7"
                              strokeLinecap="round"
                              opacity="0.85"
                              pointerEvents="none"
                            />
                          )}
                        </g>
                      );
                    })
                  )}
                </motion.svg>
              </div>
              <div className="gh-sky-footer">
                <span className="gh-sky-caption">
                  {selectedDay
                    ? `${formatShortDate(selectedDay.date)} · ${
                        typeof selectedDay.count === 'number'
                          ? `${selectedDay.count} contributions`
                          : selectedDay.level === 0
                            ? 'Quiet day'
                            : `Activity intensity ${selectedDay.level}/4`
                      }`
                    : 'Each star represents a day — brighter stars mark busier days.'}
                </span>
                <div className="gh-legend" aria-hidden="true">
                  <span>Quiet</span>
                  <span className="legend-dot level-0" />
                  <span className="legend-dot level-1" />
                  <span className="legend-dot level-2" />
                  <span className="legend-dot level-3" />
                  <span className="legend-dot level-4" />
                  <span>Bright</span>
                </div>
              </div>
            </div>
          )
        ) : (
          <p className="card-desc">
            Contribution graph unavailable right now. View live activity on GitHub below.
          </p>
        )}

        {data.languages.length > 0 && (
          <div className="gh-languages">
            <div className="gh-subhead">Most-used languages</div>
            <div className="gh-lang-bar" role="img" aria-label="Proportional breakdown of repository languages">
              {data.languages.map((lang) => (
                <span
                  key={lang.name}
                  style={{
                    width: `${Math.max(lang.percentage, 3)}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>
            <div className="gh-lang-legend">
              {data.languages.map((lang) => (
                <span key={lang.name} className="gh-lang-item">
                  <span className="gh-lang-swatch" style={{ backgroundColor: lang.color }} />
                  <span>{lang.name}</span>
                  <small>{lang.percentage}%</small>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Featured repositories (5) */}
      <div className="gh-featured-col" style={{ marginTop: 18 }}>
        <div className="gh-subhead">Featured repositories</div>
        <div className="gh-repo-grid">
          {data.featuredRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="gh-repo-card"
            >
              <div className="gh-repo-top">
                <span className="gh-repo-name">{repo.name}</span>
                {repo.primaryLanguage && (
                  <span className="gh-repo-lang">{repo.primaryLanguage}</span>
                )}
              </div>
              <p className="gh-repo-desc">{repo.description}</p>
            </a>
          ))}
        </div>

        <div className="gh-featured-footer">
          <p className="gh-private-note" style={{ margin: 0 }}>
            Some of my work, including at EcoSave, lives in private repositories, so it isn’t all visible here.
          </p>

          <a
            className="btn-secondary"
            href={data.profileUrl}
            target="_blank"
            rel="noreferrer"
          >
            View all on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
