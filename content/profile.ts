import type { SkillIconKey } from '../components/SkillIcon';

export interface Profile {
  name: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  credly: string;
  resumeUrl: string;
}

export interface RolePillar {
  title: string;
  description: string;
}

export interface CaseStudyContent {
  whyBuilt?: string;
  problem: string;
  approachSummary: string;
  architectureFlow?: string;
  technicalChallenge?: string;
  outcome?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  domain: string;
  status: string;
  description: string;
  stack: string[];
  url?: string;
  caseStudy: CaseStudyContent;
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  liveBadge?: boolean;
  description: string;
  stack: string[];
  url?: string;
  live?: string;
  caseStudy: CaseStudyContent;
}

export type ExperienceLogoKey = 'ecosave' | 'gdg' | 'seds' | 'ibm';

export interface ExperienceSubRole {
  role: string;
  period: string;
  current?: boolean;
  bullets?: string[];
}

export interface ExperienceItem {
  logo: ExperienceLogoKey;
  period: string;
  role: string;
  organization: string;
  employmentType?: string;
  location?: string;
  current?: boolean;
  skillsSummary?: string;
  bullets?: string[];
  roles?: ExperienceSubRole[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
  relatedIds?: string[];
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface RecognitionItem {
  event: string;
  tier: string;
}

export interface CertificationItem {
  name: string;
  href?: string;
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith('/') || !basePath) return assetPath;
  return `${basePath}${assetPath}`;
}

export const profile: Profile = {
  name: 'Supriya Gali',
  email: 'g.supriya5492@gmail.com',
  location: 'Guntur, India',
  github: 'https://github.com/supriya-07G',
  linkedin: 'https://www.linkedin.com/in/supriya-g-977388367',
  credly: 'https://www.credly.com/users/supriya-gali',
  resumeUrl: withBasePath('/resume.pdf'),
};

export const heroContent = {
  eyebrow: 'Developer & Researcher · AI Engineer',
  roleHighlight: 'Developer & Researcher',
  roleSecondary: 'AI Engineer',
  greeting: 'Built on curiosity.',
  headlineLead: 'Supriya',
  headlineAccent: 'Gali.',
  introLead: 'Developer & Researcher',
  intro:
    'building intelligent systems, from machine learning models to automated workflows, taking them from concept to production.',
  primaryCta: 'See my work',
  secondaryCta: 'Résumé',
  caption: 'Guntur, India',
};

export const whatIDo: RolePillar[] = [
  {
    title: 'AI Engineer',
    description:
      'I build agents and retrieval systems that hold context and finish multi-step work, and I deploy them to the cloud.',
  },
  {
    title: 'Developer',
    description:
      'I build full-stack applications, APIs and automation, with security treated as part of the build.',
  },
  {
    title: 'Researcher',
    description:
      'I run reproducible experiments in federated learning, computer vision and networks, with a paper in progress.',
  },
];

export const researchLead =
  'Federated learning, computer vision and satellite networks, worked through reproducible experiments.';

export const research: ResearchItem[] = [
  {
    id: 'medical-iot-fl',
    title: 'Federated attack detection for medical IoT',
    domain: 'Federated learning',
    status: 'Paper in progress',
    description:
      "Hospitals can't freely share medical device traffic, so I'm training unsupervised federated autoencoders on the CICIoMT-2024 WiFi-MQTT data to detect attacks without pooling the data. The work includes FedProx ablations on a GPU cluster and repeated runs across random seeds and data-heterogeneity settings.",
    stack: ['Federated Learning', 'FedProx', 'Autoencoders', 'CICIoMT-2024'],
    caseStudy: {
      problem:
        "Hospitals can't freely share medical device traffic, making centralized attack-detection model training impractical across clinical environments.",
      approachSummary:
        'Training unsupervised federated autoencoders on CICIoMT-2024 WiFi-MQTT data with FedProx ablations on a GPU cluster across random seeds and data-heterogeneity settings.',
      architectureFlow:
        'Hospital IoT Clients (Local Autoencoder) → Federated Aggregation (FedProx) → Global Anomaly Detector',
      outcome: 'Research paper in progress.',
    },
  },
  {
    id: 'faked-deepfake',
    title: 'F.A.K.E.D.: deepfake detection and localisation',
    domain: 'Deep learning · Computer vision',
    status: 'Research implementation',
    description:
      'Detecting manipulated faces and locating where the manipulation happened, on FaceForensics++. Compares several pairings of ResNet18, EfficientNet-B0 and MobileNetV3-Large encoders with U-Net and Attention U-Net decoders. PyTorch, OpenCV.',
    stack: ['PyTorch', 'OpenCV', 'ResNet18', 'EfficientNet-B0', 'MobileNetV3-Large', 'U-Net', 'Attention U-Net'],
    url: 'https://github.com/supriya-07G/F.A.K.E.D',
    caseStudy: {
      problem:
        'Detecting manipulated faces and locating where the manipulation happened across FaceForensics++ video frames.',
      approachSummary:
        'Comparing multiple pairings of ResNet18, EfficientNet-B0, and MobileNetV3-Large encoders with U-Net and Attention U-Net decoders in PyTorch and OpenCV.',
      architectureFlow:
        'FaceForensics++ Frames (OpenCV) → Encoder (ResNet18 / EfficientNet-B0 / MobileNetV3-Large) → Decoder (U-Net / Attention U-Net) → Detection + Localisation Mask',
    },
  },
  {
    id: 'leo-satellite',
    title: 'LEO satellite network optimisation',
    domain: 'Machine learning',
    status: 'Completed study',
    description:
      'Python models for resource allocation, signal routing and latency across changing low-Earth-orbit topologies, benchmarked against standard heuristics.',
    stack: ['Python', 'Machine Learning', 'Signal Routing', 'LEO Topologies'],
    url: 'https://github.com/supriya-07G/leo_optimization',
    caseStudy: {
      problem:
        'Managing resource allocation, signal routing, and latency across constantly changing low-Earth-orbit satellite topologies.',
      approachSummary:
        'Building Python ML models for allocation and routing decisions and benchmarking them against standard heuristic baselines.',
      architectureFlow:
        'Dynamic LEO Topology State → Python ML Allocation & Routing Model → Latency & Heuristic Benchmark',
    },
  },
];

export const projectsLead =
  "Systems and applications I've built end to end, from edge devices to cloud deployments.";

export const projects: ProjectItem[] = [
  {
    id: 'true-label',
    title: 'True Label',
    tag: 'React · Google Cloud',
    liveBadge: true,
    description:
      'A web app that checks food and medicine product ingredients against a personal health profile with allergies, conditions, and medications, built with React, Express, Firebase, and Gemini on Google Cloud Run.',
    stack: ['React', 'TypeScript', 'Express', 'Firebase', 'Cloud Run'],
    url: 'https://github.com/supriya-07G/true_label',
    live: 'https://true-label-405406594406.asia-southeast1.run.app/',
    caseStudy: {
      problem:
        'Generic product labels do not account for an individual user’s allergies, chronic conditions, or current medications.',
      approachSummary:
        'Built a React + TypeScript frontend, Express server, Firebase authentication/rules, and Gemini integration deployed on Google Cloud Run.',
      architectureFlow:
        'Product Label → User Health Profile (Firebase) → Express + Gemini Analysis → Personalized Safety Breakdown',
      outcome:
        'Live deployment running on Google Cloud Run with public source repository.',
    },
  },
  {
    id: 'sharp-hems',
    title: 'Smart-home energy management',
    tag: 'Reinforcement learning',
    description:
      'A demand-response prototype with a 15-minute household/tariff simulator, Branching Dueling Q-learning (BDQ/DQN) agent, Raspberry Pi MQTT/GPIO control, and a Next.js monitoring dashboard.',
    stack: ['Python', 'BDQ / DQN', 'MQTT', 'Raspberry Pi', 'Next.js'],
    url: 'https://github.com/supriya-07G/SHARP-HEMS',
    caseStudy: {
      problem:
        'Deciding which household electrical loads to shed safely under local tariff, occupancy, and weather conditions.',
      approachSummary:
        'Built a 15-minute simulator and validation pipeline calibrated with REFIT, Indian time-use, grid, and NASA POWER data, connected to Raspberry Pi over MQTT and a Next.js dashboard.',
      architectureFlow:
        'Configs & Tariff Simulator → BDQ Agent → Safety Shield → MQTT / Raspberry Pi + Next.js Dashboard',
      outcome:
        'End-to-end prototype connecting the RL policy to Raspberry Pi GPIO and a live dashboard.',
    },
  },
  {
    id: 'cosmora',
    title: 'COSMORA',
    tag: 'Computational biology',
    description:
      'A Python and FastAPI pipeline using OpenMM steered molecular dynamics to estimate how protein domains lose mechanical stiffness when residues are damaged.',
    stack: ['Python', 'FastAPI', 'OpenMM', 'Molecular Dynamics'],
    url: 'https://github.com/supriya-07G/BioNano-Sim',
    caseStudy: {
      problem:
        'Estimating how much load-bearing stiffness a protein domain loses when specific residues are damaged.',
      approachSummary:
        'Engineered an OpenMM steered molecular-dynamics and ML pipeline in Python/FastAPI measuring stiffness changes in pN/nm.',
      architectureFlow:
        'OpenMM Trajectory → Force-Extension Features → Mechanical Stiffness Estimator',
    },
  },
];

export const experience: ExperienceItem[] = [
  {
    logo: 'ecosave',
    period: 'Jun 2026 – Present · 7 mos',
    role: 'AI & Automation Intern',
    organization: 'EcoSave Home Solutions',
    employmentType: 'Internship',
    location: 'North Chelmsford, MA, United States · Remote',
    current: true,
    bullets: [
      'Built and shipped production applications on REST APIs, Supabase, OAuth and cloud infrastructure.',
      'Automated customer outreach over SMS, email and WhatsApp.',
      'Built AI agents with RAG, agent memory and Playwright to take over manual multi-step operations.',
      'Secured the systems with row-level security, role-based access, webhook verification and fault-tolerant background workers.',
    ],
    skillsSummary: 'AI agent workflow design, Data Analysis and +17 skills',
  },
  {
    logo: 'gdg',
    period: '1 yr 7 mos',
    role: 'Google Developer Groups, VIT-AP',
    organization: 'Google Developer Groups, VIT-AP',
    current: true,
    roles: [
      {
        role: 'GDG Campus Organiser',
        period: 'Nov 2026 – Present · 2 mos',
        current: true,
      },
      {
        role: 'AI/ML & Data Analytics Team Lead',
        period: 'Nov 2026 – Present · 2 mos',
        current: true,
        bullets: [
          'Lead the AI/ML and Data Analytics vertical: workshops, hands-on sessions, and peer learning across the campus developer community.',
        ],
      },
      {
        role: 'AI/ML & Data Analytics Team Member',
        period: 'Jun 2025 – Nov 2026 · 1 yr 6 mos',
      },
    ],
  },
  {
    logo: 'seds',
    period: 'Apr 2025 – Jun 2026 · 1 yr 3 mos',
    role: 'Member',
    organization: 'SEDS VIT-AP',
    location: 'Research Team',
    skillsSummary: 'Machine Learning, Model Evaluation, Response Optimization and +1 skill',
  },
  {
    logo: 'ibm',
    period: 'Aug 2025 – Sep 2025 · 2 mos',
    role: 'Web Development Intern',
    organization: 'IBM',
    employmentType: 'Internship',
    location: 'India',
    bullets: ['Training and project-based internship.'],
  },
];

export const education: EducationItem[] = [
  {
    period: 'Sep 2024 to expected 2028',
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'VIT-AP University',
  },
  {
    period: '2022 to 2024',
    degree: 'Higher Secondary',
    institution: 'Sri Chaitanya Junior College, Guntur',
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      { name: 'Python', icon: 'python', relatedIds: ['medical-iot-fl', 'faked-deepfake', 'leo-satellite', 'sharp-hems', 'cosmora'] },
      { name: 'TypeScript', icon: 'typescript', relatedIds: ['true-label'] },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Java', icon: 'java' },
      { name: 'SQL', icon: 'sql' },
      { name: 'C++', icon: 'cpp' },
      { name: 'MATLAB', icon: 'matlab' },
    ],
  },
  {
    category: 'Web and full stack',
    items: [
      { name: 'React', icon: 'react', relatedIds: ['true-label'] },
      { name: 'Next.js', icon: 'nextjs', relatedIds: ['sharp-hems'] },
      { name: 'Node.js', icon: 'nodejs', relatedIds: ['true-label'] },
      { name: 'FastAPI', icon: 'fastapi', relatedIds: ['cosmora'] },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    category: 'AI and ML',
    items: [
      { name: 'Machine Learning', icon: 'ml', relatedIds: ['leo-satellite', 'cosmora'] },
      { name: 'Deep Learning', icon: 'dl', relatedIds: ['medical-iot-fl', 'faked-deepfake'] },
      { name: 'Federated Learning', icon: 'fl', relatedIds: ['medical-iot-fl'] },
      { name: 'Reinforcement Learning', icon: 'rl', relatedIds: ['sharp-hems'] },
      { name: 'PyTorch', icon: 'pytorch', relatedIds: ['faked-deepfake', 'medical-iot-fl'] },
      { name: 'scikit-learn', icon: 'scikitlearn', relatedIds: ['leo-satellite'] },
      { name: 'OpenCV', icon: 'opencv', relatedIds: ['faked-deepfake'] },
    ],
  },
  {
    category: 'Agents and automation',
    items: [
      { name: 'LLMs', icon: 'llms', relatedIds: ['true-label'] },
      { name: 'RAG', icon: 'rag' },
      { name: 'AI Agents', icon: 'agents' },
      { name: 'Workflow Automation', icon: 'automation' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
  {
    category: 'Cloud and delivery',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Google Cloud', icon: 'googlecloud', relatedIds: ['true-label'] },
      { name: 'Docker', icon: 'docker' },
      { name: 'nginx', icon: 'nginx' },
    ],
  },
  {
    category: 'Tools and data',
    items: [
      { name: 'Git', icon: 'git', relatedIds: ['faked-deepfake', 'leo-satellite', 'true-label', 'sharp-hems', 'cosmora'] },
      { name: 'GitHub', icon: 'github', relatedIds: ['faked-deepfake', 'leo-satellite', 'true-label', 'sharp-hems', 'cosmora'] },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    category: 'Foundations',
    items: [
      { name: 'DSA', icon: 'dsa' },
      { name: 'OOP', icon: 'oop' },
      { name: 'DBMS', icon: 'dbms' },
      { name: 'High-Level Design', icon: 'hld' },
    ],
  },
];

export const recognition: RecognitionItem[] = [
  { event: 'Google AI Contest', tier: 'winner' },
  { event: 'Idea Forge', tier: 'runner-up' },
  { event: 'OpenAIx NextWave Buildathon', tier: 'state finalist' },
  { event: 'Naukri Campus Young Turks 2025', tier: 'national finalist' },
];

export const certifications: CertificationItem[] = [
  { name: 'Google Generative AI Leader' },
  { name: 'Quantum Computing (2025)' },
  { name: 'Oracle Foundations Associate (2026)' },
  { name: 'Google Cloud skill badges' },
  { name: 'IBM SkillsBuild' },
  { name: 'Google AI Essentials' },
];

export const contactContent = {
  eyebrow: '09 // GET IN TOUCH',
  headingLead: "Let's Build Something",
  headingAccent: 'Unforgettable',
  body: 'Open to AI/ML research collaborations, software engineering internships, and engineering roles where AI meets real products.',
  emailButtonLabel: 'Email Me',
  copyButtonLabel: 'Copy Email',
  githubHandle: '@supriya-07G',
  linkedinHandle: 'in/supriya-g-977388367',
};

export const featuredRepoNames = [
  'SHARP-HEMS',
  'leo_optimization',
  'BioNano-Sim',
  'true_label',
  'F.A.K.E.D',
] as const;
