'use client';

import { withBasePath, type ExperienceLogoKey } from '../content/profile';

export function ExperienceLogo({ logo }: { logo: ExperienceLogoKey }) {
  switch (logo) {
    case 'ecosave':
      return (
        <div className="exp-logo-badge exp-logo-light" aria-hidden="true">
          <img
            src={withBasePath('/logos/ecosave.png')}
            alt=""
            className="exp-logo-img exp-logo-img-cover"
          />
        </div>
      );

    case 'gdg':
      return (
        <div className="exp-logo-badge exp-logo-light" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
            <path
              d="M20.5 15.5 11.5 23.5"
              stroke="#EA4335"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M11.5 24.5 20.5 32.5"
              stroke="#4285F4"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M27.5 15.5 36.5 23.5"
              stroke="#34A853"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M36.5 24.5 27.5 32.5"
              stroke="#FBBC04"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'seds':
      return (
        <div className="exp-logo-badge exp-logo-light" aria-hidden="true">
          <img
            src={withBasePath('/logos/seds.png')}
            alt=""
            className="exp-logo-img exp-logo-img-cover"
          />
        </div>
      );

    case 'ibm':
      return (
        <div className="exp-logo-badge exp-logo-light" aria-hidden="true">
          <img
            src={withBasePath('/logos/ibm.svg')}
            alt=""
            className="exp-logo-img exp-logo-img-contain"
          />
        </div>
      );
  }
}
