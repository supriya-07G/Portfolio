'use client';

import {
  BookOpenText,
  Bot,
  Box,
  Brain,
  CodeXml,
  Database,
  Layers,
  LayoutGrid,
  Network,
  RefreshCw,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { BRAND_HEX, renderBrandSvg } from './BrandIcons';

export type SkillIconKey =
  | 'python'
  | 'typescript'
  | 'javascript'
  | 'java'
  | 'sql'
  | 'cpp'
  | 'matlab'
  | 'react'
  | 'nextjs'
  | 'nodejs'
  | 'fastapi'
  | 'supabase'
  | 'ml'
  | 'dl'
  | 'fl'
  | 'rl'
  | 'pytorch'
  | 'scikitlearn'
  | 'opencv'
  | 'llms'
  | 'rag'
  | 'agents'
  | 'automation'
  | 'playwright'
  | 'aws'
  | 'googlecloud'
  | 'docker'
  | 'nginx'
  | 'git'
  | 'github'
  | 'postgresql'
  | 'mongodb'
  | 'dsa'
  | 'oop'
  | 'dbms'
  | 'hld';

export function getBrandAccent(icon: SkillIconKey): string | undefined {
  return BRAND_HEX[icon];
}

export function SkillIcon({ icon }: { icon: SkillIconKey }) {
  const brand = renderBrandSvg(icon, { className: 'skill-svg' });
  if (brand) return brand;

  const props = {
    size: 18,
    strokeWidth: 1.75,
    className: 'skill-svg',
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'sql':
    case 'dbms':
      return <Database {...props} />;
    case 'ml':
      return <Brain {...props} />;
    case 'dl':
      return <Layers {...props} />;
    case 'fl':
      return <Network {...props} />;
    case 'rl':
      return <RefreshCw {...props} />;
    case 'llms':
      return <Sparkles {...props} />;
    case 'rag':
      return <BookOpenText {...props} />;
    case 'agents':
      return <Bot {...props} />;
    case 'automation':
      return <Workflow {...props} />;
    case 'dsa':
      return <CodeXml {...props} />;
    case 'oop':
      return <Box {...props} />;
    case 'hld':
      return <LayoutGrid {...props} />;
    default:
      return <Database {...props} />;
  }
}
