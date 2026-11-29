'use client';

import { useState } from 'react';
import type { CaseStudyContent } from '../content/profile';

interface CaseStudyPanelProps {
  id: string;
  title: string;
  caseStudy: CaseStudyContent;
}

export function CaseStudyPanel({ id, title, caseStudy }: CaseStudyPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="case-study-wrap">
      <button
        type="button"
        className="case-study-toggle"
        aria-expanded={open}
        aria-controls={`case-study-${id}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{open ? 'Hide case study' : 'Case study'}</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div
          id={`case-study-${id}`}
          className="case-study-panel"
          role="region"
          aria-label={`Case study for ${title}`}
        >
          {caseStudy.whyBuilt && (
            <div className="case-study-block">
              <h4>Why I built it</h4>
              <p>{caseStudy.whyBuilt}</p>
            </div>
          )}

          <div className="case-study-block">
            <h4>The problem</h4>
            <p>{caseStudy.problem}</p>
          </div>

          <div className="case-study-block">
            <h4>My approach</h4>
            <p>{caseStudy.approachSummary}</p>
            {caseStudy.architectureFlow && (
              <div className="arch-flow" aria-label="System flow">
                {caseStudy.architectureFlow}
              </div>
            )}
          </div>

          {caseStudy.technicalChallenge && (
            <div className="case-study-block">
              <h4>A technical challenge</h4>
              <p>{caseStudy.technicalChallenge}</p>
            </div>
          )}

          {caseStudy.outcome && (
            <div className="case-study-block">
              <h4>Outcome</h4>
              <p>{caseStudy.outcome}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
